# Branches and releases

How work reaches `main`, how a version is prepared and published, and when the changelog is written. Commands, branch names and commit messages: `docs/dev/DEVELOPMENT.md` §5.

## The rules

- **`main` holds what is ready to ship.** It always builds and passes CI. Work that is not ready stays on its branch.
- **A version is a tag** (`v0.1.0`). Pushing it builds and publishes the release (`release.yml`).
- **A release branch is a line of versions**, named with two numbers: `release/0.1` carries `v0.1.0`, then the fixes `v0.1.1`, `v0.1.2`. It is created when a version is prepared, never for a single patch.
- **A release branch is never the source of a pull request.** GitHub deletes the source branch of a merged pull request, and the ruleset does not stop it (seen with `release/0.0`, twice). To bring a release branch back into `main`, open the pull request from a copy, `chore/back-<version>`: the copy is deleted, the release branch stays.

| Branch | Role | Lives |
| --- | --- | --- |
| `main` | Finished work, ready to ship | Always |
| `feat/…`, `fix/…`, `docs/…`, `chore/…`, `refactor/…` | One story or fix, merged into `main` by a squashed pull request | Days |
| `release/x.y` | Prepare version `x.y.0`, then its fixes `x.y.1`… | While the version is maintained |
| `chore/back-<version>` | Copy of `release/x.y` that brings a published version back into `main` | Hours |

## The changelog is written as the work is done

`CHANGELOG.md` starts with an `## Unreleased` section. Each pull request that changes something a user can see or do adds its line there, under `### New`, `### Improved` or `### Fixed`, in plain words. Internal changes add nothing. The line is reviewed with the code.

When a version is prepared, `## Unreleased` is read once as a whole, rewritten where needed, renamed to the version (`## 0.1.0`) and translated into `locales/<language>/CHANGELOG.md`. Translations are made at that point only; the website shows English for a section not yet translated and never shows `## Unreleased`.

## From a story to a published version

```
feat/…  ──PR──▶  main  ──branch──▶  release/0.1  ──tag v0.1.0──▶  published
                   ▲                      │
                   └──────PR (fixes)──────┘
```

### 1. Every story or fix

1. Branch from an up-to-date `main`.
2. Work, test, and add the user-facing line under `## Unreleased` in `CHANGELOG.md`.
3. Pull request into `main`; CI green; squash merge.

Choosing what goes into a version is choosing what is merged into `main`, in the order of `docs/dev/backlog/releases/<version>.md`.

### 2. Prepare the version

1. Create `release/0.1` from `main`.
2. On a branch from it, one pull request into `release/0.1`:
   - the version in `Cargo.toml`, `package.json` and `app/ui/package.json` (then `cargo update --workspace` for `Cargo.lock`);
   - `## Unreleased` reviewed and renamed `## 0.1.0`, with a new empty `## Unreleased` above it;
   - the section translated in each `locales/<language>/CHANGELOG.md`.
3. Run a test release from `release/0.1` (Actions, `release`, Run workflow): it builds and checks every package without publishing. Try them on each system.
4. A bug found now is fixed by a pull request into `release/0.1`, with its line in `## 0.1.0`.

Meanwhile `main` goes on with the next version; nothing waits.

### 3. Publish

1. Tag the head of `release/0.1` with `v0.1.0` and push the tag. `release.yml` stops at once if the tag differs from the version or `CHANGELOG.md` has no `## 0.1.0`; otherwise it builds, publishes the release page (it opens with that section), the update file the installed apps check, and rebuilds the website.
2. Create `chore/back-0.1.0` from `release/0.1` and open its pull request into `main`, merged with a merge commit (not squashed), so `main` gets the fixes, the version and the reviewed changelog.

### 4. Fix a published version

1. Pull request into `release/0.1` with the fix and a `## 0.1.1` section.
2. Set the version to `0.1.1`, tag `v0.1.1`, push the tag.
3. Create `chore/back-0.1.1` from `release/0.1` and open its pull request into `main`, merged with a merge commit, to bring the fix back.

If the release branch of an old line is missing, create `release/0.1` from its latest tag first.

## Summary

| When | Branch | Changelog |
| --- | --- | --- |
| Each story or fix | `feat/…` → `main` | One line under `## Unreleased` |
| Prepare the version | `release/x.y` from `main` | `## Unreleased` reviewed, renamed `## x.y.0`, translated |
| Bug before publishing | Pull request → `release/x.y` | Line added to `## x.y.0` |
| Publish | Tag `vx.y.0` on `release/x.y` | Nothing: the release page uses the section |
| After publishing | `chore/back-x.y.0`, copy of `release/x.y` → `main` (merge commit) | `main` gets the reviewed section |
| Urgent fix | Pull request → `release/x.y`, tag `vx.y.1` | New `## x.y.1` section |

## Technical releases

Besides the versions, the repository keeps four kinds of release that the app or the build read. They are marked "Technical" and are never deleted while in use.

| Release | Holds | Changes | Who |
| --- | --- | --- | --- |
| `updates` | `latest.json`, the file installed apps check for a new version | At every version tag: `release.yml` replaces it | Automatic |
| `components` | The signed yt-dlp manifest; installed apps update yt-dlp from it without a new version of the app | When `yt-dlp-watch.yml` (daily) finds a new yt-dlp, verifies and tries it | Automatic; GitHub emails the maintainer if it fails |
| `deps-<date>` | FFmpeg and qpdf built by `deps.yml`, with their sources and build scripts (GPL) | Only when `deps.yml` is run by hand | Maintainer, see below |
| `v<x.y.z>` | A published version: installers, notes, `SHA256SUMS` | At its tag | Maintainer |

A `deps-<date>` release stays as long as `deps/sidecars.json` or a published version's release notes link to it (the GPL source of the binaries shipped); older ones can be deleted.

## Dependencies

Nobody reads every dependency. What matters is whether an attacker can reach it: the app reads files that people receive from anyone, so the code that parses them comes first.

| Level | Dependencies | A published vulnerability |
| --- | --- | --- |
| Critical: parses files or web pages | FFmpeg and its decoders (dav1d, libvpx, Opus, Vorbis), libjpeg-turbo, libheif, libde265, qpdf, PDFium, yt-dlp, the Rust crates that read files, Tauri | Fixed within days, in a patch version |
| Shipped | The other Rust crates of the app, including downloads and HTTPS | Fixed in the next version |
| Tooling: never shipped | ESLint, Vite, TypeScript, Node, the GitHub actions | Fixed in the monthly round |

### What watches them

| Watch | Covers | Signal |
| --- | --- | --- |
| `deps-watch.yml`, job `watch` (Mondays) | New releases of what `deps/` pins: FFmpeg, qpdf, their libraries, libheif, libde265, PDFium, Deno | One issue per dependency behind (`deps: update FFmpeg`); a newer version updates it; closing it skips that version |
| `deps-watch.yml`, job `audit` (Mondays) | Published advisories for the Rust crates (RustSec, `cargo-deny`) and npm packages of `main`; every pull request runs the Rust one too (`pnpm check-licenses`) | The run fails and GitHub emails the maintainer |
| Dependabot (`.github/dependabot.yml`) | Rust crates, npm packages, GitHub actions | One grouped pull request per ecosystem each month for minor and patch releases, one per major; security updates at once |
| `yt-dlp-watch.yml` (daily) | yt-dlp | Publishes it on its own; nothing to do |

x264 (a commit, no releases) and LAME (no release since 3.100) are not watched.

### The rhythm

- **Advisory on a critical dependency**: update now and publish a patch version (`x.y.z+1`).
- **Once a month**: merge the Dependabot pull requests whose CI is green; handle the `deps: update …` issues of critical dependencies. Others can wait for the next minor version.
- **A major version** (FFmpeg 8 to 9, ESLint 10 to 11) is planned like a story: it can change options or an API. The lead agent does it from the issue, and CI plus a test release check every system before a version ships it.

### Updating a dependency

| Dependency | Steps |
| --- | --- |
| FFmpeg, qpdf, a library in `deps/sources.sh` | On a branch from `main`, change its version, address and SHA-256 in `deps/sources.sh` (and the FFmpeg configuration if needed) and push it. Run `deps` on that branch (Actions, `deps`, Run workflow, choose the branch): it builds the three systems, publishes `deps-<date>` and opens a pull request from that branch that also pins the new builds in `deps/sidecars.json` (a test requires both to agree, so the change cannot be merged alone). Close and reopen that pull request to start its CI, then merge it. |
| libheif, libde265 | The same, with `VCPKG_COMMIT` moved to a vcpkg commit whose ports carry the new version. |
| PDFium | Only to a branch that `pdfium-render` supports (its `pdfium_<branch>` feature): update the crate and `deps/libraries.json` (release, addresses, SHA-256 of each archive and library) together. |
| Deno | `node scripts/pin-deno.js <version>` rewrites `deps/deno.json`; the app downloads it on first need. |

Every update then goes through CI and a test release (Actions, `release`, Run workflow) before a version ships it.

## GitHub settings

- **Branch ruleset** on `main` and `release/*`: pull request required, the `ci` check of `ci.yml` must pass, no force push, no deletion. Admins may bypass.
- **Tag ruleset** on `v*`: only admins may create, move or delete a version tag.
- **Environment `release`**: deployment limited to the tag `v*` and the branches `main` and `release/*`; it holds `TAURI_SIGNING_PRIVATE_KEY`, its password and `WEBSITE_DEPLOY_TOKEN`, which are not repository secrets. `MANIFEST_SIGNING_KEY` stays a repository secret: `yt-dlp-watch.yml` runs on a schedule from `main`.
- **Advanced Security**: Dependabot alerts and Dependabot security updates on, private vulnerability reporting on (`SECURITY.md`), secret scanning with push protection on.
- The signing keys are never regenerated: installed apps trust only their public keys (`docs/dev/UPDATER-KEY.md`, `docs/dev/MANIFEST-KEY.md`).
- `main` is the default branch; branches are deleted after merge; actions are pinned to a commit and Dependabot proposes their updates weekly.
