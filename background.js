importScripts("memory.js");

const ALARM_NAME = "autoSleepCheck";
const STORAGE_SETTINGS_KEY = "autoSleepSettings";
const STORAGE_ACTIVITY_KEY = "tabActivity";

async function getSettings() {
  const data = await chrome.storage.local.get(STORAGE_SETTINGS_KEY);
  return { ...DEFAULT_MEMORY_SETTINGS, ...(data[STORAGE_SETTINGS_KEY] || {}) };
}

async function getActivityMap() {
  const data = await chrome.storage.local.get(STORAGE_ACTIVITY_KEY);
  return data[STORAGE_ACTIVITY_KEY] || {};
}

async function touchTab(tabId) {
  if (tabId === undefined || tabId === chrome.tabs.TAB_ID_NONE) return;
  const activity = await getActivityMap();
  activity[String(tabId)] = Date.now();
  await chrome.storage.local.set({ [STORAGE_ACTIVITY_KEY]: activity });
}

async function removeTabActivity(tabId) {
  const activity = await getActivityMap();
  if (String(tabId) in activity) {
    delete activity[String(tabId)];
    await chrome.storage.local.set({ [STORAGE_ACTIVITY_KEY]: activity });
  }
}

async function ensureAlarm() {
  const existing = await chrome.alarms.get(ALARM_NAME);
  if (!existing) {
    chrome.alarms.create(ALARM_NAME, { periodInMinutes: 1 });
  }
}

async function seedOpenTabs() {
  const tabs = await chrome.tabs.query({});
  const activity = await getActivityMap();
  const now = Date.now();
  let changed = false;

  const activeIds = new Set();
  for (const tab of tabs) {
    if (tab.id === undefined) continue;
    const key = String(tab.id);
    activeIds.add(key);
    if (!(key in activity)) {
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
}

async function runAutoSleep() {
  const settings = await getSettings();
  if (!settings.enabled) return;

  const thresholdMs = settings.timeoutMinutes * 60 * 1000;
  const now = Date.now();
  const [tabs, activity] = await Promise.all([
    chrome.tabs.query({}),
    getActivityMap()
  ]);

  const expiredTabs = tabs.filter((tab) => {
    if (!isTabSleepEligible(tab, settings)) return false;
    const tracked = activity[String(tab.id)];
    const lastActive = tracked ?? (typeof tab.lastAccessed === "number" ? tab.lastAccessed : now);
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
  await ensureAlarm();
});

chrome.runtime.onStartup.addListener(async () => {
  await seedOpenTabs();
  await ensureAlarm();
});

chrome.tabs.onActivated.addListener(({ tabId }) => {
  touchTab(tabId);
});

chrome.tabs.onCreated.addListener((tab) => {
  if (tab.id !== undefined) touchTab(tab.id);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.active && (changeInfo.status === "complete" || changeInfo.url)) {
    touchTab(tabId);
  }
});

chrome.tabs.onRemoved.addListener((tabId) => {
  removeTabActivity(tabId);
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === ALARM_NAME) {
    runAutoSleep();
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message && message.type === "RUN_AUTO_SLEEP_NOW") {
    runAutoSleep().then(() => sendResponse({ ok: true }));
    return true;
  }
});
