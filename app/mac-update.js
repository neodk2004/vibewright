// Update direkt in der App (nur macOS, #53): Release-ZIP laden, Herkunft prüfen, App-Paket austauschen, neu starten.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { Readable } = require('stream');
const { pipeline } = require('stream/promises');
const { execFile, spawn } = require('child_process');
const run = require('util').promisify(execFile);

// Nur Apps mit unserer Apple-Entwickler-ID und unserer App-ID kommen durch – die Prüfsumme allein schützt nur vor kaputten Downloads
const ANFORDERUNG = '=anchor apple generic and identifier "de.vibewright.app" and certificate 1[field.1.2.840.113635.100.6.2.6] exists and certificate leaf[field.1.2.840.113635.100.6.1.13] exists and certificate leaf[subject.OU] = "C72YB42R2D"';
const paket = () => path.resolve(process.execPath, '..', '..', '..'); // …/Vibewright.app/Contents/MacOS/Vibewright → …/Vibewright.app

// Passendes ZIP im Release; ohne Prüfsumme oder mit fremder Adresse: null → dann bleibt der Link zur Release-Seite
function datei(assets, version, arch) {
  const name = `Vibewright-${version}-mac-${arch}.zip`;
  const a = (assets || []).find((x) => x.name === name);
  const sha = /^sha256:([0-9a-f]{64})$/.exec(a?.digest || '')?.[1];
  return sha && a.browser_download_url === `https://github.com/neodk2004/vibewright/releases/download/v${version}/${name}` ? { url: a.browser_download_url, sha } : null;
}

// Geht es hier überhaupt? Nicht beim Entwickeln, nicht direkt aus der .dmg, nicht ohne Schreibrecht im Programme-Ordner
function moeglich(gepackt) {
  if (process.platform !== 'darwin' || !gepackt) return false;
  const p = paket();
  if (!p.endsWith('.app') || p.startsWith('/Volumes/') || p.includes('/AppTranslocation/')) return false;
  try { fs.accessSync(path.dirname(p), fs.constants.W_OK); fs.accessSync(p, fs.constants.W_OK); return true; } catch { return false; }
}

async function holen(url, ziel, sha, signal) {
  const r = await fetch(url, { headers: { 'User-Agent': 'Vibewright' }, signal });
  if (!r.ok) throw new Error(`Server antwortet mit Fehler ${r.status}.`);
  const h = crypto.createHash('sha256');
  await pipeline(Readable.fromWeb(r.body), async function* (teile) { for await (const t of teile) { h.update(t); yield t; } }, fs.createWriteStream(ziel), { signal });
  if (h.digest('hex') !== sha) throw new Error('Die geladene Datei ist beschädigt oder verändert.');
}

// Entpackt neben die laufende App (gleiches Laufwerk → Austausch per Umbenennen); bei jedem Fehler wieder aufräumen
async function laden({ url, sha, version }, signal) {
  const ordner = fs.mkdtempSync(path.join(path.dirname(paket()), '.vibewright-update-'));
  try {
    const zip = path.join(ordner, 'update.zip'), neu = path.join(ordner, 'Vibewright.app');
    await holen(url, zip, sha, signal);
    await run('/usr/bin/ditto', ['-xk', zip, ordner], { signal });
    fs.rmSync(zip);
    try {
      await run('/usr/bin/codesign', ['--verify', '--deep', '--strict', '-R', ANFORDERUNG, neu], { signal });
      await run('/usr/sbin/spctl', ['--assess', '--type', 'execute', neu], { signal });
    } catch (e) { if (signal?.aborted) throw e; throw new Error('Die Signatur des Updates stimmt nicht. Es wurde nichts geändert.'); }
    const { stdout } = await run('/usr/bin/plutil', ['-extract', 'CFBundleShortVersionString', 'raw', path.join(neu, 'Contents', 'Info.plist')]);
    if (stdout.trim() !== version) throw new Error('Das Update enthält eine andere Version als angekündigt.');
    return { ordner, neu };
  } catch (e) { verwerfen({ ordner }); throw e; }
}
const verwerfen = (u) => { try { fs.rmSync(u.ordner, { recursive: true, force: true }); } catch {} };

// Alte App beiseitelegen, neue an ihren Platz; klappt das nicht, kommt die alte zurück
function tauschen(u, ziel = paket()) {
  const alt = path.join(u.ordner, 'alt.app');
  fs.renameSync(ziel, alt);
  try { fs.renameSync(u.neu, ziel); } catch (e) { fs.renameSync(alt, ziel); throw e; }
}
// Wartet, bis diese App beendet ist, startet die neue und räumt erst danach die alte weg
function neustartPlanen(u) {
  spawn('/bin/sh', ['-c', 'while kill -0 "$1" 2>/dev/null; do sleep 0.2; done; open "$2" && rm -rf "$3"', 'sh', String(process.pid), paket(), u.ordner], { detached: true, stdio: 'ignore' }).unref();
}
module.exports = { datei, moeglich, holen, laden, verwerfen, tauschen, neustartPlanen };
