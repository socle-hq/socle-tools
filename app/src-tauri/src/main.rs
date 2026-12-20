// Release builds on Windows open no console window next to the app.
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::sync::Arc;

mod allowed;
mod app_update;
mod app_version;
mod bindings;
mod clipboard;
mod components;
mod dialogs;
mod files;
mod jobs;
mod js_runtime;
mod licenses;
mod links;
mod locales;
mod logs;
mod quit;
mod settings;
mod startup_failure;
mod storage;
mod tools;
mod web_pages;

fn main() -> tauri::Result<()> {
    let app = tauri::Builder::default()
        .plugin(tauri_plugin_clipboard_manager::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(allowed::AllowedPaths::default())
        .manage(Arc::new(quit::QuitGuard::default()))
        .on_window_event(|window, event| {
            allowed::record_drop(window, event);
            quit::on_window_event(window, event);
        })
        .setup(|app| {
            if let Err(error) = logs::start(app)
                .and_then(|()| bindings::start())
                .and_then(|()| storage::start(app))
                .and_then(|()| tools::start(app))
                .map(|()| jobs::start(app))
                .map(|()| app_update::start(app))
            {
                startup_failure::report(app, &error);
                // Returning the error would make Tauri panic; the user has already been told.
                std::process::exit(1);
            }
            Ok(())
        })
        .invoke_handler(bindings::handler())
        .build(tauri::generate_context!())?;
    app.run(quit::on_run_event);
    Ok(())
}
