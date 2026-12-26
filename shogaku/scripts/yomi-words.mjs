// ひらがな検索の表のもとになる言葉を出す： node scripts/yomi-words.mjs | python3 scripts/yomi.py > src/data/18-yomi.js
import { loadCore } from './headless.mjs';
const C=loadCore(['fdIndex','BK','noteAns','REL_K']);const w=new Set(),put=s=>{for(const m of String(s).matchAll(/[一-龠々ヶぁ-んァ-ヶー]*[一-龠々][一-龠々ヶぁ-んァ-ヶー]*/g))if(m[0].length>1&&m[0].length<=12)w.add(m[0])};
C.fdIndex().L.forEach(e=>{e.kw.forEach(put);e.t.split(/[：・（）「」 、。？?／/→=＝＋]|と|の|は|を/).forEach(put);put(e.t)});
for(const b of ['SQ','OQ','OT'])for(const k in C.BK)if(k===b||k.startsWith(b))C.BK[k].items.forEach(it=>put(C.noteAns(it)));
process.stdout.write([...w].join('\n'));
