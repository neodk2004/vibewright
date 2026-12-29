// Update in der App (#53), Teile ohne macOS: Release-Datei wählen, Prüfsumme, Austausch mit Zurückrollen, Übergabe-Datei.
// Aufruf: node test/mac-update.js (Signaturprüfung und Neustart brauchen einen echten Mac)
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const http = require('http');
const crypto = require('crypto');
const m = require('../mac-update');
const core = require('../core');

(async () => {
  const d = fs.mkdtempSync(path.join(os.tmpdir(), 'kph-update-'));
  const name = 'Vibewright-1.2.3-mac-arm64.zip', url = `https://github.com/neodk2004/vibewright/releases/download/v1.2.3/${name}`, digest = 'sha256:' + 'a'.repeat(64);
  assert.deepStrictEqual(m.datei([{ name, digest, browser_download_url: url }], '1.2.3', 'arm64'), { url, sha: 'a'.repeat(64) });
  assert.strictEqual(m.datei([{ name, browser_download_url: url }], '1.2.3', 'arm64'), null, 'ohne Prüfsumme nie laden');
  assert.strictEqual(m.datei([{ name, digest, browser_download_url: 'https://example.com/' + name }], '1.2.3', 'arm64'), null, 'fremde Adresse nie laden');
  assert.strictEqual(m.datei([{ name, digest, browser_download_url: url }], '1.2.3', 'x64'), null);
  assert.strictEqual(m.datei(undefined, '1.2.3', 'x64'), null);

  const inhalt = crypto.randomBytes(300000);
  const srv = http.createServer((q, r) => { r.statusCode = q.url === '/ok' ? 200 : 404; r.end(inhalt); }).listen(0, '127.0.0.1');
  await new Promise((r) => srv.once('listening', r));
  const u = `http://127.0.0.1:${srv.address().port}`, z = path.join(d, 'x.zip'), sha = crypto.createHash('sha256').update(inhalt).digest('hex');
  await m.holen(u + '/ok', z, sha);
  assert.ok(fs.readFileSync(z).equals(inhalt));
  await assert.rejects(m.holen(u + '/ok', z, 'b'.repeat(64)), /beschädigt oder verändert/);
  await assert.rejects(m.holen(u + '/weg', z, sha), /Fehler 404/);
  srv.close(); srv.closeAllConnections();

  const ziel = path.join(d, 'Vibewright.app'), ordner = path.join(d, 'neu'), neu = path.join(ordner, 'Vibewright.app');
  for (const [p, t] of [[ziel, 'alt'], [neu, 'neu']]) { fs.mkdirSync(p, { recursive: true }); fs.writeFileSync(path.join(p, 'v'), t); }
  const v = () => fs.readFileSync(path.join(ziel, 'v'), 'utf8');
  assert.throws(() => m.tauschen({ ordner, neu: path.join(ordner, 'fehlt') }, ziel));
  assert.strictEqual(v(), 'alt', 'nach einem Fehler muss die alte App wieder da sein');
  m.tauschen({ ordner, neu }, ziel);
  assert.strictEqual(v(), 'neu');

  // Übergabe: zählt nur frisch und nicht leer; die nächste Sitzung bekommt sie genau einmal
  for (const [sprache, teil] of [['de', 'Übergabe'], ['en', 'Handoff']]) {
    const info = { ablage: d }, st = { name: `P-${sprache}`, sprache };
    fs.mkdirSync(path.join(d, st.name));
    fs.writeFileSync(path.join(d, st.name, 'projekthelper-state.json'), JSON.stringify(st));
    const f = core.uebergabeDatei(info, st), seit = Date.now() - 10000;
    assert.ok(f.endsWith(`${teil}.md`));
    assert.ok(core.uebergabeAuftrag(info, st.name).includes(`"${f.replace(/\\/g, '/')}"`));
    assert.strictEqual(core.uebergabeAuftrag(info, st.name).match(/## /g).length, 4, 'vier feste Abschnitte');
    assert.ok(core.startAuftrag(st, 'C:/x y/U.md').includes('"C:/x y/U.md"') && !core.startAuftrag(st, '').includes('"'));
    assert.strictEqual(core.uebergabeDa(info, st.name, seit), false);
    fs.writeFileSync(f, 'Stand');
    assert.strictEqual(core.uebergabeDa(info, st.name, seit), false, 'gerade erst geschrieben: noch warten');
    const vor = (s) => fs.utimesSync(f, new Date(Date.now() - s * 1000), new Date(Date.now() - s * 1000));
    vor(5); assert.strictEqual(core.uebergabeDa(info, st.name, seit), true);
    vor(60); assert.strictEqual(core.uebergabeDa(info, st.name, seit), false, 'alte Übergabe zählt nicht');
    // Start gescheitert: Übergabe liegt wieder ungelesen da; eine neuere wird nie überschrieben
    const gelesen = core.uebergabeDatei(info, st, sprache === 'en' ? ' (read)' : ' (gelesen)');
    fs.renameSync(f, gelesen); core.uebergabeZurueck(gelesen);
    assert.ok(fs.existsSync(f) && !fs.existsSync(gelesen));
    fs.writeFileSync(gelesen, 'alt'); core.uebergabeZurueck(gelesen); core.uebergabeZurueck('');
    assert.strictEqual(fs.readFileSync(f, 'utf8'), 'Stand');
  }
  fs.rmSync(d, { recursive: true, force: true });
  console.log('mac-update ok');
})().catch((e) => { console.error(e); process.exit(1); });
