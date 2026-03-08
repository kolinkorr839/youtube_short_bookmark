chrome.commands.onCommand.addListener(async (command) => {

  if (command !== "save_short_bookmark") return;

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.url.includes("youtube.com/watch")) return;

  // First letter of the title
  let title = tab.title.replace("- YouTube", "").trim();
  let shortName = title.charAt(0).toUpperCase();

  // Attempt to create bookmark in Bookmarks Bar (ID "1")
  chrome.bookmarks.create({
    parentId: "1",
    title: shortName,
    url: tab.url
  });
});
