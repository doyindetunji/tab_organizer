# Release & Update Checklist

Run through this checklist after every code change and before tagging or publishing a new version.

## 1. Code & Security Checks
- [ ] Run syntax checks on all JS files (`node --check categories.js memory.js background.js popup.js`).
- [ ] Run automated unit tests for categorization, memory eligibility, and settings sanitization.
- [ ] Confirm `manifest.json` has `content_security_policy` (`script-src 'self'; object-src 'self'; base-uri 'none';`) and only the minimum required `permissions`.
- [ ] Verify no `eval()`, `new Function()`, `innerHTML`, or external `<script>`/`fetch()` calls were introduced (unless explicitly justified and disclosed in store privacy forms).
- [ ] Verify all `chrome.runtime.onMessage` handlers check `sender.id === chrome.runtime.id` and return/catch errors cleanly.
- [ ] Verify all `chrome.storage.local` reads/writes validate/sanitize stored values and avoid concurrent read-modify-write races.
- [ ] Check `.github/workflows/*.yml` for pinned action SHAs and least-privilege `permissions`.

## 2. Manual Browser Testing (Chrome & Edge)
- [ ] Go to `edge://extensions` and `chrome://extensions`, click **Reload** on **Tab Organizer**, and confirm zero errors in the extension card or service worker console.
- [ ] Test **Organize Tabs** with mixed URLs (including `localhost`, `chrome://`/`edge://`, PDFs, and existing groups).
- [ ] Test **Close Duplicate Tabs** with duplicate URLs, pinned tabs, and active tabs.
- [ ] Test **Sleep Inactive Tabs** and confirm active, pinned, and audio-playing tabs stay awake while background tabs sleep.
- [ ] Test **Auto-Sleep Idle Tabs** toggle and timeout selector (`5`, `15`, `30`, `60` min) and confirm settings persist after closing/reopening the popup.
- [ ] Confirm popup UI renders cleanly in both **Light** and **Dark** mode.

## 3. Versioning & Release
- [ ] Bump `"version"` in `manifest.json` (must be strictly higher than the currently published store version).
- [ ] Update `CHANGELOG.md` with all Added, Changed, Fixed, and Security items under the new version heading.
- [ ] Update `README.md` if any features, permissions, or shortcuts changed.
- [ ] Commit changes to `main` and push.
- [ ] Create and push the matching git tag (e.g., `git tag v1.1.1 && git push origin v1.1.1`) to trigger the Edge Add-ons auto-publish workflow.
- [ ] Verify the GitHub Actions run succeeds in the **Actions** tab and check Partner Center / Chrome Web Store submission status.
