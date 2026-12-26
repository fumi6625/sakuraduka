// くわしい解説カードを書くときに、単元の問題を見る：node scripts/notes-items.mjs 'SQ|物理/電流' [件数]
import { loadCore } from './headless.mjs';
const C = loadCore(['BK', 'GEN', 'makeGen', 'noteKey', 'noteHit', 'noteFor']);
const f = process.argv[2] || '', n = +(process.argv[3] || 200);
const L = f.startsWith('G|') ? [1, 2, 3].flatMap((lv) => [1, 2, 3, 4].map((s) => C.makeGen(f.slice(2), lv, s * 97))) : Object.values(C.BK).flatMap((b) => b.items).filter((it) => C.noteHit(f, C.noteKey(it)));
console.log(`${f}：${L.length}問`);
for (const it of L.slice(0, n)) console.log(`・${(it.q || it.w || it.en || it.ja || it.base || '').replace(/\n/g, ' ')} → ${it.a || it.c || it.m || it.disp || it.ja || (it.seq || []).join('<') || it.r || ''}${it.exp ? '｜' + it.exp.replace(/\n/g, ' ') : ''} [${(C.noteFor(it) || {}).id || '-'}]`);
