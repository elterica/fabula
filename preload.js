const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  takeScreenshot: () => ipcRenderer.send('take-screenshot'),
  onScreenshotSaved: (callback) => ipcRenderer.on('screenshot-saved', callback)
});