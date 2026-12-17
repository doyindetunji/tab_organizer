const DEFAULT_MEMORY_SETTINGS = {
  enabled: false,
  timeoutMinutes: 15,
  skipPinned: true,
  skipAudible: true
};

const VALID_TIMEOUT_MINUTES = [5, 15, 30, 60];

function sanitizeMemorySettings(raw) {
  const input = raw && typeof raw === "object" ? raw : {};
  const parsedTimeout = Number(input.timeoutMinutes);
  const timeoutMinutes = VALID_TIMEOUT_MINUTES.includes(parsedTimeout)
    ? parsedTimeout
    : DEFAULT_MEMORY_SETTINGS.timeoutMinutes;

  return {
    enabled: Boolean(input.enabled),
    timeoutMinutes,
    skipPinned: input.skipPinned === undefined ? DEFAULT_MEMORY_SETTINGS.skipPinned : Boolean(input.skipPinned),
    skipAudible: input.skipAudible === undefined ? DEFAULT_MEMORY_SETTINGS.skipAudible : Boolean(input.skipAudible)
  };
}

function isInternalUrl(url) {
  if (!url) return true;
  const lower = url.toLowerCase();
  return (
    lower.startsWith("chrome://") ||
    lower.startsWith("edge://") ||
    lower.startsWith("about:") ||
    lower.startsWith("chrome-extension://") ||
    lower.startsWith("extension://")
  );
}

function isTabSleepEligible(tab, settings = DEFAULT_MEMORY_SETTINGS) {
  if (!tab || tab.id === undefined) return false;
  if (tab.active || tab.discarded) return false;
  if (settings.skipPinned && tab.pinned) return false;
  if (settings.skipAudible && tab.audible) return false;
  if (isInternalUrl(tab.url || tab.pendingUrl || "")) return false;
  return true;
}

async function discardTabs(tabs, settings = DEFAULT_MEMORY_SETTINGS) {
  const eligible = tabs.filter((tab) => isTabSleepEligible(tab, settings));
  let sleptCount = 0;

  for (const tab of eligible) {
    try {
      const discardedTab = await chrome.tabs.discard(tab.id);
      if (discardedTab && discardedTab.discarded) {
        sleptCount += 1;
      }
    } catch {
      // Some tabs (e.g. DevTools or restricted pages) cannot be discarded; skip safely.
    }
  }

  return sleptCount;
}
