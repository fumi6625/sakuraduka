/* ===== 解説をさがす：言葉から、カード・じっくり講座・動かせる図・くらべる表・歴史のつながりを見つける（画面に触れない） =====
   見出しのキー（S.nh＝さいきん見た／S.nf＝お気に入り に入れる）：n:カード d:講座 s:動かせる図[:中の項目] h:できごと t:つながりの糸 */
const FD_KIND={n:'カード',d:'じっくり講座',s:'図・表',h:'なぜ起きた？',t:'つながりの糸'};
const fdN=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s*_「」『』・]/g,'');
const fdPlain=s=>String(s||'').replace(/<[^>]+>/g,' ').replace(/\*\*/g,'').replace(/\s+/g,' ');
/* 中の項目ごとに さがせる図・表：[項目の名前, さがす文, 開くときの値] */
const FD_SUB={
 jKeigoHyo:()=>KEIGO.map((k,i)=>[k.w,[...k.son,...k.ken,...k.tei,...k.ex,k.n].join(' '),{w:i},'敬語くらべ']),
 jKogoHyo:()=>KOGO.map((k,i)=>[k.w,[k.old,k.now,k.ex,k.tr,k.n].join(' '),{w:i},'古語くらべ']),
 jDokun:()=>DOKUN.map((k,i)=>[k.w,JSON.stringify([k.u,k.n]),{w:i},'同じ読みの漢字']),
 ePolite:()=>EPOL.map((p,i)=>[p.t,JSON.stringify([p.L,p.n]),{p:i},'ていねいさくらべ']),
 eMulti:()=>EMUL.map((p,i)=>[p.w,JSON.stringify([p.u,p.n]),{w:i},'ちがう意味']),
 hPower:()=>HPOW.map((p,i)=>[p.t,JSON.stringify([p.why,p.end,p.who,p.st.map(q=>[q.l,q.h])]),{p:HP_L.findIndex(x=>x.i===i)},'勢力図'])};
/* 書き方のちがい（左で さがしても、右で見つかる） */
const FD_AL=[['上弦','上げん'],['下弦','下げん'],['ものの燃え方','物の燃え方'],['もののもえかた','物の燃え方'],['物が燃える','物の燃え方'],['もののとけかた','もののとけ方'],['もののとけ方','もののとけ方'],['ものの溶け方','もののとけ方'],['物の溶け方','もののとけ方'],['結露','結ろ'],['乾電池','かん電池'],['割り算','わり算'],['掛け算','かけ算'],['引き算','ひき算'],['足し算','たし算'],['顕微鏡','けんび鏡'],['堆積','たい積'],['浸食','しん食'],['侵食','しん食'],['運搬','運ぱん'],['沸騰','ふっとう'],['沸とう','ふっとう'],['凝結','結ろ'],['磁石の極','極']];
let FD=null;
function fdIndex(){
 if(FD)return FD;const L=[],B={};
 const add=(key,s,t,kw,x,o,n0='')=>{const e=Object.assign({key,s,t,kw:(kw||[]).filter(k=>typeof k==='string'),x:fdPlain(x)},o);e.nt=fdN(t);e.nk=e.kw.map(fdN);e.nx=fdN(e.x.replace(/（[ぁ-んー]+）/g,''))+' '+fdN(n0);L.push(e);B[key]=e};
 NOTES.forEach(n=>add('n:'+n.id,n.s,n.t,n.kw,[n.point,...(n.body||[]),n.miss,n.more,...(n.fig||[]).map(f=>f.k==='svg'?(String(f.svg).match(/>[^<]+</g)||[]).join(' ').replace(/[<>]/g,''):f.k==='sim'?'':JSON.stringify(f))].join(' '),0,n.u));
 DEEP.forEach(d=>add('d:'+d.id,d.s,d.t,d.kw,d.st.map(c=>c.t+' '+c.h).join(' '),{hs:d.hs},d.u));
 Object.keys(SIM).forEach(id=>{const m=SIM[id];if(!m.s)return;if(FD_SUB[id])FD_SUB[id]().forEach(([t,x,v,p])=>add('s:'+id+':'+t,m.s,p+'：'+t,[t],x,{sim:id,v}));else add('s:'+id,m.s,m.t,m.kw,m.kwx||'',{sim:id})});
 HEV.forEach(e=>add('h:'+e.t,'社',e.t,e.kw,[e.y,e.long,e.cause,e.res,e.aft].join(' ')));
 HTH.forEach(t=>add('t:'+t.t,'社',t.t,t.kw,t.n.map(x=>x.y+x.l+x.d).join(' ')));
 return FD={L,B};
}
const fdBy=k=>fdIndex().B[k];
/* ひらがなで入れても見つかるように、「漢字（かな）」と漢字の読みの問題から、読みの表を作る */
let FD_R=null,FD_A=null;
function fdRead(q){
 if(!FD_R){FD_R={};const put=(r,k)=>{r=fdN(r);if(r.length>1&&k)(FD_R[r]||(FD_R[r]=new Set())).add(fdN(k))};
  const scan=x=>{for(const m of String(x).matchAll(/([一-龠々ヶ]{2,8})（([ぁ-んー]{2,12})）/g))put(m[2],m[1])};
  YOMI_W.split('\n').forEach(l=>{const [k,r]=l.split('|');put(r,k)});fdIndex().L.forEach(e=>scan(e.x));for(const b in BK)BK[b].items.forEach(it=>{scan([it.q,it.a,it.exp].join(' '));if(it.k==='yomi'&&it.r&&/^[一-龠々]+$/.test(it.w||''))put(it.r,it.w)})}
 const o=new Set();if(/^[ぁ-んー]{2,}$/.test(q))for(const r in FD_R)if(r===q)FD_R[r].forEach(k=>o.add(k));const ex=o.size;if(q.length>2)for(const r in FD_R)if(r!==q&&r.startsWith(q))FD_R[r].forEach(k=>o.add(k));return[...o].slice(0,8).map((k,i)=>[k,i<ex?.9:.4]);   // 読みがぴったりの言葉を先に
}
/* 答えにその言葉が入っている問題 → そのカード */
function fdAns(q){
 if(!FD_A){FD_A=[];for(const b in BK)BK[b].items.forEach(it=>{if(REL_K[it.k])FD_A.push([fdN(noteAns(it)),it])})}
 const o={};let n=0;for(const [a,it] of FD_A){if(q.length<2||!a.includes(q))continue;const c=noteFor(it);if(c){const k='n:'+c.id;o[k]=Math.max(o[k]||0,a===q?34:14)}if(++n>80)break}
 return o;
}
function fdTerm(q){
 const o={},K=fdRead(q),sh=q.length<=3&&K.some(k=>k[1]>.8);[[q,1],...K].forEach(([w,m])=>{
  const A=fdAns(w),en=/^[a-z']+$/.test(w),re=en?new RegExp('(^|[^a-z])'+w+'($|[^a-z])'):null,has=(s)=>s.includes(w);
  fdIndex().L.forEach(e=>{
   const word=en?re.test(e.t.toLowerCase()):has(e.nt);let s=0;
   if(e.nt===w||(e.sim&&e.nk[0]===w))s=100;else if(word)s=(60+(e.hs?20:Math.max(0,20-e.nt.length)))*(sh&&w===q&&!e.sim?.4:1);else if(e.nk.includes(w))s=40;else if(!en&&w.length>1&&e.nk.some(has))s=26;
   if(A[e.key])s=Math.max(s,20)+A[e.key];
   if(!s&&w.length>1){if(en?re.test(e.x.toLowerCase()):has(e.nx))s=8+Math.min(6,(e.nx.split(w).length-1)*2)}
   if(s)o[e.key]=Math.max(o[e.key]||0,s*m);
  })});
 return o;
}
/* さがす。言葉は空白で区切ると「どちらも入っているもの」。見つからなければ、後ろをけずって近いものを出す（near） */
function findNotes(text,max){
 text=String(text||'').normalize('NFKC');FD_AL.forEach(([a,b])=>{text=text.split(a).join(b)});
 const run=q=>{const T=String(q).normalize('NFKC').split(/\s+/).map(fdN).filter(Boolean).slice(0,4);if(!T.length)return[];const R=T.map(fdTerm);
  return Object.keys(R[0]).filter(k=>R.every(r=>r[k])).map(k=>({e:fdBy(k),p:R.reduce((a,r)=>a+r[k],0)})).sort((a,b)=>b.p-a.p||(a.e.hs&&b.e.hs?0:a.e.t.length-b.e.t.length))};
 let r=run(text),near='';const s=String(text).trim();
 if(!r.length){   // 漢字・カタカナ・英字のまとまりを長い順に → その頭をけずる → ひらがなは頭から
  const U=[...s.matchAll(/[一-龠々ヶ]+|[ァ-ヶー]+|[A-Za-z']+|[0-9]+/g)].map(m=>m[0]).filter(x=>x.length>1).sort((a,b)=>b.length-a.length),C=[...U];
  C.unshift(...s.split(/[のをはがとにで\s、。？?]|って|とは|から/).filter(x=>x.length>1&&!/^(求め方|やり方|しかた|仕方|使い方|作り方|意味|なに|何|ちがい|違い|こと|もの|わけ|理由|覚え方|おぼえ方|読み方|書き方)$/.test(x)).sort((a,b)=>b.length-a.length));   // 「速さの求め方」→「速さ」
  U.concat(/^[ぁ-んー]+$/.test(s)?[s]:[]).forEach(u=>{for(let n=u.length-1;n>=(/^[ぁ-ん]/.test(u)?3:2);n--)C.push(u.slice(0,n))});
  for(const w of C){r=run(w);if(r.length){near=w;break}}
 }
 return{L:r.slice(0,max||30).map(x=>x.e),n:r.length,near};
}
/* 見つかった所の前後を、短く */
function fdSnip(e,text){
 if(!e.x.trim())return'';
 const w=String(text||'').trim().split(/\s+/)[0]||'';const i=w?e.x.toLowerCase().indexOf(w.toLowerCase()):-1;return(i>18?'…':'')+e.x.slice(Math.max(0,i-18),Math.max(0,i-18)+58).trim()+'…';
}
const nhAdd=k=>{if(!fdBy(k))return;S.nh=[k,...(S.nh||[]).filter(x=>x!==k)].slice(0,30);save()};
const nfHas=k=>(S.nf||[]).includes(k);
const nfTgl=k=>{S.nf=nfHas(k)?S.nf.filter(x=>x!==k):[k,...(S.nf||[])].slice(0,100);save()};
