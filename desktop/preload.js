// Gives the page a way to fetch data from other websites through the app (a normal web page
// isn't allowed to read most of them), and tells it it's running as a desktop app.
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('SKY_HTTP', (url, binary, headers, form) =>
  ipcRenderer.invoke('sky-http', { url, binary: !!binary, headers: headers || {}, form: form || null }));
contextBridge.exposeInMainWorld('SKY_DESKTOP', true);
