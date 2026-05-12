chrome.commands.onCommand.addListener(async (command) => {
  if (command !== "save_short_bookmark") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id || !tab.url?.startsWith("http")) return;

  chrome.tabs.sendMessage(
    tab.id,
    { action: "get-hovered-bookmark" },
    (response) => {
      if (chrome.runtime.lastError) {
        console.log("Error:", chrome.runtime.lastError.message);
        return;
      }
      if (response && response.url) {
        const shortName = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        chrome.bookmarks.create({
          parentId: "1",
          title: shortName,
          url: response.url
        });
      }
    }
  );
});
