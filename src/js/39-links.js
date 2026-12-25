/* ===== くらべる・つなげる（画面に触れない部分） =====
   敬語と古語の比較表（KEIGO・KOGO：84-jp-compare.js）／歴史のつながり（HEV＝なぜ起きて何が変わったか、HTH＝時代をこえる つながりの糸、HPOW＝勢力図：89-zlinks.js） */
const txOf=it=>({a:noteAns(it),q:noteQ(it),e:String(it.exp||'')});
/* kw の当たり具合：答え×3・問題×2・解説×1（長い言葉ほど強い） */
const kwHit=(kw,x)=>(kw||[]).reduce((s,k)=>{const l=Math.min(8,k.length);return s+(x.a.includes(k)?l*3:0)+(x.q.includes(k)?l*2:0)+(x.e.includes(k)?l*.5:0)},0);
const bestBy=(L,x,min=2)=>{let b=-1,bs=min-.01;L.forEach((e,i)=>{const s=kwHit(e.kw,x);if(s>bs){bs=s;b=i}});return b};
const isHist=it=>!!it&&(it.bank==='OT'||it.bank==='OQ'&&String(it.tag).startsWith('歴史/'));

/* 敬語：1つの言葉を、尊敬語・謙譲語・丁寧語で ならべてくらべる */
SIM.jKeigoHyo={t:'敬語くらべ（尊敬・謙譲・丁寧）',s:'国',q:1,for:['JG|敬語','JC|敬語'],kw:['敬語','尊敬','謙譲','丁寧','先生','お客','申','召し','いただ','ご覧','拝見','伺','参','おっしゃ','いらっしゃ'],
 c:[{k:'w',t:'もとの言葉',sel:KEIGO.map(k=>k.w),v:0}],
 at:it=>{const i=bestBy(KEIGO.map(k=>({kw:[...k.son,...k.ken,...k.w.split(/[・／/]/).map(w=>'「'+w.replace(/（.*/,'')+'」')]})),txOf(it));return i<0?null:{w:i}},
 draw(v){const k=KEIGO[v.w];return{svg:'',figs:[{k:'table',head:['「'+k.w+'」の','言い方','例文'],rows:[['尊敬語\n相手がする','**'+k.son.join('・')+'**',k.ex[0]],['謙譲語\n自分がする','**'+k.ken.join('・')+'**',k.ex[1]],['丁寧語\nです・ます','**'+k.tei.join('・')+'**',k.ex[2]]]}],html:k.n||''}}};
/* 古語：昔の意味と、今の意味をくらべる */
SIM.jKogoHyo={t:'古語くらべ（昔の意味・今の意味）',s:'国',q:1,for:['JG|古語の意味','JG|古文のきまり','JG|古典の作品','JG|歴史的仮名遣い','JR'],kw:KOGO.flatMap(k=>k.kw),
 c:[{k:'w',t:'古語',sel:KOGO.map(k=>k.w),v:0}],
 at:it=>{const i=bestBy(KOGO,txOf(it));return i<0?null:{w:i}},
 draw(v){const k=KOGO[v.w];return{svg:'',figs:[{k:'table',head:['「'+k.w+'」',k.t||'言葉'],rows:[['昔の意味','**'+k.old+'**'],['今の言葉では',k.now],['古文の例',k.ex+(k.src?'\n（'+k.src+'）':'')],['現代語にすると',k.tr]]}],html:k.n||''}}};

/* 英語：ていねいさのちがい（同じ内容でも、言い方でひびきが変わる。lv 1=友だち・強い 〜 5=とてもていねい） */
const enHit=(L,it)=>{const x=it.k==='word'?it.en:noteQ(it)+' / '+noteAns(it);return L.findIndex(e=>new RegExp(e.re,it.k==='word'?'i':'').test(x))};
SIM.ePolite={t:'ていねいさくらべ',s:'英',for:['EG','EO','EC','EL','EW'],kw:['ていねい','丁寧'],
 c:[{k:'p',t:'場面',sel:EPOL.map(p=>p.t),v:0}],
 at:it=>{const i=enHit(EPOL,it);return i<0?null:{p:i}},
 draw(v){const P=EPOL[v.p];return{svg:'',figs:[{k:'table',head:['ていねいさ','言い方','ひびき'],rows:P.L.map(l=>['★'.repeat(l[0])+'☆'.repeat(5-l[0]),'**'+l[1]+'**\n'+l[2],l[3]])}],html:P.n||''}}};
/* 英語：同じ単語でも、文の中の場所・形で、意味と使い方が変わる */
SIM.eMulti={t:'同じ単語、ちがう意味',s:'英',for:['EG','EO','EC','EW','EV'],kw:['意味が変わる','いろいろな意味'],
 c:[{k:'w',t:'単語',sel:EMUL.map(p=>p.w),v:0}],
 at:it=>{const i=enHit(EMUL,it);return i<0?null:{w:i}},
 draw(v){const P=EMUL[v.w];return{svg:'',figs:[{k:'table',head:['形（まわりの文法）','意味','例文'],rows:P.u.map(u=>['**'+u[0]+'**',u[1],u[2]+'\n'+u[3]])}],html:P.n||''}}};

/* 歴史：なぜ起きて、何が変わったか（1つのできごとを、背景→きっかけ→結果→のちの時代と、立場ごとの目で見る） */
const hevFor=it=>{if(!isHist(it))return null;const i=bestBy(HEV,txOf(it),4);return i<0?null:HEV[i]};
/* つながりの糸：この問題の言葉が出てくる糸を2本まで。at＝いまの場所 */
function threadsFor(it,max=2){
 if(!isHist(it))return[];const x=txOf(it);
 return HTH.map(t=>{const i=bestBy(t.n,x,4);return{t,at:i,s:i<0?0:kwHit(t.n[i].kw,x)}}).filter(o=>o.at>=0).sort((p,q)=>q.s-p.s).slice(0,max);
}
/* 勢力図：国や勢力の丸（大きさ＝力の目安）と、関係の線 */
const HP_C={'同盟':'var(--green)','対立':'var(--red)','支配':'var(--orange)','交流':'var(--cyan)'};
SIM.hPower={t:'勢力図（だれと だれが？）',s:'社',q:1,for:['OQ|歴史','OT'],kw:HPOW.flatMap(p=>p.kw),
 c:[{k:'p',t:'時代',sel:HPOW.map(p=>p.t),v:0}],
 at:it=>{const i=bestBy(HPOW,txOf(it),4);return i<0?null:{p:i}},
 draw(v){const P=HPOW[v.p],B={};P.box.forEach(b=>B[b.n]=b);let s='';
  P.ar.forEach(a=>{const f=B[a.f],t=B[a.t],L=Math.hypot(t.x-f.x,t.y-f.y),u=(t.x-f.x)/L,w=(t.y-f.y)/L,o=a.o||0,x1=f.x+u*(f.r+3)-w*o,y1=f.y+w*(f.r+3)+u*o,x2=t.x-u*(t.r+4)-w*o,y2=t.y-w*(t.r+4)+u*o,c=HP_C[a.k];
   s+=a.k==='同盟'||a.both?sA((x1+x2)/2,(y1+y2)/2,x2,y2,c,4)+sA((x1+x2)/2,(y1+y2)/2,x1,y1,c,4):a.k==='対立'?sA((x1+x2)/2,(y1+y2)/2,x2,y2,c,4,'6 4')+sA((x1+x2)/2,(y1+y2)/2,x1,y1,c,4,'6 4'):sA(x1,y1,x2,y2,c,4)});
  P.box.forEach(b=>{s+=sC(b.x,b.y,b.r,b.c?'var(--'+b.c+')':'var(--yellow)','var(--ink)');const L=b.n.split('\n'),fs=Math.min(14,(b.r*2-6)/Math.max(...L.map(z=>z.length)));L.forEach((z,i)=>s+=sT(b.x,b.y+5+(i-(L.length-1)/2)*15,z,{s:Math.max(12,fx0(fs)),c:'var(--on)'}))});
  P.ar.forEach(a=>{if(!a.l)return;const f=B[a.f],t=B[a.t],x=(f.x+t.x)/2+(a.lx||0),y=(f.y+t.y)/2+(a.ly||0),w=[...a.l].length*12+8;s+=sR(x-w/2,y-13,w,18,'var(--pn)','',5)+sT(x,y,a.l,{s:12})});
  const ks=[...new Set(P.ar.map(a=>a.k))];ks.forEach((k,i)=>{s+=sL(12+i*80,226,34+i*80,226,HP_C[k],5,k==='対立'?'6 4':'')+sT(38+i*80,231,k,{a:'start',s:13})});
  return{svg:sW(240,s),html:P.h}}};
