chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "save_short_bookmark") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.url.includes("youtube.com")) return;

  // Ask content script to bookmark the hovered video
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => {
      chrome.runtime.sendMessage({ action: "bookmark-hovered" });
    }
  });
});
