chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL('studio.html');
  const open = await chrome.runtime.getContexts({ contextTypes: ['TAB'], documentUrls: [url] });
  if (open.length) {
    await chrome.tabs.update(open[0].tabId, { active: true });
    await chrome.windows.update(open[0].windowId, { focused: true });
  } else chrome.tabs.create({ url });
});
