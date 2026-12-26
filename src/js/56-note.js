/* ===== くわしい解説のシート：この問題 → 図・表 → なるほど → まちがえやすい所 → 気づき → 関連する問題 ===== */
const nl=s=>esc(s).replace(/\n/g,'<br>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const cap=f=>f.cap?`<figcaption>${nl(f.cap)}</figcaption>`:'';
/* 図・表。svg は自分たちのデータだけ（tests/notes.test.mjs が、危ないタグ・色の直書きを見張る） */
function figHTML(f){
 if(f.k==='table')return `<figure class="ntf"><div class="tw"><table class="ntt">${f.head?`<tr>${f.head.map(h=>`<th>${nl(h)}</th>`).join('')}</tr>`:''}${f.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${nl(c)}</td>`:`<th>${nl(c)}</th>`).join('')}</tr>`).join('')}</table></div>${cap(f)}</figure>`;
 if(f.k==='flow')return `<figure class="ntf"><ol class="ntflow">${f.steps.map(s=>`<li>${nl(s)}</li>`).join('')}</ol>${cap(f)}</figure>`;
 if(f.k==='steps')return `<figure class="ntf"><div class="ntst">${f.rows.map(r=>`<div><b>${nl(r[0])}</b><span>${nl(r[1]||'')}</span></div>`).join('')}</div>${cap(f)}</figure>`;
 if(f.k==='line')return `<figure class="ntf"><ol class="ntline">${f.items.map(x=>`<li><b>${nl(x[0])}</b><span>${nl(x[1])}</span></li>`).join('')}</ol>${cap(f)}</figure>`;
 if(f.k==='vs')return `<figure class="ntf"><div class="ntvs">${[f.a,f.b].map(x=>`<div><b>${nl(x[0])}</b><ul>${x[1].map(y=>`<li>${nl(y)}</li>`).join('')}</ul></div>`).join('')}</div>${cap(f)}</figure>`;
 if(f.k==='sim')return SIM[f.id]?simHTML(f):'';
 if(f.k==='svg')return `<figure class="ntf svg">${f.svg}${cap(f)}</figure>`;
 return'';
}
/* 動かせる図：つまみを動かすと、図と説明が変わる（書きかえるのは図 .simo と説明 .simx だけ。説明の長さが変わっても、つまみが動かないように、説明はつまみの下） */
const simPic=r=>(r.svg||'')+(r.figs||[]).map(figHTML).join('');
const simTxt=r=>`<p class="simt">${nl(r.html||'')}</p>${(r.after||[]).map(figHTML).join('')}`;
const simVal=(c,x)=>c.opt?c.opt[x]:c.sel?c.sel[x]:(c.show?c.show(x):String(x).replace('-','−'))+(c.u||'');
function simHTML(f){
 const m=SIM[f.id],v=simInit(f.id,f.v),r=m.draw(v);
 return `<figure class="ntf svg sim" data-sim="${esc(f.id)}"><span class="lb sm c">動かしてみよう</span> <b>${esc(m.t)}</b>
  <div class="simo">${simPic(r)}</div>${m.c.map(c=>c.opt?`<div class="simc"><span>${esc(c.t)}</span><div class="seg">${c.opt.map((o,i)=>`<button data-act="simOpt" data-a="${esc(c.k)}|${i}" aria-pressed="${i===v[c.k]}">${esc(o)}</button>`).join('')}</div></div>`
   :c.sel?`<label class="simc"><span>${esc(c.t)}</span><span class="simr"><button class="bt sm" data-act="simStep" data-a="${esc(c.k)}|-1" aria-label="前">◀</button><select data-sk="${esc(c.k)}" aria-label="${esc(c.t)}">${c.sel.map((o,i)=>`<option value="${i}"${i===v[c.k]?' selected':''}>${esc(o)}</option>`).join('')}</select><button class="bt sm" data-act="simStep" data-a="${esc(c.k)}|1" aria-label="次">▶</button></span></label>`
   :`<label class="simc"><span>${esc(c.t)}：<b data-sv="${esc(c.k)}">${esc(simVal(c,v[c.k]))}</b></span><span class="simr"><button class="bt sm" data-act="simStep" data-a="${esc(c.k)}|-1" aria-label="へらす">−</button><input type="range" data-sk="${esc(c.k)}" min="${c.min}" max="${c.max}" step="${c.step}" value="${v[c.k]}" aria-label="${esc(c.t)}"><button class="bt sm" data-act="simStep" data-a="${esc(c.k)}|1" aria-label="ふやす">＋</button></span></label>`).join('')}<div class="simx">${simTxt(r)}</div>${cap(f)}</figure>`;
}
function simRead(fig){const v={};SIM[fig.dataset.sim].c.forEach(c=>{if(c.opt){const b=[...fig.querySelectorAll('[data-act=simOpt]')].filter(x=>x.dataset.a.startsWith(c.k+'|'));v[c.k]=Math.max(0,b.findIndex(x=>x.getAttribute('aria-pressed')==='true'))}else v[c.k]=+fig.querySelector(`[data-sk="${c.k}"]`).value});return v}
function simPaint(fig){const id=fig.dataset.sim,v=simRead(fig),r=SIM[id].draw(v);fig.querySelector('.simo').innerHTML=simPic(r);fig.querySelector('.simx').innerHTML=simTxt(r);SIM[id].c.forEach(c=>{const b=fig.querySelector(`[data-sv="${c.k}"]`);if(b)b.textContent=simVal(c,v[c.k])});starSync(fig,v)}
function simTap(el,a,step){
 const fig=el.closest('.sim'),[k,n]=String(a).split('|');if(!fig)return;
 if(step){const r=fig.querySelector(`[data-sk="${k}"]`);if(r.tagName==='SELECT')r.selectedIndex=Math.min(r.options.length-1,Math.max(0,r.selectedIndex+ +n));else if(+n>0)r.stepUp();else r.stepDown()}
 else fig.querySelectorAll('[data-act=simOpt]').forEach(b=>{const p=b.dataset.a.split('|');if(p[0]===k)b.setAttribute('aria-pressed',String(p[1]===n))});
 simPaint(fig);
}
const noteBody=n=>`<p class="ntp"><span class="lb sm y">ポイント</span> ${nl(n.point)}</p>
 ${(n.fig||[]).map(figHTML).join('')}
 ${(n.body||[]).map(p=>`<p>${nl(p)}</p>`).join('')}
 ${n.miss?`<div class="ntb ng"><b>まちがえやすい所</b><p>${nl(n.miss)}</p></div>`:''}
 ${n.more?`<div class="ntb ok"><b>へぇ！とつながる話</b><p>${nl(n.more)}</p></div>`:''}`;
const noteLinks=n=>{const L=(n.link||[]).map(i=>NOTE_BY[i]).filter(Boolean);return L.length?`<h4>つながる解説</h4><div class="row">${L.map(x=>`<button class="bt sm" data-act="noteOpen" data-a="${esc(x.id)}">${esc(x.t)}</button>`).join('')}</div>`:''};
let NREL=[];
function relHTML(L){
 NREL=L;if(!L.length)return'';
 return `<h4>関連する問題</h4><p class="mini">考えてから、答えを見てみよう。（記録には のこりません）</p>${L.map((x,i)=>{
  const V=present(x);return `<div class="ntr"><span class="mini">${esc(itemCat(x))}${V.sub&&V.sub!==itemCat(x)?'・'+esc(V.sub):''}</span><b>${esc(V.q)}</b><button class="bt sm" data-act="relShow" data-a="${i}">答えを見る</button><div class="nta" id="rel${i}" hidden></div></div>`}).join('')}`;
}
/* たたんでおく部分（長くならないように。さわると開く） */
const fold=(t,h,open)=>`<details class="ntfold"${open?' open':''}><summary>${esc(t)}</summary>${h}</details>`;
/* 歴史：なぜ起きて、何が変わったか */
const hevHTML=e=>`<div class="ntfold2"><h4>「${esc(e.t)}」のつながり <span class="mini">${esc(e.y||'')}</span></h4>${figHTML({k:'flow',steps:['**むかしから**：'+e.long,'**きっかけ**：'+e.cause,'**その結果**：'+e.res,'**のちの時代へ**：'+e.aft]})}${(e.eyes||[]).length?figHTML({k:'table',head:['だれの目で？','どう見えた？'],rows:e.eyes}):''}${e.q?`<div class="ntb ok"><b>考えてみよう</b><p>${nl(e.q)}</p></div>`:''}</div>`;
const threadHTML=o=>`<ol class="ntthr">${o.t.n.map((x,i)=>`<li${i===o.at?' class="now"':''}><b>${esc(x.y)} ${esc(x.l)}</b>${i===o.at?'<span class="chp w">いま ここ</span>':''}<p>${nl(x.d)}</p>${x.w&&i<o.t.n.length-1?`<p class="why">なぜ つぎへ？ ${nl(x.w)}</p>`:''}</li>`).join('')}</ol>`;
function linkHTML(it){
 if(!isHist(it))return'';const e=hevFor(it);
 return (e?hevHTML(e):'')+threadsFor(it).map((o,i)=>fold('つながりの糸：'+o.t.t,threadHTML(o),!e&&!i)).join('');
}
/* 問題からひらく（it）か、カードだけをひらく（id） */
function noteSheet(it,id){
 const n=id?NOTE_BY[id]:noteFor(it);if(!n)return;
 let top='';const wy=it&&!id?worldYear(it):null;const dm=it&&!id?deepFor(it):null,dp=[...new Set([dm,...DEEP.filter(d=>(d.notes||[]).includes(n.id)&&(!dm||d.hs)).sort((a,b)=>(a.hs||0)-(b.hs||0))])].filter(Boolean).slice(0,3),sm=simsFor(id?null:it,n),w0=wy!==null&&!(n.fig||[]).some(f=>f.id==='world');
 if(it&&!id){
  const V=PL&&PL.V&&PL.cur&&PL.cur.it===it?PL.V:present(it),ct=correctText(V)||V.reveal||'',st=it.k==='gen'?String(it.exp||'').split('\n').filter(Boolean):[];
  top=`<div class="ntq"><span class="mini">この問題</span><p>${esc(V.q)}</p><p><span class="chp ok">こたえ</span> <b>${esc(ct)}</b></p>${st.length?figHTML({k:'flow',steps:st}):V.exp?`<p>${nl(V.exp)}</p>`:''}</div>`;
 }
 openSheet(`<h2>${esc(n.t)}</h2>${top}${sm[0]&&!w0?figHTML({k:'sim',id:sm[0].id,v:sm[0].v}):''}${noteBody(n)}${dp.map(deepBtn).join('')}${it&&!id?linkHTML(it):''}${sm.slice(w0?0:1).map(x=>fold('動かしてみよう：'+SIM[x.id].t,figHTML({k:'sim',id:x.id,v:x.v}))).join('')}${w0?fold('そのころ世界では？（世界の時間軸）',figHTML({k:'sim',id:'world',v:{y:wy}})):''}${relHTML(it&&!id?relatedFor(it):noteItems(n.id).length?shuffle(noteItems(n.id)).slice(0,3):[])}${noteLinks(n)}${starBtn('n:'+n.id)}`,'note');nhAdd('n:'+n.id);findTop();
}
function relShow(i){
 const x=NREL[i],el=$('#rel'+i);if(!x||!el)return;const V=present(x);
 el.innerHTML=`<b>${esc(correctText(V)||V.reveal||'')}</b>${V.exp?`<br>${nl(V.exp)}`:''}`;el.hidden=false;
 const b=el.previousElementSibling;if(b)b.hidden=true;
}
/* じっくり講座：1コマずつ。コマの図は fig（カードと同じ形。動かせる図も使える）。もどっても見なおせる */
let DP={id:'',i:0};
function deepSheet(id,i){
 const d=DEEP_BY[id];if(!d)return;DP={id,i:Math.max(0,Math.min(d.st.length-1,i||0))};const c=d.st[DP.i],N=d.st.length,last=DP.i===N-1,nx=(d.next||[]).map(x=>DEEP_BY[x]).filter(Boolean);
 openSheet(`<div class="dphd"><span class="chp w">じっくり講座${d.hs?'・高校のさきどり':''}</span><h2>${esc(d.t)}</h2><div class="dpbar" role="img" aria-label="${DP.i+1}／${N}コマ">${d.st.map((_,k)=>`<i${k<=DP.i?' class="on"':''}></i>`).join('')}</div></div>
 <h3>${DP.i+1}．${esc(c.t)}</h3>${(c.fig||[]).map(figHTML).join('')}<p class="dph">${nl(c.h)}</p>${c.q?`<div class="ntrel"><p><b>考えてみよう</b> ${nl(c.q)}</p><button class="bt sm" data-act="deepAns">答えを見る</button><p class="ntb ok" hidden>${nl(c.a)}</p></div>`:''}
 <div class="dpnv"><button class="bt" data-act="deepGo" data-a="${id}|${DP.i-1}"${DP.i?'':' disabled'}>◀ まえ</button>${last?'':`<button class="bt p" data-act="deepGo" data-a="${id}|${DP.i+1}">つぎ ▶</button>`}</div>
 ${last&&nx.length?`<h3>つづきの講座</h3><div class="row">${nx.map(x=>`<button class="bt sm" data-act="deepGo" data-a="${x.id}|0">${esc(x.t)}</button>`).join('')}</div>`:''}${starBtn('d:'+id)}`,'note');if(!DP.i)nhAdd('d:'+id);findTop();
}
const deepBtn=d=>`<button class="bt dpb" data-act="deepGo" data-a="${d.id}|0"><b>${d.hs?'高校のさきどり':'じっくり講座'}</b> ${esc(d.t)} <span class="mini">（${d.st.length}コマ）</span></button>`;
/* 図かんから、動かせる図・つながりの糸・できごとのつながりを、じかに開く */
const SIM_TOP=['hPower','world','jKeigoHyo','jKogoHyo','ePolite','eMulti'];
function simSheet(id){
 openSheet(id==='*th'?`<h2>つながりの糸</h2><p class="mini">時代をこえて、1つのことがどう変わってきたか。糸をえらぶと開くよ。</p>${HTH.map(t=>fold(t.t,threadHTML({t,at:-1}))).join('')}`
  :id==='*hev'?`<h2>なぜ起きた？ どうなった？</h2><p class="mini">できごとをえらぶと、前と後のつながりが開くよ。</p>${hevYear().map(e=>fold(e.y+' '+e.t,hevHTML(e))).join('')}`
  :'','note');
 if(id[0]!=='*')findOpen(FD_SUB[id]?fdIndex().L.find(e=>e.sim===id).key:'s:'+id);
}
/* ☆お気に入り。図・表は、えらんでいる項目に付く（simPaint で書きかえる） */
const starBtn=k=>`<button class="bt sm star" data-act="star" data-a="${esc(k)}" aria-pressed="${nfHas(k)}">${nfHas(k)?'★ お気に入り':'☆ お気に入りに入れる'}</button>`;
function starSync(fig,v){const b=$('#sheet .star');if(!b||!b.dataset.a.startsWith('s:'+fig.dataset.sim))return;const id=fig.dataset.sim;if(!FD_SUB[id])return;
 const c=SIM[id].c[0].k,e=fdIndex().L.filter(x=>x.sim===id&&x.v[c]<=v[c]).pop();if(e)b.outerHTML=starBtn(e.key)}
function findOpen(k){
 const e=fdBy(k),id=k.slice(2);if(!e)return;
 if(k[0]==='n')return noteSheet(null,id);if(k[0]==='d')return deepSheet(id,0);nhAdd(k);
 openSheet((k[0]==='s'?figHTML({k:'sim',id:e.sim,v:e.v}):`<h2>${esc(e.t)}</h2>${k[0]==='h'?hevHTML(HEV.find(x=>x.t===id)):threadHTML({t:HTH.find(x=>x.t===id),at:-1})}`)+starBtn(k),'note');findTop();
}
/* 図かんの上：さがす窓・お気に入り・さいきん見た */
let NTQ='';
const findRow=(e,sn)=>`<button class="fdrow" data-act="findOpen" data-a="${esc(e.key)}"><span class="chp w">${SJN[e.s]}・${FD_KIND[e.key[0]]}</span><b>${esc(e.t)}</b>${sn?`<span class="mini">${esc(sn)}</span>`:''}</button>`;
function findTop(){
 const el=$('#ntTop');if(!el)return;const F=(S.nf||[]).map(fdBy).filter(Boolean),H=(S.nh||[]).map(fdBy).filter(Boolean);
 el.innerHTML=NTQ.trim()?'':`${F.length?`<div class="card"><h2>★ お気に入り</h2>${F.slice(0,5).map(e=>findRow(e)).join('')}${F.length>5?fold('のこり '+(F.length-5)+'こ',F.slice(5).map(e=>findRow(e)).join('')):''}</div>`:''}
  ${H.length?`<div class="card"><h2>さいきん見た解説</h2>${H.slice(0,5).map(e=>findRow(e)).join('')}${H.length>5?fold('もっと前（'+(H.length-5)+'こ）',H.slice(5).map(e=>findRow(e)).join('')):''}</div>`:''}`;
}
function findShow(){
 const el=$('#ntR'),q=NTQ.trim();if(!el)return;$('#ntAll').hidden=!!q;findTop();
 if(!q){el.innerHTML='';return}const r=findNotes(q,30);
 el.innerHTML=`<div class="card"><h2>${r.L.length?(r.near?`「${esc(q)}」はなかったので、「${esc(r.near)}」でさがしたよ`:`「${esc(q)}」の解説 ${r.n>30?'30こ（多いので、言葉を足してみよう）':r.n+'こ'}`):`「${esc(q)}」は見つからなかった`}</h2>${r.L.length?r.L.map(e=>findRow(e,fdSnip(e,r.near||q))).join(''):'<p class="mini">短い言葉や、べつの言い方でためしてみよう。下の「さいきん見た解説」や教科の一覧からも、さがせるよ。</p>'}</div>`;
 if(!r.L.length)$('#ntAll').hidden=false;
}
const hevYear=()=>{const y=e=>{const m=String(e.y).match(/(前)?(\d+)(世紀)?/);return m?(m[1]?-1:1)*(m[3]?m[2]*100-50:+m[2]):/明治/.test(e.y)?1890:/大正/.test(e.y)?1919:/江戸/.test(e.y)?1700:/現代|戦後/.test(e.y)?1960:0};return[...HEV].sort((a,b)=>y(a)-y(b))};
/* 図かん：カードを教科ごとに見て回れるページ */
let NTS='数';
function renderNotes(){
 const el=$('#ntBox');if(!el)return;
 const L=NOTES.filter(n=>n.s===NTS),u=[...new Set(L.map(n=>n.u))];
 el.innerHTML=`<div class="card fdbox"><label for="ntQ"><b>見たい言葉を入れてね</b></label><input id="ntQ" type="search" maxlength="30" autocomplete="off" placeholder="例：光合成、関ヶ原、can" value="${esc(NTQ)}"><p class="mini">ひらがなでも、うろおぼえでもOK。空白で区切ると、しぼりこめるよ。</p></div><div id="ntR"></div><div id="ntTop"></div><div id="ntAll"><div class="seg">${SJL.map(s=>`<button data-act="noteSubj" data-a="${s}" aria-pressed="${s===NTS}">${SJN[s]}</button>`).join('')}</div>
  ${DEEP.some(d=>d.s===NTS)?`<div class="card"><h2>じっくり講座（むずかしい所を、絵で1コマずつ）</h2>${[...new Set(DEEP.filter(d=>d.s===NTS).map(d=>d.u))].map(k=>`<h3>${esc(k)}</h3>${DEEP.filter(d=>d.s===NTS&&d.u===k).map(deepBtn).join('')}`).join('')}</div>`:''}
  <div class="card"><h2>くらべる・動かす・つなげる</h2><div class="row">${NTS==='社'?'<button class="bt sm" data-act="simOpen" data-a="*th">つながりの糸（時代をこえて）</button><button class="bt sm" data-act="simOpen" data-a="*hev">なぜ起きた？どうなった？</button>':''}${Object.keys(SIM).filter(id=>SIM[id].s===NTS).sort((a,b)=>SIM_TOP.includes(b)-SIM_TOP.includes(a)).map(id=>`<button class="bt sm" data-act="simOpen" data-a="${id}">${esc(SIM[id].t)}</button>`).join('')}</div></div>
  ${u.map(x=>`<div class="card"><h2>${esc(x)}</h2><div class="row">${L.filter(n=>n.u===x).map(n=>`<button class="bt sm" data-act="noteOpen" data-a="${esc(n.id)}">${esc(n.t)}</button>`).join('')}</div></div>`).join('')}</div>`;findShow();
}
