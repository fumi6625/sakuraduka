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
 if(f.k==='svg')return `<figure class="ntf svg">${f.svg}${cap(f)}</figure>`;
 return'';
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
/* 問題からひらく（it）か、カードだけをひらく（id） */
function noteSheet(it,id){
 const n=id?NOTE_BY[id]:noteFor(it);if(!n)return;
 let top='';
 if(it&&!id){
  const V=PL&&PL.V&&PL.cur&&PL.cur.it===it?PL.V:present(it),ct=correctText(V)||V.reveal||'',st=it.k==='gen'?String(it.exp||'').split('\n').filter(Boolean):[];
  top=`<div class="ntq"><span class="mini">この問題</span><p>${esc(V.q)}</p><p><span class="chp ok">こたえ</span> <b>${esc(ct)}</b></p>${st.length?figHTML({k:'flow',steps:st}):V.exp?`<p>${nl(V.exp)}</p>`:''}</div>`;
 }
 openSheet(`<h2>${esc(n.t)}</h2>${top}${noteBody(n)}${relHTML(it&&!id?relatedFor(it):noteItems(n.id).length?shuffle(noteItems(n.id)).slice(0,3):[])}${noteLinks(n)}`,'note');
}
function relShow(i){
 const x=NREL[i],el=$('#rel'+i);if(!x||!el)return;const V=present(x);
 el.innerHTML=`<b>${esc(correctText(V)||V.reveal||'')}</b>${V.exp?`<br>${nl(V.exp)}`:''}`;el.hidden=false;
 const b=el.previousElementSibling;if(b)b.hidden=true;
}
/* 図かん：カードを教科ごとに見て回れるページ */
let NTS='数';
function renderNotes(){
 const el=$('#ntBox');if(!el)return;
 const L=NOTES.filter(n=>n.s===NTS),u=[...new Set(L.map(n=>n.u))];
 el.innerHTML=`<div class="seg">${SJL.map(s=>`<button data-act="noteSubj" data-a="${s}" aria-pressed="${s===NTS}">${SJN[s]}</button>`).join('')}</div>
  ${u.map(x=>`<div class="card"><h2>${esc(x)}</h2><div class="row">${L.filter(n=>n.u===x).map(n=>`<button class="bt sm" data-act="noteOpen" data-a="${esc(n.id)}">${esc(n.t)}</button>`).join('')}</div></div>`).join('')}`;
}
