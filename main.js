const { app, BrowserWindow, ipcMain } = require('electron');
const contextMenu = require('electron-context-menu');
const path = require('path');
const fs = require('fs');

const userAgentOverride = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

function createWindow () {
  const win = new BrowserWindow({
    width: 1834,
    height: 907,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      webviewTag: true,
      partition: 'persist:fabula',
      preload: path.join(__dirname, 'preload.js')
    }
  });

  win.webContents.setUserAgent(userAgentOverride);
  win.loadFile('index.html');

  ipcMain.on('take-screenshot', async () => {
    const image = await win.capturePage();
    const screenshotDir = path.join(app.getPath('userData'), 'screenshots');
    if (!fs.existsSync(screenshotDir)) fs.mkdirSync(screenshotDir);

    const now = new Date();
    const yy = String(now.getFullYear()).slice(2);
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const ss = String(now.getSeconds()).padStart(2, '0');

    const timestamp = `${yy}${mm}${dd}${hh}${min}${ss}`;
    const filename = `fabula_screenshot_${timestamp}.png`;
    const filepath = path.join(screenshotDir, filename);
    fs.writeFileSync(filepath, image.toPNG());

    win.webContents.send('screenshot-saved', filename);
  });
}

app.whenReady().then(() => {
  contextMenu({
    showSaveImageAs: true,
    showCopyImage: true,
    showCopyImageAddress: true,
    showInspectElement: true,
    showSearchWithGoogle: true,
    prepend: (defaultActions, params, browserWindow) => [
      {
        label: 'カスタムメニュー例（不要なら削除可）',
        visible: false,
      }
    ]
  });

  createWindow();

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});