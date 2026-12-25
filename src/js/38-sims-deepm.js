/* ===== 動かせる図：じっくり講座・中学数学（88-deep-math.js）で使うもの。書き方は docs/SIMS-SPEC.md。部品は 37-sims.js と mathK（38-sims-math.js より先に読まれるので、mathK は draw の中でだけ使う） ===== */
/* 文字式：マッチ棒の正方形 */
SIM.dmStick={t:'マッチ棒と文字式',s:'数',for:[],kw:[],c:[{k:'n',t:'正方形の数 x',min:1,max:10,step:1,v:4,u:'こ'}],draw(v){
 const n=v.n,u=Math.min(44,300/n),x=(340-n*u)/2,y=30,C=['var(--cyan)','var(--lime)','var(--orange)'];let s=sL(x,y+3,x,y+u-3,'var(--pink)',5);
 for(let i=0;i<n;i++){const a=x+i*u,c=C[i%3];s+=sL(a+3,y,a+u-3,y,c,5)+sL(a+3,y+u,a+u-3,y+u,c,5)+sL(a+u,y+3,a+u,y+u-3,c,5)}
 s+=sT(148,122,'1 ＋ 3 ×',{s:22,a:'end'})+sR(156,96,50,38,'var(--yellow)','var(--ink)')+sT(181,122,n,{s:22,c:'var(--on)'})+sT(214,122,'＝ '+(1+3*n)+'本',{s:22,a:'start'});
 return{svg:sW(146,s),html:`はじめの1本（ピンク）と、3本の「コの字」が ${n}こ。\nx＝${n} のとき、1＋3×${n}＝**${1+3*n}本**。式の形は、x が何でも同じ。`}}};

/* 負の数のかけ算：歩く人と時間 */
SIM.dmWalk={t:'歩く人でかけ算',s:'数',q:1,for:['MQ|正負の数・文字式','G|pn_mul'],kw:['負の数にマイナス','(−2) × (−','(−3) × (−','(−4) × (−','(−5) × (−','(−6) × (−','(−7) × (−','(−8) × (−','(−9) × (−'],c:[{k:'v',t:'速さ（右がプラス）',min:-3,max:3,step:1,v:-2,u:'m/秒'},{k:'t',t:'時間（後がプラス）',min:-3,max:3,step:1,v:3,u:'秒'}],draw(v){
 const K=mathK,V=v.v,t=v.t,p=V*t,X=x=>170+x*17,y=112,g=Math.sign(t),z=n=>n?'('+K.sg(n)+')':'0';let s=sL(10,y,330,y,'var(--ink)',2);
 for(let i=-9;i<=9;i++)s+=sL(X(i),y-(i%3?4:7),X(i),y+(i%3?4:7),'var(--ink)',i?1.5:3)+(i%3?'':sT(X(i),y+23,K.n(i),{s:12}));
 if(V)for(let i=1;i<=Math.abs(t);i++){const a=X(V*g*i),b=X(V*g*(i-1));s+=g>0?sA(b,y-20,a,y-20,'var(--cyan)',4):sA(a,y-20,b,y-20,'var(--purple)',4)}
 const f=(x,c)=>sC(x,y-44,Math.abs(p)===1?8:10,c,'var(--ink)')+sC(x-4,y-46,1.5,'var(--on)')+sC(x+4,y-46,1.5,'var(--on)');
 s+=f(X(0),'var(--yellow)')+(p?f(X(p),'var(--pink)'):'')+K.h(X(0),y-62,'いま',{s:13})+(p?K.h(Math.abs(p)<3?170+Math.sign(p)*18:X(p),y-62,Math.abs(t)+'秒'+(t>0?'後':'前'),{s:13,a:Math.abs(p)<3?(p>0?'start':'end'):'middle'}):'')+sC(X(p),y,6,'var(--pink)','var(--ink)');
 s+=sT(170,20,`${z(V)}×${z(t)}＝${p?K.sg(p):0}`,{s:18});
 const d=V>0?'右へ':'左へ';
 return{svg:sW(146,s),html:!V?'止まっているので、いつでも 0 の所にいる。**0に何をかけても 0**。':!t?'「いま」は 0 の所。**何に0をかけても 0**。':`${d}毎秒${Math.abs(V)}m 歩く人。${Math.abs(t)}秒**${t>0?'後':'前'}**には、${p>0?'右':'左'}へ ${Math.abs(p)}m の所。\n`+(V<0&&t<0?'左へ歩いて 0 に来たのだから、前は**右がわ（プラス）**にいた。マイナス×マイナス＝**プラス**。':V*t<0?(t<0?'右へ歩いて 0 に来たのだから、前は**左がわ（マイナス）**にいた。':'左へ進むので、**マイナス**の所へ。')+'符号がちがうと **マイナス**。':'右へ進むので、**プラス**の所へ。')}}};

/* 方程式を立てる：2本の帯の長さをそろえる */
SIM.dmBand={t:'2本の帯をそろえる',s:'数',q:1,for:['MQ|方程式','G|lin_word','MS|立式のコツ'],kw:['ずつ配ると'],c:[{k:'x',t:'子どもの人数 x',min:1,max:8,step:1,v:3,u:'人'}],draw(v){
 const x=v.x,k=6.6,x0=14,a=5*x+3,b=6*x-2,ok=a===b;let s=sT(x0,22,`5こずつ：5×${x}＋3＝${a}こ`,{a:'start',s:14})+sT(x0,92,`6こずつ：6×${x}−2＝${b}こ`,{a:'start',s:14});
 for(let i=0;i<x;i++)s+=sR(x0+i*5*k,30,5*k,32,'var(--cyan)','var(--ink)')+sT(x0+(i+.5)*5*k,51,5,{c:'var(--on)'})+sR(x0+i*6*k,100,6*k,32,'var(--lime)','var(--ink)')+sT(x0+(i+.5)*6*k,121,6,{c:'var(--on)'});
 s+=sR(x0+x*5*k,30,3*k,32,'var(--orange)','var(--ink)')+sT(x0+(x*5+1.5)*k,51,3,{c:'var(--on)'});
 s+=`<rect x="${fx0(x0+b*k)}" y="100" width="${fx0(2*k)}" height="32" fill="var(--pn)" opacity=".75"/>`;
 s+=sL(x0+a*k,26,x0+a*k,68,'var(--red)',3)+sL(x0+a*k,97,x0+a*k,142,'var(--red)',2.5,'5 4')+sL(x0+b*k,97,x0+b*k,142,'var(--red)',3)+sT(170,166,ok?'ぴったり！ 5x＋3 ＝ 6x−2':'みかんの数が ちがう',{s:16});
 return{svg:sW(178,s),html:ok?`x＝5 のとき、どちらの配り方でも みかんは **28こ**。\n2本の帯がそろった。これが方程式 5x＋3＝6x−2 の**解**。`:`${x}人だと、上は ${a}こ、下は ${b}こ。**${a>b?'上':'下'}が ${Math.abs(a-b)}こ長い**。\n同じみかんなのだから、長さはそろうはず。x を${a>b?'**ふやして**':'**へらして**'}みよう。`}}};

/* 連立方程式：10人で3600円 */
SIM.dmTicket={t:'人数とお金の2本の帯',s:'数',q:1,for:['MQ|連立方程式','G|sim_word'],kw:['1人と子ども'],c:[{k:'x',t:'大人の人数 x',min:0,max:10,step:1,v:6,u:'人'}],draw(v){
 const x=v.x,y=10-x,m=500*x+300*y,k=.06,x0=20;let s=sT(x0,22,`人数：大人${x}人 ＋ 子ども${y}人 ＝ 10人`,{a:'start',s:14});
 for(let i=0;i<10;i++)s+=sR(x0+i*30,30,30,30,i<x?'var(--pink)':'var(--cyan)','var(--ink)');
 s+=sT(x0,88,`お金：500×${x} ＋ 300×${y} ＝ ${m}円`,{a:'start',s:14});
 if(x)s+=sR(x0,96,500*x*k,32,'var(--pink)','var(--ink)');if(y)s+=sR(x0+500*x*k,96,300*y*k,32,'var(--cyan)','var(--ink)');
 s+=sL(x0+3600*k,90,x0+3600*k,136,'var(--red)',4)+mathK.h(x0+3600*k,152,'目標 3600円',{s:13});
 return{svg:sW(162,s),html:m===3600?'**ぴったり！** 大人3人、子ども7人。\n「人数が10人」と「お金が3600円」の**両方に合う** x と y の組は、これだけ。これが連立方程式の解。':`人数は10人で合っている。でも、お金は ${m}円で、3600円より **${Math.abs(m-3600)}円${m>3600?'多い':'少ない'}**。\n${m>3600?'大人を1人へらして子どもにすると、200円 安くなるよ。':'子どもを1人へらして大人にすると、200円 高くなるよ。'}`}}};

/* 食塩水：5% 200g に 20% を g まぜる */
SIM.dmSalt={t:'食塩水をまぜる',s:'数',q:1,for:['MS|立式のコツ','G|conc'],kw:['混ぜて','まぜ'],c:[{k:'g',t:'20%の食塩水をまぜる量',min:0,max:200,step:10,v:40,u:'g'}],draw(v){
 const K=mathK,g=v.g,p=(10+.2*g)/(200+g)*100,ax=48,ay=158,kx=.68,ky=6.2,X=w=>ax+w*kx,Y=q=>ay-q*ky,e=Math.abs(p*10-Math.round(p*10))>1e-6?'約':'';let s='';
 s+=sR(X(0),Y(5),200*kx,5*ky,'var(--cyan)','var(--ink)')+sT(X(100),Y(0)-10,'5%・200g',{c:'var(--on)'});
 if(g){s+=sR(X(0),Y(p),200*kx,(p-5)*ky,'var(--yellow)','var(--ink)')+sR(X(200),Y(p),g*kx,p*ky,'var(--pink)','var(--ink)')+sR(X(200),Y(20),g*kx,(20-p)*ky,'var(--orange)','var(--ink)')}
 s+=sL(ax,ay,330,ay,'var(--ink)',2.5)+sL(ax,ay,ax,22,'var(--ink)',2.5);for(const q of [5,10,15,20])s+=sL(ax-4,Y(q),ax,Y(q))+sT(ax-7,Y(q)+4,q+'%',{s:12,a:'end'});
 s+=sL(ax,Y(p),X(200+g)+6,Y(p),'var(--red)',4)+sT(X(100),ay+18,'200g',{s:13})+(g?sT(X(200+g/2)+(g<40?8:0),ay+18,g+'g',{s:13}):'')+K.h(X(100),Y(Math.max(p,5))-9,'まぜた濃度 '+e+fx1(p)+'%',{s:14});
 return{svg:sW(188,s),html:g?`食塩は 10＋${fx1(.2*g)}＝${fx1(10+.2*g)}g、食塩水は ${200+g}g。濃度は ${e}**${fx1(p)}%**。\n**でっぱり（オレンジ）とへこみ（黄色）の面積は、いつも同じ**：どちらも食塩 ${e}${fx1(2*(p-5))}g 分。${g===100?'\n100g まぜると、ちょうど10%！':''}`:'まだ まぜていない。5%のまま。つまみを動かして、20%の食塩水を入れてみよう。'}}};

/* 関数：短くなる線香 */
SIM.dmCandle={t:'もえる線香とグラフ',s:'数',for:[],kw:[],c:[{k:'x',t:'火をつけてからの時間 x',min:0,max:6,step:.5,v:2,u:'分'}],draw(v){
 const K=mathK,x=v.x,y=12-2*x,k=12,by=180,X=q=>130+q*30,Y=q=>by-q*k;let s='';
 s+=sL(20,by,90,by,'var(--ink)',3)+`<rect x="48" y="${Y(12)}" width="14" height="${12*k}" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
 if(y>0)s+=sR(48,Y(y),14,y*k,'var(--lime)','var(--ink)')+`<ellipse cx="55" cy="${Y(y)-7}" rx="5" ry="8" fill="var(--orange)" stroke="var(--ink)" stroke-width="1.5"/>`;
 let g='';for(let i=0;i<=6;i++)g+=sL(X(i),Y(0),X(i),Y(12),'var(--tx2)',1);for(let i=0;i<=12;i+=2)g+=sL(X(0),Y(i),X(6),Y(i),'var(--tx2)',1);
 s+=`<g opacity=".25">${g}</g>`+sA(X(0),by,X(6)+20,by,'var(--ink)',2)+sA(X(0),by,X(0),Y(12)-14,'var(--ink)',2);
 for(let i=0;i<=6;i++)s+=sT(X(i),by+16,i,{s:12});for(const i of [4,8,12])s+=K.h(X(0)-9,Y(i)+4,i,{s:12,a:'end'});
 s+=sP([[X(0),Y(12)],[X(x),Y(y)]],'var(--pink)',4)+sL(62,Y(y),X(x),Y(y),'var(--tx2)',1.5,'4 4')+sL(X(x),Y(y),X(x),by,'var(--tx2)',1.5,'4 4')+sC(X(x),Y(y),6,'var(--pink)','var(--ink)');
 s+=sT(X(6)+14,by+32,'x（分）',{s:12,a:'end'})+sT(X(0)+8,Y(12)-4,'y（cm）',{s:12,a:'start'})+sT(55,by+18,'線香',{s:13});
 return{svg:sW(218,s),html:`x＝${fx1(x)} 分のとき、y＝12−2×${fx1(x)}＝**${fx1(y)} cm**。\nx を1つ決めると、線香の長さ y が**ただ1つ決まる**。だから「y は x の関数」。`}}};

/* ダイヤグラム：弟を兄が追いかける */
SIM.dmDia={t:'追いかけるダイヤグラム',s:'数',q:1,for:['MS|グラフ・関数','MS|立式のコツ'],kw:['追いつ','出会う'],c:[{k:'t',t:'弟が出てからの時間',min:0,max:20,step:1,v:6,u:'分'}],draw(v){
 const K=mathK,t=v.t,a=60*t,b=Math.min(1200,Math.max(0,180*(t-10))),X=q=>46+q*13.4,Y=q=>150-q*.105,x=q=>30+q*.23;let s='',g='';
 for(let i=0;i<=20;i+=5)g+=sL(X(i),Y(0),X(i),Y(1200),'var(--tx2)',1);for(let i=0;i<=1200;i+=300)g+=sL(X(0),Y(i),X(20),Y(i),'var(--tx2)',1);
 s+=`<g opacity=".3">${g}</g>`+sA(X(0),Y(0),X(20)+14,Y(0),'var(--ink)',2)+sA(X(0),Y(0),X(0),Y(1200)-12,'var(--ink)',2);
 for(const i of [5,10,15,20])s+=sT(X(i),Y(0)+15,i,{s:12});for(const i of [300,600,900,1200])s+=sT(X(0)-5,Y(i)+4,i,{s:12,a:'end'});
 s+=sT(X(20)+18,Y(0)-7,'分',{s:12,a:'end'})+sT(X(0)+8,Y(1200)-6,'m',{s:12,a:'start'})+`<g opacity=".3">${sL(X(0),Y(0),X(20),Y(1200),'var(--cyan)',4)}${sL(X(10),Y(0),X(10+1200/180),Y(1200),'var(--pink)',4)}</g>`;
 s+=sL(X(0),Y(0),X(t),Y(a),'var(--cyan)',4)+(t>10?sP([[X(10),Y(0)],[X(Math.min(t,10+1200/180)),Y(b)]],'var(--pink)',4):'')+sL(X(t),Y(1200),X(t),Y(0),'var(--red)',1.5,'4 4')+sC(X(t),Y(b),6,'var(--pink)','var(--ink)')+sC(X(t),Y(a),6,'var(--cyan)','var(--ink)');
 s+=sL(x(0),206,x(1200),206,'var(--ink)',3)+sT(x(0),230,'家',{s:13})+sT(x(1200),230,'駅',{s:13})+sC(x(b),206,9,'var(--pink)','var(--ink)')+sC(x(a),206-(a===b?14:0),9,'var(--cyan)','var(--ink)')+(Math.abs(a-b)>100?K.h(x(a),190,'弟',{s:13})+K.h(x(b),190,'兄',{s:13}):sT(x(1200)-4,190,'',{s:13}));
 return{svg:sW(238,s),html:`弟（水色・分速60m）は家から **${a}m**、兄（ピンク・分速180m）は **${b}m**。\n`+(t<=10?'兄は10分後に出発。グラフが0のまま**平ら**なのは、まだ家にいるから。':t<15?`兄が追いかけている。差は ${a-b}m。グラフの**たての間かく**が、2人のきょり。`:t===15?'**追いついた！** 同じ時間に同じ場所＝**グラフの交点**。':b===1200&&a<1200?'兄はもう駅。弟はあとから着く。':a===1200?'2人とも駅にいる。':'兄が弟を追いぬいた。')}}};

/* 動く点と面積 */
SIM.dmMove={t:'動く点と三角形の面積',s:'数',q:1,for:['MS|グラフ・関数'],kw:['毎秒'],c:[{k:'x',t:'出発してからの時間',min:0,max:14,step:1,v:3,u:'秒'}],draw(v){
 const K=mathK,x=v.x,u=14,L0=16,T0=34,A=[L0,T0],B=[L0,T0+4*u],C=[L0+6*u,T0+4*u],D=[L0+6*u,T0],q=x<=4?0:x<=10?1:2,Pt=q===0?[L0,T0+x*u]:q===1?[L0+(x-4)*u,T0+4*u]:[L0+6*u,T0+(14-x)*u],h=q===0?x:q===1?4:14-x,S=3*h,cl=['var(--cyan)','var(--yellow)','var(--pink)'];
 const X=t=>144+t*12.6,Y=w=>140-w*8.6;let s=K.poly([A,B,C,D],'none');
 if(h)s+=K.poly([A,D,Pt],cl[q],'var(--ink)',2,.8);
 s+=sP([A,B],cl[0],5)+sP([B,C],cl[1],5)+sP([C,D],cl[2],5)+sC(Pt[0],Pt[1],6,'var(--orange)','var(--ink)')+sT(A[0]-2,A[1]-9,'A')+sT(B[0]-2,B[1]+20,'B')+sT(C[0]+2,C[1]+20,'C')+sT(D[0]+2,D[1]-9,'D')+sT(58,T0-9,'6cm',{s:12})+sT(58,142,`高さ ${h}cm`,{s:14});
 let g='';for(let i=0;i<=14;i+=2)g+=sL(X(i),Y(0),X(i),Y(12),'var(--tx2)',1);for(let i=0;i<=12;i+=3)g+=sL(X(0),Y(i),X(14),Y(i),'var(--tx2)',1);
 s+=`<g opacity=".3">${g}</g>`+sA(X(0),Y(0),X(14)+14,Y(0),'var(--ink)',2)+sA(X(0),Y(0),X(0),Y(12)-14,'var(--ink)',2);
 for(const i of [4,10,14])s+=sT(X(i),Y(0)+15,i,{s:12});for(const i of [3,6,9,12])s+=sT(X(0)-5,Y(i)+4,i,{s:12,a:'end'});
 const pt=[[0,0],[4,12],[10,12],[14,0]];s+=`<g opacity=".25">${sP(pt.map(p=>[X(p[0]),Y(p[1])]),'var(--ink)',3)}</g>`;
 for(let i=0;i<=q;i++){const e=i<q?pt[i+1]:[x,S];if(e[0]>pt[i][0])s+=sP([pt[i],e].map(p=>[X(p[0]),Y(p[1])]),cl[i],5)}
 s+=sC(X(x),Y(S),6,'var(--orange)','var(--ink)')+sT(X(7),18,'△APD の面積 y（cm²）',{s:12});
 return{svg:sW(166,s),html:`${x}秒後、P は **${['AB','BC','CD'][q]} の上**。底辺 AD＝6cm、高さ ${h}cm。\n面積 y＝6×${h}÷2＝**${S} cm²**。\n${x===0||x===14?'P が底辺 AD のはしにいるので、三角形はつぶれて 0。':q===0?'高さが1秒に1cmふえるので、y は**3ずつふえる**。':q===1?'横に動いても高さは4cmのまま。だから y は**12で平ら**。':'高さが1秒に1cmへるので、y は**3ずつへる**。'}`}}};

/* 平行線と折れ線 */
SIM.dmOre={t:'平行線の間の折れ線',s:'数',q:1,for:['MS|図形の補助線','MQ|平行と合同'],kw:['折れ線'],c:[{k:'a',t:'上の角',min:20,max:60,step:5,v:35,u:'°'},{k:'b',t:'下の角',min:20,max:60,step:5,v:40,u:'°'},{k:'m',t:'補助線',opt:['引かない','引く'],v:1}],draw(v){
 const K=mathK,R=Math.PI/180,{a,b,m}=v,l=34,n=192,x0=40,d=(n-l)/(Math.tan(a*R)+Math.tan(b*R)),q=[x0+d,l+d*Math.tan(a*R)];let s=sL(12,l,328,l,'var(--ink)',3)+sL(12,n,328,n,'var(--ink)',3)+sT(322,l-9,'ℓ',{s:15})+sT(322,n+19,'m',{s:15});
 s+=K.wedge(x0,l,34,-a,0,'var(--cyan)')+K.wedge(x0,n,34,0,b,'var(--orange)');
 if(m)s+=K.wedge(q[0],q[1],30,180-a,180,'var(--cyan)')+K.wedge(q[0],q[1],30,180,180+b,'var(--orange)')+sL(12,q[1],328,q[1],'var(--red)',3,'7 5');else s+=K.wedge(q[0],q[1],30,180-a,180+b,'var(--yellow)');
 s+=sP([[x0,l],q,[x0,n]],'var(--ink)',4)+K.h(x0+(a<30?70:52),l+(a<30?17:20),a+'°')+K.h(x0+(b<30?70:52),n-(b<30?7:10),b+'°')+K.h(q[0]+(q[0]>280?-2:26),q[1]+(q[0]>280?-20:-9),m?a+b+'°':'？',{s:15});
 return{svg:sW(216,s),html:m?`折れた角の中に、**錯角（Zの形）が2つ**できた。上の水色が ${a}°、下のオレンジが ${b}°。\nだから、折れた角は ${a}°＋${b}°＝**${a+b}°**。`:'このままだと、2本の平行線を「まっすぐ横切る線」がないので、同位角も錯角も使えない。\n**折れた点を通る平行線**を引いてみよう。'}}};

/* 2辺と間の角で、三角形が1つに決まる */
SIM.dmTriFix={t:'2辺と間の角',s:'数',for:[],kw:[],c:[{k:'d',t:'間の角 ∠A',min:20,max:150,step:5,v:60,u:'°'}],draw(v){
 const K=mathK,R=Math.PI/180,k=21,A=[130,122],B=[130+6*k,122],C=[130+4*k*Math.cos(v.d*R),122-4*k*Math.sin(v.d*R)],bc=Math.sqrt(52-48*Math.cos(v.d*R));let s='';
 s+=`<g opacity=".35">`+[30,60,90,120,150].map(d=>sL(A[0],A[1],A[0]+4*k*Math.cos(d*R),A[1]-4*k*Math.sin(d*R),'var(--tx2)',1.5,'4 4')).join('')+'</g>'+K.poly([A,B,C],'var(--cyan)','var(--ink)',2,.4)+K.wedge(A[0],A[1],24,0,v.d,'var(--yellow)');
 s+=sL(...A,...B,'var(--orange)',5)+sL(...A,...C,'var(--green)',5)+sL(...B,...C,'var(--pink)',5)+sT(193,142,'6cm（きまり）')+K.h((A[0]+C[0])/2-24*Math.sin(v.d*R),(A[1]+C[1])/2-20*Math.cos(v.d*R)+5,'4cm')+K.h((B[0]+C[0])/2+30,(B[1]+C[1])/2-10,'約'+fx1(bc)+'cm');
 s+=sT(A[0]-6,A[1]+19,'A',{s:14})+sT(B[0]+12,B[1]+6,'B',{s:14})+K.h(C[0]-(v.d>90?12:0),C[1]-10,'C',{s:14});
 return{svg:sW(152,s),html:`辺は 6cm と 4cm のまま。角 A を動かすと、BC の長さも形もかわる。だから**2辺だけでは、決まらない**。\n∠A＝${v.d}° と決めると、BC は約${fx1(bc)}cm の**1つに決まる**。だれがかいても同じ形＝合同。`}}};

/* さいころ2つの和 */
SIM.dmTwoDice={t:'さいころ2つの36マス',s:'数',q:1,for:['MQ|確率','G|prob','MS|場合の数・確率'],kw:['大小2つのさいころ','さいころ2つの','の目の和'],c:[{k:'s',t:'目の和',min:2,max:12,step:1,v:5}],draw(v){
 const n=v.s,u=26,x0=44,y0=40,c=6-Math.abs(7-n),g=mathK.gcd(c,36);let s=sT(x0+3*u,14,'小さいさいころ',{s:13});
 for(let i=1;i<=6;i++){s+=sT(x0+(i-.5)*u,y0-7,i,{s:13})+sT(x0-11,y0+(i-.5)*u+5,i,{s:13});for(let j=1;j<=6;j++)s+=sR(x0+(j-1)*u,y0+(i-1)*u,u,u,i+j===n?'var(--pink)':'var(--pn)','var(--ink)')+sT(x0+(j-.5)*u,y0+(i-.5)*u+5,i+j,{s:12,c:i+j===n?'var(--on)':'var(--tx2)'})}
 s+=[...'大きいさいころ'].map((t,i)=>sT(16,y0+36+i*15,t,{s:13})).join('')+sT(268,74,`和が ${n}`,{s:17})+sT(268,104,`${c}マス`,{s:20})+sT(268,132,`${c}/36${g>1?` ＝ ${c/g}/${36/g}`:''}`,{s:18});
 return{svg:sW(206,s),html:`マスは全部で 6×6＝36。どのマスも**起こりやすさは同じ**。\n和が ${n} になるのは **${c}マス**なので、確率は ${c}/36${g>1?`＝**${c/g}/${36/g}**`:''}。\n${n===7?'7 がいちばん出やすい！ ななめの列が、いちばん長いから。':'和は2〜12の11通りだけど、マスの数がちがうので「1/11ずつ」ではない。'}`}}};

/* 箱ひげ図：箱の長さと人数 */
SIM.dmBoxLen={t:'箱の長さと人数',s:'数',q:1,for:['MQ|データの活用'],kw:['箱ひげ図の「箱」'],c:[{k:'q',t:'第3四分位数',min:11,max:19,step:1,v:16,u:'点'}],draw(v){
 const X=p=>20+p*15,b=[3,8,10,v.q,20],cl=['var(--cyan)','var(--lime)','var(--orange)','var(--purple)'];let s='';
 for(let i=0;i<4;i++){const w=X(b[i+1])-X(b[i]);for(let j=0;j<5;j++)s+=sC(X(b[i])+w*(j+.5)/5,38+(w<42?(j%2)*13:0),5.5,cl[i],'var(--ink)');s+=sT((X(b[i])+X(b[i+1]))/2,22,'5人',{s:12})}
 for(const p of b)s+=sL(X(p),58,X(p),84,'var(--tx2)',1.5,'3 3');
 s+=sL(X(3),104,X(20),104,'var(--ink)',3)+sL(X(3),92,X(3),116)+sL(X(20),92,X(20),116)+sR(X(8),84,X(10)-X(8),40,cl[1],'var(--ink)')+sR(X(10),84,X(v.q)-X(10),40,cl[2],'var(--ink)')+sL(X(10),84,X(10),124,'var(--red)',5);
 s+=sL(X(0),146,X(20),146,'var(--ink)',2);for(let i=0;i<=20;i++)s+=sL(X(i),146,X(i),i%5?150:153,'var(--ink)',1.5)+(i%5?'':sT(X(i),167,i,{s:12}));
 const w=v.q-10;return{svg:sW(174,s),html:`オレンジの箱は 10〜${v.q}点で、長さ ${w}。中の人数は、長くしても短くしても**いつも5人**。\n${w>=6?'長い箱＝5人が**ちらばっている**（まばら）。':w<=2?'短い箱＝5人が**ぎゅっと集まっている**。':'箱の長さは「人数」ではなく「**ちらばり**」を表す。'}\n四分位範囲（箱全体の長さ）は ${v.q}−8＝${v.q-8}点。`}}};

/* √2 をさがす */
SIM.dmZoom={t:'√2 をはさみうち',s:'数',q:1,for:['MQ|平方根'],kw:['無理数'],c:[{k:'k',t:'小数の けた',min:0,max:4,step:1,v:0,show:k=>k?`小数第${k}位まで`:'整数'}],draw(v){
 const k=v.k,p=10**k,lo=Math.floor(Math.SQRT2*p)/p,hi=lo+1/p,a=lo.toFixed(k),b=hi.toFixed(k),X=z=>30+(z-lo)*p*280,sq=z=>(z*z).toFixed(Math.max(k*2,0)),r=X(Math.SQRT2);let s='';
 s+=sL(14,96,326,96,'var(--ink)',3);for(let i=0;i<=10;i++)s+=sL(30+i*28,96-(i%10?7:13),30+i*28,96+(i%10?7:13),'var(--ink)',i%10?1.5:3);
 const j=Math.min(9,Math.floor((r-30)/28));s+=`<rect x="${30+j*28}" y="84" width="28" height="24" fill="var(--yellow)" opacity=".7"/>`+sA(r,50,r,88,'var(--pink)',4)+mathK.h(r,42,'√2',{s:18});
 s+=sT(36,130,a,{s:16})+sT(304,130,b,{s:16})+sT(14,156,`2乗 ${sq(lo)}`,{a:'start'})+sT(328,156,`2乗 ${sq(hi)}`,{a:'end'});
 return{svg:sW(170,s),html:`${a}² ＝ ${sq(lo)}（2より小さい）、${b}² ＝ ${sq(hi)}（2より大きい）。\nだから √2 は **${a} と ${b} の間**。${k<4?'\n黄色の1区間を10倍に広げると、つぎのけたが見える。':'\nどこまで広げても、ぴったりの目もりには**のらない**。√2 は、終わらない小数。'}`}}};

/* 積が0：(x−2)(x−5) */
SIM.dmZero={t:'積が0になるとき',s:'数',q:1,for:['MQ|二次方程式','G|quad_eq'],kw:['ab = 0'],c:[{k:'x',t:'x',min:-1,max:8,step:1,v:0}],draw(v){
 const K=mathK,x=v.x,a=x-2,b=x-5,p=a*b,y=96,u=10;let s=sL(20,y,214,y,'var(--ink)',2)+sT(16,y-5,'0',{s:13});
 for(const [n,cx,c,t] of [[a,72,'var(--cyan)','x−2'],[b,166,'var(--orange)','x−5']]){if(n)s+=sR(cx-20,n>0?y-n*u:y,40,Math.abs(n)*u,c,'var(--ink)');else s+=sC(cx,y,9,'var(--red)','var(--ink)');
  s+=sT(cx,196,t,{s:15})+K.h(cx,n>0?y-n*u-8:n<0?y-n*u+18:y-16,K.n(n),{s:16})}
 s+=sT(119,196,'×',{s:16})+sT(276,86,'かけた答え',{s:14})+sR(236,96,80,42,p?'var(--pn)':'var(--red)','var(--ink)')+sT(276,125,K.n(p),{s:22,c:p?'var(--ink)':'var(--on)'});
 return{svg:sW(206,s),html:`x＝${K.n(x)} のとき、${K.pa(a)}×${K.pa(b)}＝**${K.n(p)}**。\n`+(p?'どちらの棒も 0 ではないので、かけた答えも 0 にならない。':`**${a?'x−5':'x−2'} が 0** だから、相手が何でも答えは 0。x＝${x} は (x−2)(x−5)＝0 の**解**。`)+(p?'\n0 になるのは x がいくつのとき？ 2か所あるよ。':'')}}};

/* 相似：小さい三角形をしきつめる */
SIM.dmTile={t:'三角形をしきつめる',s:'数',q:1,for:['MQ|相似','G|similar'],kw:['の図形の面積比','相似な2つの図形の相似比'],c:[{k:'k',t:'何倍に大きくする？',min:1,max:6,step:1,v:2,u:'倍'}],draw(v){
 const K=mathK,k=v.k,u=33,h=29,x0=126,by=196,C=['var(--cyan)','var(--yellow)'];let s=K.poly([[24,by],[24+u,by],[24+u/2,by-h]],C[0])+sT(40,by+18,'1まい',{s:13});
 for(let r=0;r<k;r++)for(let i=0;i<=k-1-r;i++){const x=x0+(i+r/2)*u,y=by-r*h;s+=K.poly([[x,y],[x+u,y],[x+u/2,y-h]],C[0]);if(i<k-1-r)s+=K.poly([[x+u,y],[x+u/2,y-h],[x+u*1.5,y-h]],C[1])}
 s+=sT(x0+k*u/2,by+18,`底辺 ${k}倍・高さ ${k}倍`,{s:13});
 return{svg:sW(222,s),html:`辺を ${k}倍にすると、小さい三角形が **${k*k}まい**入る${k>1?`（${Array.from({length:k},(_,i)=>2*(k-i)-1).join('＋')}＝${k*k}）`:''}。\n底辺が${k}倍、高さも${k}倍だから、面積は ${k}×${k}＝**${k*k}倍**。`}}};

/* 円周角はなぜ半分：2つの二等辺三角形 */
SIM.dmCircWhy={t:'円周角が半分になるわけ',s:'数',for:[],kw:[],c:[{k:'a',t:'左の角（水色）',min:10,max:40,step:5,v:25,u:'°'},{k:'b',t:'右の角（オレンジ）',min:10,max:40,step:5,v:30,u:'°'}],draw(v){
 const K=mathK,R=Math.PI/180,{a,b}=v,O=[170,122],r=94,p=d=>[O[0]+r*Math.cos(d*R),O[1]-r*Math.sin(d*R)],P=p(90),A=p(270-2*a),B=p(270+2*b),E=p(270);let s=sC(...O,r,'none','var(--ink)');
 s+=K.poly([O,P,A],'var(--cyan)','var(--ink)',2,.35)+K.poly([O,P,B],'var(--orange)','var(--ink)',2,.35);
 s+=K.wedge(...P,36,270-a,270,'var(--cyan)')+K.wedge(...P,36,270,270+b,'var(--orange)')+K.wedge(...O,26,270-2*a,270,'var(--cyan)')+K.wedge(...O,26,270,270+2*b,'var(--orange)');
 s+=sL(...P,...E,'var(--red)',2.5,'6 4')+sP([A,O,B],'var(--ink)',3)+sP([A,P,B],'var(--pink)',4);
 s+=sT(P[0],P[1]-8,'P',{s:14})+sT(A[0]-12,A[1]+12,'A',{s:14})+sT(B[0]+12,B[1]+12,'B',{s:14})+K.h(O[0]+12,O[1]-7,'O',{s:14});
 s+=sT(10,22,`P：${a}°＋${b}°`,{a:'start',s:14})+sT(330,22,`O：${2*a}°＋${2*b}°`,{a:'end',s:14});
 return{svg:sW(236,s),html:`左の二等辺三角形で、O の角は P の角の2倍（${a}°→${2*a}°）。右も2倍（${b}°→${2*b}°）。\n合わせると、中心角 **${2*(a+b)}°**、円周角 **${a+b}°**。角を動かしても、**いつも半分**。`}}};

/* 立体の表面の最短距離：直方体にひもをかける */
SIM.dmNet={t:'ひもの最短は一直線',s:'数',q:1,for:['MS|図形の補助線','MQ|空間図形','MQ|三平方の定理'],kw:['最短距離'],c:[{k:'p',t:'ひもが辺を通る高さ',min:0,max:6,step:.25,v:1,u:'cm'}],draw(v){
 const p=v.p,k=20,w=5,d=3,h=6,X=26,Y=168,Lg=Math.hypot(w,p)+Math.hypot(d,h-p),ok=p===3.75;let s='';
 s+=sR(X,Y-h*k,w*k,h*k,'var(--cyan)','var(--ink)')+sR(X+w*k,Y-h*k,d*k,h*k,'var(--lime)','var(--ink)')+sT(X+w*k/2,Y+18,'前の面 5cm',{s:13})+sT(X+(w+d/2)*k,Y+18,'横 3cm',{s:13});
 s+=sL(X,Y,X+8*k,Y-h*k,'var(--tx2)',2,'5 4')+sP([[X,Y],[X+w*k,Y-p*k],[X+8*k,Y-h*k]],'var(--pink)',5)+sC(X+w*k,Y-p*k,6,'var(--yellow)','var(--ink)')+sT(X-10,Y+4,'A',{s:14})+sT(X+8*k+8,Y-h*k-6,'G',{s:14})+sT(X+8*k+8,Y-52,'高さ',{a:'start',s:13})+sT(X+8*k+8,Y-34,'6cm',{a:'start',s:13});
 s+=sT(270,64,'ひもの長さ',{s:14})+sT(270,92,(ok?'':'約')+fx2(Lg)+'cm',{s:18});
 return{svg:sW(196,s),html:`前の面と横の面を、1まいに**切り開いた**図。\nひもの長さは ${ok?'':'約'}**${fx2(Lg)}cm**。`+(ok?'一直線になって、いちばん短い！ 横8cm・縦6cm の直角三角形の斜辺で、√(8²＋6²)＝**10cm**。':p<3.75?'折れ曲がっているぶん、遠回り。もっと高い所を通してみよう。':'折れ曲がっているぶん、遠回り。もっと低い所を通してみよう。')}}};
