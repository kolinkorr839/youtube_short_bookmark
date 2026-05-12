let hoveredAnchor = null;

document.addEventListener("mouseover", (e) => {
  const anchor = e.target.closest("a");
  if (anchor && anchor.href && anchor.href.startsWith("http")) {
    hoveredAnchor = anchor;
  }
});

document.addEventListener("mouseout", (e) => {
  const anchor = e.target.closest("a");
  if (anchor && hoveredAnchor && anchor.href === hoveredAnchor.href) {
    hoveredAnchor = null;
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "get-hovered-bookmark" && hoveredAnchor) {
    sendResponse({ url: hoveredAnchor.href });
  } else {
    sendResponse({});
  }
});
