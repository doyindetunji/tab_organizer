importScripts("memory.js");

const ALARM_NAME = "autoSleepCheck";
const STORAGE_SETTINGS_KEY = "autoSleepSettings";
const STORAGE_ACTIVITY_KEY = "tabActivity";

let activityLock = Promise.resolve();

function withActivityLock(task) {
  const next = activityLock.then(task, task);
  activityLock = next.catch(() => {});
  return next;
}

async function getSettings() {
  const data = await chrome.storage.local.get(STORAGE_SETTINGS_KEY);
  return sanitizeMemorySettings(data[STORAGE_SETTINGS_KEY]);
}

async function getActivityMap() {
  const data = await chrome.storage.local.get(STORAGE_ACTIVITY_KEY);
  const raw = data[STORAGE_ACTIVITY_KEY];
  return raw && typeof raw === "object" ? raw : {};
}

function touchTab(tabId) {
  if (tabId === undefined || tabId === chrome.tabs.TAB_ID_NONE) return Promise.resolve();
  return withActivityLock(async () => {
    const activity = await getActivityMap();
    activity[String(tabId)] = Date.now();
    await chrome.storage.local.set({ [STORAGE_ACTIVITY_KEY]: activity });
  });
}

function removeTabActivity(tabId) {
  if (tabId === undefined || tabId === chrome.tabs.TAB_ID_NONE) return Promise.resolve();
  return withActivityLock(async () => {
    const activity = await getActivityMap();
    if (String(tabId) in activity) {
      delete activity[String(tabId)];
      await chrome.storage.local.set({ [STORAGE_ACTIVITY_KEY]: activity });
    }
  });
}

async function syncAlarm() {
  const settings = await getSettings();
  const existing = await chrome.alarms.get(ALARM_NAME);
  if (settings.enabled) {
    if (!existing) {
      chrome.alarms.create(ALARM_NAME, { periodInMinutes: 1 });
    }
  } else if (existing) {
    await chrome.alarms.clear(ALARM_NAME);
  }
}

function seedOpenTabs() {
  return withActivityLock(async () => {
    const tabs = await chrome.tabs.query({});
    const activity = await getActivityMap();
    const now = Date.now();
    let changed = false;

    const activeIds = new Set();
    for (const tab of tabs) {
      if (tab.id === undefined || tab.id === chrome.tabs.TAB_ID_NONE) continue;
      const key = String(tab.id);
      activeIds.add(key);
      if (!(key in activity) || typeof activity[key] !== "number") {
        activity[key] = typeof tab.lastAccessed === "number" ? tab.lastAccessed : now;
        changed = true;
      }
    }

    for (const key of Object.keys(activity)) {
      if (!activeIds.has(key)) {
        delete activity[key];
        changed = true;
      }
    }

    if (changed) {
      await chrome.storage.local.set({ [STORAGE_ACTIVITY_KEY]: activity });
    }
  });
}

async function runAutoSleep() {
  const settings = await getSettings();
  if (!settings.enabled) return;

  const thresholdMs = settings.timeoutMinutes * 60 * 1000;
  const now = Date.now();
  const [tabs, activity] = await withActivityLock(() =>
    Promise.all([chrome.tabs.query({}), getActivityMap()])
  );

  const expiredTabs = tabs.filter((tab) => {
    if (!isTabSleepEligible(tab, settings)) return false;
    const tracked = activity[String(tab.id)];
    const lastActive =
      typeof tracked === "number"
        ? tracked
        : typeof tab.lastAccessed === "number"
          ? tab.lastAccessed
          : now;
    return now - lastActive >= thresholdMs;
  });

  if (expiredTabs.length > 0) {
    await discardTabs(expiredTabs, settings);
  }
}

chrome.runtime.onInstalled.addListener(async () => {
  const existing = await chrome.storage.local.get(STORAGE_SETTINGS_KEY);
  if (!existing[STORAGE_SETTINGS_KEY]) {
    await chrome.storage.local.set({ [STORAGE_SETTINGS_KEY]: DEFAULT_MEMORY_SETTINGS });
  }
  await seedOpenTabs();
  await syncAlarm();
});

chrome.runtime.onStartup.addListener(async () => {
  await seedOpenTabs();
  await syncAlarm();
});

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === "local" && changes[STORAGE_SETTINGS_KEY]) {
    syncAlarm().catch(() => {});
  }
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  touchTab(tabId).catch(() => {});
});

chrome.tabs.onCreated.addListener((tab) => {
  if (tab.id !== undefined) {
    touchTab(tab.id).catch(() => {});
  }
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && (changeInfo.status === "complete" || changeInfo.url)) {
    touchTab(tabId).catch(() => {});
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  removeTabActivity(tabId).catch(() => {});
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    runAutoSleep().catch(() => {});
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (!sender || sender.id !== chrome.runtime.id) {
    return false;
  }
  if (message && message.type === "RUN_AUTO_SLEEP_NOW") {
    runAutoSleep()
      .then(() => sendResponse({ ok: true }))
      .catch((err) => sendResponse({ ok: false, error: err?.message || "Auto-sleep failed" }));
    return true;
  }
  return false;
});
