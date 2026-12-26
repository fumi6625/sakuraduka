// 動かせる図の検査：node scripts/sims-check.mjs [idの頭]（つまみをはしから はしまで動かして、図の形・文字のはみ出し・NaN を調べる）
import { loadCore } from './headless.mjs';
import { checkSvg } from './notes-check.mjs';
import { pathToFileURL } from 'node:url';
export function checkSims(C, pre = '') {
  const bad = {};
  for (const id of Object.keys(C.SIM).filter((x) => x.startsWith(pre))) {
    const m = C.SIM[id], er = new Set(), vals = (c) => { if (c.opt || c.sel) return (c.opt || c.sel).map((_, i) => i); const n = Math.round((c.max - c.min) / c.step), k = Math.min(n, 24); return [...new Set([c.v, ...Array.from({ length: k + 1 }, (_, i) => +(c.min + Math.round((n * i) / k) * c.step).toFixed(6))])] };
    if (!m.t || !m.c?.length || !'国数英理社'.includes(m.s)) er.add('t・s・c');
    for (const c of m.c) if (!c.opt && !c.sel && !(c.v >= c.min && c.v <= c.max && c.step > 0)) er.add('つまみ ' + c.k);
    const base = C.simInit(id), sets = [base, ...m.c.flatMap((c) => vals(c).map((x) => ({ ...base, [c.k]: x })))];
    if (m.c.length > 1) for (const x of vals(m.c[0])) for (const y of vals(m.c[1])) sets.push({ ...base, [m.c[0].k]: x, [m.c[1].k]: y });
    for (const v of sets) { let r; try { r = m.draw(v) } catch (e) { er.add('エラー ' + e.message + JSON.stringify(v)); continue }
      if (/undefined|NaN|Infinity/.test(r.svg + r.html + JSON.stringify(r.figs || ''))) er.add('NaN ' + JSON.stringify(v));
      if (!r.svg && !r.html && !r.figs) er.add('空'); if (r.svg) checkSvg(r.svg).forEach((x) => er.add(x + ' ' + JSON.stringify(v))) }
    if (er.size) bad[id] = [...er].slice(0, 6);
  }
  return bad;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const C = loadCore(['SIM', 'simInit']), b = checkSims(C, process.argv[2] || ''); console.log(Object.keys(C.SIM).length + '個', Object.keys(b).length ? b : 'だいじょうぶ');
}
