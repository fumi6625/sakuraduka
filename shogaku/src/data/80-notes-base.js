/* くわしい解説カード（NOTES）。書き方は docs/NOTES-SPEC.md。81〜89 のファイルが NOTES.push({...}) で足していく */
const NOTES=[];
/* 見本（このとおりの形で書く） */
NOTES.push({
 id:'m-wari-sansu',s:'数',u:'割合',t:'割合って、何をくらべている？',for:['MQ|割合','G|percent'],kw:['もとにする量','くらべる量'],
 point:'割合（わりあい）は「もとにする量を1と見たとき、くらべる量がいくつ分か」を表す数だよ。',
 fig:[{k:'svg',svg:'<svg viewBox="0 0 340 170"><rect x="50" y="30" width="240" height="30" rx="4" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2.5"/><rect x="50" y="90" width="96" height="30" rx="4" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.5"/><line x1="146" y1="24" x2="146" y2="126" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 4"/><text x="220" y="50" font-size="14" text-anchor="middle" fill="var(--on)">もと：定員 50人</text><text x="98" y="110" font-size="14" text-anchor="middle" fill="var(--on)">希望 20人</text><text x="50" y="148" font-size="14" text-anchor="middle" fill="var(--ink)">0</text><text x="146" y="148" font-size="14" text-anchor="middle" fill="var(--ink)">0.4</text><text x="290" y="148" font-size="14" text-anchor="middle" fill="var(--ink)">1</text></svg>',cap:'50人を1と見ると、20人は0.4（40%）'},
  {k:'steps',rows:[['割合 ＝ くらべる量 ÷ もとにする量','20 ÷ 50 ＝ 0.4'],['くらべる量 ＝ もとにする量 × 割合','50 × 0.4 ＝ 20'],['もとにする量 ＝ くらべる量 ÷ 割合','20 ÷ 0.4 ＝ 50']],cap:'3つの式は、同じ関係を言いかえただけ'}],
 body:['「50人のうちの20人」と「10人のうちの8人」。人数は20人が多いけれど、うまり具合は8人のほうが上。もとの大きさがちがうから、**もとを1にそろえて**くらべるんだ。'],
 miss:'「〜の」「〜をもとにすると」の前にある量が、もとにする量。大きい数がもと、とはかぎらないよ。',
 more:'1をこえる割合もある。50人の定員に60人が希望したら、60÷50＝1.2（120%）だよ。',link:[]
});
