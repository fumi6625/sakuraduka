// 動かせる図を、つまみのはし・まん中・はじめの値でならべて画像にする：node scripts/sims-shots.mjs <出力フォルダ> [idの頭] [--theme=night]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { build } from './build.mjs';
let pw; try { pw = createRequire(import.meta.url)('playwright') } catch { pw = createRequire('/opt/node-tools/node_modules/')('playwright') }
const out = path.resolve(process.argv[2] || 'sims-shots'), pre = process.argv.slice(3).find((a) => !a.startsWith('--')) || '', th = (process.argv.find((a) => a.startsWith('--theme=')) || '').slice(8);
fs.mkdirSync(out, { recursive: true }); const html = path.join(out, '_page.html'); fs.writeFileSync(html, build());
const b = await pw.chromium.launch(), P = await b.newPage({ viewport: { width: 1180, height: 900 }, deviceScaleFactor: 1.3 });
await P.goto('file://' + html + '?debug', { waitUntil: 'domcontentloaded' }); await P.waitForTimeout(700);
if (th) await P.evaluate((t) => document.documentElement.setAttribute('data-theme', t), th);
const ids = await P.evaluate((p) => Object.keys(__sq.SIM).filter((x) => x.startsWith(p)), pre);
await P.addStyleTag({ content: 'body>*:not(#simx){display:none!important}#simx{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:8px;background:var(--pn)}.ntf{margin:0!important}' });
for (const id of ids) {
  await P.evaluate((id) => {
    let x = document.querySelector('#simx'); if (!x) { x = document.createElement('div'); x.id = 'simx'; document.body.appendChild(x) }
    const m = __sq.SIM[id], base = {}; m.c.forEach((c) => (base[c.k] = c.v)); const vs = [base];
    m.c.forEach((c) => { const L = c.opt || c.sel ? (c.opt || c.sel).map((_, i) => i) : [0, .25, .5, .75, 1].map((t) => c.min + Math.round(((c.max - c.min) * t) / c.step) * c.step); L.forEach((q) => vs.push({ ...base, [c.k]: +(+q).toFixed(6) })) });
    x.innerHTML = vs.slice(+(new URLSearchParams(location.search).get('from') || 0), 30).map((v) => __sq.figHTML({ k: 'sim', id, v })).join('');
  }, id);
  await (await P.$('#simx')).screenshot({ path: path.join(out, id + '.png') });
}
await b.close(); fs.rmSync(html); console.log(ids.length + '個 → ' + out);
