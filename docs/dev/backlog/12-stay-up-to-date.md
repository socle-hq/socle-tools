# Stay up to date on any connection

Personas: everyone  
Goal: updates are small, never forced, resumable and verified, even on slow or expensive connections.

| ID | Story | Release |
| --- | --- | --- |
| UPD-01 | See available updates with their size | 0.1 |
| UPD-02 | Update the app without downloading the tools again | later |
| UPD-03 | Update tools and components separately | later |
| UPD-04 | Resume an interrupted download | 0.2 |
| UPD-05 | Pause downloads on a metered connection | 0.2 |
| UPD-06 | Import an update from a USB key | 0.2 |
| UPD-07 | Install only signed updates | 0.1 |
| UPD-08 | Download from a mirror when the main server fails | 0.2 |
| UPD-09 | See what is new in a version | 0.1 |

---

### UPD-01 See available updates with their size
Release: 0.1 · Persona: everyone · Status: done · Depends on: FND-07

As a user, I see which updates are available and how much each weighs, from a row in the sidebar, so that I decide when to download.

- Given a newer version is published, when the app checks (at start, then every 24 hours while it runs, never on a metered connection) or I press "Check for updates" in Settings → About, then a compact "Update" row with the new version number appears at the bottom of the sidebar, above Settings (only its arrow when the sidebar is collapsed).
- Given the row, when I click it, then a dialog shows the new version, its size and what is new, with Update and Later; Later hides the row until a newer version is published.
- Given Settings → About, when I press "Check for updates", then it says I have the latest version or that a version is available.

Refs: PLAN §7 · ARCHITECTURE §10.3

### UPD-02 Update the app without downloading the tools again
Release: later · Persona: everyone · Status: later · Depends on: UPD-01

Dropped from 0.2 on 2026-12-18: app updates stay full packages (ARCHITECTURE §10.3).

As a user, I get app updates that exclude FFmpeg and the other tools, so that an update is about 10 to 15 MB.

_Acceptance criteria are written when this version starts._

Refs: ARCHITECTURE §10.3

### UPD-03 Update tools and components separately
Release: later · Persona: everyone · Status: later · Depends on: UPD-01, DL-02

Dropped from 0.2 on 2026-12-18: yt-dlp and Deno already update on their own (DL-02); FFmpeg and qpdf stay with the app (ARCHITECTURE §10.3).

As a user, I update FFmpeg, qpdf, yt-dlp or Deno on their own, so that I only download what changed.

_Acceptance criteria are written when this version starts._

Refs: ARCHITECTURE §10.3

### UPD-04 Resume an interrupted download
Release: 0.2 · Persona: everyone · Status: todo · Depends on: UPD-01

As a user on an unstable connection, I see any download continue where it stopped, even after closing the app, so that I never start over.

_Acceptance criteria are written when this version starts._

Refs: ARCHITECTURE §10.2

### UPD-05 Pause downloads on a metered connection
Release: 0.2 · Persona: everyone · Status: todo · Depends on: UPD-01

As a user on mobile data, I turn on "Metered connection" so that nothing downloads automatically.

_Acceptance criteria are written when this version starts._

Refs: PLAN §7 · ARCHITECTURE §10.2

### UPD-06 Import an update from a USB key
Release: 0.2 · Persona: everyone · Status: todo · Depends on: UPD-02

As a user, I install an update file copied from another computer, so that I update without a connection.

_Acceptance criteria are written when this version starts._

Refs: PLAN §7 · ARCHITECTURE §10.2

### UPD-07 Install only signed updates
Release: 0.1 · Persona: everyone · Status: done · Depends on: UPD-01

As a user, I am protected by signature and fingerprint checks on every update, so that nothing fake is installed.

- Given I press Update, when the update downloads, then a progress bar shows it; its signature is checked against the key built into the app and an update that does not match is refused with a plain message and nothing is installed.
- Given the update is downloaded and checked, when it is ready, then the dialog offers "Restart to update"; nothing restarts without my click.
- Given a Linux installation that cannot update itself (not an AppImage), when an update is available, then the dialog offers to open the download page instead.

Refs: PLAN §7 · ARCHITECTURE §10.3, §12

### UPD-08 Download from a mirror when the main server fails
Release: 0.2 · Persona: everyone · Status: todo · Depends on: UPD-04

As a user, I get files from the next mirror when the main server is slow or down, so that downloads finish.

_Acceptance criteria are written when this version starts._

Refs: ARCHITECTURE §10.2

### UPD-09 See what is new in a version
Release: 0.1 · Persona: everyone · Status: done · Depends on: UPD-01

As a user, I open what is new in a version from the app, in plain words and in my language where it is translated, so that I know what the update brings before and after installing it.

- Given an update is announced, when I open its dialog, then a "See what's new" link opens what is new in that version in my browser; the app itself downloads nothing for it.
- Given Settings → About, when I look at the version, then the same link opens what is new in the installed version.
- Given the website has no What's new page yet, when I follow the link, then it opens the version's release page on GitHub, which starts with that version's notes; when the website has the page, only `whatsNewUrl` in `app/ui/src/lib/report.ts` changes.

The text is written once, in `CHANGELOG.md` (New, Improved, Fixed, for users); the release page and the website show it. The website page is built from that file by the website repository.

Refs: PLAN §7 · ARCHITECTURE §10.3, §14
