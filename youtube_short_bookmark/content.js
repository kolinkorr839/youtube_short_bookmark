let hoveredVideoAnchor = null;

// Track hovered video links
document.addEventListener("mouseover", (e) => {
  const anchor = e.target.closest("a#video-title");
  if (anchor && anchor.href.includes("watch")) {
    hoveredVideoAnchor = anchor;
  }
});

document.addEventListener("mouseout", (e) => {
  const anchor = e.target.closest("a#video-title");
  if (anchor && hoveredVideoAnchor && anchor.href === hoveredVideoAnchor.href) {
    hoveredVideoAnchor = null;
  }
});

// Listen for Command+Shift+D (Mac) or Ctrl+Shift+D (Windows)
document.addEventListener("keydown", (e) => {
  const isMac = navigator.platform.toUpperCase().includes("MAC");
  if (
    hoveredVideoAnchor &&
    e.key.toUpperCase() === "D" &&
    ((isMac && e.metaKey && e.shiftKey) || (!isMac && e.ctrlKey && e.shiftKey))
  ) {
    e.preventDefault(); // stop browser default behavior

    const videoUrl = hoveredVideoAnchor.href;
    const title = hoveredVideoAnchor.textContent.trim();
    const shortName = title.charAt(0).toUpperCase();

    // Create the bookmark directly
    chrome.bookmarks.create({
      parentId: "1", // Bookmarks Bar
      title: shortName,
      url: videoUrl
    });
  }
});
