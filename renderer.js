const webview = document.getElementById('webview');
const backBtn = document.getElementById('back');
const forwardBtn = document.getElementById('forward');
const reloadBtn = document.getElementById('reload');
const siteSelect = document.getElementById('siteSelect');
const urlDisplay = document.getElementById('urlDisplay');

backBtn.addEventListener('click', () => {
  if (webview.canGoBack()) webview.goBack();
});

forwardBtn.addEventListener('click', () => {
  if (webview.canGoForward()) webview.goForward();
});

reloadBtn.addEventListener('click', () => {
  webview.reload();
});

siteSelect.addEventListener('change', () => {
  webview.src = siteSelect.value;
});

webview.addEventListener('did-navigate', (e) => {
  urlDisplay.textContent = e.url;
});