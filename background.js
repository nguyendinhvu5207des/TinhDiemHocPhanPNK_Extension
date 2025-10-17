chrome.action.onClicked.addListener((tab) => {
  // Open the extension's index.html as a new tab (extension 'website' mode)
  const url = chrome.runtime.getURL('index.html');
  chrome.tabs.create({ url });
});
