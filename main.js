const { app, BrowserWindow, nativeTheme, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 150,
    height: 150,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    },
    resizable: false,
    alwaysOnTop: true,
    frame: false,
    minimizable: false,
    maximizable: false,
    transparent: true,
    opacity: 0.75
  });

  win.setMenuBarVisibility(false);
  win.loadFile('index.html');
  
  // システムテーマの変更を監視
  win.webContents.on('did-finish-load', () => {
    win.webContents.send('theme-updated', nativeTheme.shouldUseDarkColors);
  });
  
  nativeTheme.on('updated', () => {
    win.webContents.send('theme-updated', nativeTheme.shouldUseDarkColors);
  });
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});