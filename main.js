const { app, BrowserWindow } = require('electron');
const path = require('path');
const { fork } = require('child_process');

let serverProcess;

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'), // We'll create this if needed, for now it's a placeholder
      nodeIntegration: false, // Keep false for security
      contextIsolation: true, // Keep true for security
    },
  });

  // Load the frontend (your public/index.html)
  win.loadFile(path.join(__dirname, 'public', 'index.html'));

  // Open the DevTools.
  // win.webContents.openDevTools();
}

function startServer() {
  // Start your Node.js server.js as a child process
  serverProcess = fork(path.join(__dirname, 'server.js'));

  serverProcess.on('message', (message) => {
    console.log('Message from server:', message);
  });

  serverProcess.on('error', (err) => {
    console.error('Server process error:', err);
  });

  serverProcess.on('exit', (code, signal) => {
    console.log(`Server process exited with code ${code} and signal ${signal}`);
  });
}

app.whenReady().then(() => {
  startServer(); // Start the backend server
  createWindow(); // Create the Electron window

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

app.on('will-quit', () => {
  // Ensure the server process is killed when the app quits
  if (serverProcess && !serverProcess.killed) {
    serverProcess.kill();
  }
});
