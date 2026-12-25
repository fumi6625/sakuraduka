// くらべる表・歴史のつながりの検査：node scripts/links-check.mjs ／ 当たる問題の一覧：node scripts/links-check.mjs hits HEV [題の一部]
import { loadCore } from './headless.mjs';
import { pathToFileURL } from 'node:url';
export const LINK_NAMES = ['KEIGO', 'KOGO', 'EPOL', 'EMUL', 'HEV', 'HTH', 'HPOW', 'SIM', 'BK', 'hevFor', 'threadsFor', 'isHist', 'noteQ', 'noteAns'];
export function checkLinks(C) {
  const bad = [], b = (n, m) => bad.push(n + '：' + m), L = (s) => [...String(s || '').replace(/\*\*/g, '')].length, dup = (nm, A) => A.forEach((x, i) => A.indexOf(x) < i && b(nm, '同じ題 ' + x));
  const len = (n, k, s, lo, hi) => { const l = L(s); if (l < lo || l > hi) b(n, `${k} が${l}字（${lo}〜${hi}）`) };
  for (const k of C.KEIGO) { if (!(k.son?.length && k.ken?.length && k.tei?.length && k.ex?.length === 3 && k.ex.every(Boolean))) b(k.w, 'son・ken・tei・ex'); len(k.w, 'n', k.n, 0, 80) }
  for (const k of C.KOGO) { for (const f of ['w', 't', 'old', 'now', 'ex', 'tr']) if (!k[f]) b(k.w, f + ' がない'); if (!k.kw?.length) b(k.w, 'kw'); len(k.w, 'n', k.n, 0, 80) }
  for (const p of C.EPOL) { if (!(p.L?.length >= 2 && p.L.every((l, i) => l.length === 4 && l[0] >= 1 && l[0] <= 5 && (!i || l[0] >= p.L[i - 1][0])))) b(p.t, 'L（低い順に4つ組）'); p.L.forEach((l) => len(p.t, 'ひびき', l[3], 2, 25)); len(p.t, 'n', p.n, 10, 90); new RegExp(p.re) }
  for (const p of C.EMUL) { if (!(p.u?.length >= 2 && p.u.length <= 6 && p.u.every((u) => u.length === 4 && u.every(Boolean)))) b(p.w, 'u（2〜6行の4つ組）'); len(p.w, 'n', p.n, 10, 90); new RegExp(p.re) }
  for (const e of C.HEV) { for (const f of ['long', 'cause', 'res', 'aft']) len(e.t, f, e[f], 15, 90); if (!e.y || !e.kw?.length || e.kw.some((k) => L(k) < 2)) b(e.t, 'y・kw'); if (!(e.eyes?.length >= 2 && e.eyes.length <= 4)) b(e.t, 'eyes'); (e.eyes || []).forEach((x) => len(e.t, 'eyes', x[1], 4, 40)); len(e.t, 'q', e.q, 8, 50) }
  for (const t of C.HTH) { if (!(t.n?.length >= 2 && t.n.length <= 9)) b(t.t, 'n の数'); t.n.forEach((x, i) => { len(t.t, 'l ' + x.l, x.l, 2, 14); len(t.t, 'd ' + x.l, x.d, 6, 50); if (i < t.n.length - 1) len(t.t, 'w ' + x.l, x.w, 6, 50); if (!x.y || !x.kw?.length) b(t.t, 'y・kw ' + x.l) }) }
  for (const p of C.HPOW) { const N = p.box.map((x) => x.n); dup(p.t, N); len(p.t, 'h', p.h, 10, 110); if (!p.kw?.length) b(p.t, 'kw');
    p.box.forEach((x, i) => { if (x.x - x.r < 2 || x.x + x.r > 338 || x.y - x.r < 2 || x.y + x.r > 214 || x.r < 18 || x.r > 46) b(p.t, '丸がはみ出す ' + x.n); if (x.n.split('\n').some((z) => L(z) > 5)) b(p.t, '名前が長い ' + x.n); p.box.slice(0, i).forEach((z) => Math.hypot(z.x - x.x, z.y - x.y) < z.r + x.r + 6 && b(p.t, `丸が近すぎる ${z.n}・${x.n}`)) });
    p.ar.forEach((a) => { if (!N.includes(a.f) || !N.includes(a.t) || !['同盟', '対立', '支配', '交流'].includes(a.k)) b(p.t, '線 ' + JSON.stringify(a)); if (L(a.l) > 10) b(p.t, '線の説明が長い ' + a.l) }) }
  dup('KEIGO', C.KEIGO.map((x) => x.w)); dup('KOGO', C.KOGO.map((x) => x.w)); dup('EPOL', C.EPOL.map((x) => x.t)); dup('EMUL', C.EMUL.map((x) => x.w)); dup('HEV', C.HEV.map((x) => x.t)); dup('HTH', C.HTH.map((x) => x.t)); dup('HPOW', C.HPOW.map((x) => x.t));
  return bad.map((x) => x.replace(/\n/g, ''));
}
const SM = { KEIGO: ['jKeigoHyo', 'w', ['JG|敬語', 'JC|敬語']], KOGO: ['jKogoHyo', 'w', ['JG|古語の意味', 'JG|古文のきまり', 'JG|古典の作品', 'JG|歴史的仮名遣い']], EPOL: ['ePolite', 'p', ['EG|', 'EO|', 'EC|', 'EL|', 'EW|']], EMUL: ['eMulti', 'w', ['EG|', 'EO|', 'EC|', 'EW|', 'EV|']], HPOW: ['hPower', 'p', null] };
export function linkHits(C, nm) {
  const all = Object.values(C.BK).flatMap((x) => x.items), hist = all.filter(C.isHist), H = {}, none = [], put = (i, it) => (H[i] = H[i] || []).push(it);
  if (nm === 'HEV') hist.forEach((it) => { const e = C.hevFor(it); e ? put(C.HEV.indexOf(e), it) : none.push(it) });
  else if (nm === 'HTH') hist.forEach((it) => { const T = C.threadsFor(it); T.length ? T.forEach((o) => put(C.HTH.indexOf(o.t), it)) : none.push(it) });
  else { const [id, k, F] = SM[nm]; (F ? all.filter((it) => F.some((f) => (it.bank + '|' + it.tag).startsWith(f))) : hist).forEach((it) => { const v = C.SIM[id].at(it); v ? put(v[k], it) : none.push(it) }) }
  return { H, none };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const C = loadCore(LINK_NAMES), [, , cmd, nm, q] = process.argv, name = (x) => x.t && x.w ? x.w : x.t || x.w, sh = (it) => '   ・' + (C.noteQ(it) + ' → ' + C.noteAns(it)).slice(0, 90);
  if (cmd === 'hits') { const { H, none } = linkHits(C, nm); C[nm].forEach((x, i) => (!q || name(x).includes(q)) && console.log(`【${name(x)}】${(H[i] || []).length}問\n` + (H[i] || []).slice(0, q ? 99 : 8).map(sh).join('\n'))); console.log(`出ない問題 ${none.length}\n` + (q ? '' : none.slice(0, 400).map(sh).join('\n'))) }
  else { const b = checkLinks(C); console.log(['KEIGO', 'KOGO', 'EPOL', 'EMUL', 'HEV', 'HTH', 'HPOW'].map((n) => { const { H, none } = linkHits(C, n); return `${n} ${C[n].length}件（当たらない件 ${C[n].filter((_, i) => !H[i]).length}・出ない問題 ${none.length}）` }).join('\n')); console.log(b.length ? `直すもの ${b.length}\n` + b.slice(0, 60).join('\n') : '直すもの 0') }
}
