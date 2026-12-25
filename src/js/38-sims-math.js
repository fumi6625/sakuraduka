/* ===== 動かせる図：数学（書き方は docs/SIMS-SPEC.md、部品は 37-sims.js）。共通の部品は mathK にまとめる ===== */
const mathK=(()=>{
 const n=x=>String(Math.round(x*1000)/1000).replace('-','−');               /* 数（マイナスは −） */
 const sg=x=>(x<0?'−':'＋')+n(Math.abs(x));                                   /* ＋3・−3 */
 const pa=x=>x<0?'('+n(x)+')':n(x);                                          /* 負の数はかっこ */
 const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
 const fr=(p,q)=>{if(!p)return'0';if(q<0){p=-p;q=-q}const g=gcd(p,q);p/=g;q/=g;return q===1?n(p):n(p)+'/'+q};
 const pi=(p,q)=>{const g=gcd(p,q);p/=g;q/=g;return(p===1?'':p)+'π'+(q===1?'':'/'+q)};
 const ax=(a,x='x')=>a===1?x:a===-1?'−'+x:n(a)+x;
 const eq=(a,b)=>'y＝'+(a?ax(a)+(b?sg(b):''):n(b));
 const rt=m=>{let k=1;for(let i=2;i*i<=m;i++)if(m%(i*i)===0)k=i;const r=m/k/k;return r===1?n(k):(k>1?k:'')+'√'+r}; /* √m を a√b に */
 /* 線の上に置く文字（まわりを地の色でふちどる。左右にはみ出さないように寄せる） */
 const h=(x,y,t,o={})=>{const z=o.s||13,w=[...String(t)].reduce((p,c)=>p+(c<='~'?.58:1),0)*z,l=o.a==='end'?w:o.a==='start'?0:w/2;x=Math.min(337-w+l,Math.max(3+l,x));
  const a=`x="${fx0(x)}" y="${fx0(y)}" font-size="${o.s||13}" text-anchor="${o.a||'middle'}"`;return`<text ${a} fill="var(--pn)" stroke="var(--pn)" stroke-width="5" stroke-linejoin="round">${t}</text><text ${a} fill="${o.c||'var(--ink)'}">${t}</text>`};
 /* 色見本つきのことば */
 const key=(x,y,c,t,s=13)=>sR(x,y-11,13,13,c,'',3)+sT(x+18,y,t,{a:'start',s});
 /* 座標。(cx,cy) が原点、kx・ky が1目もりの大きさ、x0〜y1 が見える範囲、gy は横線の間かく */
 const grid=(cx,cy,kx,ky,x0,x1,y0,y1,o={})=>{const X=x=>cx+x*kx,Y=y=>cy-y*ky,gx=o.gx||1,gy=o.gy||1,tk=o.t||5;let g='',s='';
  for(let x=Math.ceil(x0/gx)*gx;x<=x1;x+=gx)g+=sL(X(x),Y(y1),X(x),Y(y0),'var(--tx2)',1);
  for(let y=Math.ceil(y0/gy)*gy;y<=y1;y+=gy)g+=sL(X(x0),Y(y),X(x1),Y(y),'var(--tx2)',1);
  s=`<g opacity=".25">${g}</g>`+sA(X(x0),cy,X(x1),cy,'var(--ink)',1.8)+sA(cx,Y(y0),cx,Y(y1),'var(--ink)',1.8);
  let l=h(X(x1)-5,cy-9,'x')+h(cx+11,Y(y1)+10,'y')+h(cx-9,cy+(o.oy||14),'O',{s:12});
  for(let x=Math.ceil(x0/tk)*tk;x<x1-.6;x+=tk)if(x)l+=h(X(x),cy+(o.tx||15),n(x),{s:12});
  for(let y=Math.ceil(y0/(o.ty||tk))*(o.ty||tk);y<=y1-.8;y+=(o.ty||tk))if(y&&!(o.sk&&o.sk(y)))l+=h(cx-6,Y(y)+4,n(y),{s:12,a:'end'});
  const line=(a,b,c,w=4,d='')=>{let p=x0,q=x1;if(a){const u=(y0-b)/a,v=(y1-b)/a;p=Math.max(p,Math.min(u,v));q=Math.min(q,Math.max(u,v))}return p<q?sL(X(p),Y(a*p+b),X(q),Y(a*q+b),c,w,d):''};
  return{X,Y,s,l,line}};
 /* おうぎ形（角度は、右が0°で左まわり） */
 const wedge=(x,y,r,a,b,c,o=1)=>{const R=Math.PI/180;if(b-a>=359.9)return`<circle cx="${fx0(x)}" cy="${fx0(y)}" r="${fx0(r)}" fill="${c}" stroke="var(--ink)" stroke-width="1.5" opacity="${o}"/>`;
  return`<path d="M${fx0(x)} ${fx0(y)}L${fx0(x+r*Math.cos(a*R))} ${fx0(y-r*Math.sin(a*R))}A${fx0(r)} ${fx0(r)} 0 ${b-a>180?1:0} 0 ${fx0(x+r*Math.cos(b*R))} ${fx0(y-r*Math.sin(b*R))}Z" fill="${c}" stroke="var(--ink)" stroke-width="1.5" opacity="${o}"/>`};
 const poly=(p,c,st='var(--ink)',w=2,o=1)=>`<polygon points="${p.map(q=>fx0(q[0])+','+fx0(q[1])).join(' ')}" fill="${c}" stroke="${st}" stroke-width="${w}" stroke-linejoin="round" opacity="${o}"/>`;
 return{n,sg,pa,gcd,fr,pi,ax,eq,rt,h,key,grid,wedge,poly};
})();

/* 正負の数のたし算・ひき算：数直線の矢印 */
SIM.mAdd={t:'正負の数と数直線',s:'数',for:['MQ|正負の数・文字式','G|pn_add'],kw:['符号を変えてたし算','加法','減法'],c:[{k:'a',t:'はじめの数',min:-6,max:6,step:1,v:-3},{k:'b',t:'つぎの数',min:-6,max:6,step:1,v:5},{k:'m',t:'計算',opt:['たす','ひく'],v:0}],draw(v){
 const K=mathK,a=v.a,b=v.b,d=v.m?-b:b,r=a+d,X=x=>170+x*12.6,p=x=>x?'('+K.sg(x)+')':'0';let s='';
 for(let i=-12;i<=12;i++)s+=sL(X(i),i%5?117:114,X(i),i%5?123:126,'var(--ink)',i?1.5:3)+(i%5?'':sT(X(i),141,K.n(i),{s:12}));
 s+=sL(8,120,332,120,'var(--ink)',2)+sL(X(a),50,X(a),120,'var(--tx2)',1.5,'4 4')+sL(X(r),50,X(r),120,'var(--tx2)',1.5,'4 4')+sL(X(0),82,X(0),120,'var(--tx2)',1.5,'4 4');
 s+=sA(X(0),86,X(a),86,'var(--cyan)',6)+sA(X(a),54,X(r),54,'var(--orange)',6)+sC(X(r),120,6,'var(--pink)','var(--ink)');
 if(a)s+=K.h(X(a/2),78,K.sg(a));if(d)s+=K.h(X(a+d/2),46,K.sg(d));
 s+=sT(170,22,`${p(a)}${v.m?'−':'＋'}${p(b)}＝${K.n(r)}`,{s:16});
 const A=Math.abs(a),D=Math.abs(d),w=v.m&&b?`ひく数の**符号を変えて、たし算**にする：${p(a)}＋${p(d)}\n`:'';
 const t=!d?(v.m?'0をひいても、変わらない。':'0をたしても、変わらない。'):!a?'0から出発するので、つぎの矢印の先がそのまま答え。':a*d>0?`**同じ符号**：同じ向きに進むので、絶対値をたして ${A}＋${D}＝${A+D}。共通の符号「${a<0?'−':'＋'}」をつける。`:A===D?'**ちがう符号**で絶対値が同じ：行ってもどるので、**0** になる。':`**ちがう符号**：向きが逆なので、絶対値の大きい方から小さい方をひいて ${Math.max(A,D)}−${Math.min(A,D)}＝${Math.abs(A-D)}。符号は、絶対値の大きい方の「${r<0?'−':'＋'}」。`;
 return{svg:sW(150,s),html:`${w}正の数をたすと右へ、負の数をたすと左へ進む。\n${t}\n答えは **${K.n(r)}**`};
}};

/* 方程式のてんびん：両辺に同じことをすれば、つりあったまま */
SIM.mTen={t:'方程式とてんびん',s:'数',for:['MQ|方程式','G|lin_eq'],kw:['移項','等式の性質','右に集める'],c:[{k:'a',t:'x のふくろの数',min:2,max:4,step:1,v:2,u:'こ'},{k:'b',t:'左にのせた おもり',min:1,max:5,step:1,v:3,u:'こ'},{k:'m',t:'すること',opt:['はじめ','両方から とる','左だけ とる','等分する'],v:0}],draw(v){
 const K=mathK,a=v.a,b=v.b,x=2+(a+b)%3,c=a*x+b,m=v.m,L=[m===3?1:a,m?0:b],R=m===3?x:m===1?a*x:c,t=m===2?11:0,yl=132-t,yr=132+t;let s='';
 s+=K.poly([[170,140],[154,168],[186,168]],'var(--purple)')+sL(86,yl+8,254,yr+8,'var(--ink)',5)+sC(170,140,5,'var(--ink)');
 for(const [cx,y] of [[86,yl],[254,yr]])s+=sR(cx-74,y,148,8,'var(--tx2)','var(--ink)',3);
 for(let i=0;i<L[0];i++)s+=sR(86-L[0]*16+i*32+1,yl-31,30,30,'var(--yellow)','var(--ink)',8)+sT(86-L[0]*16+i*32+16,yl-11,'x',{s:16,c:'var(--on)'});
 for(let i=0;i<L[1];i++)s+=sR(86-L[1]*10+i*20+1,yl-51,18,18,'var(--lime)','var(--ink)',3);
 for(let i=0;i<R;i++){const q=Math.floor(i/7),k=Math.min(7,R-q*7);s+=sR(254-k*10+(i%7)*20+1,yr-20-q*20,18,18,'var(--lime)','var(--ink)',3)}
 const e=m===0?`${a}x＋${b}＝${c}`:m===1?`${a}x＝${c}−${b}＝${a*x}`:m===2?`${a}x と ${c} は等しくない`:`x＝${a*x}÷${a}＝${x}`;
 s+=sT(170,26,e,{s:17});
 const h=[`左：x のふくろ${a}こ＋おもり${b}こ。右：おもり${c}こ。\nつりあっている ＝ **左辺と右辺が等しい**。\nx の中身は、おもり何こ分？ つぎは「両方から とる」。`,
  `左右から **${b}こずつ** とったので、つりあったまま。\n**移項**は、これと同じこと：左の「＋${b}」が右へうつると「−${b}」になる。`,
  `左だけから${b}こ とると、**かたむく**（右の方が重い）。\n等式では、**片方だけに何かをしてはいけない**。`,
  `両方から${b}こずつとったあと、左右を**同じ${a}つ**に分けた1つ分。x は **${x}**。\nたしかめ：${a}×${x}＋${b}＝${c} で、もとの式に合う。`][m];
 return{svg:sW(178,s),html:h};
}};

/* 比例：x が何倍かになると、y も同じだけ何倍かになる */
SIM.mProp={t:'比例のグラフ',s:'数',for:['MQ|比例・反比例','G|prop'],kw:['比例'],c:[{k:'a',t:'比例定数 a',min:-2,max:2,step:.5,v:1.5},{k:'x',t:'x',min:-6,max:6,step:1,v:3}],draw(v){
 const K=mathK,a=v.a,x=v.x,y=a*x,G=K.grid(170,143,13,9.1,-12.5,12.5,-12.2,12.2);let s=G.s+G.line(a,0,'var(--pink)');
 for(const p of [1,x])if(p&&a)s+=sL(G.X(p),G.Y(0),G.X(p),G.Y(a*p),p===x&&x!==1?'var(--orange)':'var(--green)',5);
 s+=G.l;if(x!==1&&a)s+=sC(G.X(1),G.Y(a),5,'var(--lime)','var(--ink)');
 s+=sC(G.X(x),G.Y(y),6.5,'var(--orange)','var(--ink)');if(x)s+=K.h(G.X(x)+(x<0?-10:10),Math.min(254,G.Y(y)+(y<0?16:y>0?-4:-9)),`(${K.n(x)}, ${K.n(y)})`,{a:x<0?'end':'start'});
 s+=K.key(a<0?244:12,18,'var(--pink)',K.eq(a,0));
 const h=!a?'a＝0 だと、x が何でも y＝0。これは比例とはいわない（a は0でない数）。':
 `${x===0?'x＝0 のとき y＝0。どんな a でも、**原点 O を通る**。':x===1?`x＝1 のとき y＝${K.n(a)}。これが a の値。x を動かしてくらべよう。`:x<0?`x＝${K.n(x)} のとき y＝${K.n(y)}。x＝1 のときとくらべて、x も y も**${K.n(x)}倍**。`:`x＝1 のとき y＝${K.n(a)}。x が${x}倍になると、y も**${x}倍**の ${K.n(y)}。`}\ny÷x は、原点のほかなら、いつも **${K.n(a)}**（＝a）。\na が${a>0?'正なので**右上がり**':'負なので**右下がり**'}の、原点を通る直線。${a>0?`\n例：1分に${K.n(a)}cmずつ水がたまると、x 分後の深さは y cm。`:''}`;
 return{svg:sW(260,s),html:h};
}};

/* 反比例：x×y（長方形の面積）がいつも同じ */
SIM.mInv={t:'反比例のグラフ',s:'数',for:['MQ|比例・反比例','G|prop'],kw:['反比例'],c:[{k:'x',t:'x',min:-12,max:12,step:1,v:3},{k:'m',t:'比例定数 a',opt:['12','6','−6','−12'],v:0}],draw(v){
 const K=mathK,a=[12,6,-6,-12][v.m],x=v.x,A=Math.abs(a),G=K.grid(170,143,13,9.1,-12.5,12.5,-12.2,12.2);let s=G.s;
 const cv=g=>{const p=[];for(let i=0;i<=40;i++){const q=A/12*Math.pow(12.4*12/A,i/40);p.push([G.X(g*q),G.Y(a/(g*q))])}return sP(p,'var(--pink)',4)};
 if(x){const y=a/x;s+=`<rect x="${fx0(Math.min(G.X(0),G.X(x)))}" y="${fx0(Math.min(G.Y(0),G.Y(y)))}" width="${fx0(Math.abs(x)*13)}" height="${fx0(Math.abs(y)*9.1)}" fill="var(--yellow)" stroke="var(--ink)" stroke-width="1.5" opacity=".75"/>`}
 s+=cv(1)+cv(-1)+G.l;
 if(x){const y=a/x,f=Math.abs(x)>7;s+=K.h(G.X(x)+(f?0:x<0?-10:10),Math.min(254,G.Y(y)+(f?(y<0?23:-14):(y<0?1:-1)*(Math.abs(x)>4?(y<0?21:11):y<0?14:2))),`(${K.n(x)}, ${K.fr(a,x)})`,{a:f?(x<0?'start':'end'):x<0?'end':'start'})+sC(G.X(x),G.Y(y),6.5,'var(--orange)','var(--ink)')}
 s+=K.key(12,18,'var(--pink)',`y＝${K.n(a)}/x`);
 const h=x?`x＝${K.n(x)} のとき y＝${K.fr(a,x)}。x×y＝${K.n(a)}\nどこに動かしても、**x×y はいつも ${K.n(a)}**（黄色い長方形の面積は、いつも${A}）。\nだから、x が2倍になると、y は**1/2倍**になる。\n${a>0?`例：${a}kmの道のりを時速 x kmで進むと、y 時間かかる。`:'a が負なので、曲線は左上と右下（第2・第4象限）にできる。'}`:`x＝0 のときは、**0でわれないので y の値はない**。\nだから、反比例のグラフは y 軸に近づくけれど、交わらない。`;
 return{svg:sW(260,s),html:h};
}};

/* 一次関数：傾きと切片 */
SIM.mLf={t:'一次関数の傾きと切片',s:'数',for:['MQ|一次関数','G|lf_form','G|lf_rate','MS|グラフ・関数'],kw:['傾き','切片','直線の式','が傾き'],c:[{k:'a',t:'傾き a',min:-3,max:3,step:.5,v:2},{k:'b',t:'切片 b',min:-3,max:3,step:1,v:1}],draw(v){
 const K=mathK,a=v.a,b=v.b,G=K.grid(170,143,19,19,-8.6,8.6,-6,6);let s=G.s+G.line(a,b,'var(--pink)');
 const x0=G.X(0),x1=G.X(1),y0=G.Y(b),y1=G.Y(a+b);
 s+=G.l;if(a)s+=sL(x0,y0,x1,y0,'var(--green)',4)+sA(x1,y0,x1,y1,'var(--orange)',4)+K.h(x0+11,y0+(a>0?15:-6),'1')+K.h(x1+7,(y0+y1)/2+5,K.sg(a),{a:'start'});
 s+=sC(x0,y0,6,'var(--yellow)','var(--ink)');
 s+=K.key(12,18,'var(--pink)',K.eq(a,b))+K.key(124,18,'var(--yellow)',`切片 ${K.n(b)}（x＝0 のときの y）`);
 const h=(a?`傾き ${K.n(a)}：x が1ふえると、y は **${K.n(Math.abs(a))}${a>0?'ふえる':'へる'}**（**右${a>0?'上':'下'}がり**）。\na の絶対値が大きいほど、**急な直線**になる。`:`傾き 0：x がふえても、y は変わらない。${b?'x 軸に平行な直線':'x 軸と重なる直線'}（一次関数とはいわない）。`)+`\n切片 ${K.n(b)}：グラフが y 軸と交わる点の y 座標。b を変えると、**傾きはそのままで上下に動く**。`+(a>0&&b>0?`\n例：はじめ${b}Lの水そうに、毎分${K.n(a)}Lずつ水を入れる。`:'');
 return{svg:sW(260,s),html:h};
}};

/* 変化の割合：どこから、どれだけ進んでも同じ */
SIM.mRate={t:'変化の割合の階段',s:'数',for:['MQ|一次関数','G|lf_rate','MS|グラフ・関数'],kw:['変化の割合','増加量','減少する'],c:[{k:'p',t:'x のはじめの値',min:-4,max:1,step:1,v:-2},{k:'d',t:'x の増加量',min:1,max:4,step:1,v:3},{k:'m',t:'傾き a',opt:['−2','−1','1','2'],v:3}],draw(v){
 const K=mathK,a=[-2,-1,1,2][v.m],b=a>0?-1:1,p=v.p,d=v.d,q=p+d,f=x=>a*x+b,G=K.grid(170,143,27,11,-6,6,-9.9,9.9,{oy:a>0?-6:14,sk:y=>y<0&&q===-1||y===f(p)&&p<0&&q>=0});let s=G.s+G.line(a,b,'var(--pink)')+G.l;
 for(let i=p;i<q;i++)s+=sP([[G.X(i),G.Y(f(i))],[G.X(i+1),G.Y(f(i))],[G.X(i+1),G.Y(f(i+1))]],'var(--ink)',2,'4 5');
 s+=sA(G.X(p),G.Y(f(p)),G.X(q),G.Y(f(p)),'var(--green)',5)+sA(G.X(q),G.Y(f(p)),G.X(q),G.Y(f(q)),'var(--orange)',5);
 for(const x of [p,q])s+=sC(G.X(x),G.Y(f(x)),5.5,'var(--yellow)','var(--ink)');
 s+=K.h(G.X((p+q)/2),Math.min(257,G.Y(f(p))+(a>0?19:-10)),K.sg(d))+K.h(G.X(q)+8,G.Y((f(p)+f(q))/2)+5,K.sg(a*d),{a:'start'});
 s+=K.key(12,18,'var(--pink)',K.eq(a,b));
 return{svg:sW(260,s),html:`x が ${K.n(p)}→${K.n(q)}（${K.sg(d)}）のとき、y は ${K.n(f(p))}→${K.n(f(q))}（${K.sg(a*d)}）\n変化の割合 ＝ y の増加量 ÷ x の増加量 ＝ ${K.pa(a*d)}÷${d} ＝ **${K.n(a)}**\n階段は、どの段も同じ形。**どこから、どれだけ進んでも、変化の割合は傾き a と同じ**。\nだから、y の増加量 ＝ a × x の増加量 で出せる。`};
}};

/* 連立方程式の解 ＝ 2直線の交点 */
SIM.mCross={t:'連立方程式と交点',s:'数',for:['MQ|連立方程式','MQ|一次関数','G|lf_cross','G|sim_add','G|sim_sub','MS|グラフ・関数'],kw:['交点の座標は','交点は連立','2直線の交点','の解は？','方程式の「解」','をたすと','に代入'],c:[{k:'a',t:'①の傾き',min:-1,max:3,step:1,v:2},{k:'b',t:'①の切片',min:-5,max:5,step:1,v:-1}],draw(v){
 const K=mathK,a=v.a,b=v.b,G=K.grid(116,143,18,18,-5.8,12,-6.2,6.2);let s=G.s+G.line(-1,5,'var(--cyan)',a===-1&&b===5?9:4)+G.line(a,b,'var(--pink)')+G.l,h;
 s+=K.key(12,18,'var(--pink)','① '+K.eq(a,b))+K.key(150,18,'var(--cyan)','② y＝−x＋5（x＋y＝5）');
 if(a===-1)h=b===5?'①と②は同じ直線で、ぴったり重なる。直線の上の点が、ぜんぶ両方の式に合う（解は1つに決まらない）。':'①と②は傾きが同じなので**平行**。交点がないので、両方の式に合う x、y の組は**ない**（解なし）。';
 else{const p=5-b,q=a+1,x=K.fr(p,q),y=K.fr(5*q-p,q),X=G.X(p/q),Y=G.Y(5-p/q);s+=sC(X,Y,6.5,'var(--yellow)','var(--ink)')+(X>220?K.h(X-5,Y+20,`(${x}, ${y})`,{a:'end'}):K.h(X+12,Y+5,`(${x}, ${y})`,{a:'start'}));
  h=`交点は **(${x}, ${y})**。この点は両方の直線の上にあるから、x＝${x}、y＝${y} は**①にも②にも合う**（②：${x}${5*q-p<0?'＋('+y+')':'＋'+y}＝5）。\n**2直線の交点の座標 ＝ 連立方程式の解**。\n①を動かすと交点が動き、解も変わる。`}
 return{svg:sW(260,s),html:h};
}};

/* y＝ax²：場所によって変化の割合がちがう */
SIM.mPara={t:'y＝ax² と変化の割合',s:'数',for:['MQ|関数 y=ax²','G|quad_fn','MS|グラフ・関数'],kw:['変化の割合','放物線','y 軸について','a の絶対値','のとき y の値は','x 軸について','a(p + q)'],c:[{k:'a',t:'a',min:-2,max:2,step:.5,v:1},{k:'p',t:'x のはじめの値（1つ右まで進む）',min:-3,max:2,step:1,v:1}],draw(v){
 const K=mathK,a=v.a,p=v.p,f=x=>a*x*x,up=a>=0,G=K.grid(170,up?238:42,36,11.2,-4.5,4.5,up?-1.6:-18.6,up?18.6:1.2,{gy:2,t:2,ty:5,oy:up?14:-6,tx:up?15:-7});let s=G.s;
 const w=a?Math.min(4.5,Math.sqrt(18.5/Math.abs(a))):4.5,P=[];for(let i=-24;i<=24;i++)P.push([G.X(w*i/24),G.Y(f(w*i/24))]);
 if(a)for(let i=-3;i<3;i++)s+=sP([[G.X(i),G.Y(f(i))],[G.X(i+1),G.Y(f(i))],[G.X(i+1),G.Y(f(i+1))]],'var(--tx2)',1.5,'3 4');
 s+=sP(P)+G.l;
 const r=a*(2*p+1);
 if(a){s+=sL(G.X(p),G.Y(f(p)),G.X(p+1),G.Y(f(p)),'var(--green)',4.5)+sA(G.X(p+1),G.Y(f(p)),G.X(p+1),G.Y(f(p+1)),'var(--orange)',5)+K.h(G.X(p+1)+9,G.Y((f(p)+f(p+1))/2)+5,K.sg(r),{a:'start'})}
 for(const x of [p,p+1])s+=sC(G.X(x),G.Y(f(x)),5.5,'var(--yellow)','var(--ink)');
 s+=K.key(12,18,'var(--pink)',a?`y＝${K.ax(a,'x²')}`:'y＝0');
 const o=p===2?1:p+1;
 return{svg:sW(260,s),html:a?`x が ${K.n(p)}→${K.n(p+1)} のとき、y は ${K.n(f(p))}→${K.n(f(p+1))}。変化の割合は **${K.n(r)}**\n${K.n(o)}→${K.n(o+1)} だと ${K.n(a*(2*o+1))}。階段の高さが場所でちがう ＝ **変化の割合は一定ではない**。\na が${a>0?'正なので**上**に開く':'負なので**下**に開く'}。a の絶対値が大きいほど、開き方は**せまい**。\ny 軸について対称：x＝1 でも x＝−1 でも、y＝${K.n(a)}。`:'a＝0 だと、x が何でも y＝0。放物線にならない（a は0でない数）。a を動かしてみよう。'};
}};

/* y＝ax² の変域：x の変域に 0 が入ると、y の最小値（最大値）は、はしではなく原点の 0 */
SIM.mRange={t:'y＝ax² の変域',s:'数',for:['MQ|関数 y=ax²','G|quad_fn','MS|グラフ・関数'],kw:['変域','x = 0 をふくむ'],c:[{k:'p',t:'x の変域のはし（1つめ）',min:-3,max:3,step:1,v:-2},{k:'q',t:'x の変域のはし（2つめ）',min:-3,max:3,step:1,v:1},{k:'m',t:'式',opt:['y＝x²','y＝2x²','y＝−x²','y＝−2x²'],v:0}],draw(v){
 const K=mathK,n=K.n,a=[1,2,-1,-2][v.m],l=Math.min(v.p,v.q),r=Math.max(v.p,v.q),f=x=>a*x*x,up=a>0,G=K.grid(170,up?238:42,36,11.2,-4.5,4.5,up?-1.6:-18.6,up?18.6:1.2,{gy:2,t:2,ty:5,oy:up?14:-6,tx:up?15:-7});
 const cv=(p,q,c,w)=>sP(Array.from({length:49},(_,i)=>{const x=p+(q-p)*i/48;return[G.X(x),G.Y(f(x))]}),c,w),w=Math.min(4.5,Math.sqrt(18.5/Math.abs(a))),O=l<=0&&r>=0,A=f(l),B=f(r),lo=O?Math.min(0,A,B):Math.min(A,B),hi=O?Math.max(0,A,B):Math.max(A,B);
 let s=G.s+G.l;
 s+=cv(-w,w,'var(--tx2)',2);for(const x of new Set([l,r]))if(x)s+=sL(G.X(x),G.Y(0),G.X(x),G.Y(f(x)),'var(--tx2)',1.5,'4 4')+sL(G.X(0),G.Y(f(x)),G.X(x),G.Y(f(x)),'var(--tx2)',1.5,'4 4');
 for(const y of new Set([lo,hi]))if(y)s+=K.h(180,G.Y(y)+5,n(y),{a:'start',s:14});
 s+=sL(G.X(l),G.Y(0),G.X(r),G.Y(0),'var(--green)',7)+sL(G.X(0),G.Y(lo),G.X(0),G.Y(hi),'var(--orange)',7)+cv(l,r,'var(--pink)',5);
 if(l<0&&r>0)s+=sC(G.X(0),G.Y(0),5.5,'var(--lime)','var(--ink)');for(const x of [l,r])s+=sC(G.X(x),G.Y(f(x)),5.5,'var(--yellow)','var(--ink)');
 s+=K.key(12,18,'var(--green)','x の変域')+K.key(112,18,'var(--orange)','y の変域')+K.key(212,18,'var(--pink)',`y＝${K.ax(a,'x²')}`);
 const N=up?'最小値':'最大値',M=up?'最大値':'最小値',R=(x,y,c)=>`${n(x)} ≦ ${c} ≦ ${n(y)}`,far=-l>r?l:r;
 const h=l===r?`はしが2つとも ${n(l)} なので、x の値は1つだけ。どちらかを動かして、変域をつくってみよう。`:`${R(l,r,'x')} のとき、y の変域は **${R(lo,hi,'y')}**\n`+(l<0&&r>0?
  `x＝0 をふくむので、y の${N}は、はしではなく**原点の 0**。${M}は${-l===r?`両はしの ${n(A)}`:`、0から遠いほうのはし x＝${n(far)} のときの ${n(f(far))}`}。\n**両はしの y（${A===B?'どちらも '+n(A):n(A)+' と '+n(B)}）だけで決めないこと**。`:
  O?`はしの1つが、ちょうど x＝0。y の${N}は 0、${M}は、もう1つのはし x＝${n(far)} のときの ${n(f(far))}。`:
  `x＝0 をふくまないので、両はしの y（${n(A)} と ${n(B)}）が、そのまま最小値と最大値。\n**y の${N}を 0 にしないこと**。`)+`\nまず「x の変域に **0 が入っているか**」をたしかめよう。`;
 return{svg:sW(260,s),html:h};
}};

/* 展開・因数分解の面積図 */
SIM.mExp={t:'展開と因数分解の面積図',s:'数',for:['MQ|式の展開・因数分解','G|expand','G|factor','MS|計算のくふう'],kw:['係数は和','x の係数は2数の和','まん中の項 2ab','完全平方','2つの数を探す','(a + b)² ='],c:[{k:'a',t:'たての ＋a',min:1,max:6,step:1,v:2},{k:'b',t:'横の ＋b',min:1,max:6,step:1,v:3}],draw(v){
 const K=mathK,a=v.a,b=v.b,u=16,w=84,x=46,y=36,A=a*u,B=b*u,m=K.ax(a+b);let s='';
 s+=sR(x,y,w,w,'var(--cyan)','var(--ink)')+sR(x+w,y,B,w,'var(--yellow)','var(--ink)')+sR(x,y+w,w,A,'var(--yellow)','var(--ink)')+sR(x+w,y+w,B,A,'var(--pink)','var(--ink)');
 const o={c:'var(--on)'};s+=sT(x+w/2,y+w/2+5,'x²',{s:16,c:'var(--on)'})+sT(x+w+B/2,y+w/2+5,K.ax(b),{s:b>1?13:12,...o})+sT(x+w/2,y+w+A/2+5,K.ax(a),o)+sT(x+w+B/2,y+w+A/2+5,a*b,{s:Math.min(a,b)>1?13:12,...o});
 s+=sT(x+w/2,y-10,'x')+sT(x+w+B/2,y-10,b)+sT(x-10,y+w/2+5,'x',{a:'end'})+sT(x-10,y+w+A/2+5,a,{a:'end'});
 s+=K.key(240,70,'var(--cyan)','x²',15)+K.key(240,98,'var(--yellow)',m,15)+K.key(240,126,'var(--pink)',a*b,15);
 const F=a===b?`(x＋${a})²`:`(x＋${a})(x＋${b})`;
 return{svg:sW(232,s),html:`たて x＋${a}、横 x＋${b} の長方形の面積は、4つの部分の合計。\n${F} ＝ **x²＋${m}＋${a*b}**\n`+(a===b?`黄色の ${K.ax(a)} が**2つ**あるから、まん中は 2×${a}×x。これをわすれて x²＋${a*a} にしないこと。`:`まん中は**和**（${a}＋${b}＝${a+b}）、最後は**積**（${a}×${b}＝${a*b}）。`)+`\n因数分解は、その逆：**たして ${a+b}、かけて ${a*b}** になる2つの数をさがす。`};
}};

/* 平方根：面積 n の正方形の1辺 */
SIM.mRoot={t:'平方根と正方形の1辺',s:'数',for:['MQ|平方根'],kw:['整数部分','の平方根は','√9','2乗して比べる'],c:[{k:'n',t:'正方形の面積 n',min:1,max:30,step:1,v:7}],draw(v){
 const K=mathK,n=v.n,r=Math.sqrt(n),k=Math.floor(r+1e-9),pf=k*k===n,u=31,x=28,y=212,S=(q,c,st,d='',o=1)=>`<rect x="${x}" y="${fx0(y-q*u)}" width="${fx0(q*u)}" height="${fx0(q*u)}" fill="${c}" stroke="${st}" stroke-width="2.5" opacity="${o}"${d?` stroke-dasharray="${d}"`:''}/>`;let s='';
 if(!pf)s+=S(k+1,'none','var(--orange)','6 5');
 s+=S(r,'var(--cyan)','var(--ink)','',.75);if(!pf)s+=S(k,'none','var(--green)','6 5');
 s+=sL(14,y,232,y,'var(--ink)',2);for(let i=0;i<=6;i++)s+=sL(x+i*u,y-4,x+i*u,y+5,'var(--ink)',2)+sT(x+i*u,y+19,i,{s:12});
 s+=sL(x+r*u,y-6,x+r*u,y+8,'var(--pink)',4)+sT(x+r*u,y+38,'√'+n,{s:14});
 const G=(yy,c,t)=>K.key(234,yy,c,t);
 s+=G(60,'var(--cyan)','面積 '+n)+sT(252,80,'1辺 √'+n,{a:'start'});if(!pf)s+=G(114,'var(--green)',`${k}×${k}＝${k*k}`)+G(138,'var(--orange)',`${k+1}×${k+1}＝${(k+1)**2}`);
 const z=K.rt(n);
 return{svg:sW(256,s),html:pf?`2乗して${n}になる正の数は ${k} だから、**√${n}＝${k}**（ちょうど整数）。\n${n}の平方根は、**${k} と −${k} の2つ**。√${n} は、そのうちの正の方だけ。`:`${k*k}＜${n}＜${(k+1)**2} だから、**${k}＜√${n}＜${k+1}**。\n√${n} の整数部分は ${k}（√${n} は約${fx2(r)}）。\n**2乗した数の大きさ**をくらべると、√ がどの整数の間にあるかがわかる。${z!=='√'+n?`\n√${n}＝${z} と簡単にできる。`:''}`};
}};

/* 三角形の内角の和と外角 */
SIM.mTri={t:'三角形の内角の和と外角',s:'数',for:['MQ|平行と合同','G|geo_tri'],kw:['三角形の外角は','三角形の内角の和は','2つの内角の和'],c:[{k:'a',t:'∠A',min:20,max:100,step:5,v:60,u:'°'},{k:'b',t:'∠B',min:20,max:70,step:5,v:50,u:'°'}],draw(v){
 const K=mathK,R=Math.PI/180,A=v.a,B=v.b,C=180-A-B,c=Math.sin(C*R)/Math.sin(A*R),px=c*Math.cos(B*R),py=c*Math.sin(B*R),u=Math.min(228,300/Math.max(px,.01),158/py),x=18,y=214,P=[x+px*u,y-py*u],Cx=x+u,sd=Math.min(u,c*u,Math.hypot(px-1,py)*u),r=Math.min(28,sd*.42);let s='';
 s+=K.poly([[x,y],P,[Cx,y]],'var(--pn)','var(--ink)',3);
 const t=Math.atan2(py,px-1)/R,dA=180+B; /* A から見て、B の向きは 180+B、C の向きは 180+B+A */
 s+=K.wedge(x,y,r,0,B,'var(--yellow)')+K.wedge(P[0],P[1],r,dA,dA+A,'var(--cyan)')+K.wedge(Cx,y,Math.min(28,.42*u,.42*Math.hypot(px-1,py)*u),t,180,'var(--lime)');
 s+=K.wedge(Cx,y,28,0,B,'var(--yellow)')+K.wedge(Cx,y,28,B,B+A,'var(--cyan)');
 s+=sL(Cx,y,Cx+78,y,'var(--ink)',3)+sL(Cx,y,Cx+66*Math.cos(B*R),y-66*Math.sin(B*R),'var(--ink)',2,'5 4');
 s+=K.h(P[0],P[1]-8,'A')+K.h(x-6,y+17,'B')+K.h(Cx,y+17,'C');
 s+=K.key(10,18,'var(--cyan)',`∠A ${A}°`)+K.key(98,18,'var(--yellow)',`∠B ${B}°`)+K.key(186,18,'var(--lime)',`∠C ${C}°`);
 return{svg:sW(238,s),html:`点線は、辺 BA に平行な線。錯角で ∠A が、同位角で ∠B が、C のところにうつる。\n3つの角が一直線にならぶから、**内角の和は 180°**（${A}＋${B}＋${C}）。\nC の**外角** ＝ ∠A＋∠B ＝ ${A}＋${B} ＝ **${A+B}°**。∠C を出さなくても求められる。`};
}};

/* 多角形の内角の和：三角形に分ける */
SIM.mPoly={t:'多角形の内角の和',s:'数',for:['MQ|平行と合同','G|geo_poly'],kw:['角形の内角の和','多角形の外角の和','正五角形','外角は 360°','外角の和 360°'],c:[{k:'n',t:'角の数 n',min:3,max:12,step:1,v:5}],draw(v){
 const K=mathK,n=v.n,N='三四五六七八九'[n-3]||'十'+['','一','二'][n-10],P=Array.from({length:n},(_,i)=>{const t=-Math.PI/2+i*2*Math.PI/n;return[118+100*Math.cos(t),(n===3?136:116)+100*Math.sin(t)]}),C=['var(--cyan)','var(--yellow)','var(--lime)'];let s='';
 for(let i=1;i<n-1;i++)s+=K.poly([P[0],P[i],P[i+1]],C[i%3],'var(--ink)',1.5);
 if(n<9)for(let i=1;i<n-1;i++){const g=[0,1].map(k=>(P[0][k]+P[i][k]+P[i+1][k])/3);s+=sT(g[0],g[1]+5,i,{s:n>6?12:15,c:'var(--on)'})}
 s+=K.poly(P,'none','var(--ink)',4)+sC(P[0][0],P[0][1],6,'var(--pink)','var(--ink)');
 s+=sT(236,70,N+'角形',{a:'start',s:17})+sT(236,100,`三角形 ${n-2}こ`,{a:'start',s:14})+sT(236,124,`180°×${n-2}`,{a:'start',s:14})+sT(236,148,`＝${180*(n-2)}°`,{a:'start',s:16});
 const q=(a)=>(a%n?'約':'')+fx1(a/n);
 return{svg:sW(232,s),html:(n===3?'三角形は1こだけ。内角の和は **180°**。':`1つの頂点（ピンク）から対角線をひくと、三角形が **${n-2}こ**（いつも n−2）できる。\n内角の和 ＝ 180°×(${n}−2) ＝ **${180*(n-2)}°**`)+`\n正${N}角形なら、1つの内角は ${q(180*(n-2))}°、1つの外角は ${q(360)}°。\nn をふやすと内角の和は180°ずつふえるけれど、**外角の和はいつも 360°**。`};
}};

/* おうぎ形：弧も面積も、中心角に比例 */
SIM.mFan={t:'おうぎ形の弧の長さと面積',s:'数',for:['MQ|平面図形','MQ|空間図形','G|area_vol'],kw:['おうぎ形'],c:[{k:'d',t:'中心角',min:10,max:360,step:10,v:60,u:'°'},{k:'r',t:'半径',min:2,max:6,step:1,v:6,u:'cm'}],draw(v){
 const K=mathK,d=v.d,r=v.r,u=17.5,X=118,Y=116,a=d*Math.PI/180,f=K.fr(d,360),full=d===360,P=[];for(let i=0;i<=60;i++)P.push([X+r*u*Math.cos(a*i/60),Y-r*u*Math.sin(a*i/60)]);let s='';
 s+=`<circle cx="${X}" cy="${Y}" r="${r*u}" fill="none" stroke="var(--tx2)" stroke-width="2" stroke-dasharray="5 5"/>`+K.wedge(X,Y,r*u,0,d,'var(--yellow)',1)+sP(P,'var(--pink)',6);
 s+=K.wedge(X,Y,11,0,d,'var(--cyan)')+K.h(X+r*u/2+4,Y+17,r+'cm');
 s+=sT(228,54,`中心角 ${d}°`,{a:'start'})+sT(228,82,full?'円ぜんぶ':`円の ${f}`,{a:'start',s:17})+K.key(228,116,'var(--pink)','弧')+sT(228,136,K.pi(2*r*d,360)+' cm',{a:'start',s:14})+K.key(228,166,'var(--yellow)','面積')+sT(228,186,K.pi(r*r*d,360)+' cm²',{a:'start',s:13});
 const x=full?'':'×'+f;
 return{svg:sW(232,s),html:`おうぎ形は、円の **${d}/360${full?'＝1':'＝'+f}**${full?'（円ぜんぶ）':' だけ切りとった形'}。\n弧：円周 2π×${r}${x} ＝ **${K.pi(2*r*d,360)} cm**\n面積：円の面積 π×${r}²${x} ＝ **${K.pi(r*r*d,360)} cm²**\n弧も面積も、**中心角に比例**する（中心角を${d<=180?'2倍にすると、どちらも2倍':'半分にすると、どちらも半分'}）。ピザの1切れと同じ。`};
}};

/* 円周角の定理 */
SIM.mCirc={t:'円周角と中心角',s:'数',for:['MQ|円','G|circle_ang','MS|図形の補助線'],kw:['円周角'],c:[{k:'c',t:'中心角 ∠AOB',min:40,max:240,step:10,v:100,u:'°'},{k:'p',t:'点P の位置',min:1,max:9,step:1,v:5}],draw(v){
 const K=mathK,R=Math.PI/180,c=v.c,X=170,Y=136,r=90,pt=(t,q=r)=>[X+q*Math.cos(t*R),Y-q*Math.sin(t*R)],ta=270-c/2,tb=270+c/2,tp=tb+(360-c)*v.p/10,A=pt(ta),B=pt(tb),P=pt(tp),O=[X,Y];let s='';
 const arc=[];for(let i=0;i<=40;i++)arc.push(pt(ta+c*i/40));
 s+=sC(X,Y,r,'none','var(--ink)')+sP(arc,'var(--orange)',7)+K.wedge(X,Y,26,ta,tb,'var(--cyan)');
 const dg=q=>Math.atan2(P[1]-q[1],q[0]-P[0])/R,a=dg(A);let b=dg(B);while(b<a)b+=360;const pr=Math.min(32,.75*Math.hypot(P[0]-A[0],P[1]-A[1]),.75*Math.hypot(P[0]-B[0],P[1]-B[1]));
 s+=K.wedge(P[0],P[1],pr,a,b,'var(--yellow)')+sP([A,O,B],'var(--ink)',2.5)+sP([A,P,B],'var(--pink)',3.5)+sC(X,Y,4)+K.h(X,Y-9,'O');
 for(const [t,q,n] of [[ta,A,'A'],[tb,B,'B'],[tp,P,'P']]){const l=pt(t,r+13);s+=sC(q[0],q[1],4.5)+sT(l[0],l[1]+5,n,{s:14})}
 s+=K.key(12,18,'var(--cyan)',`中心角 ${c}°`)+K.key(212,18,'var(--yellow)',`円周角 ${c/2}°`);
 return{svg:sW(246,s),html:`弧 AB（オレンジ）に対する中心角は ${c}°、円周角 ∠APB は **${c/2}°**。\n円周角は、同じ弧に対する**中心角の半分**。\nP を（オレンジの弧のほかの）どこへ動かしても、**${c/2}° のまま**。\n${c===180?'中心角が180° ＝ AB は**直径**。だから円周角は **90°**（直角）。':'中心角を180°（AB が直径）にすると、円周角はどうなる？'}`};
}};

/* 相似比と面積比・体積比 */
SIM.mSim={t:'相似比と面積比・体積比',s:'数',for:['MQ|相似','G|similar','MS|ミス防止'],kw:['面積比','体積比','周の長さの比'],c:[{k:'p',t:'左の1辺',min:1,max:5,step:1,v:2},{k:'q',t:'右の1辺',min:1,max:5,step:1,v:3},{k:'m',t:'見るもの',opt:['正方形（面積）','立方体（体積）'],v:0}],draw(v){
 const K=mathK,{p,q,m}=v,u=20,e=m?7:0,y=164;let s='';
 for(const [n,cx,c] of [[p,87,'var(--cyan)'],[q,253,'var(--yellow)']]){const x=cx-(n*u+n*e)/2,w=n*u,t=y-w;s+=sR(x,t,w,w,c,'var(--ink)');
  if(m)s+=K.poly([[x,t],[x+n*e,t-n*e],[x+w+n*e,t-n*e],[x+w,t]],c,'var(--ink)',2.5,.6)+K.poly([[x+w,t],[x+w+n*e,t-n*e],[x+w+n*e,y-n*e],[x+w,y]],c,'var(--ink)',2.5,.8);
  for(let i=1;i<n;i++){s+=sL(x+i*u,t,x+i*u,y,'var(--ink)',1.2)+sL(x,t+i*u,x+w,t+i*u,'var(--ink)',1.2);
   if(m)s+=sL(x+i*u,t,x+i*u+n*e,t-n*e,'var(--ink)',1.2)+sL(x+i*e,t-i*e,x+w+i*e,t-i*e,'var(--ink)',1.2)+sL(x+w,t+i*u,x+w+n*e,t+i*u-n*e,'var(--ink)',1.2)+sL(x+w+i*e,t-i*e,x+w+i*e,y-i*e,'var(--ink)',1.2)}
  s+=sT(cx,y+20,`1辺 ${n}`)+sT(cx,y+42,m?`小さい立方体 ${n**3}こ`:`正方形 ${n*n}こ`,{s:14})}
 const g=K.gcd(p,q),a=p/g,b=q/g,R=k=>`${p**k}：${q**k}${g>1?`＝${a**k}：${b**k}`:''}`;
 return{svg:sW(218,s),html:p===q?`相似比 1：1。大きさも同じ＝**合同**。面積も体積も同じ。どちらかの1辺を変えてみよう。`:`相似比は ${R(1)}（周の長さの比も同じ）\n面積比は **2乗** で ${p}²：${q}²＝**${R(2)}**\n体積比（立体のとき）は **3乗** で ${p}³：${q}³＝**${R(3)}**\n例：ピザの直径が2倍になると、面積は4倍。`};
}};

/* 三平方の定理：3つの正方形の面積 */
SIM.mPyth={t:'三平方の定理と3つの正方形',s:'数',for:['MQ|三平方の定理','G|pythag'],kw:['斜辺が','斜辺は','斜辺を','斜辺とする','三平方の定理','a² + b² = c²','横の差','の間の距離'],c:[{k:'a',t:'たての辺 a',min:1,max:8,step:1,v:3,u:'cm'},{k:'b',t:'横の辺 b',min:1,max:8,step:1,v:4,u:'cm'}],draw(v){
 const K=mathK,{a,b}=v,n=a*a+b*b,u=Math.min(26,322/(2*a+b),238/(a+2*b)),W=(2*a+b)*u,H=(a+2*b)*u,X=(340-W)/2+a*u,Y=(254-H)/2+(a+b)*u,z=K.rt(n),it=!z.includes('√');let s='';
 s+=sR(X-a*u,Y-a*u,a*u,a*u,'var(--cyan)','var(--ink)')+sR(X,Y,b*u,b*u,'var(--lime)','var(--ink)');
 s+=K.poly([[X,Y-a*u],[X+b*u,Y],[X+(a+b)*u,Y-b*u],[X+a*u,Y-(a+b)*u]],'var(--pink)','var(--ink)',2.5)+K.poly([[X,Y],[X,Y-a*u],[X+b*u,Y]],'var(--pn)','var(--ink)',3.5);
 const q=Math.min(9,.3*Math.min(a,b)*u);s+=sP([[X+q,Y],[X+q,Y-q],[X,Y-q]],'var(--ink)',1.5);
 const o=w=>({s:w<20?12:w<34?14:17,c:'var(--on)'});
 s+=sT(X-a*u/2,Y-a*u/2+5,a*a,o(a*u))+sT(X+b*u/2,Y+b*u/2+5,b*b,o(b*u))+sT(X+(a+b)*u/2,Y-(a+b)*u/2+5,n,{s:u*Math.sqrt(n)>40?18:14,c:'var(--on)'});
 return{svg:sW(254,s),html:`正方形の面積は ${a*a} と ${b*b}。たすと ${a*a}＋${b*b}＝**${n}** で、斜辺の上の正方形とぴったり同じ。\n**a²＋b²＝c²** だから、斜辺 c＝${it?`√${n}＝**${z}** cm（ちょうど整数！）`:`**${z}** cm（約${fx2(Math.sqrt(n))}cm）`}\nc は ${a}＋${b}＝${a+b} ではない。それより短い（角をまがるより、ななめの近道のほうが短いのと同じ）。`};
}};

/* さいころ：回数をふやすと、割合が 1/6 に近づく（目は決まった乱数列。見やすいものを選んだので、説明にそう書く） */
SIM.mDice={t:'さいころの回数と割合',s:'数',for:['MQ|確率','G|prob'],kw:['同様に確からしい','同じ実験を','相対度数','1つのさいころを投げる'],c:[{k:'n',t:'投げた回数',min:10,max:1000,step:10,v:50,u:'回'},{k:'m',t:'ちがう人の記録',opt:['Aさん','Bさん','Cさん'],v:0}],draw(v){
 let z=[3,20,4][v.m];const rnd=()=>{z=(z+0x6D2B79F5)|0;let t=Math.imul(z^z>>>15,1|z);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const n=v.n,X=i=>46+i*.268,Y=q=>186-q*380,P=[];let c=0;for(let i=1;i<=n;i++){if(rnd()<1/6)c++;if(i%10===0)P.push([X(i),Y(c/i)])}
 const q=c/n;let s='';
 for(let i=0;i<=4;i++)s+=`<g opacity=".3">${sL(46,Y(i/10),320,Y(i/10),'var(--tx2)',1)}</g>`+sT(40,Y(i/10)+4,i?'0.'+i:'0',{s:12,a:'end'});
 for(let i=0;i<=1000;i+=200)s+=sL(X(i),186,X(i),191,'var(--ink)',2)+sT(X(i),205,i,{s:12});
 s+=sT(183,223,'投げた回数（回）',{s:12})+sT(8,20,'1の目が出た割合',{s:12,a:'start'})+sL(46,186,322,186,'var(--ink)',2)+sL(46,30,46,186,'var(--ink)',2);
 s+=sL(46,Y(1/6),320,Y(1/6),'var(--green)',3,'7 5')+sP(P,'var(--pink)',3)+sC(P[P.length-1][0],P[P.length-1][1],5.5,'var(--yellow)','var(--ink)')+mathK.h(318,54,'点線：1/6＝0.166…',{a:'end',s:13});
 return{svg:sW(230,s),html:`${n}回投げて、1の目は ${c}回。割合は ${c}÷${n}＝${c*1000%n?'約':''}**${(Math.round(q*1000)/1000).toFixed(3)}**\n${n<=100?'回数が少ないうちは、割合が大きく動く。':n<500?'だんだん、ゆれが小さくなってきた。':'ゆれは小さい。でも、ぴったり 1/6 とはかぎらない。'}回数をふやすと、**確率 1/6（約0.167）に近づいていく**。\n「6回投げれば、必ず1回出る」という意味ではない。\n※近づくようすが見やすい記録を**選んで**のせている。じっさいは毎回ちがい、**いつもこんなにきれいに近づくとは限らない**。`};
}};

/* 箱ひげ図：1つのデータを動かす */
SIM.mBox={t:'箱ひげ図と平均値',s:'数',for:['MQ|データの活用','G|stat'],kw:['箱ひげ図','四分位','中央値','極端','平均値','範囲'],c:[{k:'x',t:'動かすデータ（ピンクの点）',min:0,max:30,step:1,v:20}],draw(v){
 const K=mathK,B=[4,6,7,9,11,12,14,15],D=[...B,v.x].sort((a,b)=>a-b),Q1=(D[1]+D[2])/2,M=D[4],Q3=(D[6]+D[7])/2,lo=D[0],hi=D[8],av=D.reduce((a,b)=>a+b,0)/9,X=x=>20+x*10;let s='';
 for(let i=0;i<=30;i++)s+=sL(X(i),150,X(i),i%5?154:157,'var(--ink)',1.5)+(i%5?'':sT(X(i),172,i,{s:12}));
 s+=sL(14,150,326,150,'var(--ink)',2)+sL(X(lo),62,X(Q1),62)+sL(X(Q3),62,X(hi),62)+sL(X(lo),50,X(lo),74)+sL(X(hi),50,X(hi),74);
 s+=sR(X(Q1),42,X(Q3)-X(Q1),40,'var(--cyan)','var(--ink)')+sL(X(M),42,X(M),82,'var(--ink)',5);
 for(const b of B)s+=sC(X(b),141,4.6,'var(--ink)');s+=sC(X(v.x),B.includes(v.x)?129:141,6,'var(--pink)','var(--ink)');
 s+=K.poly([[X(av),100],[X(av)-7,113],[X(av)+7,113]],'var(--orange)')+sT(X(av)+12,112,'平均 '+((78+v.x)%9?'約':'')+fx1(av),{a:'start',s:12});
 s+=sT(X((Q1+Q3)/2),32,'箱（中央付近の約半分）',{s:12});
 const w=v.x>15?'15より右なら、どこへ動かしても、**箱と中央値は動かない**。動くのは、右のひげと平均値。':v.x<4?'4より左なら、どこへ動かしても、**箱と中央値は動かない**。動くのは、左のひげと平均値。':'まん中のあたりで動かすと、箱や中央値も動く。はしまで動かすと、どうなる？';
 return{svg:sW(182,s),html:`最小値 ${lo}、第1四分位数 ${Q1}、**中央値 ${M}**、第3四分位数 ${Q3}、最大値 ${hi}\n範囲 ${hi}−${lo}＝${hi-lo}、四分位範囲 ${Q3}−${Q1}＝${Q3-Q1}\n${w}\n**平均値は、とびぬけた値に引っぱられやすい**。`};
}};
