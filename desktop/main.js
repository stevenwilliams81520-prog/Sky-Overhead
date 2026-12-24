// Sky Overhead for Mac (and Windows): a window showing the same page as the iPhone app.
const { app, BrowserWindow, ipcMain, shell, session, net } = require('electron');
const path = require('path');

const UA = 'SkyOverhead/1.0 (' + (process.platform === 'darwin' ? 'Mac' : 'Windows') + ' app)';

// Fetches for the page (see preload.js). Runs here, outside the page, so other sites can be read.
ipcMain.handle('sky-http', async (e, { url, binary, headers, form }) => {
  if (!/^https:\/\//i.test(url)) throw new Error('Only https addresses are allowed');
  const h = Object.assign({}, headers, { 'User-Agent': UA });
  const opts = { headers: h, signal: AbortSignal.timeout(60000) };
  if (form) { opts.method = 'POST'; opts.body = new URLSearchParams(form).toString(); h['Content-Type'] = 'application/x-www-form-urlencoded'; }
  const r = await net.fetch(url, opts);   // Chromium's networking: uses the Mac's own proxy and certificate settings
  const out = {};
  r.headers.forEach((v, k) => { out[k.toLowerCase()] = v; });
  return binary ? { status: r.status, bytes: new Uint8Array(await r.arrayBuffer()), headers: out }
                : { status: r.status, text: await r.text(), headers: out };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 640, height: 1000, minWidth: 380, minHeight: 600,
    backgroundColor: '#0C1726', title: 'Sky Overhead', show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.once('ready-to-show', () => win.show());
  // links (iNaturalist, NRW flood maps, Wikipedia…) open in your normal browser
  win.webContents.setWindowOpenHandler(({ url }) => { if (/^https?:/i.test(url)) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('file:')) { e.preventDefault(); shell.openExternal(url); } });
  win.loadFile(path.join(__dirname, 'www', 'index.html'));
  if (process.env.SKY_SHOT) {   // for testing: save a picture of the window, then quit
    win.webContents.once('did-finish-load', () => setTimeout(async () => {
      const info = await win.webContents.executeJavaScript(
        "JSON.stringify({desktop: document.documentElement.className, http: typeof SKY_HTTP, sky: getComputedStyle(document.getElementById('skyBtn')).display})");
      console.log('PAGE', info);
      try { const r = await win.webContents.executeJavaScript("SKY_HTTP('https://api.open-meteo.com/v1/forecast?latitude=53&longitude=-3&hourly=cloud_cover&forecast_hours=1').then(r => 'status ' + r.status, e => 'error ' + e.message)"); console.log('HTTP', r); } catch (e) { console.log('HTTP threw', e.message); }
      require('fs').writeFileSync(process.env.SKY_SHOT, (await win.webContents.capturePage()).toPNG());
      app.quit();
    }, 5000));
  }
}

app.whenReady().then(() => {
  // allow your location (macOS asks you the first time); nothing else
  session.defaultSession.setPermissionRequestHandler((wc, permission, cb) => cb(permission === 'geolocation'));
  session.defaultSession.setPermissionCheckHandler((wc, permission) => permission === 'geolocation');
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
