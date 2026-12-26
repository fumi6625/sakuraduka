/* ===== 英語の動かせる図（書き方：docs/SIMS-SPEC.md）。色の役：だれが＝cyan・どうする＝yellow・何を＝lime・どこで＝orange・いつ＝purple・合図の言葉＝pink ===== */
{
const C={S:'var(--cyan)',V:'var(--yellow)',O:'var(--lime)',P:'var(--orange)',T:'var(--purple)',N:'var(--pink)'},I='var(--ink)',X2='var(--tx2)',ON='var(--on)';
const wd=(t,s)=>[...t].reduce((a,c)=>a+(/[\x20-\x7e]/.test(c)?.58:1),0)*s;
/* 言葉の箱を横にならべる。L=[[言葉,色,点線？],…] */
const row=(L,y,o={})=>{const s=o.s||15,h=o.h||32,g=o.g===undefined?6:o.g,W=L.map(q=>wd(q[0],s)+(o.p||14)),T=W.reduce((a,b)=>a+b,0)+g*(L.length-1);let x=o.x===undefined?170-T/2:o.x,z='';
 const p=L.map((q,i)=>{const b={x,w:W[i],c:x+W[i]/2};z+=q[2]?`<rect x="${fx0(x)}" y="${y}" width="${fx0(W[i])}" height="${h}" rx="5" fill="none" stroke="${X2}" stroke-width="1.5" stroke-dasharray="4 3"/>`+sT(b.c,y+h/2+s*.36,q[0],{s,c:X2}):sR(x,y,W[i],h,C[q[1]]||'var(--pn)',I,5)+sT(b.c,y+h/2+s*.36,q[0],{s,c:C[q[1]]?ON:I});x+=W[i]+g;return b});return{z,p}};
const low=t=>String(t||'').toLowerCase();

/* 語順：日本語の箱を、英語の席へ1つずつ動かす */
SIM.nGojun={t:'言葉の箱を、英語の席へ',s:'英',for:['EO','EC'],kw:['語順','をします。','で遊びました','へ行きました'],
 c:[{k:'m',t:'文をえらぶ',opt:['サッカー','朝ごはん','イルカ'],v:0},{k:'k',t:'動かした箱の数',min:0,max:5,step:1,v:1,u:'こ'}],draw(v){
 const D=[{j:[['わたしは','S'],['日曜日に','T'],['公園で','P'],['サッカーを','O'],['します','V']],e:['I','play','soccer','in the park','on Sundays.']},
  {j:[['わたしは','S'],['毎朝','T'],['家で','P'],['パンを','O'],['食べます','V']],e:['I','eat','bread','at home','every morning.']},
  {j:[['わたしは','S'],['きのう','T'],['海で','P'],['イルカを','O'],['見ました','V']],e:['I','saw','dolphins','in the sea','yesterday.']}][v.m];
 const O=['S','V','O','P','T'],Q=['だれが？','どうする？','何を？','どこで？','いつ？'],k=v.k,J=row(D.j.map(q=>[q[0],q[1],k>O.indexOf(q[1])]),36,{s:13,h:28,p:9,g:4}),R=row(D.e.map((t,i)=>[t,O[i]]),138,{s:12,h:28,p:8,g:4});let s=sT(8,24,'日本語の順番',{a:'start'})+sT(8,190,'英語の席（左から順に）',{a:'start'});
 R.p.forEach(p=>{s+=`<rect x="${fx0(p.x)}" y="138" width="${fx0(p.w)}" height="28" rx="5" fill="none" stroke="${X2}" stroke-width="1.5" stroke-dasharray="4 3"/>`});
 if(k){const i=k-1,a=J.p[D.j.findIndex(q=>q[1]===O[i])],b=R.p[i];s+=sA(a.c,68,b.c,134,'var(--pink)',4)}
 R.p.slice(0,k).forEach((p,i)=>{s+=row([[D.e[i],O[i]]],138,{s:12,h:28,p:8,x:p.x}).z});
 return{svg:sW(202,s+J.z),html:k?`${k}こめの席は「**${Q[k-1]}**」→ **${D.e[k-1].replace('.','')}**${k===2?'\n日本語では最後だった動作の言葉が、**2番目**へとんできた！':k===5?`\n完成：**${D.e.join(' ')}**`:''}\n席の順番：だれが → どうする → 何を → どこで → いつ`:'「＋」をおして、箱を1つずつ英語の席へ動かそう。\nまず「だれが」の箱からだよ。'}}};

/* 文の形：am・are ／ like ／ can で、「〜ない」と質問の作り方がちがう */
SIM.nBun={t:'「〜ない」と質問の形',s:'英',for:['EG|できること','EG|好きなもの','EG|人の紹介','EO|小5'],kw:['Do you','Can you','Yes, ','No, ',"don't","can't"],
 c:[{k:'k',t:'使う言葉',opt:['are','like','can'],v:1},{k:'f',t:'文の形',opt:['ふつう','〜ない','質問'],v:2}],
 at:it=>{const t=noteQ(it)+' '+noteAns(it),q=/\?/.test(t),n=/n't|\bnot\b/.test(t);if(it.bank==='EO'&&!q&&!n)return null;return/\b[Cc]an('t)? |can('t)?\b/.test(t)?{k:2,f:q?2:n?1:0}:/\b(Do|do|don't)\b/.test(t)?{k:1,f:q?2:n?1:0}:/\b(Is|Are|isn't) /.test(t)?{k:0,f:q?2:1}:undefined},
 draw(v){
 const A=[[['You','S'],['are','V'],['happy.','O']],[['You','S'],['like','V'],['dogs.','O']],[['You','S'],['can','N'],['swim.','V']]][v.k];
 const B=[[A,[['You','S'],['are','V'],['not','N'],['happy.','O']],[['Are','V'],['you','S'],['happy?','O']]],
  [A,[['You','S'],["don't",'N'],['like','V'],['dogs.','O']],[['Do','N'],['you','S'],['like','V'],['dogs?','O']]],
  [A,[['You','S'],["can't",'N'],['swim.','V']],[['Can','N'],['you','S'],['swim?','V']]]][v.k][v.f];
 const a=row(A,34,{s:16,g:8}),b=row(B,124,{s:16,g:8}),mv=v.k===0?'V':'N';let s=sT(8,23,'もとの文',{a:'start'});
 A.forEach((q,i)=>B.forEach((r,j)=>{if(q[1]===r[1])s+=v.f===2&&q[1]===mv&&v.k!==1?sA(a.p[i].c,68,b.p[j].c,121,C[mv],6):sL(a.p[i].c,66,b.p[j].c,124,C[q[1]],3)}));
 s+=a.z+b.z+sT(8,180,['ふつうの文','「〜ない」の文','質問の文'][v.f]+(v.f===2?'　答え：'+['Yes, I am. / No, I am not.',"Yes, I do. / No, I don't.","Yes, I can. / No, I can't."][v.k]:''),{a:'start'});
 const H=[['**are** は「＝（イコール）」の役。\nあなた ＝ happy（うれしい気分）だよ。','**are** のすぐうしろに not をおく。\ndo は使わないよ。','**are** が、自分でいちばん前へ動く。\n答えは am を使う（聞かれた「あなた」は、わたしのことだから）。'],
  ['**like** は、気持ちや動作を表す言葉。\nare は、いっしょに使わないよ。',"助っ人（すけっと）の **don't** を、like の前に入れる。\nlike の形は、そのまま。",'助っ人の **Do** を、いちばん前につける。\nうしろの you like dogs の順番は、そのまま。答えも **do** で。'],
  ['**can** は「できる」の合図。\n動作の言葉の前におくよ。',"can を **can't** に変えるだけ。\ndo は使わないよ。",'**can** が、自分でいちばん前へ動く。\n答えも **can** で。']][v.k][v.f];
 return{svg:sW(192,s),html:H}}};

/* 時計と時こくの言い方 */
{
const N=['','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'],TE=['','','twenty','thirty','forty','fifty'],mn=m=>m===5?'oh five':m===10?'ten':m===15?'fifteen':TE[Math.floor(m/10)]+(m%10?'-five':'');
SIM.nTokei={t:'時計を英語で言おう',s:'英',for:['EG|時間と日課','EO|小5','EL','EC|小5'],kw:["o'clock",'何時','起きる時こく','時に起き','時にねます'],q:1,
 c:[{k:'h',t:'時',min:1,max:12,step:1,v:7,u:'時'},{k:'m',t:'分',min:0,max:55,step:5,v:30,u:'分'}],
 at:it=>{const a=noteAns(it),q=noteQ(it),x=a.match(/^(\d{1,2})時$/)||a.match(/^(\d{1,2}):(\d\d)/)||q.match(/(\d{1,2}):(\d\d)/)||q.match(/(\d{1,2})時に/);if(x)return +x[1]>12||(+(x[2]||0))%5?undefined:{h:+x[1],m:+(x[2]||0)};const w=N.indexOf(a);if(w>0&&/time/.test(q))return{h:w,m:0};const y=a.match(/at (\w+)( thirty)?\./);return y&&N.indexOf(y[1])>0?{h:N.indexOf(y[1]),m:y[2]?30:0}:undefined},
 draw(v){const X=100,Y=104,r=84,A=(d,l)=>[X+Math.sin(d*Math.PI/180)*l,Y-Math.cos(d*Math.PI/180)*l];let s=sC(X,Y,r,'var(--pn)',I);
 for(let i=1;i<=12;i++){const[a,b]=A(i*30,68);s+=sT(a,b+5,i,{s:14})}
 const h=A(v.h%12*30+v.m/2,40),m=A(v.m*6,58);s+=sL(X,Y,h[0],h[1],'var(--orange)',8)+sL(X,Y,m[0],m[1],'var(--cyan)',5)+sC(X,Y,6,I);
 s+=sR(204,40,122,40,'var(--orange)',I,8)+sT(265,66,N[v.h],{s:18,c:ON})+sR(204,112,122,40,'var(--cyan)',I,8)+sT(265,138,v.m?mn(v.m):"o'clock",{s:18,c:ON})+sT(265,32,'短いはり（時）')+sT(265,104,'長いはり（分）');
 return{svg:sW(200,s),html:`${v.h}時${v.m?v.m+'分':''} → **It's ${N[v.h]} ${v.m?mn(v.m):"o'clock"}.**\n${v.m?`**時 → 分** の順に、数を2つならべるだけ。${v.m===5?'5分は「0（oh）5」と読むよ。':''}`:"ちょうどの時こくは、数のあとに **o'clock**。"}\n「〜時に」と言うときは、**at** をつけて **at ${N[v.h]}${v.m?' '+mn(v.m):''}** だよ。`}}};
}

/* 道案内：歩く向き・角の数・曲がる方向 */
{
const L=[['library','図書館'],['bank','銀行'],['school','学校']],R=[['park','公園'],['hospital','病院'],['station','駅']];
SIM.nMichi={t:'道案内の地図を歩こう',s:'英',for:['EG|道案内','EO|小5','EL|小5'],kw:['straight','corner','right','left','曲が'],q:1,
 c:[{k:'t',t:'どちらへ曲がる？',opt:['right（右）','left（左）'],v:0},{k:'n',t:'何こ目の角？',opt:['first（1つ目）','second（2つ目）','third（3つ目）'],v:1},{k:'d',t:'歩く向き',opt:['上へ','下へ'],v:0}],
 at:it=>{const t=low(noteQ(it)+' '+noteAns(it));if(/all right/.test(t)||!/corner|turn|straight|on your|曲が/.test(t))return undefined;return{t:/left|左/.test(t)&&!/turn right/.test(t)?1:0,n:/third|3つ目/.test(t)?2:/second|2つ目/.test(t)?1:0,d:0}},
 draw(v){const up=v.d===0,ys=[44,114,184],i=up?2-v.n:v.n,y=ys[i],rt=(v.t===0)===up,ST=up?222:6;let s='';
 const rd=(x1,y1,x2,y2)=>sL(x1,y1,x2,y2,X2,26)+sL(x1,y1,x2,y2,'var(--pn)',21);
 s+=sL(170,4,170,226,X2,27);ys.forEach(q=>s+=sL(92,q,248,q,X2,27));s+=sL(170,4,170,226,'var(--pn)',22);ys.forEach(q=>s+=sL(92,q,248,q,'var(--pn)',22));
 const bx=(x,q,p,on)=>sR(x,q-22,80,44,on?'var(--yellow)':'var(--pn)',I,7)+sT(x+40,q-3,p[0],{s:14,c:on?ON:I})+sT(x+40,q+14,p[1],{s:12,c:on?ON:I});
 ys.forEach((q,j)=>{s+=bx(10,q,L[j],j===i&&!rt)+bx(250,q,R[j],j===i&&rt)});
 const s0=up?214:16,ex=rt?242:98;s+=sL(170,s0,170,y,'var(--pink)',6)+sA(170,y,ex,y,'var(--pink)',6)+sC(170,s0,8,'var(--cyan)',I);
 for(let k=0;k<=v.n;k++){const q=up?ys[2-k]:ys[k];s+=sC(191,q+(up?24:-24),9,'var(--lime)',I)+sT(191,q+(up?24:-24)+5,k+1,{s:13,c:ON})}
 const g=(rt?R:L)[i];
 return{svg:sW(230,s),html:`**Go straight. Turn ${v.t?'left':'right'} at the ${['first','second','third'][v.n]} corner.**\n→ ${g[1]}（${g[0]}）に着くよ。\n${up?'青い丸の人は、上へ歩いている。右・左は図のとおり。':`下へ歩く人の${v.t?'左':'右'}は、図では**${rt?'右':'左'}**がわ！`}右・左は、**歩いている人から見て**決まるよ。`}}};
}

/* 場所を表す言葉 */
{
const L=[['in','〜の中に','box'],['on','〜の上に（くっついて）','desk'],['under','〜の下に','desk'],['by','〜のそばに','house'],['next to','〜のとなりに','house'],['near','〜の近くに','house'],['in front of','〜の前に','house'],['behind','〜のうしろに','house'],['between','（2つの）間に','two']];
SIM.nBasho={t:'どこにある？ 場所の言葉',s:'英',for:['EG|道案内','EO','EW','EL|小5'],kw:['near','next to','behind','between','under','のとなり','の近く'],q:1,
 c:[{k:'p',t:'場所の言葉',sel:L.map(x=>x[0]+' '+x[1]),v:4}],
 at:it=>{const w=low(it.k==='word'?it.en:''),W=L.map(x=>x[0]);if(it.k==='word'){const i=W.indexOf(w);return i<0?null:{p:i}}
  const t=low(noteQ(it)+' '+noteAns(it));for(const i of [4,6,7,8,5])if(t.includes(W[i]))return{p:i};return/( ) to the/.test(t)&&/next/.test(t)?{p:4}:null},
 draw(v){const[w,j,k]=L[v.p],ball=(x,y,r=17)=>sC(x,y,r,'var(--pink)',I),
  tree=(x,y)=>sR(x-6,y-34,12,34,'var(--orange)',I)+sC(x,y-54,26,'var(--lime)',I),
  house=(x,y)=>sR(x-42,y-66,84,66,'var(--cyan)',I)+`<polygon points="${x-52},${y-66} ${x+52},${y-66} ${x},${y-106}" fill="var(--yellow)" stroke="${I}" stroke-width="2.5"/>`+sR(x-11,y-32,22,32,'var(--orange)',I);
  let s=sL(10,172,330,172,X2,2),e='';
  if(k==='box'){s+=sR(120,100,100,72,'var(--pn)',I)+ball(170,136,20)+sR(120,142,100,30,'var(--yellow)',I)+sL(120,100,98,84)+sL(220,100,242,84);e='The ball is in the box.'}
  else if(k==='desk'){s+=sR(100,92,140,14,'var(--yellow)',I)+sL(112,106,112,172,I,5)+sL(228,106,228,172,I,5)+(w==='on'?ball(170,73):ball(170,154));e=`The ball is ${w} the desk.`}
  else if(k==='two'){s+=house(70,172)+house(270,172)+tree(170,172);e='The tree is between the two houses.'}
  else{const hx=w==='near'?100:130;if(w==='behind')s+=sC(170,56,34,'var(--lime)',I);s+=house(hx+(w==='behind'?40:w==='in front of'?40:0),172);if(w==='in front of')s+=sR(130,158,12,34,'var(--orange)',I)+sC(136,138,25,'var(--lime)',I);
   if(w==='next to'||w==='by')s+=tree(214,172);if(w==='near')s+=tree(262,172)+sL(158,186,230,186,X2,2,'4 4')+sT(194,204,'少しはなれている');e=`The tree is ${w} the house.`}
  const H={in:'入れ物や部屋の **中** に入っているとき。',on:'上に **くっついて** いるとき。',under:'物の **真下** のあたりにあるとき。',by:'**すぐそば** にあるとき。next to と同じ場面でも使えるよ。','next to':'**すぐとなり** にならんでいるとき。間に、ほかの物がないよ。',near:'**近く** にあれば使える。となりでなくてもいいよ。','in front of':'物の **正面のがわ** にあるとき。この家は、ドアのあるほうが正面。',behind:'物の **うしろがわ** にあるとき。一部がかくれて見えることも。',between:'**2つの物の間** にあるとき。うしろは A and B の形か、two 〜s。'}[w];
 return{svg:sW(214,s),html:`**${e}**\n${w}＝${j}。${H}`}}};
}

/* 今（ふだん）のことと、過去のこと */
{
const D=[['play','played','soccer','サッカーをする'],['go','went','to the park','公園へ行く'],['eat','ate','ramen','ラーメンを食べる'],['see','saw','my friends','友だちに会う'],['have','had','curry','カレーを食べる'],['make','made','lunch','昼ごはんを作る'],['buy','bought','bread','パンを買う'],['visit','visited','my grandmother','祖母（そぼ）をたずねる'],['enjoy','enjoyed','fishing','つりを楽しむ'],['take','took','pictures','写真をとる'],['read','read','books','本を読む'],['swim','swam','in the pool','プールで泳ぐ'],['write','wrote','letters','手紙を書く'],['run','ran','in the park','公園で走る'],['ride','rode','a bike','自転車に乗る'],['sing','sang','songs','歌を歌う'],['do','did','my homework','宿題をする'],['get','got','up at six','6時に起きる'],['am','was','happy','うれしい（am の形）']];
SIM.nToki={t:'ふだんのことと、過去のこと',s:'英',for:['EG|過去のできごと','EG|思い出','EO|小6','EV'],kw:['過去','ました。','でした。'],
 c:[{k:'w',t:'動作',sel:D.map(d=>d[0]+' '+d[3]),v:1},{k:'t',t:'いつのこと？',opt:['いつも日曜日に','この前の日曜日に'],v:1},{k:'f',t:'文の形',opt:['ふつう','〜ない','質問'],v:0}],
 at:it=>{if(it.k==='verb'){const i=D.findIndex(d=>d[0]===it.base);return i<0?null:{w:i,t:1,f:0}}if(/\b(was|were)\b/i.test(noteAns(it))||/\bwas \( \)|were \( \)/.test(noteQ(it)))return{w:18,t:1,f:0};const a=' '+low(noteAns(it)).replace(/[.?!]/g,' ')+' ',q=low(noteQ(it)),dy=q.match(/did you (\w+)/);if(dy&&/^ did(n't)? $/.test(a))return{w:Math.max(1,D.findIndex(d=>d[0]===dy[1])),t:1,f:2};const i=D.findIndex(d=>d[1]!=='read'&&a.includes(' '+d[1]+' '));return i>=0&&!/^i do|didn't/.test(q)?{w:i,t:1,f:0}:/\bdid you/.test(q)?{w:1,t:1,f:2}:/didn't/.test(q+a)?{w:1,t:1,f:1}:it.bank==='EO'?null:undefined},
 draw(v){const[b,p,o,j]=D[v.w],past=v.t===1,f=v.f,y=/^my /.test(o)&&f===2?o.replace('my','your'):o,w=past?'last Sunday':'on Sundays',X=f===2?'?':'.';
 const am=b==='am',T=am?[[['I','S'],[past?p:b,'V'],[y,'O']],[['I','S'],[past?p:b,'V'],['not','N'],[y,'O']],[[past?'Were':'Are','V'],['you','S'],[y,'O']]][f]:[[['I','S'],[past?p:b,'V'],[y,'O']],[['I','S'],[past?"didn't":"don't",'N'],[b,'V'],[y,'O']],[[past?'Did':'Do','N'],['you','S'],[b,'V'],[y,'O']]][f];
 const r=row(T,20,{s:15,g:5,p:12}),r2=row([[w+X,'T']],60,{s:15});let s=r.z+r2.z;
 s+=sA(20,140,322,140,X2,3)+sT(284,166,'今')+sL(284,130,284,150,I,3)+sT(60,166,'過去')+sT(322,166,'先',{});
 if(past)s+=sC(110,140,12,'var(--pink)',I)+sT(110,120,'1回・もう終わった');else{for(let i=0;i<8;i++)s+=sC(50+i*36,140,8,'var(--lime)',I);s+=sT(170,120,'何度もくり返す')}
 const same=b===p;
 return{svg:sW(178,s),html:am?[`「わたし ＝ うれしい」の「＝」が、**${past?'was':'am'}**。\n${past?'過去なら am・is → was、are → were に変わるよ。':'過去にすると、am が was に変わるよ。'}`,`**${past?'was':'am'}** のすぐうしろに **not**。\nwas not は、短く wasn't とも言えるよ。`,`**${past?'Were':'Are'}** が、いちばん前へ動く。you だから ${past?'were':'are'} の仲間だよ。\n答えは Yes, I ${past?'was':'am'}. か No, I ${past?'was':'am'} not.`][f]:past?[same?'**read** は、過去も同じつづり。\n読み方だけ「リード」→「**レッド**」に変わるよ。':/ed$/.test(p)?`終わったことだから **${b} → ${p}**。\nうしろに **ed** をつけるなかまだよ。`:`終わったことだから **${b} → ${p}**。\ned をつけずに、形が変わるなかま。まるごと覚えよう。`,`過去の印（しるし）は **didn't** が持つ。\nだから **${b}** は、もとの形にもどるよ。`,`過去の印は **Did** が持つ。\nだから **${b}** は、もとの形にもどるよ。答えは Yes, I did. か No, I didn't.`][f]:[`いつもしていることは、もとの形の **${b}**。\n「この前の日曜日に」に変えて、くらべてみよう。`,`**don't** を **${b}** の前に入れる。\n過去にすると、don't が didn't に変わるよ。`,`助っ人の **Do** を前につける。\n過去にすると、Do が Did に変わるよ。`][f]}}};
}

/* 3文で書く：どこへ行った → 何をした → どうだった */
{
const P=[['the sea','海へ行きました。',['I saw small fish.','They were cute.','小さな魚を見ました。','かわいかったです。'],['I ate shaved ice.','It was delicious.','かき氷を食べました。','おいしかったです。'],['I enjoyed swimming.','It was fun.','泳ぐのを楽しみました。','楽しかったです。']],
['the zoo','動物園へ行きました。',['I saw a big lion.','It was cool.','大きなライオンを見ました。','かっこよかったです。'],['I ate ice cream.','It was delicious.','アイスを食べました。','おいしかったです。'],['I enjoyed drawing.','It was fun.','絵をかくのを楽しみました。','楽しかったです。']],
['Kyoto','京都へ行きました。',['I saw old temples.','They were beautiful.','古いお寺を見ました。','美しかったです。'],['I ate tofu.','It was delicious.','とうふを食べました。','おいしかったです。'],['I enjoyed walking.','It was great.','歩くのを楽しみました。','すばらしかったです。']],
['a festival','お祭りに行きました。',['I saw fireworks.','They were beautiful.','花火を見ました。','美しかったです。'],['I ate yakisoba.','It was delicious.','やきそばを食べました。','おいしかったです。'],['I enjoyed dancing.','It was fun.','おどるのを楽しみました。','楽しかったです。']]];
SIM.nSan={t:'3文で思い出を書こう',s:'英',for:['EC','EG|思い出','EG|過去のできごと'],kw:['思い出','夏休み','2文で','My best memory'],
 c:[{k:'p',t:'行った所',opt:['海','動物園','京都','お祭り'],v:0},{k:'a',t:'したこと',opt:['見た','食べた','楽しんだ'],v:2}],draw(v){
 const d=P[v.p],x=d[2+v.a],E=['I went to '+d[0]+'.',x[0],x[1]],J=[d[1],x[2],x[3]],K=['どこへ行った？','何をした？','どうだった？'],c=['P','V','N'];let s='';
 E.forEach((e,i)=>{const y=14+i*66;s+=sR(10,y,112,46,C[c[i]],I,8)+sT(66,y+28,K[i],{s:14,c:ON})+sR(136,y,194,46,'var(--pn)',I,8)+sT(233,y+20,e,{s:15})+sT(233,y+38,J[i],{s:12,c:X2});if(i<2)s+=sA(66,y+48,66,y+65,I,4)});
 const th=/^They/.test(x[1]);
 return{svg:sW(206,s),html:`3つの質問に答えるだけで、3文できる！\n${th?`見た物が2つ以上だから、3文目は **They were**。`:'3文目は「それは〜でした」の **It was**。'}\nぜんぶ終わったことだから、**went・${x[0].split(' ')[1]}・${th?'were':'was'}** と、過去の形でそろえるよ。`}}};
}
}
