/* ===== くわしい解説カードと、関連する問題（画面に触れない部分） =====
   1問ごとに、いちばん合うカードを選ぶ：カードの for（教材|タグ）に合うもののうち、キーワード kw が問題・答えにたくさん出てくるもの。
   どれも当たらなければ、そのタグの1枚目（単元のまとめ）を出す */
const noteKey=it=>it.k==='gen'?'G|'+it.gid:it.bank+'|'+(it.tag||'');
const noteHit=(f,key)=>key===f||key.startsWith(f+'/')||key.startsWith(f+'|');
const NOTE_BY={};NOTES.forEach(n=>NOTE_BY[n.id]=n);
const noteAns=it=>String(it.a||it.c||it.m||it.en||it.disp||(it.seq?it.seq.join(' '):'')||'')+(it.k==='verb'?' '+it.base:'')+(it.k==='word'||it.k==='yomi'?' '+(it.ja||it.r||''):'')+(it.bank==='JW'?' '+it.c+(/］([ぁ-ん]*)/.exec(it.q)||['',''])[1]:'');
const noteQ=it=>String(it.q||it.w||it.ja||it.base||'')+(it.k==='mc'||it.k==='read'||it.k==='listen'?'':'')+(it.text&&it.k==='listen'?' '+it.text:'')+(it.q0?' '+it.q0:'');
function noteFor(it){
 if(!it||it.k==='mist')return null;
 if(it._nt!==undefined)return it._nt?NOTE_BY[it._nt]:null;
 const key=noteKey(it),q=noteQ(it),a=noteAns(it),e=String(it.exp||'');let best=null,bs=-1;
 for(const n of NOTES){
  if(!n.for.some(f=>noteHit(f,key)))continue;
  let s=0;for(const k of n.kw||[]){const l=Math.min(6,k.length);if(a.includes(k))s+=l*3;if(q.includes(k))s+=l*2;if(e.includes(k))s+=l}
  if(n.re&&new RegExp(n.re,'i').test(it.k==='word'?it.en:q+' '+a))s+=9;
  if(it.k==='read'&&n.for.includes(key))s+=99;   // 長文は、その文章のカード（段落のつくり）を先に出す
  if(s>bs){bs=s;best=n}
 }
 it._nt=best?best.id:'';return best;
}
/* 関連する問題を n 問：おなじカードの、べつの問題（まだやっていない問題を先に。生成問題は、おなじ型を数字を変えて）。記録はしない */
const REL_K={mc:1,qa:1,term:1,syn:1,word:1,yomi:1,verb:1,self:1,order:1,seq:1};
let NOTE_ITEMS=null;
function noteItems(id){
 if(!NOTE_ITEMS){NOTE_ITEMS={};for(const b in BK)BK[b].items.forEach(it=>{if(!REL_K[it.k])return;const n=noteFor(it);if(n)(NOTE_ITEMS[n.id]||(NOTE_ITEMS[n.id]=[])).push(it)})}
 return NOTE_ITEMS[id]||[];
}
function relatedFor(it,n=3){
 const nt=noteFor(it),out=[];if(!nt)return out;
 if(it.k==='gen')for(const lv of [it.lv,Math.min(3,it.lv+1)]){let g=null;for(let t=0;t<12;t++){g=makeGen(it.gid,lv,newSeed());if(g.q!==it.q&&!out.some(o=>o.q===g.q))break}if(g&&g.q!==it.q&&!out.some(o=>o.q===g.q))out.push(g)}
 const L=shuffle(noteItems(nt.id).filter(x=>x!==it&&x.id!==it.id)),un=L.filter(x=>!S.srs[x.id]),se=L.filter(x=>S.srs[x.id]);
 for(const x of [...un,...se]){if(out.length>=n)break;out.push(x)}
 return out.slice(0,n);
}
