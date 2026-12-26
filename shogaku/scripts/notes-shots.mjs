// くわしい解説カードを画像にする：node scripts/notes-shots.mjs <出力フォルダ> [idの頭] [--theme=night]
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from './build.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
let pw; try { pw = createRequire(import.meta.url)('playwright') } catch { pw = createRequire('/opt/node-tools/node_modules/')('playwright') }
const out = path.resolve(process.argv[2] || 'notes-shots'), pre = process.argv.slice(3).find((a) => !a.startsWith('--')) || '', th = (process.argv.find((a) => a.startsWith('--theme=')) || '').slice(8);
fs.mkdirSync(out, { recursive: true });
const html = path.join(out, '_page.html'); fs.writeFileSync(html, build());
const b = await pw.chromium.launch(), P = await b.newPage({ viewport: { width: 420, height: 900 }, deviceScaleFactor: 1.5 });
await P.goto('file://' + html + '?debug', { waitUntil: 'domcontentloaded' }); await P.waitForTimeout(700);
if (th) await P.evaluate((t) => document.documentElement.setAttribute('data-theme', t), th);
const ids = await P.evaluate((p) => __sq.NOTES.filter((n) => n.id.startsWith(p)).map((n) => n.id), pre);
await P.addStyleTag({ content: '.sheet>div{max-height:none!important;animation:none!important}.sheet{position:absolute!important;bottom:auto!important}body>*:not(#sheet){display:none!important}' });
for (let i = 0; i < ids.length; i++) {   // 図と文だけ（関連する問題はのぞく）
  await P.evaluate((id) => { __sq.noteSheet(null, id); document.querySelectorAll('.ntr,.sheet h4,.sheet .row,.note>p.mini').forEach((e) => e.remove()) }, ids[i]);
  await (await P.$('#sheet>div')).screenshot({ path: path.join(out, ids[i] + '.png') });
}
await b.close(); fs.rmSync(html); console.log(ids.length + '枚 → ' + out);
