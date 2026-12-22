use std::sync::Arc;
use std::sync::atomic::{AtomicBool, Ordering};
use std::time::Duration;

use serde::Serialize;
use socle_engine::job::{Job, JobState};
use socle_engine::queue::Queue;
use tauri::{AppHandle, Manager, RunEvent, State, Window, WindowEvent};
use ts_rs::TS;

use crate::bindings;
use crate::jobs::cancel_all_running;

/// How long `quit_anyway` waits for the cancelled jobs to stop before giving up. JOB-02 says a
/// cancel stops within two seconds, so this is more than enough in practice.
const QUIT_WAIT: Duration = Duration::from_secs(5);
/// The pause between two checks that the jobs have stopped.
const QUIT_POLL: Duration = Duration::from_millis(50);

/// Sent to the interface when a close or quit is held because jobs are still running or waiting.
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, TS)]
pub struct QuitWarning {
    pub count: u32,
}

/// Set once `quit_anyway` has cancelled the jobs, so the exit it asks for is not held again.
#[derive(Default)]
pub struct QuitGuard {
    allow_exit: AtomicBool,
}

impl QuitGuard {
    pub fn allow(&self) {
        self.allow_exit.store(true, Ordering::SeqCst);
    }

    pub fn is_allowed(&self) -> bool {
        self.allow_exit.load(Ordering::SeqCst)
    }
}

/// How many jobs are running or waiting to run: the ones a quit would stop.
pub fn running_or_waiting(jobs: &[Job]) -> u32 {
    jobs.iter()
        .filter(|job| matches!(job.state, JobState::Queued | JobState::Running))
        .count() as u32
}

/// The count of jobs that holds the exit, `None` when the exit may go through at once.
pub fn held_count(jobs: &[Job], allowed: bool) -> Option<u32> {
    if allowed {
        return None;
    }
    let count = running_or_waiting(jobs);
    (count > 0).then_some(count)
}

/// Runs after `allowed::record_drop` on every window event; holds a close while jobs remain.
pub fn on_window_event(window: &Window, event: &WindowEvent) {
    let WindowEvent::CloseRequested { api, .. } = event else {
        return;
    };
    if let Some(count) = held_count(&window.state::<Queue>().list(), allowed(window)) {
        api.prevent_close();
        warn(window.app_handle(), count);
    }
}

/// Holds an app exit (menu, Cmd+Q, the last window closing) while jobs remain.
pub fn on_run_event(app: &AppHandle, event: RunEvent) {
    let RunEvent::ExitRequested { api, .. } = event else {
        return;
    };
    if let Some(count) = held_count(&app.state::<Queue>().list(), allowed(app)) {
        api.prevent_exit();
        warn(app, count);
    }
}

fn allowed<R: tauri::Runtime>(app: &impl Manager<R>) -> bool {
    app.state::<Arc<QuitGuard>>().is_allowed()
}

fn warn(app: &AppHandle, count: u32) {
    if let Err(error) = bindings::emit(app, QuitWarning { count }) {
        tracing::warn!(error = %error, "quit warning not sent to the interface");
    }
}

/// Cancels every running and waiting job the way Cancel does, waits for them to stop so the
/// output rules remove their partial files, then exits. The guard lets that exit through.
#[tauri::command]
pub async fn quit_anyway(
    app: AppHandle,
    queue: State<'_, Queue>,
    guard: State<'_, Arc<QuitGuard>>,
) -> Result<(), String> {
    cancel_all_running(&queue)?;
    wait_for_idle(&queue).await;
    guard.allow();
    app.exit(0);
    Ok(())
}

async fn wait_for_idle(queue: &Queue) {
    let mut waited = Duration::ZERO;
    while running_or_waiting(&queue.list()) > 0 && waited < QUIT_WAIT {
        tokio::time::sleep(QUIT_POLL).await;
        waited += QUIT_POLL;
    }
    if running_or_waiting(&queue.list()) > 0 {
        tracing::warn!("jobs did not stop in time; quitting anyway");
    }
}

#[cfg(test)]
mod tests {
    use serde_json::json;

    use socle_engine::job::JobOrigin;
    use socle_engine::registry::Registry;

    use super::*;

    fn job(id: &'static str, state: JobState) -> Job {
        Job {
            id: id.to_owned(),
            tool_id: "test_wait",
            origin: JobOrigin::User,
            state,
            skipped: 0,
            items: Vec::new(),
        }
    }

    fn queue() -> Queue {
        Queue::new(
            Arc::new(Registry::builtin().unwrap()),
            Arc::new(|_event| {}),
        )
    }

    fn wait_until(queue: &Queue, predicate: impl Fn(&[Job]) -> bool) {
        for _ in 0..1000 {
            if predicate(&queue.list()) {
                return;
            }
            std::thread::sleep(Duration::from_millis(10));
        }
        panic!("jobs did not reach the expected state in time");
    }

    #[test]
    fn quitting_with_no_job_running_or_waiting_is_allowed_at_once() {
        let jobs = vec![
            job("done", JobState::Done),
            job("failed", JobState::Failed),
            job("cancelled", JobState::Cancelled),
        ];

        assert_eq!(running_or_waiting(&jobs), 0);
        assert_eq!(held_count(&jobs, false), None);
    }

    #[test]
    fn with_jobs_running_or_waiting_the_quit_is_held_and_the_count_reported() {
        let jobs = vec![
            job("queued", JobState::Queued),
            job("running", JobState::Running),
            job("done", JobState::Done),
        ];

        assert_eq!(running_or_waiting(&jobs), 2);
        assert_eq!(held_count(&jobs, false), Some(2));
        // Once `quit_anyway` has cancelled the jobs, the same exit goes through.
        assert_eq!(held_count(&jobs, true), None);
    }

    #[cfg(debug_assertions)]
    #[test]
    fn quit_anyway_cancels_every_running_or_waiting_job_and_allows_the_exit() {
        let folder = tempfile::tempdir().unwrap();
        let finished_file = folder.path().join("finished.txt");
        let running_file = folder.path().join("running.txt");
        std::fs::write(&finished_file, "kept").unwrap();
        std::fs::write(&running_file, "stopped").unwrap();
        let queue = queue();

        // One job runs to the end; its result must survive the quit.
        let finished_id = tauri::async_runtime::block_on(queue.submit(
            "test_wait",
            JobOrigin::User,
            vec![finished_file.clone()],
            json!({ "seconds": 1 }),
            None,
        ))
        .unwrap();
        wait_until(&queue, |jobs| {
            jobs.iter()
                .any(|job| job.id == finished_id && job.state.is_finished())
        });

        // One job is still running when the quit is requested.
        let running_id = tauri::async_runtime::block_on(queue.submit(
            "test_wait",
            JobOrigin::User,
            vec![running_file.clone()],
            json!({ "seconds": 60 }),
            None,
        ))
        .unwrap();
        wait_until(&queue, |jobs| {
            jobs.iter()
                .any(|job| job.id == running_id && job.state == JobState::Running)
        });

        cancel_all_running(&queue).unwrap();
        tauri::async_runtime::block_on(wait_for_idle(&queue));

        assert_eq!(running_or_waiting(&queue.list()), 0);
        let guard = QuitGuard::default();
        guard.allow();
        assert!(guard.is_allowed());

        // The finished job's result is kept; the cancelled one left no partial file.
        assert_eq!(
            std::fs::read_to_string(folder.path().join("finished-waited.txt")).unwrap(),
            "kept"
        );
        let mut remaining: Vec<String> = std::fs::read_dir(folder.path())
            .unwrap()
            .map(|entry| entry.unwrap().file_name().to_string_lossy().into_owned())
            .collect();
        remaining.sort();
        assert_eq!(
            remaining,
            vec!["finished-waited.txt", "finished.txt", "running.txt"]
        );
    }
}
