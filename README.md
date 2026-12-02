# Tab Organizer

A lightweight Manifest V3 browser extension for **Google Chrome** and **Microsoft Edge** that organizes tabs into color-coded, named topic groups, closes duplicate tabs, and frees memory by sleeping inactive tabs.

## Features

- **One-Click Tab Grouping**: Automatically groups unpinned tabs in the current window into color-coded, named groups across 21+ categories (Email, Documents, Chat & Meetings, AI & Assistants, Development, Design & Creative, Work & Tasks, Socials, Music & Audio, Video & Streaming, News & Reading, Shopping, Finance & Banking, Learning & Research, Travel & Maps, Gaming, Health & Fitness, Food & Dining, Cloud & Storage, Utilities, Search & Browser, plus `Other`).
- **Close Duplicate Tabs**: Detects tabs with identical URLs in the current window, keeps the active (or pinned/leftmost) tab, and closes the extras.
- **Memory Control**:
  - **Sleep Inactive Tabs**: Immediately unloads background tabs from RAM using `chrome.tabs.discard()` while keeping them in your tab bar.
  - **Auto-Sleep Idle Tabs**: Optional background timer (`5`, `15`, `30`, or `60` minutes) that automatically sleeps idle tabs across windows while keeping active, pinned, and audio-playing tabs awake.
- **Live Window Stats**: Displays total tabs, sleeping tabs, and duplicate counts in the popup.
- **Privacy-First**: Runs 100% locally in your browser with no external servers or tracking.

## Installation (Developer / Unpacked)

1. Clone or download this repository.
2. Open `chrome://extensions` (Chrome) or `edge://extensions` (Edge).
3. Enable **Developer mode**.
4. Click **Load unpacked** and select this project folder.

## Permissions

- `tabs` — Read tab URLs/titles for categorization & duplicate detection, close duplicates, and discard inactive tabs to save memory.
- `tabGroups` — Create and update colored, named tab groups.
- `alarms` — Run periodic checks for the Auto-Sleep Idle Tabs feature.
- `storage` — Save your Auto-Sleep preferences and tab activity timestamps locally.

## License

[MIT](LICENSE)
