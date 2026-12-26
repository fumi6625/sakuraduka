// 近くの高校（服部天神駅から7km圏）のデータ：形・出典・言い方を確かめる。
//   node --test tests/schools.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadCore } from '../scripts/headless.mjs';

const C = loadCore(['SCHOOLS', 'HS_HYOGO_PUB']);
const L = C.SCHOOLS;

test('7km圏の高校がそろっている（桜塚をふくむ・距離は7.0km以内。少し外は保護者の希望の学校だけ・近い順）', () => {
  assert.ok(L.length >= 30, `${L.length}校`);
  assert.ok(L.some((x) => x.short === '桜塚'));
  for (const x of L) assert.ok(x.km > 0 && (x.km <= 7.0 || (x.extra && x.km <= 8)), `${x.short} ${x.km}km`);   // 7km圏の少し外は、保護者の希望で足した学校（extra）だけ
  for (let i = 1; i < L.length; i++) assert.ok(L[i - 1].km <= L[i].km, '近い順');
  assert.equal(new Set(L.map((x) => x.short)).size, L.length, '短い名前が重ならない');
});

test('どの高校にも「ひとことで言うと」と目印があり、根拠のない言い方をしない', () => {
  const bad = /屈指|人気|有名|名門|トップ|すごい|一流|評判|口コミ/;
  for (const x of L) {
    assert.ok(x.summary && x.summary.length >= 20 && x.summary.length <= 220, `${x.short} のまとめ`);
    assert.ok(/\d/.test(x.summary), `${x.short} のまとめに、根拠の数字がない`);
    assert.ok(!bad.test(x.summary), `${x.short}：${x.summary.match(bad)}`);
    assert.ok(Array.isArray(x.summaryTags) && x.summaryTags.length >= 1 && x.summaryTags.length <= 4, `${x.short} の目印`);
  }
});

test('数字には出典と年度がある（偏差値・生徒数・入試・進学実績）。偏差値は民間と明記', () => {
  for (const x of L) {
    for (const h of x.hensachi || []) { assert.ok(h.src && h.year, `${x.short} 偏差値の出典`); assert.equal(h.srcType, '民間', `${x.short} 偏差値は民間`); }
    if (x.students) assert.ok(x.students.src && x.students.year, `${x.short} 生徒数の出典`);
    if (x.exam && x.exam.problem) assert.ok(x.exam.src && x.exam.year, `${x.short} 入試の出典`);
    if (x.results) assert.ok(x.results.src && x.results.year, `${x.short} 進学実績の出典`);
    assert.ok(['府立', '私立', '国立'].includes(x.kind), `${x.short} の種別`);
    assert.ok(['共学', '男子', '女子'].includes(x.gender), `${x.short} の男女`);
    if (x.kind === '府立') assert.ok(x.exam && x.exam.problem && x.exam.ratioType, `${x.short}：府立は入試の問題の種類と倍率タイプ`);
  }
});

test('個人名や作業用のメモが入っていない／兵庫の公立は参考だけ', () => {
  const s = JSON.stringify(L);
  assert.ok(!/"fixes"|(校長|理事長)[はの]?[ 　]?[一-龥]{1,3}[ 　]?[一-龥]{1,3}(先生|氏)/.test(s), '校長名・修正メモ');
  assert.ok(Array.isArray(C.HS_HYOGO_PUB) && C.HS_HYOGO_PUB.every((x) => x.name && x.km));
  assert.ok(L.every((x) => !(x.pref === '兵庫' && x.kind !== '私立')), '兵庫の公立は一覧に入れない');
});
