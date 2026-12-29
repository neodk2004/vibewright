const { contextBridge, ipcRenderer, webUtils } = require('electron');
const kanaele = ['start', 'ablage', 'obsidian-installieren', 'projekte', 'neu', 'laden', 'weiter', 'oeffnen', 'unterlage', 'ordner',
  'aktualisieren', 'abhaken', 'phase-verschieben', 'schritt-weiter', 'claude-starten', 'link', 'sitzung', 'sitzung-beenden', 'idee', 'idee-aendern', 'einstellungen', 'einstellung', 'git-identitaet', 'claude-anmelden', 'archivieren', 'loeschen', 'programmordner', 'update', 'update-laden', 'update-abbrechen', 'update-sichern', 'update-stand', 'update-neustart', 'fortsetzen', 'fehler-melden', 'claude-sitzungen', 'ordner-importieren', 'limits', 'forge', 'forge-speichern', 'forge-repos', 'forge-klonen', 'regeln', 'regeln-speichern', 'projekt-regeln', 'projekt-regeln-speichern', 'agenten', 'agent-speichern', 'agent-loeschen', 'pflege-pruefen', 'pflege-melden', 'pflege-uebernehmen', 'pflege-ignorieren', 'verbrauch', 'stats'];
const ereignisse = ['pty-daten', 'pty-ende', 'punkte-geaendert', 'nachlesen']; // Main → Oberfläche
const senden = ['pty-eingabe', 'pty-groesse'];                    // Oberfläche → Main (ohne Antwort, schnell)
contextBridge.exposeInMainWorld('api', {
  ...Object.fromEntries(kanaele.map((k) => [k, (...a) => ipcRenderer.invoke(k, ...a)])),
  on: (k, cb) => ereignisse.includes(k) && ipcRenderer.on(k, (_e, ...a) => cb(...a)),
  senden: (k, ...a) => senden.includes(k) && ipcRenderer.send(k, ...a),
  plattform: process.platform,
  dateiPfad: (f) => webUtils.getPathForFile(f), // für Drag & Drop ins Terminal
});
