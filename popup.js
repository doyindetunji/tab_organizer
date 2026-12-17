const organizeBtn = document.getElementById("organizeBtn");
const dedupeBtn = document.getElementById("dedupeBtn");
const sleepBtn = document.getElementById("sleepBtn");
const autoSleepToggle = document.getElementById("autoSleepToggle");
const timeoutSelect = document.getElementById("timeoutSelect");
const statsEl = document.getElementById("stats");
const statusEl = document.getElementById("status");

const STORAGE_SETTINGS_KEY = "autoSleepSettings";

function setStatus(message, type = "") {
  statusEl.textContent = message;
  statusEl.className = type ? `status ${type}` : "status";
}

function setButtonsDisabled(disabled) {
  organizeBtn.disabled = disabled;
  dedupeBtn.disabled = disabled;
  sleepBtn.disabled = disabled;
}

function getTabUrl(tab) {
  return tab.url || tab.pendingUrl || "";
}

function findDuplicateTabIds(tabs) {
  const byUrl = new Map();

  for (const tab of tabs) {
    if (tab.id === undefined || tab.id === chrome.tabs.TAB_ID_NONE) continue;
    const url = getTabUrl(tab);
    if (!url) continue;
    if (!byUrl.has(url)) {
      byUrl.set(url, []);
    }
    byUrl.get(url).push(tab);
  }

  const duplicateIds = [];
  for (const group of byUrl.values()) {
    if (group.length < 2) continue;

    // Keep active tab first, then pinned tab, otherwise leftmost tab
    const sorted = [...group].sort((a, b) => {
      if (a.active !== b.active) return a.active ? -1 : 1;
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return a.index - b.index;
    });

    for (let i = 1; i < sorted.length; i++) {
      duplicateIds.push(sorted[i].id);
    }
  }

  return duplicateIds;
}

function hasStorageLocal() {
  return typeof chrome !== "undefined" && Boolean(chrome.storage && chrome.storage.local);
}

async function getMemorySettings() {
  if (!hasStorageLocal()) {
    return { ...DEFAULT_MEMORY_SETTINGS };
  }
  const data = await chrome.storage.local.get(STORAGE_SETTINGS_KEY);
  return sanitizeMemorySettings(data[STORAGE_SETTINGS_KEY]);
}

async function saveMemorySettings(partial) {
  const current = await getMemorySettings();
  const next = sanitizeMemorySettings({ ...current, ...partial });
  if (hasStorageLocal()) {
    await chrome.storage.local.set({ [STORAGE_SETTINGS_KEY]: next });
  }
  return next;
}

async function loadMemoryControls() {
  const settings = await getMemorySettings();
  autoSleepToggle.checked = Boolean(settings.enabled);
  timeoutSelect.value = String(settings.timeoutMinutes);
  timeoutSelect.disabled = !settings.enabled;
}

async function refreshStats() {
  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const dupes = findDuplicateTabIds(tabs);
    const sleepingCount = tabs.filter((t) => t.discarded).length;
    statsEl.textContent = `${tabs.length} tabs • ${sleepingCount} sleeping • ${dupes.length} dupes`;
  } catch {
    statsEl.textContent = "Ready";
  }
}

async function organizeTabs() {
  setButtonsDisabled(true);
  setStatus("Organizing tabs…");

  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const groupableTabs = tabs.filter((tab) => !tab.pinned && tab.id !== undefined);

    if (groupableTabs.length === 0) {
      setStatus("No unpinned tabs to organize.");
      return;
    }

    const windowId = groupableTabs[0].windowId;
    const existingGroups = await chrome.tabGroups.query({ windowId });
    const existingByTitle = new Map();
    for (const group of existingGroups) {
      if (group.title && !existingByTitle.has(group.title)) {
        existingByTitle.set(group.title, group);
      }
    }

    const buckets = new Map();
    for (const tab of groupableTabs) {
      const { name, color } = categorizeTab(tab);
      if (!buckets.has(name)) {
        buckets.set(name, { color, tabIds: [] });
      }
      buckets.get(name).tabIds.push(tab.id);
    }

    let groupCount = 0;
    for (const [name, { color, tabIds }] of buckets.entries()) {
      const existing = existingByTitle.get(name);
      if (existing) {
        await chrome.tabs.group({ groupId: existing.id, tabIds });
        await chrome.tabGroups.update(existing.id, { title: name, color });
      } else {
        const groupId = await chrome.tabs.group({ createProperties: { windowId }, tabIds });
        await chrome.tabGroups.update(groupId, { title: name, color });
      }
      groupCount += 1;
    }

    const tabWord = groupableTabs.length === 1 ? "tab" : "tabs";
    const groupWord = groupCount === 1 ? "group" : "groups";
    setStatus(`Organized ${groupableTabs.length} ${tabWord} into ${groupCount} ${groupWord}.`, "success");
    await refreshStats();
  } catch (err) {
    setStatus(`Error: ${err.message || "Could not organize tabs."}`, "error");
  } finally {
    setButtonsDisabled(false);
  }
}

async function closeDuplicateTabs() {
  setButtonsDisabled(true);
  setStatus("Checking for duplicates…");

  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const duplicateIds = findDuplicateTabIds(tabs);

    if (duplicateIds.length === 0) {
      setStatus("No duplicate tabs found.", "success");
      return;
    }

    await chrome.tabs.remove(duplicateIds);
    const word = duplicateIds.length === 1 ? "tab" : "tabs";
    setStatus(`Closed ${duplicateIds.length} duplicate ${word}.`, "success");
    await refreshStats();
  } catch (err) {
    setStatus(`Error: ${err.message || "Could not close duplicates."}`, "error");
  } finally {
    setButtonsDisabled(false);
  }
}

async function sleepInactiveTabs() {
  setButtonsDisabled(true);
  setStatus("Sleeping inactive tabs…");

  try {
    const [tabs, settings] = await Promise.all([
      chrome.tabs.query({ currentWindow: true }),
      getMemorySettings()
    ]);

    const sleptCount = await discardTabs(tabs, settings);

    if (sleptCount === 0) {
      setStatus("All eligible background tabs are already sleeping.", "success");
    } else {
      const word = sleptCount === 1 ? "tab" : "tabs";
      setStatus(`Put ${sleptCount} inactive ${word} to sleep to free RAM.`, "success");
    }
    await refreshStats();
  } catch (err) {
    setStatus(`Error: ${err.message || "Could not sleep tabs."}`, "error");
  } finally {
    setButtonsDisabled(false);
  }
}

autoSleepToggle.addEventListener("change", async () => {
  if (!hasStorageLocal()) {
    autoSleepToggle.checked = false;
    setStatus("Reload extension in edge://extensions to enable Auto-Sleep.", "error");
    return;
  }
  const enabled = autoSleepToggle.checked;
  timeoutSelect.disabled = !enabled;
  await saveMemorySettings({ enabled });
  if (enabled) {
    chrome.runtime.sendMessage({ type: "RUN_AUTO_SLEEP_NOW" }).catch(() => {});
    setStatus(`Auto-sleep enabled (${timeoutSelect.value} min idle).`, "success");
  } else {
    setStatus("Auto-sleep disabled.");
  }
});

timeoutSelect.addEventListener("change", async () => {
  if (!hasStorageLocal()) {
    setStatus("Reload extension in edge://extensions to update Auto-Sleep.", "error");
    return;
  }
  const settings = await saveMemorySettings({ timeoutMinutes: Number(timeoutSelect.value) });
  timeoutSelect.value = String(settings.timeoutMinutes);
  if (autoSleepToggle.checked) {
    chrome.runtime.sendMessage({ type: "RUN_AUTO_SLEEP_NOW" }).catch(() => {});
    setStatus(`Auto-sleep updated to ${settings.timeoutMinutes} min idle.`, "success");
  }
});

organizeBtn.addEventListener("click", organizeTabs);
dedupeBtn.addEventListener("click", closeDuplicateTabs);
sleepBtn.addEventListener("click", sleepInactiveTabs);

document.addEventListener("DOMContentLoaded", async () => {
  await Promise.all([loadMemoryControls(), refreshStats()]);
});
