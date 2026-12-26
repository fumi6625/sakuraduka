/* ===== 動かせる図：算数6年（書き方は docs/SIMS-SPEC.md、部品は 37-sims.js）。共通の部品は、この { } の中だけで使う ===== */
{
const g6=(a,b)=>b?g6(b,a%b):a,RD=Math.PI/180;
/* 分数：約分した文字・仮分数なら帯分数もそえる */
const fr=(p,q)=>{const g=g6(p,q);p/=g;q/=g;return q===1?String(p):p+'/'+q};
const fm=(p,q)=>{const g=g6(p,q);p/=g;q/=g;return q===1||p<q?'':`（${Math.floor(p/q)}と${p%q}/${q}）`};
const n3=x=>String(Math.round(x*1000)/1000);
const H=(x,y,t,o={})=>{const a=`x="${fx0(x)}" y="${fx0(y)}" font-size="${o.s||13}" text-anchor="${o.a||'middle'}"`;return`<text ${a} fill="var(--pn)" stroke="var(--pn)" stroke-width="5" stroke-linejoin="round">${t}</text><text ${a} fill="var(--ink)">${t}</text>`};
const O=(x,y,t,s=14)=>sT(x,y,t,{s,c:'var(--on)'});
/* たての分数（まん中が y） */
const F=(x,y,p,q,s=15)=>sT(x,y-5,p,{s})+sL(x-s*.7,y,x+s*.7,y,'var(--ink)',2)+sT(x,y+s-1,q,{s});
const poly=(p,c,o=1,d='',w=2.5)=>`<polygon points="${p.map(q=>fx0(q[0])+','+fx0(q[1])).join(' ')}" fill="${c}" fill-opacity="${o}" stroke="var(--ink)" stroke-width="${w}" stroke-linejoin="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const box=(x,y,w,h,c,o=1,d='')=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],c,o,d,1.8);
const seq=(n,g)=>Array.from({length:n},(_,i)=>g(i)).join('');
const reg=n=>Array.from({length:n},(_,i)=>[Math.cos((90+360/n*i)*RD),-Math.sin((90+360/n*i)*RD)]);

/* 分数×分数：正方形を切ってぬる */
const FA=[[1,2],[2,3],[3,4],[4,5]],FB=[[1,2],[2,3],[2,5],[5,6],[1,1]];
SIM.m6Frac={t:'分数×分数を面積で',s:'数',for:['MQ|分数のかけ算','G|frac_mul','G|frac_mix'],kw:['長方形の面積','3/4×2/5','分子どうし','かけられる数より','かける数が1より'],c:[{k:'a',t:'横の長さ',opt:FA.map(p=>p.join('/')),v:2},{k:'b',t:'たての長さ（かける数）',opt:FB.map(p=>p[1]===1?'1':p.join('/')),v:2}],draw(v){
 const [a,m]=FA[v.a],[b,n]=FB[v.b],x=52,y=16,z=160;let s=sR(x,y,z,z,'var(--pn)');
 s+=`<g opacity=".4">${sR(x,y,z*a/m,z,'var(--cyan)')}</g>`+sR(x,y+z*(1-b/n),z*a/m,z*b/n,'var(--orange)');
 for(let i=0;i<=m;i++)s+=sL(x+z*i/m,y,x+z*i/m,y+z,'var(--ink)',i%m?1.4:2.5);for(let i=0;i<=n;i++)s+=sL(x,y+z*i/n,x+z,y+z*i/n,'var(--ink)',i%n?1.4:2.5);
 s+=F(x+z*a/m/2,y+z+20,a,m)+(n===1?sT(28,y+z/2+5,'1',{s:16}):F(28,y+z*(1-b/n/2),b,n));
 s+=sT(276,46,'全部のマス',{s:14})+sT(276,68,`${m}×${n}＝${m*n}こ`,{s:16})+sT(276,104,'オレンジ',{s:14})+sT(276,126,`${a}×${b}＝${a*b}こ`,{s:16})+F(276,164,a*b,m*n,17);
 return{svg:sW(218,s),html:`${a}/${m} × ${n===1?1:b+'/'+n} ＝ **${a*b}/${m*n}**${fr(a*b,m*n)!==a*b+'/'+(m*n)?'　約分して **'+fr(a*b,m*n)+'**':''}\n**分母どうしのかけ算＝全部のマス、分子どうしのかけ算＝ぬったマス**。\n${n===1?'たてが1なら、水色の部分が全部オレンジになる。1をかけても大きさは同じ。':`もとの ${a}/${m}（水色の列）とくらべると、オレンジは小さい。**1より小さい数をかけると、へる**。`}`}}};

/* 分数÷分数：1dL分を求める */
const DA=[[2,5],[3,4],[5,6],[1,2]],DB=[[3,4],[2,3],[2,5],[1,2],[3,2]];
SIM.m6Div={t:'分数÷分数：1dL分',s:'数',for:['MQ|分数のわり算','G|frac_div','MS|説明のしかた'],kw:['逆数','入れかえて','3/4÷2/3','わられる数より'],c:[{k:'a',t:'ぬれた面積',opt:DA.map(p=>p.join('/')+'m²'),v:0},{k:'b',t:'使ったペンキ（わる数）',opt:DB.map(p=>p.join('/')+'dL'),v:0},{k:'k',t:'だんかい',opt:['はじめ','①わる','②かける'],v:0}],draw(v){
 const [a,m]=DA[v.a],[b,n]=DB[v.b],N=Math.max(b,n),w=300/N,x=20,y=60;let s='';
 for(let i=0;i<N;i++){const used=i<b,one=i<n,c=v.k===0?(used?'var(--cyan)':''):v.k===1?(i===0?'var(--yellow)':used?'var(--cyan)':''):(one?'var(--orange)':used?'var(--cyan)':'');s+=c?`<g opacity="${v.k===2&&!one||v.k===1&&i?.45:1}">${box(x+i*w,y,w,50,c)}</g>`:box(x+i*w,y,w,50,'var(--pn)',1,'5 4')}
 s+=sL(x,34,x,44)+sL(x+b*w,34,x+b*w,44)+sL(x,39,x+b*w,39,'var(--ink)',2)+sT(x+b*w/2,26,`${b}/${n}dLで ${a}/${m}m²`,{s:14});
 s+=sL(x,120,x,130)+sL(x+n*w,120,x+n*w,130)+sL(x,125,x+n*w,125,'var(--ink)',2)+sT(x+n*w/2,146,'1dL',{s:14});
 const t1=`${a}/${m} ÷ ${b} ＝ ${fr(a,m*b)}`,t2=`${fr(a,m*b)} × ${n} ＝ ${fr(a*n,m*b)}`;
 s+=sT(170,178,v.k===0?`1マスは 1/${n}dL 分`:v.k===1?'1マス分：'+t1:'1dL分：'+t2,{s:16});
 return{svg:sW(194,s),html:v.k===0?`ペンキ ${b}/${n}dL で ${a}/${m}m² ぬれた。**1dLなら何m²？** 式は ${a}/${m} ÷ ${b}/${n}。\n1マスは 1/${n}dL。水色は ${b}マス、1dLは ${n}マス分。`:v.k===1?`水色は ${b}マス分だから、まず **÷${b}** で1マス分（黄色）を出す。\n${t1}（m²）`:`1dLは ${n}マス分だから、つぎに **×${n}**。${t2}（m²）${fm(a*n,m*b)}\n「÷${b} して ×${n}」をまとめると **× ${b===1?n:n+'/'+b}**。だから、わる数の**逆数**をかける。\n${b<n?`わる数が1より小さいので、答えは ${a}/${m} より**大きい**。`:`わる数が1より大きいので、答えは ${a}/${m} より**小さい**。`}`}}};

/* 円を細かく切って長方形へ */
const CN=[4,8,16,32,64];
SIM.m6Circle={t:'円を切って長方形へ',s:'数',for:['MQ|円の面積','G|circle_area','MS|図形の見方'],kw:['円の面積'],c:[{k:'n',t:'切る数',min:0,max:4,step:1,v:1,show:i=>CN[i]+'こ'},{k:'r',t:'半径',min:1,max:10,step:1,v:10,u:'cm'}],draw(v){
 const n=CN[v.n],r=v.r,q=50,w=Math.PI/n,h=q*Math.sin(w),d=q*Math.cos(w),x=150,y=106,sw=n>32?.6:n>16?1:1.6,st=`stroke="var(--ink)" stroke-width="${sw}"`;let s='';
 const cx=62,cy=y-25;for(let i=0;i<n;i++){const a=2*w*i,b=a+2*w;s+=`<path d="M${cx} ${cy}L${fx0(cx+q*Math.cos(a))} ${fx0(cy-q*Math.sin(a))}A${q} ${q} 0 0 0 ${fx0(cx+q*Math.cos(b))} ${fx0(cy-q*Math.sin(b))}Z" fill="${i%2?'var(--yellow)':'var(--cyan)'}" ${st}/>`}
 for(let i=0;i<n;i++){const a=x+i*h,up=i%2===0;s+=`<path d="M${fx2(a+h)} ${fx2(up?y:y-d)}L${fx2(a)} ${fx2(up?y-d:y)}A${q} ${q} 0 0 ${up?1:0} ${fx2(a+2*h)} ${fx2(up?y-d:y)}Z" fill="${i%2?'var(--yellow)':'var(--cyan)'}" ${st}/>`}
 const L=x+h/2;s+=sL(L,138,L+n*h,138,'var(--ink)',2)+sL(L,133,L,143)+sL(L+n*h,133,L+n*h,143)+sT(L+n*h/2,158,'円周の半分に近い',{s:13});
 s+=sL(138,y-q,138,y,'var(--red)',3)+sT(136,y+18,'半径',{s:13})+sL(cx,cy,cx+q,cy,'var(--red)',3)+sT(170,186,`たて ${r}cm × 横 ${r}×3.14＝${n3(r*3.14)}cm`,{s:15});
 return{svg:sW(200,s),html:`${n}こに切って、上下を交互にならべた。${n<=8?'まだ、でこぼこしている。切る数をふやしてみよう。':n<=16?'だんだん、まっすぐになってきた。':'ほとんど**長方形**に見える！'}\nたては**半径**、横は**円周の半分**（半径×3.14）に近づく。\n面積＝${r}×${r}×3.14＝**${n3(r*r*3.14)}cm²**。切ってならべただけだから、面積はかわらない。`}}};

/* 比の帯 */
SIM.m6Hi={t:'比の帯：全体を分ける',s:'数',for:['MQ|比','G|ratio'],kw:['分ける','全体','1にあたる','比の和'],c:[{k:'a',t:'オレンジ',min:1,max:6,step:1,v:3},{k:'b',t:'水色',min:1,max:6,step:1,v:2},{k:'u',t:'1こ分の量',min:5,max:50,step:5,v:20,u:'mL'}],draw(v){
 const {a,b,u}=v,n=a+b,w=300/n,g=g6(a,b);let s=sL(20,30,320,30,'var(--ink)',2)+sL(20,25,20,35)+sL(320,25,320,35)+sT(170,20,`全体 ${n*u}mL（${n}こ分）`,{s:14});
 for(let i=0;i<n;i++)s+=box(20+i*w,44,w,44,i<a?'var(--orange)':'var(--cyan)')+O(20+(i+.5)*w,71,u,n>10?12:14);
 const bk=(p,q,t,k)=>sL(p+2,98,q-2,98,'var(--ink)',2)+sL(p+2,93,p+2,103)+sL(q-2,93,q-2,103)+sT(Math.min(290,Math.max(50,(p+q)/2)),122,t,{s:14})+sT(Math.min(290,Math.max(50,(p+q)/2)),144,k+'mL',{s:16});
 s+=bk(20,20+a*w,a+'こ分',a*u)+bk(20+a*w,320,b+'こ分',b*u);
 return{svg:sW(158,s),html:`オレンジ：水色＝**${a}：${b}**${g>1?`（簡単にすると ${a/g}：${b/g}）`:''}。全体は ${a}＋${b}＝**${n}こ分**。\n全体の ${n*u}mL から考えると、${n*u}÷${n}＝${u}（1こ分）。\nオレンジは ${u}×${a}＝**${a*u}mL**、水色は ${u}×${b}＝**${b*u}mL**。\n**先に「比の和」でわって、1こ分を出す**のがコツ。`}}};

/* 点対称：回す */
const SH=[['平行四辺形',[[-78,38],[34,38],[78,-38],[-34,-38]],'var(--yellow)',180],['正三角形',reg(3).map(p=>[p[0]*66,p[1]*66]),'var(--pink)',120],['正方形',[[-50,-50],[50,-50],[50,50],[-50,50]],'var(--cyan)',90],['正五角形',reg(5).map(p=>[p[0]*64,p[1]*64]),'var(--lime)',72],['正六角形',reg(6).map(p=>[p[0]*64,p[1]*64]),'var(--orange)',60]];
SIM.m6Turn={t:'回すと重なる？点対称',s:'数',for:['MQ|対称な図形','MS|図形の見方'],kw:['点対称','180度回すと','180度回して重なる'],c:[{k:'m',t:'図形',opt:SH.map(x=>x[0]),v:0},{k:'d',t:'回す角度',min:0,max:180,step:6,v:60,u:'°'}],draw(v){
 const [nm,p,c,q]=SH[v.m],X=170,Y=100,t=v.d*RD,R=p.map(z=>[X+z[0]*Math.cos(t)+z[1]*Math.sin(t),Y-z[0]*Math.sin(t)+z[1]*Math.cos(t)]),ok=v.d%q===0;
 let s=poly(p.map(z=>[X+z[0],Y+z[1]]),'none',1,'6 5',2)+poly(R,c,.75)+sL(X,Y,...R[0],'var(--red)',3)+sL(X,Y,X+p[0][0],Y+p[0][1],'var(--red)',1.8,'4 4')+sC(X,Y,5,'var(--red)','var(--ink)')+sC(...R[0],6,'var(--pn)','var(--ink)');
 s+=sT(14,24,v.d+'°',{a:'start',s:18})+(ok&&v.d?sT(326,24,'ぴったり！',{a:'end',s:15}):'');
 const pt=180%q===0;
 return{svg:sW(200,s),html:`点線がもとの${nm}。${v.d===0?'つまみを動かして、180°（半回転）まで回してみよう。':v.d===180?(pt?`180°で、もとの形と**ぴったり重なった**。だから${nm}は**点対称**。白い点は、中心の**ちょうど反対側**へ動いた。`:`180°回すと、さかさまになって**重ならない**。だから${nm}は点対称**ではない**。`):`いま ${v.d}°。`+(ok?`ここでも重なったけれど、点対称かどうかは**180°**で決める。`:'まだ重ならない。180°まで回そう。')}`}}};

/* 線対称：折る（軸をたてに置く） */
const FO=[['二等辺三角形',[[0,-70],[56,60],[0,60]],[[0,-70],[-56,60],[0,60]],1,'頂点と底辺のまん中を通る線'],
 ['正方形（対角線）',[[0,-70],[70,0],[0,70]],[[0,-70],[-70,0],[0,70]],1,'対角線'],
 ['長方形（まん中の線）',[[0,-42],[78,-42],[78,42],[0,42]],[[0,-42],[-78,-42],[-78,42],[0,42]],1,'向かい合う辺のまん中を結ぶ線'],
 ...(()=>{const w=120,h=64,D=Math.hypot(w,h),t=w*w/D,k=w*h/D;return[['長方形（対角線）',[[0,-D/2],[k,-D/2+t],[0,D/2]],[[0,-D/2],[-k,D/2-t],[0,D/2]],0,'対角線']]})()]; /* 対角線をたてに置いた長方形（直角の頂点は、上から t・下から t の所） */
SIM.m6Fold={t:'折ると重なる？線対称',s:'数',for:['MQ|対称な図形','MS|図形の見方'],kw:['線対称','対称の軸'],c:[{k:'m',t:'図形と折る線',opt:FO.map(x=>x[0]),v:0},{k:'d',t:'折り具合',min:0,max:100,step:5,v:0,u:'%'}],draw(v){
 const [nm,A,B,ok,ln]=FO[v.m],X=170,Y=100,c=Math.cos(v.d/100*Math.PI),mv=(p,k)=>p.map(z=>[X+z[0]*k,Y+z[1]]);
 let s=poly(mv(B,1),'var(--cyan)',.8)+poly(mv(A,1),'none',1,'6 5',1.8);if(Math.abs(c)>.03)s+=poly(mv(A,c),'var(--pink)',.75);
 s+=sL(X,14,X,186,'var(--red)',3,'7 5')+(v.d===100?sT(326,28,ok?'ぴったり！':'ずれた！',{a:'end',s:15}):'');
 return{svg:sW(200,s),html:`赤い点線（${ln}）で、右半分を左へ折る。\n${v.d<100?'つまみを100%まで動かして、折りきってみよう。':ok?`**ぴったり重なった**。だから${nm.replace(/（.*/,'')}は**線対称**で、赤い線が**対称の軸**。\n重なった点どうしは、軸からの長さが同じ。`:'角がはみ出して、**重ならない**。面積は半分ずつでも、対角線は長方形の対称の軸**ではない**。'}`}}};

/* 拡大図・縮図 */
SIM.m6Scale={t:'拡大図・縮図の辺と面積',s:'数',for:['MQ|拡大図と縮図','G|scale'],kw:['拡大図','面積の比','対応する辺','対応する角','拡大'],c:[{k:'k',t:'倍率',min:.5,max:3,step:.5,v:2,u:'倍'}],draw(v){
 const k=v.k,u=17,b=204,L=(x,y)=>[[x,y],[x+4*u*1,y],[x,y-3*u]],M=(x,y,k)=>[[x,y],[x+4*u*k,y],[x,y-3*u*k]];let s='';
 const g=(x,y,k)=>{let o='';for(let i=0;i<=4*k;i++)o+=sL(x+i*u,y,x+i*u,y-3*u*k,'var(--tx2)',1);for(let j=0;j<=3*k;j++)o+=sL(x,y-j*u,x+4*u*k,y-j*u,'var(--tx2)',1);return`<g opacity=".4">${o}</g>`};
 s+=g(24,b,1)+poly(M(24,b,1),'var(--yellow)',.8)+g(120,b,k)+poly(M(120,b,k),'var(--cyan)',.7);
 s+=sT(58,b+18,'4cm')+H(15,b-20,'3',{s:13})+H(66,b-32,'5',{s:13})+sT(120+2*u*k,b+18,n3(4*k)+'cm')+H(109,b-1.5*u*k+5,n3(3*k),{s:13,a:'middle'})+H(120+2*u*k+12,b-1.5*u*k-6,n3(5*k),{s:13});
 return{svg:sW(232,s),html:`3cm・4cm・5cm の三角形を **${n3(k)}倍** すると、${n3(3*k)}cm・${n3(4*k)}cm・${n3(5*k)}cm。**辺は全部${n3(k)}倍、角は同じ**。\n面積は 3×4÷2＝6cm² から ${n3(3*k)}×${n3(4*k)}÷2＝${n3(6*k*k)}cm² へ。**${n3(k)}×${n3(k)}＝${n3(k*k)}倍**だよ。\n${k===1?'1倍なら、合同な図形。':k<1?'1より小さい倍率なら縮図（しゅくず）。':'1より大きい倍率だから拡大図（かくだいず）。'}`}}};

/* 縮尺：地図の長さ ↔ 実際の長さ */
const SQ6=[200,500,1000,2000,5000,10000,25000,50000];
SIM.m6Map={t:'地図と実際の長さ',s:'数',for:['MQ|拡大図と縮図','G|scale'],kw:['縮尺','地図'],c:[{k:'c',t:'地図の長さ',min:1,max:10,step:1,v:4,u:'cm'},{k:'s',t:'縮尺',sel:SQ6.map(x=>'1/'+x),v:2}],draw(v){
 const q=SQ6[v.s],c=v.c,cm=c*q,m=cm/100,km=m/1000;let s=sT(20,24,'地図（ものさしではかる）',{a:'start',s:14})+sR(20,34,300,34,'var(--yellow)','var(--ink)');
 for(let i=0;i<=10;i++)s+=sL(20+i*30,54,20+i*30,68,'var(--on)',1.8)+(i&&i<10?O(20+i*30,50,i,12):'');
 s+=sL(20,76,20+c*30,76,'var(--red)',5)+sA(170,86,170,112,'var(--pink)',4)+sT(184,104,'× '+q,{a:'start',s:15});
 s+=sR(20,120,300,34,'var(--lime)','var(--ink)')+O(170,142,`実際 ${cm}cm ＝ ${n3(m)}m${km>=.1?' ＝ '+n3(km)+'km':''}`,14);
 return{svg:sW(166,s),html:`縮尺 1/${q} は「地図の1cmが、実際には **${q}cm＝${n3(q/100)}m**」ということ。\n${c}cm なら ${c}×${q}＝${cm}cm。**÷100でm**にして **${n3(m)}m**${km>=.1?`、さらに**÷1000でkm**にして ${n3(km)}km`:''}。\n反対に、実際の ${n3(m)}m を地図にかくなら ${cm}÷${q}＝${c}cm。`}}};

/* 比例・反比例のグラフ */
SIM.m6Prop={t:'比例・反比例のグラフ',s:'数',for:['MQ|比例と反比例','G|prop_inv'],kw:['比例'],at:it=>/反比例|同じ仕事|同じ道のり|面積が24|x×y＝/.test(noteQ(it)+noteAns(it))?{m:1}:undefined,c:[{k:'m',t:'関係',opt:['比例 y＝2×x','反比例 y＝12÷x'],v:0},{k:'x',t:'x',min:1,max:6,step:.5,v:2}],draw(v){
 const inv=v.m===1,x=v.x,y=inv?12/x:2*x,X=q=>46+q*44,Y=q=>178-q*12,f=q=>inv?12/q:2*q,N=q=>(Math.abs(q*100-Math.round(q*100))>1e-9?'約':'')+fx2(q);let s='',g='';
 for(let i=1;i<=6;i++)g+=sL(X(i),Y(0),X(i),Y(12),'var(--tx2)',1);for(let i=2;i<=12;i+=2)g+=sL(X(0),Y(i),X(6),Y(i),'var(--tx2)',1);
 s+=`<g opacity=".3">${g}</g>`+(inv?`<g opacity=".45">${sR(X(0),Y(y),x*44,y*12,'var(--cyan)')}</g>`:sL(X(x),Y(0),X(x),Y(y),'var(--orange)',2.5,'5 4')+sL(X(0),Y(y),X(x),Y(y),'var(--orange)',2.5,'5 4'))+sA(X(0),Y(0),X(6)+20,Y(0),'var(--ink)',2)+sA(X(0),Y(0),X(0),Y(12)-16,'var(--ink)',2);
 for(let i=1;i<=6;i++)s+=sT(X(i),194,i,{s:12});for(let i=4;i<=12;i+=4)s+=sT(X(0)-8,Y(i)+4,i,{s:12,a:'end'});s+=sT(36,192,'0',{s:12})+sT(X(6)+16,212,'x',{s:14})+sT(X(0)+14,20,'y',{s:14});
 s+=sP(inv?Array.from({length:41},(_,i)=>{const q=1+i/8;return[X(q),Y(12/q)]}):[[X(0),Y(0)],[X(6),Y(12)]],inv?'var(--cyan)':'var(--pink)',4)+sC(X(x),Y(y),6.5,'var(--orange)','var(--ink)');
 const x2=x*2,ok=x2<=6;if(ok)s+=sC(X(x2),Y(f(x2)),5,'var(--pn)','var(--ink)');
 return{svg:sW(220,s),html:`x＝${fx1(x)} のとき y＝${inv?`12÷${fx1(x)}`:`2×${fx1(x)}`}＝**${N(y)}**\n${ok?`xを2倍の ${fx1(x2)} にすると（白い点）、yは ${N(f(x2))}。**${inv?'1/2になる':'2倍になる'}**。`:'xを小さくして、2倍したときの点（白い点）も見てみよう。'}\n${inv?'反比例は **x×yがいつも12**。水色の長方形は、形がかわっても面積が同じ。グラフはなめらかな**曲線**。':'比例は **y÷xがいつも2**。グラフは**0の点を通る直線**。'}`}}};

/* 場合の数：ならべる／えらぶ */
SIM.m6Tree={t:'2人の選び方をくらべる',s:'数',for:['MQ|場合の数','G|comb'],kw:['委員長','代表2人','試合','あく手','2けたの整数','樹形図'],at:it=>/代表|試合|あく手/.test(noteQ(it))?{m:1}:undefined,c:[{k:'n',t:'人数',min:3,max:6,step:1,v:4,u:'人'},{k:'m',t:'選び方',opt:['委員長と副委員長（順番あり）','代表2人（順番なし）'],v:0}],draw(v){
 const n=v.n,w=30,x=70,y=44,N='ABCDEF',S=v.m===1;let s=sT(x+n*w/2,18,S?'2人目':'副委員長',{s:13})+sT(30,y+n*w/2+5,S?'1人目':'委員長',{s:13});
 for(let i=0;i<n;i++){s+=sT(x+(i+.5)*w,y-7,N[i],{s:14})+sT(x-9,y+(i+.5)*w+5,N[i],{s:14});for(let j=0;j<n;j++){const same=i===j,dup=S&&j<i;s+=box(x+j*w,y+i*w,w,w,same?'var(--tx2)':dup?'var(--pn)':'var(--yellow)',same?.35:1);if(same)s+=sL(x+j*w+4,y+i*w+4,x+j*w+w-4,y+i*w+w-4,'var(--ink)',2);else s+=dup?`<g opacity=".45">${sT(x+(j+.5)*w,y+(i+.5)*w+5,N[i]+N[j],{s:13})}</g>`+sL(x+j*w+5,y+i*w+w-6,x+j*w+w-5,y+i*w+6,'var(--red)',2):O(x+(j+.5)*w,y+(i+.5)*w+5,N[i]+N[j],13)}}
 const t=n*(n-1);s+=sT(296,80,`${n}×${n-1}`,{s:17})+sT(296,102,`＝${t}`,{s:17})+(S?sT(296,136,'÷2',{s:17})+sT(296,158,`＝${t/2}通り`,{s:16}):sT(296,130,'通り',{s:16}));
 return{svg:sW(234,s),html:S?`2人の役目が同じなら、**ABとBAは同じ選び方**。左下の半分は、右上と重なるので消す。\n${n}×${n-1}＝${t}、2回ずつ数えているので ÷2 をして **${t/2}通り**。\n総当たりの試合やあく手の数も、同じ表で考えられる。`:`委員長は ${n}人から、副委員長はのこりの ${n-1}人から選ぶ。${n}×${n-1}＝**${t}通り**。\n役目がちがうので、**ABとBAはべつの選び方**。ななめ（同じ人どうし）は入れない。\n選び方を「代表2人」にかえて、くらべてみよう。`}}};

/* データ：1つを動かして、平均・中央値・最頻値 */
SIM.m6Data={t:'1つ動かすと、平均は？',s:'数',for:['MQ|データの調べ方','G|stat6'],kw:['中央値','最頻値','平均','極端','ドットプロット','範囲','はんい'],c:[{k:'x',t:'ピンクの点',min:0,max:20,step:1,v:7,u:'点'}],draw(v){
 const B=[3,4,4,5,6,7],D=[...B,v.x].sort((a,b)=>a-b),sum=D.reduce((a,b)=>a+b,0),av=sum/7,M=D[3],ct={};D.forEach(d=>ct[d]=(ct[d]||0)+1);const mx=Math.max(...Object.values(ct)),mo=Object.keys(ct).filter(d=>ct[d]===mx).map(Number).sort((a,b)=>a-b),X=q=>20+q*15,c={};let s='';
 for(let i=0;i<=20;i++)s+=sL(X(i),130,X(i),i%5?134:138,'var(--ink)',1.6)+(i%5?'':sT(X(i),154,i,{s:13}));s+=sL(12,130,328,130,'var(--ink)',2.5);
 for(const d of [...B,v.x].map((d,i)=>[d,i===6])){c[d[0]]=(c[d[0]]||0)+1;s+=sC(X(d[0]),120-(c[d[0]]-1)*16,7,d[1]?'var(--pink)':'var(--cyan)','var(--ink)')}
 s+=sA(X(M),48,X(M),66,'var(--green)',3.5)+sT(Math.max(44,X(M)),40,'中央値 '+M,{s:14});
 s+=poly([[X(av),160],[X(av)-8,174],[X(av)+8,174]],'var(--orange)')+sT(X(av)+14,174,'平均 '+(sum%7?'約':'')+fx1(av),{a:'start',s:14});
 return{svg:sW(186,s),html:`小さい順：${D.join('、')}（7こ）\n平均 ${sum}÷7＝${sum%7?'約':''}**${fx1(av)}**　中央値（4番目）**${M}**　最頻値 **${mo.join('と')}**　範囲 ${D[6]}−${D[0]}＝${D[6]-D[0]}\n${v.x>=5?'5以上なら、どこへ動かしても**中央値は5のまま**。でも、平均はどんどん動く。':'4以下なら、どこへ動かしても**中央値は4のまま**。平均は動く。'}\n**平均は、とび出た値に引っぱられやすい**。`}}};

/* 柱の体積：1cmずつ重ねる */
const PR=[['三角柱','底辺6cm・高さ4cmの三角形',12,'6×4÷2'],['四角柱','たて3cm・横5cmの長方形',15,'3×5'],['円柱','半径2cmの円',12.56,'2×2×3.14']];
SIM.m6Prism={t:'1cmずつ重ねる体積',s:'数',for:['MQ|角柱と円柱の体積','G|prism_vol'],kw:['角柱','円柱','底面積','三角柱'],at:it=>/円柱/.test(noteQ(it))?{m:2}:undefined,c:[{k:'m',t:'立体',opt:PR.map(p=>p[0]),v:0},{k:'h',t:'高さ',min:1,max:8,step:1,v:3,u:'cm'}],draw(v){
 const [nm,ds,S,ex]=PR[v.m],h=v.h,k=17,X=104,Y=178;let s='';
 for(let i=0;i<h;i++){const y=Y-i*k,c=i?'var(--cyan)':'var(--yellow)';
  if(v.m===0)s+=poly([[X-56,y-12],[X+20,y],[X+20,y-k],[X-56,y-12-k]],c)+poly([[X+20,y],[X+58,y-22],[X+58,y-22-k],[X+20,y-k]],c)+poly([[X-56,y-12-k],[X+20,y-k],[X+58,y-22-k]],c);
  else if(v.m===1)s+=poly([[X-56,y],[X+24,y],[X+24,y-k],[X-56,y-k]],c)+poly([[X+24,y],[X+54,y-20],[X+54,y-20-k],[X+24,y-k]],c)+poly([[X-56,y-k],[X+24,y-k],[X+54,y-20-k],[X-26,y-20-k]],c);
  else s+=`<path d="M${X-52} ${y-12}A52 14 0 0 0 ${X+52} ${y-12}V${y-12-k}H${X-52}Z" fill="${c}" stroke="var(--ink)" stroke-width="2"/><ellipse cx="${X}" cy="${y-12-k}" rx="52" ry="14" fill="${c}" stroke="var(--ink)" stroke-width="2"/>`}
 s+=sT(256,60,'1だん（高さ1cm）',{s:13})+sT(256,84,n3(S)+'cm³',{s:17})+sT(256,120,h+'だん',{s:15})+sT(256,146,`${n3(S)} × ${h}`,{s:17})+sT(256,170,`＝ ${n3(S*h)}cm³`,{s:17});
 return{svg:sW(198,s),html:`底面は、${ds}。底面積は ${ex}＝**${n3(S)}cm²**。\n高さ1cm分の体積は、底面積と同じ数の ${n3(S)}cm³。それが **${h}だん** で ${n3(S)}×${h}＝**${n3(S*h)}cm³**。\n**どんな柱でも、体積＝底面積×高さ**。高さが2倍なら、体積も2倍。`}}};

/* 線分図：和と差・何倍 */
SIM.m6Sen={t:'線分図：合計と差',s:'数',for:['MS|文章題の線分図'],kw:['多い','Aさん','くらべる図'],c:[{k:'b',t:'弟のまい数',min:5,max:20,step:1,v:10,u:'まい'},{k:'d',t:'兄が何まい多い？',min:0,max:10,step:1,v:6,u:'まい'}],draw(v){
 const b=v.b,d=v.d,a=b+d,k=8.6,x=54;let s=sT(28,45,'兄',{s:16})+sT(28,95,'弟',{s:16})+box(x,24,b*k,34,'var(--cyan)')+O(x+b*k/2,46,b,15)+(d?box(x+b*k,24,d*k,34,'var(--pink)')+(d*k>=22?O(x+(b+d/2)*k,46,d,15):''):'')+box(x,74,b*k,34,'var(--yellow)')+O(x+b*k/2,96,b,15)+sL(x+b*k,16,x+b*k,116,'var(--ink)',2,'5 4');
 s+=sT(170,140,`合計 ${a+b}まい、差 ${d}まい`,{s:15});
 return{svg:sW(154,s),html:`兄は弟より ${d}まい多い。合計は ${a+b}まい。\n${d?`**多い分（ピンク）をとる**と、同じ長さが2つ：${a+b}−${d}＝${2*b}。\n2つに分けて ${2*b}÷2＝**${b}まい**が弟。兄は ${b}＋${d}＝**${a}まい**。`:`差が0なら、2人は同じ。${a+b}÷2＝**${b}まい**ずつ。`}\n「合計と差」だけがわかっている問題は、**同じ長さにそろえる**と解けるよ。`}}};
}
