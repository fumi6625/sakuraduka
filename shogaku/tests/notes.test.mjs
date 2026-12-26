// くわしい解説カード（NOTES）と関連する問題：どの問題にもカードがある・形・図・学習の記録（問題のid）が変わっていないこと。
//   node --test tests/notes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCore } from '../scripts/headless.mjs';
import { checkNote } from '../scripts/notes-check.mjs';
import { checkSims } from '../scripts/sims-check.mjs';
import { checkLinks, linkHits, LINK_NAMES } from '../scripts/links-check.mjs';
import fs from 'node:fs';

const NAMES = ['NOTES', 'BK', 'ITEMS', 'GEN', 'makeGen', 'noteFor', 'relatedFor', 'noteKey', 'present', 'S', 'SIM', 'simInit', 'simsFor', 'worldYear'];

test('どのカードも、形がそろい、図か表があり、つながる先がある（図の色はテーマの変数だけ）', () => {
  const C = loadCore(NAMES), ids = new Set(C.NOTES.map((n) => n.id));
  assert.equal(ids.size, C.NOTES.length, 'idが重なっている');
  assert.ok(C.NOTES.length >= 250, `${C.NOTES.length}枚`);
  const bad = Array.from(C.NOTES, (n) => [n.id, checkNote(n, ids, C.SIM)]).filter((x) => x[1].length).map((x) => x[0] + '：' + x[1].join('／'));
  assert.deepEqual(bad.slice(0, 10), [], `直すカード ${bad.length}枚`);
});

test('どの問題にも（生成問題もふくめて）、くわしい解説のカードがある', () => {
  const C = loadCore(NAMES), none = [];
  for (const b of Object.values(C.BK)) for (const it of b.items) if (!C.noteFor(it)) none.push(C.noteKey(it) + ' ' + it.id);
  for (const g of Object.keys(C.GEN)) for (let lv = 1; lv <= 3; lv++) if (!C.noteFor(C.makeGen(g, lv, 9))) none.push('G|' + g);
  assert.deepEqual(none.slice(0, 8), [], `カードのない問題 ${none.length}問`);
});

test('カードは、使われないものがほとんどない／教科が合っている', () => {
  const C = loadCore(NAMES), used = new Set(), wrong = [];
  const see = (it) => { const n = C.noteFor(it); used.add(n.id); if (n.s !== it.subj && !it.gid) wrong.push(it.id + '→' + n.id) };
  for (const b of Object.values(C.BK)) b.items.forEach(see);
  for (const g of Object.keys(C.GEN)) for (let s = 1; s < 20; s++) see(C.makeGen(g, 1 + (s % 3), s * 31));
  assert.deepEqual(wrong.slice(0, 5), []);
  const un = C.NOTES.filter((n) => !used.has(n.id)).map((n) => n.id);
  assert.ok(un.length <= C.NOTES.length * 0.08, `どの問題からも開かないカード ${un.length}枚：${un.slice(0, 20).join(' ')}`);
});

test('関連する問題：3問・自分自身は出ない・同じ問題がならばない・答えが出せる', () => {
  const C = loadCore(NAMES), all = Object.values(C.BK).flatMap((b) => b.items), few = [];
  for (let i = 0; i < all.length; i += 23) {
    const it = all[i], L = C.relatedFor(it);
    assert.ok(!L.some((x) => x.id === it.id), it.id); assert.equal(new Set(L.map((x) => x.id)).size, L.length);
    if (L.length < 2 && !['ER', 'JR', 'EL'].includes(it.bank)) few.push(it.id);
    for (const x of L) assert.ok(C.present(x).q);
  }
  assert.ok(few.length <= 5, `関連する問題が少ない：${few.slice(0, 8).join(' ')}`);
  for (const g of Object.keys(C.GEN)) { const L = C.relatedFor(C.makeGen(g, 1, 3)); assert.ok(L.length >= 2, g); }
});

test('1問ごとの解説・例文：理科・社会・英単語・慣用句は、どの問題にもある（答えと同じだけの解説はない）', () => {
  const C = loadCore(NAMES), none = [], same = [];
  for (const b of ['SQ', 'OQ']) for (const it of C.BK[b].items) { if (!it.exp) none.push(it.id); else if (it.exp === it.a || it.exp.length < 6) same.push(it.q); }
  for (const it of C.BK.EW.items) if (!it.ex || !it.exj) none.push(it.id);
  for (const b of ['JI', 'JS']) for (const it of C.BK[b].items) if (!it.x) none.push(it.id);
  assert.deepEqual(none.slice(0, 5), [], `解説のない問題 ${none.length}問`);
  assert.deepEqual(same.slice(0, 5), []);
});

test('動かせる図：つまみをはしから はしまで動かしても、くずれない・同じカードに2つ重ならない', () => {
  const C = loadCore(NAMES);
  assert.deepEqual(Object.keys(checkSims(C)), []); assert.ok(Object.keys(C.SIM).length >= 60);
  for (const b of Object.values(C.BK)) for (const it of b.items) { const L = C.simsFor(it, C.noteFor(it)); assert.ok(L.length <= 2 && new Set(L.map((x) => x.id)).size === L.length); }
});

test('くらべる表・歴史のつながり：形・長さ・つながる問題がある', () => {
  const C = loadCore(LINK_NAMES);
  assert.deepEqual(checkLinks(C).slice(0, 8), []);
  for (const [n, few] of [['KEIGO', 25], ['KOGO', 15], ['DOKUN', 60], ['EPOL', 13], ['EMUL', 30], ['HEV', 80], ['HTH', 15], ['HPOW', 17]]) assert.ok(C[n].length >= few, `${n} ${C[n].length}件`);
  const h = linkHits(C, 'HEV'), hist = Object.values(C.BK).flatMap((b) => b.items).filter(C.isHist).length;
  assert.ok(h.none.length < hist * 0.3, `歴史の「なぜ・どうなった」が出ない問題 ${h.none.length}/${hist}`);
});

test('問題文の直し（QFIX・SEQFIX）や解説の追加で、学習の記録（問題のid）が消えていない', () => {
  const C = loadCore(NAMES), ids = fs.readFileSync(new URL('./ids.txt', import.meta.url), 'utf8').trim().split('\n');
  assert.deepEqual(ids.filter((x) => !C.ITEMS[x]).slice(0, 5), []);
});

test('解説をさがす：言葉・ひらがな・英単語から見つかる。キーは重ならず、記録に残る', () => {
  const F = loadCore(['findNotes', 'fdIndex', 'fdBy', 'nhAdd', 'nfTgl', 'S', 'SIM', 'FD_SUB']), L = F.fdIndex().L;
  assert.equal(new Set(L.map((e) => e.key)).size, L.length, '同じキーがある');
  const top = (q) => F.findNotes(q, 6).L.map((e) => e.t).join('／');
  for (const [q, w] of [['最小公倍数', '最小公倍数'], ['さいしょうこうばいすう', '最小公倍数'], ['わりあい', '割合'], ['ふりこ', 'ふりこ'], ['速さの求め方', '速さ'], ['上弦の月', '月'], ['もののもえかた', '燃'], ['つき', '月'], ['たいかのかいしん', '大化の改新'], ['関ヶ原', '江戸幕府'], ['ＷＡＮＴ', 'want'], ['うつす', '同じ読み'], ['見る', '見る'], ['おおしおのらん', '大塩']]) assert.ok(top(q).includes(w), q + ' → ' + top(q));
  assert.equal(F.findNotes('', 5).L.length, 0);
  L.slice(0, 40).forEach((e) => F.nhAdd(e.key)); F.nhAdd(L[39].key); assert.equal(F.S.nh.length, 30); assert.equal(F.S.nh[0], L[39].key);
  F.nfTgl(L[0].key); assert.equal(F.S.nf.length, 1); F.nfTgl(L[0].key); assert.equal(F.S.nf.length, 0);
  L.filter((e) => e.sim).forEach((e) => assert.ok(F.SIM[e.sim].draw && (!e.v || Object.values(e.v).every((x) => x >= 0)), e.key));
});
