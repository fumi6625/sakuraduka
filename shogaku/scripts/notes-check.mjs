// くわしい解説カードの検査：node scripts/notes-check.mjs [idの頭]
import { loadCore } from './headless.mjs';
import { pathToFileURL } from 'node:url';

const OK_TAG = new Set(['svg', 'g', 'path', 'line', 'polyline', 'polygon', 'rect', 'circle', 'ellipse', 'text', 'tspan']);
const VARS = new Set(['ink', 'tx', 'tx2', 'pn', 'on', 'cyan', 'yellow', 'lime', 'orange', 'pink', 'purple', 'red', 'green', 'sou', 'cyan-hi', 'yellow-hi', 'lime-hi', 'red-hi']);
const num = (s) => (s === undefined ? NaN : parseFloat(s));
const at = (a, k) => (a.match(new RegExp(`(?:^|\\s)${k}="([^"]*)"`)) || [])[1];
const wid = (s, fs) => [...s].reduce((t, c) => t + (/[\x20-\x7e]/.test(c) ? 0.58 : 1), 0) * fs;

export function checkNote(n, ids, sims) {
  const e = [], len = (k, v, m) => { if (v && [...v].length > m) e.push(`${k}が長い（${[...v].length}字。${m}字まで）`); };
  if (!/^[a-z0-9-]+$/.test(n.id || '')) e.push('idの形');
  if (!'国数英理社'.includes(n.s) || !n.u || !n.t) e.push('s・u・t');
  if (!Array.isArray(n.for) || !n.for.length) e.push('for');
  len('t', n.t, 24); len('point', n.point, 100); len('miss', n.miss, 150); len('more', n.more, 200);
  for (const b of n.body || []) len('body', b, 160);
  if (!n.point || !n.body?.length || !n.more) e.push('point・body・more は必須');
  if (!n.fig?.length) e.push('図・表がない');
  for (const l of n.link || []) if (!ids.has(l)) e.push(`link ${l} がない`);
  if (n.re) try { new RegExp(n.re) } catch { e.push('re') }
  for (const f of n.fig || []) {
    if (f.k === 'table') { const w = f.rows[0].length; if (w > 5) e.push('表の列が多い'); if (f.rows.some((r) => r.length !== w) || (f.head && f.head.length !== w)) e.push('表の列の数がそろわない'); }
    else if (f.k === 'flow') { if (!(f.steps?.length >= 2)) e.push('flow'); }
    else if (f.k === 'steps') { if (!f.rows?.every((r) => r.length === 2)) e.push('steps'); }
    else if (f.k === 'line') { if (!f.items?.every((r) => r.length === 2)) e.push('line'); }
    else if (f.k === 'vs') { if (!Array.isArray(f.a?.[1]) || !Array.isArray(f.b?.[1])) e.push('vs'); }
    else if (f.k === 'sim') { if (!f.id || (sims && !sims[f.id])) e.push(`simがない ${f.id}`); }
    else if (f.k === 'svg') e.push(...checkSvg(f.svg));
    else e.push(`figの種類 ${f.k}`);
  }
  if (/undefined|NaN/.test(JSON.stringify(n))) e.push('undefined');
  return e;
}
/** 図（svg）の検査。動かせる図の出力にも使う */
export function checkSvg(svg) {
  const e = [];
  for (const s of [svg]) {
    {
      const vb = (s.match(/^<svg viewBox="0 0 (\d+) (\d+)"/) || []).slice(1).map(Number);
      if (vb.length < 2) { e.push('svgのviewBox'); continue }
      if (vb[0] !== 340 || vb[1] > 300) e.push(`svgの大きさ ${vb}`);
      const st = [];
      for (const m of s.matchAll(/<(\/?)([a-zA-Z]+)([^>]*?)(\/?)>/g)) {
        if (!OK_TAG.has(m[2])) e.push(`使えないタグ ${m[2]}`);
        if (m[1]) { if (st.pop() !== m[2]) e.push('タグの閉じ') } else if (!m[4]) st.push(m[2]);
        if (/\s(on\w+|style|class|id|href)=/i.test(m[3])) e.push('使えない属性');
        for (const c of m[3].matchAll(/(?:fill|stroke)="([^"]*)"/g)) { const v = c[1].match(/^var\(--([\w-]+)\)$/); if (c[1] !== 'none' && !(v && VARS.has(v[1]))) e.push(`色 ${c[1]}`); }
      }
      if (st.length) e.push('タグの閉じ忘れ');
      if (/#[0-9a-f]{3}|rgb/i.test(s)) e.push('色の直書き');
      for (const m of s.matchAll(/<text([^>]*)>([\s\S]*?)<\/text>/g)) {
        const fs = num(at(m[1], 'font-size') ?? (s.match(/<(?:svg|g)[^>]*font-size="([\d.]+)"/) || [])[1]), tx = m[2].replace(/<[^>]+>/g, '');
        if (!(fs >= 12)) e.push(`文字が小さい・大きさがない「${tx}」`);
        if (/transform=/.test(m[1]) || /<tspan/.test(m[2])) continue;
        const x = num(at(m[1], 'x')), y = num(at(m[1], 'y')), w = wid(tx, fs || 13), an = at(m[1], 'text-anchor') || 'start', x0 = an === 'middle' ? x - w / 2 : an === 'end' ? x - w : x;
        if (!/<g[^>]*transform/.test(s) && (x0 < 0 || x0 + w > 342 || y < 10 || y > vb[1] - 1)) e.push(`文字がはみ出す「${tx}」`);
      }
    }
  }
  return e;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const C = loadCore(['NOTES', 'BK', 'GEN', 'makeGen', 'noteFor', 'noteKey', 'noteHit', 'SIM']), pre = process.argv[2] || '';
  const ids = new Set(C.NOTES.map((n) => n.id)); let bad = 0;
  if (ids.size !== C.NOTES.length) console.log('idが重なっている');
  const mine = C.NOTES.filter((n) => n.id.startsWith(pre)), cnt = {}, none = {};
  for (const n of mine) { const e = checkNote(n, ids, C.SIM); if (e.length) { bad++; console.log(`✕ ${n.id}: ${e.join('／')}`); } for (const f of n.for) if (f.startsWith('G|') && !C.GEN[f.slice(2)]) console.log(`✕ ${n.id}: ${f} はない`); }
  const all = [...Object.values(C.BK).flatMap((b) => b.items), ...Object.keys(C.GEN).map((g) => C.makeGen(g, 1, 5))];
  for (const it of all) { const n = C.noteFor(it); if (n) cnt[n.id] = (cnt[n.id] || 0) + 1; else { const k = /^[EJ]R\|/.test(C.noteKey(it)) ? it.bank : C.noteKey(it); none[k] = (none[k] || 0) + 1 } }
  console.log(`カード ${mine.length}枚・直すもの ${bad}枚`);
  console.log('当たる問題の数：' + mine.map((n) => `${n.id}=${cnt[n.id] || 0}`).join(' '));
  console.log('カードのない単元：' + Object.entries(none).map(([k, v]) => k + '=' + v).join(' ').slice(0, 1500));
}
