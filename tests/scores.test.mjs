// 学校のテストの点数（S.sc）：はじめに入っている記録・出題への反映・れんぞく日数などの引きつぎ。
//   node --test tests/scores.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCore } from '../scripts/headless.mjs';

const NAMES = ['S', 'setToday', 'routeFor', 'recordAnswer', 'noteAnswer', 'completeStage', 'addDays', 'restoreFrom', 'backupObj', 'scoreProfile', 'scWeak', 'scFactor', 'scStartLv', 'SCORES', 'genLv', 'GEN', 'BK'];
const START = '2026-10-19';
const rng = (seed) => { let r = seed; return () => { r = (r * 1664525 + 1013904223) >>> 0; return r / 4294967296; }; };

function play(C, days, rand) {
  const subj = {}, newN = { 国: 0, 英: 0, 理: 0, 社: 0 };
  for (let i = 0; i < days; i++) {
    const date = C.addDays(START, i), wd = new Date(date + 'T00:00:00').getDay();
    if (wd < 1 || wd > 5) continue;
    C.setToday(date);
    for (const st of C.routeFor(date)) {
      if (st.kind === 'session' && st.items.length) {
        if (st.id === 'sub') subj[st.subj] = (subj[st.subj] || 0) + 1;
        let ok = 0;
        for (const it of st.items) {
          if (!C.S.srs[it.id] && newN[it.subj] !== undefined && it.k !== 'gen') newN[it.subj]++;
          const g = rand() < 0.85; C.recordAnswer(it, g); C.noteAnswer(g); if (g) ok++;
        }
        C.completeStage(date, st.id, { ok, n: st.items.length, sec: st.items.length * 12 });
      } else C.completeStage(date, st.id, { ok: 0, n: 0, sec: 0, min: st.min || 1 });
    }
  }
  return { subj, newN };
}

test('はじめて開くと、受け取ったテストの点数が入っている（5教科・8回ぶん）', () => {
  const C = loadCore(NAMES);
  assert.equal(C.S.sc.length, 8);
  assert.ok(C.S.sc.every((x) => ['国', '数', '英', '理', '社'].every((j) => typeof x.s[j] === 'number')));
  assert.equal(C.S.sc.reduce((t, x) => t + ['国', '数', '英', '理', '社'].reduce((u, j) => u + x.s[j], 0), 0) / 40 > 60, true);
});

test('苦手度：国語がいちばん高く、数学が低い（直近3回・新しいほど重く）', () => {
  const C = loadCore(NAMES);
  const w = Object.fromEntries(['国', '数', '英', '理', '社'].map((j) => [j, C.scWeak(j)]));
  assert.ok(w.国 > 0.6, `国語 ${w.国}`);
  assert.ok(w.国 > w.社 && w.社 > w.理, JSON.stringify(w));
  assert.ok(w.数 < -0.4, `数学 ${w.数}`);
  assert.equal(C.scStartLv('数'), 2, '数学の点が85点以上なので、計算はLv.2から');
  assert.equal(C.scStartLv('国'), 1);
  assert.ok(C.scFactor('国') > 1.2 && C.scFactor('数') < 1 && C.scFactor('数') >= 0.85);
  assert.equal(C.genLv('lin_eq'), 2, 'はじめて出す数学の計算は、Lv.2から');
});

test('点数がないとき（記録なし）は、出題を変えない', () => {
  const C = loadCore(NAMES); C.S.sc = [];
  assert.equal(C.scWeak('国'), 0); assert.equal(C.scFactor('国'), 1); assert.equal(C.scStartLv('数'), 1); assert.equal(C.genLv('lin_eq'), 1);
});

test('テストの点が低い国語は「国語の日」が多く、新しい国語の問題も多い（点がないときと くらべて）', () => {
  const A = loadCore(NAMES), B = loadCore(NAMES); B.S.sc = [];
  const a = play(A, 90, rng(5)), b = play(B, 90, rng(5));
  assert.ok((a.subj.国 || 0) > (b.subj.国 || 0), `国語の日：点数あり ${a.subj.国} / なし ${b.subj.国}`);
  assert.ok(a.newN.国 > b.newN.国, `新しい国語：点数あり ${a.newN.国} / なし ${b.newN.国}`);
  for (const j of ['英', '理', '社']) assert.ok((a.subj[j] || 0) >= 3, `${j}の日が、まったく出ない週がある`);
});

test('れんぞく日数・記録は、点数を入れたあとも引きつがれる（バックアップを戻しても、保存したデータを開いても）', () => {
  const C = loadCore(NAMES);
  const old = { streak: 12, best: 20, xp: 3400, days: { '2026-10-20': { ok: 1, n: 10, c: 8 } }, srs: { x: { b: 2, n: 1, w: 0, d: 5 } }, nick: 'はる' };   // 点数のなかった、古い保存データ
  let S = C.restoreFrom(old);   // restoreFrom は、新しい S を返す
  assert.equal(S.streak, 12); assert.equal(S.best, 20); assert.equal(S.xp, 3400);
  assert.deepEqual(Object.keys(S.days), ['2026-10-20']); assert.ok(S.srs.x);
  assert.equal(S.sc.length, 8, '点数の記録が、はじめて入る');
  const sc2 = S.sc.slice(); S.sc.push({ d: '2026-11', label: '中2 2学期 期末', s: { 国: 70, 数: 90, 英: 80, 理: 80, 社: 70 }, a: {} });
  const back = JSON.parse(JSON.stringify(C.backupObj())); S = C.restoreFrom(back);
  assert.equal(S.sc.length, sc2.length + 1, '足した記録は、バックアップで残る');
  assert.equal(S.streak, 12);
});

test('あたらしい点数を足すと、その分が出題に反映される（国語が上がれば、苦手度が下がる）', () => {
  const C = loadCore(NAMES);
  const before = C.scWeak('国');
  for (let i = 0; i < 3; i++) C.S.sc.push({ d: '2026-1' + i, label: 't' + i, s: { 国: 85, 数: 90, 英: 80, 理: 80, 社: 70 }, a: {} });
  assert.ok(C.scWeak('国') < before - 0.5, `${before} → ${C.scWeak('国')}`);
});
