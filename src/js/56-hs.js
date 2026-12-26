/* ===== 近くの高校（服部天神駅から7km圏）：くらべる表・1校ずつの基本情報・ホームの「きょうの高校」 =====
   データは src/data/17-schools.js（SCHOOLS）。わからない項目は「未確認」と出す（数字を作らない）。偏差値は民間サイトの目安 */
const HS={f:'all',s:'km',v:'card',cur:''};
const hsAll=()=>typeof SCHOOLS!=='undefined'?SCHOOLS:[];
const hsGet=k=>hsAll().find(x=>x.short===k);
const hsHen=x=>{const v=(x.hensachi||[]).map(h=>+h.value).filter(n=>n>0);return v.length?{lo:Math.min(...v),hi:Math.max(...v)}:null};
const hsHenTxt=x=>{const h=hsHen(x);return h?(h.lo===h.hi?String(h.hi):h.lo+'〜'+h.hi):'未確認'};
const hsNat=x=>x.results&&typeof x.results.nationalTotal==='number'?x.results.nationalTotal:null;
const hsSum=o=>o?Object.values(o).filter(v=>typeof v==='number').reduce((a,b)=>a+b,0):null;
const hsKKDR=x=>x.results?hsSum(x.results.kankandouritsu):null;
const hsStu=x=>x.students&&x.students.total?x.students:null;
const hsRatio=x=>{const s=hsStu(x);return s&&s.boys!=null&&s.girls!=null&&s.total?`男${Math.round(s.boys/s.total*100)}：女${Math.round(s.girls/s.total*100)}`:x.gender==='女子'?'女子校':x.gender==='男子'?'男子校':'未確認'};
const hsKind=x=>x.kind==='私立'?(x.pref==='兵庫'?'私立（兵庫）':'私立'):x.kind;
function hsList(){
 let L=hsAll().slice();
 const f=HS.f;
 if(f==='pub')L=L.filter(x=>x.kind!=='私立');else if(f==='pri')L=L.filter(x=>x.kind==='私立');else if(f==='co')L=L.filter(x=>x.gender==='共学');else if(f==='girl')L=L.filter(x=>x.gender==='女子');
 const key={km:x=>x.km,hen:x=>-(hsHen(x)||{hi:-1}).hi,stu:x=>-((hsStu(x)||{}).total||-1),nat:x=>-(hsNat(x)??-1)}[HS.s]||(x=>x.km);
 return L.sort((a,b)=>key(a)-key(b)||a.km-b.km);
}
const hsTags=x=>(x.summaryTags||[]).map(t=>`<span class="chp">${esc(t)}</span>`).join('');
function hsCard(x){
 return `<div class="hsc" data-act="hsOpen" data-a="${esc(x.short)}" role="button" tabindex="0">
  <div class="hsh"><b>${esc(x.short)}</b><span class="mini">${esc(hsKind(x))}・${esc(x.gender||'')}・${x.km}km</span>${x.short==='桜塚'?'<span class="chp xp">目標</span>':''}${x.extra?'<span class="chp">7km圏の少し外</span>':''}</div>
  <div class="hsm"><span>偏差値 <b>${esc(hsHenTxt(x))}</b></span><span>生徒 <b>${hsStu(x)?hsStu(x).total+'人':'未確認'}</b></span>${hsNat(x)!==null?`<span>国公立 <b>${hsNat(x)}</b></span>`:''}</div>
  <p class="hss">${esc(x.summary||'（まとめは未確認）')}</p><div class="hst">${hsTags(x)}</div></div>`;
}
function hsTable(L){
 const td=v=>`<td>${v===null||v===undefined||v===''?'<span class="mini">未確認</span>':v}</td>`;
 const prob=x=>x.exam&&x.exam.problem?['国','数','英'].map(j=>x.exam.problem[j]||'?').join(''):x.kind==='私立'?'<span class="mini">私立</span>':null;
 return `<div class="tw"><table class="hstab"><tr><th>学校</th><th>km</th><th>種別</th><th>偏差値</th><th>生徒数</th><th>男女比</th><th>問題<br>国数英</th><th>倍率</th><th>国公立</th><th>関関同立</th><th>ひとこと</th></tr>
  ${L.map(x=>`<tr data-act="hsOpen" data-a="${esc(x.short)}"><th>${esc(x.short)}</th>${td(x.km)}${td(esc(hsKind(x))+'<br><span class="mini">'+esc(x.gender||'')+'</span>')}${td(esc(hsHenTxt(x)))}${td(hsStu(x)?hsStu(x).total:null)}${td(esc(hsRatio(x)))}${td(prob(x))}${td(x.exam&&x.exam.bairitsu&&x.exam.bairitsu.value?x.exam.bairitsu.value:null)}${td(hsNat(x))}${td(hsKKDR(x))}${td('<span class="mini">'+esc((x.summaryTags||[]).join('・'))+'</span>')}</tr>`).join('')}</table></div>`;
}
function renderHs(){
 const el=$('#hsBox');if(!el)return;
 const L=hsList(),btn=(k,v,t)=>`<button class="bt sm${HS[k]===v?' pri':''}" data-act="hsSet" data-a="${k}|${v}" aria-pressed="${HS[k]===v}">${t}</button>`;
 el.innerHTML=`<div class="card"><div class="row hsctl">${btn('f','all','すべて')}${btn('f','pub','府立')}${btn('f','pri','私立')}${btn('f','co','共学')}${btn('f','girl','女子校')}</div>
  <div class="row hsctl"><span class="mini">ならべかえ</span>${btn('s','km','近い順')}${btn('s','hen','偏差値')}${btn('s','stu','生徒数')}${btn('s','nat','国公立大')}</div>
  <div class="row hsctl"><span class="mini">見かた</span>${btn('v','card','カード')}${btn('v','table','表でくらべる')}</div>
  <p class="mini">${L.length}校。押すと、くわしい情報が見られます。</p></div>
  ${HS.v==='table'?`<div class="card">${hsTable(L)}</div>`:`<div class="hsl">${L.map(hsCard).join('')}</div>`}
  ${typeof HS_HYOGO_PUB!=='undefined'&&HS_HYOGO_PUB.length?`<div class="card"><h2>参考：兵庫県の公立高校（7km圏）</h2><p class="mini">大阪府に住んでいると、兵庫県の公立高校は受験できません（私立は受験できます）。</p><p class="mini">${HS_HYOGO_PUB.map(x=>esc(x.name)+'（'+x.km+'km）').join('、')}</p></div>`:''}`;
}
const hsSrc=u=>u?`<a href="${esc(u)}" target="_blank" rel="noopener" class="mini">出典</a>`:'';
const hsNum=o=>o?Object.entries(o).filter(([,v])=>typeof v==='number').map(([k,v])=>esc(k)+v).join('・'):'';
function renderHs1(){
 const x=hsGet(HS.cur),el=$('#hs1Box');if(!el||!x)return;
 $('#hs1T').textContent=x.short+'高校';
 const row=(h,v)=>`<tr><th>${h}</th><td>${v||'<span class="mini">未確認</span>'}</td></tr>`;
 const st=hsStu(x),R=x.results||null,E=x.exam||null,P=x.privateInfo||null,C=x.clubs||null;
 const hen=(x.hensachi||[]).map(h=>`${esc(h.course||'')} <b>${esc(String(h.value))}</b> <span class="mini">（${esc(h.year||'')}・${h.srcType==='民間'?'民間サイトの推定':'出典'}）</span>${hsSrc(h.src)}`).join('<br>');
 const exam=E&&E.problem?`学力検査：国${esc(E.problem.国||'?')}・数${esc(E.problem.数||'?')}・英${esc(E.problem.英||'?')}問題、倍率タイプ${esc(E.ratioType||'?')}（${esc(E.year||'')}）${hsSrc(E.src)}${(E.byCourse||[]).length>1?'<br>'+E.byCourse.map(c=>`${esc(c.course)}：国${esc((c.problem||{}).国||'?')}・数${esc((c.problem||{}).数||'?')}・英${esc((c.problem||{}).英||'?')}、タイプ${esc(c.ratioType||'?')}`).join('<br>'):''}${(E.bairitsuByCourse||[]).length?'<br>志願倍率：'+E.bairitsuByCourse.map(c=>`${esc(c.course)} <b>${c.value}</b>倍`).join('、')+`（${esc((E.bairitsu||{}).year||'')}）`+hsSrc((E.bairitsu||{}).src):E.bairitsu&&E.bairitsu.value?`<br>志願倍率 <b>${E.bairitsu.value}</b>倍（${esc(E.bairitsu.year||'')}）${hsSrc(E.bairitsu.src)}`:''}${E.note?`<br><span class="mini">${esc(E.note)}</span>`:''}`:'';
 const pri=P?[P.courses,P.senganHeigan,P.note].filter(Boolean).map(esc).join('<br>')+hsSrc(P.src):'';
 const res=R?`${esc(R.year||'')}<br>${R.nationalTotal!=null?`国公立大 <b>${R.nationalTotal}</b>人 `:''}${hsNum(R.national)}${hsKKDR(x)?`<br>関関同立 <b>${hsKKDR(x)}</b>人（${hsNum(R.kankandouritsu)}）`:''}${hsSum(R.sankinkouryu)?`<br>産近甲龍 <b>${hsSum(R.sankinkouryu)}</b>人（${hsNum(R.sankinkouryu)}）`:''}${R.note?`<br><span class="mini">${esc(R.note)}</span>`:''}${R.srcType==='民間'?'<span class="mini">（民間サイトの集計）</span>':''}${hsSrc(R.src)}`:'';
 el.innerHTML=`<div class="card hs1s"><span class="lb sm y">ひとことで言うと</span><p>${esc(x.summary||'未確認')}</p><div class="hst">${hsTags(x)}</div></div>
  <div class="card"><h2>学校プロフィール</h2><div class="tw"><table class="k">
  ${row('学校',esc(x.name)+'（'+esc(hsKind(x))+'・'+esc(x.gender||'')+'）')}
  ${row('場所',esc(x.addr||'')+(x.station?'／'+esc(x.station):'')+`<br><span class="mini">服部天神駅から直線で約${x.km}km${x.extra?'（7km圏の少し外。'+esc(x.extra.replace(/^7km圏の少し外。?/,''))+'）':''}</span>`)}
  ${row('学科・コース',(x.courses||[]).map(esc).join('、'))}
  ${row('偏差値の目安',hen)}
  ${row('生徒数',st?`<b>${st.total}</b>人${st.boys!=null&&st.girls!=null?`（男子${st.boys}・女子${st.girls}）`:''} <span class="mini">${esc(st.year||'')}</span>${hsSrc(st.src)}`:'')}
  ${row('男女比',esc(hsRatio(x)))}
  ${x.kind==='私立'?row('私立の入試・費用',pri):row('入試',exam)}
  ${row('学風',(x.culture||[]).map(esc).join('<br>')+hsSrc(x.cultureSrc))}
  ${row('部活',C?esc((C.list||[]).join('・'))+((C.notable||[]).length?'<br><b>実績</b>：'+(C.notable||[]).map(esc).join('／'):'')+hsSrc(C.src):'')}
  ${row('進学実績',res)}
  ${row('行事',(x.events||[]).map(esc).join('・'))}
  </table></div>
  ${(x.unknown||[]).length?`<p class="mini">未確認：${(x.unknown||[]).map(esc).join('、')}</p>`:''}
  <p class="mini">確認日：${esc(x.verified||x.checked||'')}（調査のあと、別の係が出典と照らし合わせて確認）。非公式のまとめです。偏差値は民間サイトの目安で、公式の合格ラインではありません。かならず学校の公式サイトでも確かめてください。</p>
  <div class="row">${x.url?`<a class="bt sm" href="${esc(x.url)}" target="_blank" rel="noopener">公式サイト</a>`:''}${x.short==='桜塚'?'<button class="bt sm" data-page="school">桜塚高校のページ（入試のしくみ）</button>':''}<button class="bt sm gh" data-act="hsBack">← 一覧へ</button></div></div>`;
}
/* ホームの「きょうの高校」（日がわり）：見に行きたくなるように、ひとことと数字を1つ */
function hsToday(date){
 const L=hsAll().filter(x=>x.summary);if(!L.length)return'';
 const x=L[dn(date)%L.length],first=String(x.summary).split('。')[0]+'。';
 return `<div class="card hstoday"><div class="rowh"><span class="lb sm c">きょうの高校</span><span class="mini">服部天神駅から${x.km}km</span></div>
  <h2>${esc(x.short)}高校 <span class="mini">${esc(hsKind(x))}・${esc(x.gender||'')}</span></h2><p>${esc(first)}</p><div class="hst">${hsTags(x)}</div>
  <div class="row"><button class="bt sm pri" data-act="hsOpen" data-a="${esc(x.short)}">くわしく見る</button><button class="bt sm" data-page="hs">近くの高校をくらべる（${hsAll().length}校）</button></div></div>`;
}
