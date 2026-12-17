# Changelog

All notable changes to **Tab Organizer** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.1] - 2026-12-17

### Security
- Added explicit `content_security_policy` (`script-src 'self'; object-src 'self'; base-uri 'none';`) in `manifest.json`.
- Validated `sender.id === chrome.runtime.id` in `background.js` `chrome.runtime.onMessage` listener and handled async rejections cleanly.
- Added `sanitizeMemorySettings()` in `memory.js` (used by both `background.js` and `popup.js`) to validate and clamp `timeoutMinutes` and boolean settings against corrupted storage values.
- Tightened `matchesUrlPattern()` in `categories.js` so dotless hostnames (e.g., `localhost`, `roundcube`) and path patterns match on proper hostname/delimiter boundaries rather than arbitrary substrings.
- Hardened `.github/workflows/publish-edge.yml`: pinned `actions/checkout` to commit SHA, restricted workflow token permissions to `contents: read`, validated `OPERATION_ID` format, and failed on polling timeout instead of submitting an unverified draft.

### Fixed
- Serialized all `tabActivity` read-modify-write operations in `background.js` through an in-memory promise lock (`withActivityLock`) to eliminate lost-update race conditions during rapid tab creation/removal.
- Synced the `autoSleepCheck` alarm with `settings.enabled` via `chrome.storage.onChanged` so the service worker does not wake up every minute when Auto-Sleep is turned off.
- Guarded `findDuplicateTabIds()` in `popup.js` against tabs without a valid `id` (`undefined` or `TAB_ID_NONE`).
- Guarded `timeoutSelect` change handler in `popup.js` when `chrome.storage.local` is unavailable before extension reload.

## [1.1.0] - 2026-12-02

### Added
- **Sleep Inactive Tabs** button to discard background tabs from RAM on demand (`chrome.tabs.discard()`).
- **Auto-Sleep Idle Tabs** toggle and configurable idle timeout (`5`, `15`, `30`, `60` minutes) powered by `chrome.alarms` and `chrome.storage.local`.
- Live sleeping tab count in the popup stats pill.
- GitHub Actions workflow (`.github/workflows/publish-edge.yml`) for automated Microsoft Edge Add-ons publishing.
- Repository `.gitignore`, MIT `LICENSE`, and `README.md`.

### Fixed
- Added `chrome.storage.local` availability guard in `popup.js` when permissions have not yet been reloaded.

## [1.0.0] - 2026-12-02

### Added
- Initial Manifest V3 extension for Google Chrome and Microsoft Edge.
- **Organize Tabs** button: groups unpinned tabs into color-coded, named groups across 21+ categories plus `Other`.
- **Close Duplicate Tabs** button: keeps active/pinned/leftmost tab per URL and closes duplicates.
- Light/dark mode popup UI and generated extension icons (`16`, `32`, `48`, `128` px).
