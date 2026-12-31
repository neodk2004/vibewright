// Zwei Claude-Sitzungen gleichzeitig – mit einem Dummy statt echtem Claude (kostet kein Limit).
// Aufruf: npx electron test/parallel.js <Ordner mit fertigem Projekt aus test/e2e.js>
// Beispiel: npx electron test/parallel.js "%TEMP%\kph-xxxx\lokal\Test – Vogelhaus"
// Läuft auch am Ende von test/e2e.js (npm test) mit dem dort erzeugten Projekt.
const fs = require('fs');
const path = require('path');
const os = require('os');
const vorlage = process.argv.find((a) => fs.existsSync(path.join(a, 'projekthelper-state.json')));
if (!vorlage) { console.error('Pfad zu einem fertigen Projekt fehlt (siehe Kopf der Datei).'); process.exit(1); }

// Ablage mit zwei Kopien der Vorlage: „A“ und „B“, jeweils mit eigenem Code-Ordner
const basis = fs.mkdtempSync(path.join(os.tmpdir(), 'kph-parallel-'));
const ablage = path.join(basis, 'lokal');
const alt = JSON.parse(fs.readFileSync(path.join(vorlage, 'projekthelper-state.json'), 'utf8')).name;
for (const n of ['A', 'B']) {
  const d = path.join(ablage, n);
  fs.cpSync(vorlage, d, { recursive: true });
  for (const f of fs.readdirSync(d)) if (f.startsWith(alt)) fs.renameSync(path.join(d, f), path.join(d, n + f.slice(alt.length)));
  const st = JSON.parse(fs.readFileSync(path.join(d, 'projekthelper-state.json'), 'utf8'));
  Object.assign(st, { name: n, repo: path.join(basis, `code-${n}`), ideenWarten: [] });
  fs.mkdirSync(st.repo);
  fs.writeFileSync(path.join(d, 'projekthelper-state.json'), JSON.stringify(st), 'utf8');
}
process.env.KPH_USERDATA = path.join(basis, 'daten');
fs.mkdirSync(process.env.KPH_USERDATA);
fs.writeFileSync(path.join(process.env.KPH_USERDATA, 'einstellungen.json'), JSON.stringify({ modus: 'lokal', ablage, sprache: 'de', forge: { typ: 'gitea', server: 'https://gitea.a.example/', nutzer: 'x', token: 'eA==' } }));

// Dummy-Claude: gibt seinen Ordner aus, läuft 40 s, beendet sich dann selbst. A „arbeitet“ (gibt laufend etwas aus), B ist ruhig.
// Kommt der Übergabe-Auftrag samt Enter an, schreibt er die genannte Datei (#53).
const core = require('../core');
const node = require('child_process').execFileSync(process.platform === 'win32' ? 'where.exe' : 'which', ['node']).toString().split(/\r?\n/)[0].trim();
let modus = ''; // „ohne“: Claude Code fehlt, „kaputt“: Programm lässt sich nicht starten (die Oberfläche schaltet per „MODUS …“ um)
const uebergabeLiegt = {};
const uebergabeA = (zusatz) => core.uebergabeDatei({ ablage }, core.laden({ ablage }, 'A'), zusatz);
core.sitzungsName = async (name) => ['--name', name]; // Versionsabfrage: siehe claude-finden.js
core.claudeBefehl = () => (modus === 'ohne' ? null : modus === 'kaputt' ? { datei: path.join(basis, 'gibt-es-nicht.exe'), vorne: [] } : { datei: node, vorne: ['-e', `const o = require("path").basename(process.cwd()); console.log("dummy:" + o + " name:" + process.argv[process.argv.indexOf("--name") + 1]); console.log(process.argv.at(-1));
  if (o === "code-A") setInterval(() => process.stdout.write("."), 300);
  let e = ""; process.stdin.setRawMode?.(true); process.stdin.on("data", (d) => { e += d; const m = /"([^"]+[.]md)"[^]*\\r/.exec(e); if (m) { e = ""; require("fs").writeFileSync(m[1], "Stand " + o); } });
  setTimeout(() => process.exit(), 40000)`, '--'] }); // „--“: die App hängt --model an, das gilt sonst als Node-Option

// Update ohne Netz und ohne Mac: erfundenes Release, Laden und Austauschen nur mitschreiben
const macUpdate = require('../mac-update');
const zipName = `Vibewright-99.0.0-mac-${process.arch}.zip`, basisUrl = 'https://github.com/neodk2004/vibewright/releases';
const echtesFetch = global.fetch;
global.fetch = async (u, o) => (String(u).endsWith('/vibewright/releases/latest') ? { ok: true, json: async () => ({ tag_name: 'v99.0.0', html_url: `${basisUrl}/tag/v99.0.0`,
  assets: [{ name: zipName, digest: 'sha256:' + 'a'.repeat(64), browser_download_url: `${basisUrl}/download/v99.0.0/${zipName}` }] }) } : echtesFetch(u, o));
const updateSchritte = [];
Object.assign(macUpdate, { moeglich: () => true, verwerfen: () => {}, laden: async (z) => { updateSchritte.push('laden ' + z.version); return { ordner: basis }; },
  tauschen: () => updateSchritte.push('tauschen'), neustartPlanen: () => updateSchritte.push('neustart') });

process.env.SCREENSHOT = path.join(basis, 'parallel.png');
process.env.SCREENSHOT_DELAY = '2000';
// In der Oberfläche: A und B starten, prüfen, dass jede Ausgabe im eigenen Terminal landet, dann A beenden
process.env.SCREENSHOT_JS = `(async () => {
  const warte = (ms) => new Promise((r) => setTimeout(r, ms));
  const text = (n) => { const b = terms.get(n)?.term.buffer.active; let s = ''; for (let i = 0; b && i < b.length; i++) s += b.getLine(i).translateToString(true); return s; };
  for (const n of ['A', 'B']) await claudeStarten(await api.laden(n));
  await warte(1500);
  const r = { liste: await api.sitzung(), laeuft: [...laeuft], a: text('A'), b: text('B') };
  // Warte-Hinweis: Ausgabe steht still → Karte zeigt „wartet auf dich“; eine Taste setzt ihn zurück
  const karte = (n) => $('#liste button[data-name="' + n + '"]');
  // nachfragen statt fest warten: beim Kaltstart kommen Ausgabe und 400-ms-Takt später (höchstens 5 s)
  for (let t = 0; t < 50 && !(wartet('B') && karte('B').classList.contains('wartet')); t++) await warte(100);
  r.wartetB = wartet('B') && karte('B').classList.contains('wartet') && karte('B').textContent.includes('wartet auf dich');
  terms.get('B').term.input('x');
  r.nachEingabe = wartet('B');
  // Klick auf ein Projekt mit laufender Sitzung öffnet gleich das Terminal
  zeige(await api.laden('B'));
  karte('A').click();
  await warte(400);
  r.klickTerminal = aktuell.name === 'A' && !!$('#term-ziel .term');
  // Update (#53): A arbeitet und sichert von selbst, B wartet und bekommt den Text erst nach Klick; dann Neustart ohne weiteren Klick
  const knopf = (t) => [...document.querySelectorAll('#update-seite button')].find((b) => b.textContent === t);
  const bis = async (f) => { for (let t = 0; t < 100 && !f(); t++) await warte(100); return !!f(); };
  await bis(() => $('.update-hinweis'));
  letzteEingabe.delete('B');
  $('.update-hinweis').click();
  r.updateFrage = $('#update-seite').textContent.includes('läuft noch Claude');
  knopf('Sichern und neu starten').click();
  r.updateA = await bis(() => updateLauf?.stand.find((s) => s.name === 'A')?.stand === 'gesichert');
  r.updateB = updateLauf.stand.find((s) => s.name === 'B').stand; // muss noch offen sein
  r.zuFrueh = (await api['update-neustart'](false)).fehler || '';
  knopf('Stand sichern').click();
  r.updateFertig = await bis(() => updateLauf.schritt === 'neustart');
  await warte(500);
  updateLauf = null;
  // Scheitert der nächste Start, muss die Übergabe ungelesen liegen bleiben
  await api['sitzung-beenden']('A');
  for (const m of ['ohne', 'kaputt']) {
    console.log('MODUS ' + m); await warte(200);
    r[m] = (await api['claude-starten']('A')).fehler || '';
    await warte(1000);
  }
  console.log('MODUS '); await warte(200);
  // Nach dem Neustart: beide Projekte werden angeboten; erst der Klick startet sie, und A bekommt seine Übergabe direkt genannt
  await api['sitzung-beenden']('B');
  await bis(() => !laeuft.size);
  r.angebot = await fortsetzenSeite() && $('#fortsetzen-seite').textContent;
  r.vorKlick = (await api.sitzung()).length;
  [...document.querySelectorAll('button')].find((b) => b.textContent === '2 Projekte fortsetzen').click();
  await bis(() => laeuft.size === 2 && !$('#fortsetzen-seite') && text('A').includes('gelesen'));
  r.fortA = text('A'); r.nochmal = await fortsetzenSeite();
  await api['sitzung-beenden']('A');
  await warte(800);
  r.nachEnde = await api.sitzung();
  r.laeuftNachEnde = [...laeuft];
  // Git-Konto (#59): Hinweis, sobald das gespeicherte Token beim Speichern wegfiele – andere Adresse, anderer Port, anderer Dienst
  await forgeEinstellungen(() => {});
  const token = (server, typ = 'gitea') => { $('.seg button[data-t=' + typ + ']').click(); $('#f-server').value = server; $('#f-server').dispatchEvent(new Event('input'));
    return ($('#f-weg').hidden ? 'bleibt' : $('#f-weg').textContent.includes('https://gitea.a.example ') ? 'weg' : '?') + ($('#f-token').placeholder.includes('leer lassen') ? '+' : '-'); };
  r.token = [token('https://gitea.a.example'), token('https://gitea.b.example'), token('https://gitea.a.example:3000'), token('https://gitea.a.example', 'github'), token('https://gitea.a.example/')].join();
  // Löschen bei laufender Sitzung gibt das Terminal frei, und Nachzügler-Ausgabe legt kein neues an
  loeschenFragen(await api.laden('B'));
  [...document.querySelectorAll('button')].find((b) => b.textContent === 'Endgültig löschen').click();
  await warte(800);
  r.terminalB = terms.has('B') || laeuft.has('B');
  console.log('PARALLEL ' + JSON.stringify(r));
})()`;
const { app } = require('electron');
const beenden = app.quit.bind(app);
app.quit = () => (updateSchritte.at(-1) === 'neustart' ? updateSchritte.push('quit') : beenden()); // Neustart nach dem Update nur mitschreiben
app.getAppPath = () => path.join(__dirname, '..'); // index.html liegt eine Ebene höher
app.on('web-contents-created', (_e, wc) => wc.setBackgroundThrottling(false)); // verdecktes Testfenster: Timer nicht drosseln (sonst steht der Test bis zu Minuten)
app.on('web-contents-created', (_e, wc) => wc.on('console-message', ({ message: msg }) => {
  if (msg.startsWith('MODUS ')) { uebergabeLiegt[modus] = fs.existsSync(uebergabeA()); modus = msg.slice(6); return; }
  if (!msg.startsWith('PARALLEL ')) return;
  const r = JSON.parse(msg.slice(9));
  // Die nächste Sitzung liest die Übergabe genau einmal
  const claudeMd = () => { core.claudeVorbereiten({ ablage }, 'A'); return fs.readFileSync(path.join(basis, 'code-A', 'CLAUDE.md'), 'utf8'); };
  let uebergabe = ''; try { uebergabe = fs.readFileSync(uebergabeA(' (gelesen)'), 'utf8'); } catch {}
  r.einmal = fs.readFileSync(path.join(basis, 'code-A', 'CLAUDE.md'), 'utf8').includes('(gelesen).md') && !claudeMd().includes('(gelesen).md');
  const ok = r.liste.sort().join() === 'A,B' && r.laeuft.sort().join() === 'A,B'
    && r.a.includes('dummy:code-A name:A') && !r.a.includes('code-B') && r.b.includes('dummy:code-B name:B') && !r.b.includes('code-A')
    && r.nachEnde.join() === 'B' && r.laeuftNachEnde.join() === 'B'
    && r.updateFrage && r.updateA && r.updateB === 'offen' && r.zuFrueh.includes('noch nicht alle') && r.updateFertig
    && updateSchritte.join() === 'laden 99.0.0,tauschen,neustart,quit'
    && r.ohne.includes('nicht gefunden') && uebergabeLiegt.ohne && uebergabeLiegt.kaputt
    && r.angebot.includes('A') && r.angebot.includes('B') && r.vorKlick === 0 && /Lies zuerst die .bergabe/.test(r.fortA) && r.nochmal === false
    && uebergabe === 'Stand code-A' && r.einmal
    && r.token === 'bleibt+,weg-,weg-,weg-,bleibt+'
    && r.wartetB && !r.nachEingabe && r.klickTerminal && !r.terminalB;
  console.log(ok ? 'parallel ok' : `parallel FEHLER: ${JSON.stringify(r)} ${updateSchritte}`);
  process.exitCode = ok ? 0 : 1;
}));
require('../main.js');
