// Gleichnamiger Ordner mit früheren Notizen: nachfragen, dann übernehmen, ohne etwas zu überschreiben. Ohne Claude. Aufruf: node test/notizen.js
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const core = require('../core');

const ablage = fs.mkdtempSync(path.join(os.tmpdir(), 'kph-notizen-'));
const info = core.ablageInfo({ modus: 'obsidian', ablage });
const p = (...t) => path.join(ablage, ...t);
const lies = (...t) => fs.readFileSync(p(...t), 'utf8');
const anlegen = (n) => {
  fs.mkdirSync(p(n, 'Punkte'), { recursive: true });
  fs.writeFileSync(p(n, `${n} – Dashboard.md`), `---\ntyp: projekt\nname: ${n}\n---\nALT\n`);
  fs.writeFileSync(p(n, 'Punkte', 'Phase 1 – T.md'), '---\r\nstatus: offen\r\ntyp: punkt\r\n---\r\nALT ü\r\n');
  fs.writeFileSync(p(n, 'Idee.md'), 'Text\n---\ntyp: projekt\n---\n'); // kein Frontmatter → unverändert
  fs.utimesSync(p(n, `${n} – Dashboard.md`), new Date(2020, 1, 1), new Date(2020, 1, 1));
};

// Ohne Bestätigung: nur Hinweis mit echter Schreibweise, nichts verändert
anlegen('Modellbahn');
assert.deepStrictEqual(core.neu(info, 'modellbahn', 'Idee'), { notizen: 'Modellbahn' });
assert.deepStrictEqual(fs.readdirSync(p('Modellbahn')).sort(), ['Idee.md', 'Modellbahn – Dashboard.md', 'Punkte']);

// Mit Bestätigung: alles liegt unverändert (bis auf typ) im Unterordner, Zeitstempel bleibt
const st = core.neu(info, 'modellbahn', 'Idee', null, true);
assert.strictEqual(st.name, 'Modellbahn');
assert.strictEqual(st.notizen, 'Frühere Notizen');
assert.strictEqual(lies('Modellbahn', st.notizen, 'Modellbahn – Dashboard.md'), '---\ntyp: alt-projekt\nname: Modellbahn\n---\nALT\n');
assert.strictEqual(fs.statSync(p('Modellbahn', st.notizen, 'Modellbahn – Dashboard.md')).mtime.getFullYear(), 2020);
assert.strictEqual(lies('Modellbahn', st.notizen, 'Punkte', 'Phase 1 – T.md'), '---\r\nstatus: offen\r\ntyp: alt-punkt\r\n---\r\nALT ü\r\n');
assert.strictEqual(lies('Modellbahn', st.notizen, 'Idee.md'), 'Text\n---\ntyp: projekt\n---\n');
assert.deepStrictEqual(fs.readdirSync(p('Modellbahn', 'Punkte')), []);
assert.deepStrictEqual(core.projekte(info).map((x) => x.name), ['Modellbahn']);
assert.deepStrictEqual(fs.readdirSync(ablage), ['Modellbahn'], 'kein Zwischenordner bleibt liegen');
// Jetzt ist es ein Projekt → wie bisher abgelehnt, auch mit Bestätigung
assert.throws(() => core.neu(info, 'Modellbahn', 'x', null, true), /gibt es/);

// Der Notizen-Ordner selbst über „Aus eigenem Ordner“ gewählt → Notizen, kein Code-Ordner
anlegen('Selbst');
const selbst = core.neu(info, 'Selbst', 'Idee', p('Selbst'), true);
assert.ok(!selbst.repo && selbst.notizen);
// Fremder Code-Ordner bleibt daneben erhalten
anlegen('Beides');
const code = fs.mkdtempSync(path.join(os.tmpdir(), 'kph-code-'));
assert.strictEqual(core.neu(info, 'Beides', 'Idee', code, true).repo, code);

// Nie verschieben: Code mit .git, Code-Ordner innerhalb der Notizen, .obsidian, eigenes Archiv, einfache Datei
fs.mkdirSync(p('Code', '.git'), { recursive: true });
fs.mkdirSync(p('Innen', 'src'), { recursive: true });
fs.mkdirSync(p('.obsidian'));
fs.mkdirSync(p('Archiv'));
fs.writeFileSync(p('Datei'), 'x');
for (const [n, repo] of [['Code'], ['Innen', p('Innen', 'src')], ['.obsidian'], ['Archiv'], ['Datei']]) {
  assert.throws(() => core.neu(info, n, 'Idee', repo, true), /gibt es/, n);
  assert.ok(fs.existsSync(p(n)), n);
}
assert.ok(fs.existsSync(p('Innen', 'src')));

// Mehr als 20 Notizen: der Rest landet in „offen“ und wird vollständig in Päckchen nachgelesen
(async () => {
  for (let i = 0; i < 68; i++) fs.writeFileSync(path.join(code, `n${i}.md`), `Notiz ${i}`);
  const gelesen = [], offen = [], gemeldet = [], groessen = [];
  await core.repoSteckbrief(code, gelesen, offen);
  assert.deepStrictEqual([gelesen.length, offen.length], [20, 48]);
  const nach = await core.nachlesen({ name: 'X', idee: 'y' }, offen, (l) => gemeldet.push(l.length), async (_st, prompt) => {
    const namen = [...prompt.matchAll(/^--- (.*) \(\S+\) ---$/gm)].map((m) => m[1]);
    groessen.push(namen.length);
    return { unterlagen: namen.map((datei) => ({ datei, kurz: `k ${datei}` })) };
  });
  assert.deepStrictEqual(groessen, [20, 20, 8]);
  assert.deepStrictEqual(gemeldet, [48]);
  assert.strictEqual(new Set([...gelesen, ...nach].map((x) => x.datei)).size, 68, 'keine Notiz fehlt');
  assert.ok(nach.every((x) => x.kurz === `k ${x.datei}` && !('text' in x)));
  // Lange Notizen: nach Zeichen geteilt, mehr als 3 Päckchen → Liste wird kürzer
  gemeldet.length = groessen.length = 0;
  await core.nachlesen({ name: 'X', idee: 'y' }, Array.from({ length: 40 }, (_x, i) => ({ datei: `g${i}`, datum: 'd', text: 'x'.repeat(4000) })), (l) => gemeldet.push(l.length), async () => { groessen.push(1); return { unterlagen: [] }; });
  assert.deepStrictEqual([groessen.length, gemeldet], [4, [40, 10]]);

  fs.rmSync(ablage, { recursive: true });
  fs.rmSync(code, { recursive: true });
  console.log('notizen: ok');
})().catch((e) => { console.error(e); process.exit(1); });
