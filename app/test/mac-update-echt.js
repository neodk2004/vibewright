// Update in der App (#53) auf einem echten Mac: prüft Herkunft, lehnt eine gefälschte App ab, tauscht aus und startet neu.
// Aufruf (läuft im Workflow build-mac.yml): node test/mac-update-echt.js <Vibewright.app> <Vibewright-….zip>
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync: sh } = require('child_process');
const m = require('../mac-update');
const { version } = require('../package.json');
const [app, zip] = process.argv.slice(2).map((p) => path.resolve(p));
const warte = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const d = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'kph-echt-')));
  const ziel = path.join(d, 'Vibewright.app'), programm = path.join(ziel, 'Contents', 'MacOS', 'Vibewright');
  const reste = () => fs.readdirSync(d).filter((f) => f.startsWith('.vibewright-update-'));
  sh('ditto', [app, ziel]);
  fs.writeFileSync(path.join(ziel, 'alt'), ''); // daran ist die alte App zu erkennen
  process.execPath = programm; // das Modul hält sich für die installierte App
  let datei;
  global.fetch = async () => new Response(fs.readFileSync(datei));
  const laden = (f, v = version) => { datei = f; return m.laden({ url: 'x', version: v, sha: crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex') }); };

  // Fälschung: gleiche App, aber nicht mit unserer Entwickler-ID signiert
  const f = path.join(d, 'f', 'Vibewright.app'), fz = path.join(d, 'f.zip');
  sh('ditto', [app, f]);
  sh('codesign', ['--force', '--deep', '--sign', '-', f], { stdio: 'ignore' });
  sh('ditto', ['-ck', '--keepParent', f, fz]);
  await assert.rejects(laden(fz), /Signatur/);
  await assert.rejects(laden(zip, '0.0.1'), /andere Version/);
  assert.deepStrictEqual(reste(), [], 'abgelehnte Updates müssen wieder weg sein');
  assert.ok(fs.existsSync(path.join(ziel, 'alt')));

  const u = await laden(zip);
  m.tauschen(u);
  assert.ok(!fs.existsSync(path.join(ziel, 'alt')) && fs.existsSync(programm), 'neue App liegt am Platz der alten');
  // Neustart: wartet auf das Ende eines Stellvertreters für die laufende App
  const alt = require('child_process').spawn('/bin/sleep', ['2']);
  Object.defineProperty(process, 'pid', { value: alt.pid });
  m.neustartPlanen(u);
  const laeuft = () => { try { return sh('pgrep', ['-f', programm]).toString().trim().split('\n'); } catch { return []; } };
  await warte(800);
  assert.deepStrictEqual(laeuft(), [], 'neue App startet erst, wenn die alte beendet ist');
  let pids = [];
  for (let i = 0; i < 60 && !(pids.length && !reste().length); i++) { await warte(1000); pids = laeuft(); }
  assert.ok(pids.length, 'neue App läuft');
  assert.deepStrictEqual(reste(), [], 'alte App ist aufgeräumt');
  try { sh('pkill', ['-f', programm]); } catch {}
  console.log('mac-update-echt ok');
  process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
