const { ipcRenderer } = require('electron');
let scale = Number(process.argv.find(arg => arg.startsWith('--bingo-ui-scale='))?.split('=')[1] || 1);
const apply = () => document.documentElement?.style.setProperty('--ui-scale', String(Math.max(0.25, Math.min(1, scale))));
if (document.documentElement) apply();
else {
  const observer = new MutationObserver(() => { if (document.documentElement) { apply(); observer.disconnect(); } });
  observer.observe(document, { childList: true, subtree: true });
}
ipcRenderer.on('ui:layout', (_event, layout) => { scale = Number(layout.scale) || 1; apply(); });
