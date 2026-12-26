// じっくり講座を、全部のコマをならべて画像にする：node scripts/deep-shots.mjs <出力フォルダ> [idの頭] [--theme=night]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { build } from './build.mjs';
let pw; try { pw = createRequire(import.meta.url)('playwright') } catch { pw = createRequire('/opt/node-tools/node_modules/')('playwright') }
const out = path.resolve(process.argv[2] || 'deep-shots'), pre = process.argv.slice(3).find((a) => !a.startsWith('--')) || '', th = (process.argv.find((a) => a.startsWith('--theme=')) || '').slice(8);
fs.mkdirSync(out, { recursive: true }); const html = path.join(out, '_deep.html'); fs.writeFileSync(html, build());
const b = await pw.chromium.launch(), P = await b.newPage({ viewport: { width: 1560, height: 900 }, deviceScaleFactor: 1 });
await P.goto('file://' + html + '?debug', { waitUntil: 'domcontentloaded' }); await P.waitForTimeout(600);
if (th) await P.evaluate((t) => document.documentElement.setAttribute('data-theme', t), th);
const ids = await P.evaluate((p) => __sq.DEEP.map((d) => d.id).filter((x) => x.startsWith(p)), pre);
await P.addStyleTag({ content: 'body>*:not(#dpx){display:none!important}#dpx{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;padding:10px;background:var(--pn2,var(--pn));align-items:start}#dpx>div{border:2px solid var(--ink);border-radius:12px;padding:10px;color:var(--tx)}#dpx [hidden]{display:block!important}#dpx .dpnv,#dpx .dphd{display:none}' });
for (const id of ids) {
  const n = await P.evaluate((id) => __sq.DEEP.find((d) => d.id === id).st.length, id), H = [];
  for (let i = 0; i < n; i++) H.push(await P.evaluate(([id, i]) => { __sq.deepSheet(id, i); const s = document.querySelector('#sheet'), h = s.innerHTML; s.hidden = true; s.innerHTML = ''; return h }, [id, i]));
  await P.evaluate((H) => { let x = document.querySelector('#dpx'); if (!x) { x = document.createElement('div'); x.id = 'dpx'; document.body.appendChild(x) } x.innerHTML = H.map((h) => `<div>${h}</div>`).join('') }, H);
  await (await P.$('#dpx')).screenshot({ path: path.join(out, id + '.png') });
}
await b.close(); fs.rmSync(html); console.log(ids.length + '講座 → ' + out);
