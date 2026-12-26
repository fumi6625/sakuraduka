/* 動かせる図：算数（4年・5年）。書き方は docs/SIMS-SPEC.md。部品 sT・sL・sC・sR・sA・sP・sW は 37-sims.js */
{
const V=c=>`var(--${c})`,INK=V('ink'),RD=Math.PI/180;
const N=n=>{const s=String(+(+n).toFixed(6)),[a,b]=s.split('.');return a.replace(/\B(?=(\d{3})+(?!\d))/g,',')+(b?'.'+b:'')};
const gcd=(a,b)=>b?gcd(b,a%b):a;
const box=(x,y,w,h,c,o=.5,sw=2,d='')=>`<rect x="${fx0(x)}" y="${fx0(y)}" width="${fx0(w)}" height="${fx0(h)}" fill="${c?V(c):'none'}" fill-opacity="${o}" stroke="${INK}" stroke-width="${sw}"${d?` stroke-dasharray="${d}"`:''}/>`;
const pg=(p,c,o=.5,sw=2,d='')=>`<polygon points="${p.map(q=>fx0(q[0])+','+fx0(q[1])).join(' ')}" fill="${c?V(c):'none'}" fill-opacity="${o}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"${d?` stroke-dasharray="${d}"`:''}/>`;
/* おうぎ形の角（度。左まわり） */
const wd=(x,y,r,a,b,c,o=.75)=>{const q=t=>[x+r*Math.cos(t*RD),y-r*Math.sin(t*RD)],p=q(a),e=q(b);return`<path d="M${fx0(x)} ${fx0(y)}L${fx0(p[0])} ${fx0(p[1])}A${r} ${r} 0 ${b-a>180?1:0} 0 ${fx0(e[0])} ${fx0(e[1])}Z" fill="${V(c)}" fill-opacity="${o}" stroke="${INK}" stroke-width="1.8"/>`};
const hop=(x1,x2,y,h,c)=>{const m=(x1+x2)/2;return`<path d="M${fx0(x1)} ${fx0(y)}Q${fx0(m)} ${fx0(y-2*h)} ${fx0(x2)} ${fx0(y)}" fill="none" stroke="${V(c)}" stroke-width="3.5"/>`};

/* 小数点の動き */
SIM.m5Dot={t:'10倍・100倍と、小数点',s:'数',for:['MQ|整数と小数','MQ|小数'],kw:['小数点が','小数点は','10倍','100倍','10でわ'],q:1,
 c:[{k:'n',t:'もとの数',opt:['3.5','0.47','62','5.08'],v:0},{k:'k',t:'何倍する？',min:-2,max:2,step:1,v:1,show:k=>k<0?'÷'+10**-k:'×'+10**k}],draw(v){
 const src=['3.5','0.47','62','5.08'][v.n],k=v.k,W=38,X=18,hd=['1000','100','10','1','1/10','1/100','1/1000','1/10000'],nm=['千','百','十','一'];
 const dg=s=>{const [a,b='']=s.split('.'),o={};[...a].forEach((c,i)=>o[a.length-1-i]=c);[...b].forEach((c,i)=>o[-1-i]=c);return o},D=dg(src);
 const sig={};let lead=true;Object.keys(D).map(Number).sort((a,b)=>b-a).forEach(e=>{if(lead&&D[e]==='0')return;lead=false;sig[e]=D[e]});
 const cx=e=>X+W*(3-e)+W/2,val=+(+src*10**k).toFixed(8),R=dg(String(val));let s='';
 for(let i=0;i<8;i++){s+=box(X+i*W,8,W,42,i<4?'cyan':'yellow',.3,1.5)+box(X+i*W,50,W,46,'',1,1.5)+box(X+i*W,134,W,46,'',1,1.5);
  if(i<4)s+=sT(X+i*W+W/2,34,nm[i],{s:15});else{const d=hd[i].slice(2),c=X+i*W+W/2;s+=sT(c,25,'1',{s:12})+sL(c-(i===7?16:13),29,c+(i===7?16:13),29,INK,1.3)+sT(c,42,d,{s:12})}}
 const dot=y=>sC(X+4*W,y+36,4,V('red'));
 Object.keys(D).map(Number).forEach(e=>{s+=sT(cx(e),82,D[e],{s:26})});if(src.includes('.'))s+=dot(50);
 Object.keys(sig).map(Number).forEach(e=>{s+=sA(cx(e),99,cx(e+k),131,V('pink'),3)});
 Object.keys(R).map(Number).forEach(e=>{const real=sig[e-k]!==undefined;s+=real?sT(cx(e),166,R[e],{s:26}):`<g opacity=".55">${sT(cx(e),166,R[e],{s:26})}</g>`});if(String(val).includes('.'))s+=dot(134);
 const op=k<0?'÷ '+10**-k:'× '+10**k;
 return{svg:sW(190,s),html:`${src} ${op} ＝ **${N(val)}**\n`+(k===0?'1倍だから、変わらない。つまみを動かしてみよう。':`数字のならびは同じ。どの数字も**位が${Math.abs(k)}つ${k>0?'上がる':'下がる'}**よ。\n小数点で見ると、**${k>0?'右':'左'}に${Math.abs(k)}つ**動いたのと同じ。`+(Object.keys(R).some(e=>sig[e-k]===undefined)?'\nうすい0は、あいた位をうめる0。':''))};
}};

/* 体積の積み木 */
SIM.m5Cube={t:'体積を積み木で数える',s:'数',for:['MQ|体積','G|vol'],kw:['直方体の体積','立方体の体積','積み木','たて×横×高さ','たて × よこ × 高さ'],
 c:[{k:'a',t:'たて',min:1,max:5,step:1,v:3,u:'cm'},{k:'b',t:'横',min:1,max:6,step:1,v:4,u:'cm'},{k:'h',t:'高さ',min:1,max:5,step:1,v:2,u:'cm'}],draw(v){
 const {a,b,h}=v,u=28,dx=14,dy=-10,x=(340-(b*u+a*dx))/2+8,y=210;let s='';
 for(let k=0;k<h;k++){const c=k===0?'orange':'cyan',Y=y-k*u;for(let i=0;i<b;i++)s+=box(x+i*u,Y-u,u,u,c,.55,1.5);for(let j=0;j<a;j++){const p=x+b*u+j*dx,q=Y+j*dy;s+=pg([[p,q],[p+dx,q+dy],[p+dx,q+dy-u],[p,q-u]],c,.85,1.5)}}
 for(let j=0;j<a;j++)for(let i=0;i<b;i++){const p=x+i*u+j*dx,q=y-h*u+j*dy;s+=pg([[p,q],[p+u,q],[p+u+dx,q+dy],[p+dx,q+dy]],h===1?'orange':'cyan',.3,1.5)}
 s+=sT(x+b*u/2,y+18,`横 ${b}cm`,{s:14})+sT(x-8,y-h*u/2+5,`${h}cm`,{s:14,a:'end'})+sT(x+b*u+a*dx/2+10,y+a*dy/2+14,`たて ${a}cm`,{s:14,a:'start'});
 return{svg:sW(238,s),html:`1だん目（オレンジ）：${a} × ${b} ＝ ${a*b}こ\nそれが **${h}だん**だから、${a*b} × ${h} ＝ **${a*b*h}こ**。1こ1cm³だから、体積は **${a*b*h}cm³**。\nたて × 横 × 高さは、**積み木の数え方**そのものだよ。`};
}};

/* 1あたりの大きさ */
SIM.m5Unit={t:'1あたりで、全部わかる',s:'数',for:['MQ|単位量あたり','G|per_unit'],kw:['1Lあたり','何L必要','ペンキ','1あたりの量','1あたりの使い方'],
 c:[{k:'p',t:'1Lでぬれる広さ',min:2,max:9,step:1,v:6,u:'m²'},{k:'q',t:'ペンキの量',min:2,max:8,step:.5,v:4,u:'L'}],draw(v){
 const {p,q}=v,X=66,U=31,B=122,c=9,x=n=>X+n*U;let s='';
 for(let i=0;i<Math.ceil(q);i++){const w=Math.min(1,q-i)*U;for(let j=0;j<p;j++)s+=box(x(i),B-(j+1)*c,w,c,i===0?'orange':'cyan',.55,1)}
 s+=sL(X,140,x(8)+6,140,INK,3)+sL(X,190,x(8)+6,190,INK,3);
 for(let i=0;i<=8;i++)s+=sL(x(i),186,x(i),194,INK,1.5);
 [[0,'0','0'],[1,'1',N(p)],[q,N(q),N(p*q)]].forEach(([n,t,m],i)=>{s+=sL(x(n),B,x(n),194,i===1?V('orange'):INK,i===1?3:1.8,'4 3')+sT(x(n),210,t,{s:14})});
 [[1,N(p)],[q,N(p*q)]].forEach(([n,t],i)=>{const w=t.length*8+8;s+=`<rect x="${fx0(x(n)-w/2)}" y="146" width="${w}" height="20" rx="4" fill="${V('pn')}"/>`+sT(x(n),162,t,{s:15})});
 s+=sT(8,145,'広さm²',{a:'start',s:13})+sT(8,195,'量 L',{a:'start',s:13});
 return{svg:sW(220,s),html:`オレンジが「**1Lあたり ${p}m²**」。\n${N(q)}Lなら、${p}m² が ${N(q)}つ分：${p} × ${N(q)} ＝ **${N(p*q)}m²**\n反対に、${N(p*q)} ÷ ${N(q)} ＝ ${p}。わり算をすると、**1Lあたりにもどる**よ。`};
}};

/* 割合の帯 */
SIM.m5Rate={t:'もとにする量を1と見る',s:'数',for:['MQ|割合','G|percent'],kw:['割合','百分率','もとにする量','くらべる量','%','％'],
 c:[{k:'b',t:'もとにする量',min:100,max:1000,step:100,v:500,u:'円'},{k:'r',t:'割合',min:0,max:150,step:5,v:40,u:'%'}],draw(v){
 const {b,r}=v,X=24,U=190,x=p=>X+p/100*U,m=b*r/100;let s='';
 s+=box(X,34,U,32,'cyan',.5)+sT(X+U/2,55,`もとにする量 ${N(b)}円`,{s:14});
 if(r)s+=box(X,92,r/100*U,32,'orange',.6);s+=sT(r>=60?X+r/200*U:x(r)+8,113,`${N(m)}円`,{s:14,a:r>=60?'middle':'start'});
 s+=sL(X,150,x(150)+8,150,INK,3);for(let p=0;p<=150;p+=10)s+=sL(x(p),p%50?147:143,x(p),p%50?153:157,INK,p%50?1.2:2.2);
 [0,50,100,150].forEach(p=>s+=sT(x(p),172,p/100,{s:13})+sT(x(p),189,p+'%',{s:13}));
 s+=sL(x(100),26,x(100),150,V('red'),2.5,'5 4')+sT(x(100),20,'ここが 1',{s:13})+sL(x(r),92,x(r),150,INK,2,'3 3')+sC(x(r),150,5,V('orange'),INK);
 return{svg:sW(200,s),html:`${N(b)}円を1と見ると、${r}%（${N(r/100)}）は **${N(m)}円**\nくらべる量 ＝ ${N(b)} × ${N(r/100)} ＝ ${N(m)}\n`+(r>100?'100%をこえると、**もとにする量より大きく**なる。':r===100?'100%は、もとにする量と**ちょうど同じ**。':'同じ割合でも、**もとにする量が変わると、金がくも変わる**。')};
}};

/* ○%引き・○%増し */
SIM.m5Off={t:'○%引きと ○%増し',s:'数',for:['MQ|割合','G|percent'],kw:['割引き','引きで','%引き','定価','増し','ねだん'],q:1,
 c:[{k:'m',t:'どっち？',opt:['引き','増し'],v:0},{k:'b',t:'もとのねだん',min:200,max:2000,step:100,v:800,u:'円'},{k:'r',t:'何%',min:5,max:50,step:5,v:20,u:'%'}],draw(v){
 const {m,b,r}=v,X=20,U=196,d=b*r/100,t=m?b+d:b-d,p=m?100+r:100-r,x=q=>X+q/100*U;let s='';
 s+=sT(X,22,'もとのねだん ＝ 1（100%）',{a:'start',s:13})+box(X,30,U,32,'cyan',.5)+sT(X+U/2,51,N(b)+'円',{s:15});
 s+=m?box(X,100,U,32,'lime',.6)+box(x(100),100,r/100*U,32,'orange',.7):box(X,100,(100-r)/100*U,32,'lime',.6)+box(x(100-r),100,r/100*U,32,'',1,2,'4 4');
 const a=x(m?100:100-r),e=x(m?100+r:100);
 s+=sL(a,140,e,140,V('red'),3)+sT(Math.max((a+e)/2,60),157,`${m?'＋':'−'}${r}%（${N(d)}円）`,{s:13})+sL(x(100),64,x(100),98,INK,1.8,'4 3');
 s+=sT(X,92,`${m?'売る':'はらう'}ねだん ＝ ${p}%`,{a:'start',s:13})+sT(X+(m?U/2:(100-r)/200*U),121,N(t)+'円',{s:15});
 return{svg:sW(168,s),html:`${r}%${m?'増し':'引き'}は、もとの **${p}%** になること。\n${N(b)} × ${N(p/100)} ＝ **${N(t)}円**\n${m?`1 ＋ ${N(r/100)}`:`1 − ${N(r/100)}`} ＝ ${N(p/100)} を先に出すと、1回のかけ算ですむよ。`};
}};

/* 速さ・道のり・時間 */
SIM.m5Speed={t:'速さ・時間・道のり',s:'数',for:['MQ|速さ','G|speed'],kw:['道のりを','道のりは','1時間に進む','何時間','km走ると','時間走る'],
 c:[{k:'p',t:'速さ（時速）',min:30,max:90,step:10,v:60,u:'km'},{k:'t',t:'走った時間',min:1,max:4,step:.5,v:3,u:'時間'}],draw(v){
 const {p,t}=v,X=46,K=.72,x=d=>X+d*K,d=p*t;let s='';
 for(let i=0;i<Math.ceil(t);i++){const w=Math.min(1,t-i)*p*K;s+=box(x(i*p),66,w,20,i%2?'yellow':'cyan',.65,1.6)}
 s+=`<g>${box(x(d)-26,42,26,12,'red',.9,1.6)}${box(x(d)-20,33,14,9,'pn',1,1.6)}${sC(x(d)-20,56,4)}${sC(x(d)-7,56,4)}</g>`;
 s+=sL(X,108,x(360)+6,108,INK,3)+sL(X,152,x(360)+6,152,INK,3)+sT(6,113,'km',{a:'start',s:13})+sT(6,157,'時間',{a:'start',s:13});
 const M=[0];for(let i=1;i<=t;i++)M.push(i);if(t%1)M.push(t);
 M.forEach(i=>{const near=t%1&&i===Math.floor(t)&&p<70&&i>0;s+=sL(x(i*p),88,x(i*p),156,INK,i===t?2.5:1.4,i===t?'':'4 3');if(!near)s+=`<rect x="${fx0(x(i*p)-14)}" y="114" width="28" height="18" fill="${V('pn')}"/>`+sT(x(i*p),128,N(i*p),{s:13})+sT(x(i*p),172,i,{s:14})});
 s+=sT(X,22,`時速${p}km ＝ 1時間に${p}km`,{a:'start',s:14});
 return{svg:sW(184,s),html:`1時間ごとに **${p}km** ずつ進む。それが **${t}時間分**。\n道のり：${p} × ${t} ＝ **${d}km**\n速さ：${d} ÷ ${t} ＝ ${p}（1時間分にもどす）\n時間：${d} ÷ ${p} ＝ ${t}（${p}kmが何こ分か）`};
}};

/* 三角形の角をならべる */
SIM.m5Tri={t:'3つの角をならべると',s:'数',for:['MQ|図形の角','G|angle'],kw:['三角形の3つの角','三角形の 3つの角','三角形の2つの角','三角形の 2つの角','三角形の内角','一直線'],
 c:[{k:'a',t:'左の角',min:30,max:70,step:5,v:60,u:'度'},{k:'b',t:'右の角',min:30,max:70,step:5,v:45,u:'度'},{k:'k',t:'角を下へ動かす',min:0,max:10,step:1,v:0,show:k=>k*10+'%'}],draw(v){
 const {a,b}=v,c=180-a-b,k=v.k/10,H=Math.min(104,220/(1/Math.tan(a*RD)+1/Math.tan(b*RD))),L=H/Math.tan(a*RD),R=H/Math.tan(b*RD),Y=126,xA=170-(L+R)/2,xB=xA+L+R,xC=xA+L,OY=218,r=32,m=(p,q)=>p+(q-p)*k;let s='';
 s+=pg([[xA,Y],[xB,Y],[xC,Y-H]],'pn',1,2.5)+sL(90,OY,250,OY,INK,2.5);
 const w=[[xA,Y,0,0,a,'orange'],[xB,Y,180-b,180-b,b,'cyan'],[xC,Y-H,180+a,a,c,'lime']];
 w.forEach(([x,y,s0,s1,g,col])=>{if(k>0)s+=`<g opacity=".3">${wd(x,y,r,s0,s0+g,col)}</g>`;const px=m(x,170),py=m(y,OY),st=m(s0,s1),q=(st+g/2)*RD;s+=wd(px,py,r,st,st+g,col,.85);if(k===0)s+=col==='lime'?sT(px+(r+15)*Math.cos(q),py-(r+13)*Math.sin(q)+5,g+'°',{s:13}):sT(px+(col==='cyan'?-10:10),Y+18,g+'°',{s:13});if(k===1)s+=sT(px+(r+15)*Math.cos(q),py-(r+13)*Math.sin(q)+5,g+'°',{s:13})});
 return{svg:sW(234,s),html:k<1?`左 ${a}度・右 ${b}度・上 ${c}度。3つめのつまみで、角を下の線まで動かそう。`:`${a} ＋ ${c} ＋ ${b} ＝ **180度**\n3つの角をならべると、すきまも重なりもなく**一直線**になった。\n三角形の形を変えても、**いつも180度**だよ。`};
}};

/* 底辺と高さ */
SIM.m5High={t:'三角形の底辺と高さ',s:'数',for:['MQ|面積','G|area'],kw:['三角形の面積','三角形の高さ','底辺が等しい'],
 c:[{k:'b',t:'底辺',min:2,max:7,step:1,v:6,u:'cm'},{k:'h',t:'高さ',min:2,max:7,step:1,v:5,u:'cm'},{k:'p',t:'上の頂点（ちょうてん）を動かす',min:-4,max:11,step:1,v:2,show:p=>p<0?'左へ'+-p:p?'右へ'+p:'0'}],draw(v){
 const {b,h,p}=v,U=20,X=106,Y=178,x=n=>X+n*U,y=n=>Y-n*U;let s='<g opacity=".25">';
 for(let i=-4;i<=11;i++)s+=sL(x(i),y(0),x(i),y(7),V('tx2'),1);for(let j=0;j<=7;j++)s+=sL(x(-4),y(j),x(11),y(j),V('tx2'),1);
 s+='</g>'+sL(x(-4),y(h),x(11),y(h),V('green'),2,'6 4');
 if(p<0)s+=sL(x(p),Y,x(0),Y,INK,2,'4 4');if(p>b)s+=sL(x(b),Y,x(p),Y,INK,2,'4 4');
 s+=pg([[x(0),Y],[x(b),Y],[x(p),y(h)]],'cyan',.5,2.5)+sL(x(0),Y,x(b),Y,V('pink'),5)+sL(x(p),Y,x(p),y(h),V('red'),3.5);
 const q=p>=11?-1:1,mk=9;s+=sP([[x(p)+q*mk,Y],[x(p)+q*mk,Y-mk],[x(p),Y-mk]],INK,1.5);
 const z=p>=10?-1:1;s+=`<rect x="${fx0(z>0?x(p)+5:x(p)-41)}" y="${fx0(y(h/2)-13)}" width="36" height="18" fill="${V('pn')}" fill-opacity=".85"/>`+sT(x(p)+z*23,y(h/2)+1,h+'cm',{s:14})+sT(x(b/2),Y+19,`底辺 ${b}cm`,{s:14});
 return{svg:sW(206,s),html:`面積 ＝ ${b} × ${h} ÷ 2 ＝ **${N(b*h/2)}cm²**\n`+(p<0||p>b?'高さ（赤）は、**三角形の外**に出ることもある。底辺をのばした線に、垂直（すいちょく）に下ろすよ。':p===0||p===b?'この形は直角三角形。**辺が、そのまま高さ**になる。':'高さ（赤）は、底辺に垂直（すいちょく）な長さ。ななめの辺ではないよ。')+'\n頂点を横に動かしても、**底辺と高さが同じなら面積は同じ**。'};
}};

/* 通分の面積図 */
SIM.m5Frac={t:'通分すると、たせるわけ',s:'数',for:['MQ|分数のたし算・ひき算','MQ|分数と小数','G|frac_add'],kw:['通分','分母をそろえ','にそろえる'],
 c:[{k:'b',t:'左の分母',min:2,max:6,step:1,v:2},{k:'d',t:'右の分母',min:2,max:6,step:1,v:3},{k:'m',t:'分け方',opt:['分けたまま','通分する'],v:0}],draw(v){
 const {b,d,m}=v,S=126,Y=14,X1=24,X2=190,n=b*d,g=gcd(b+d,n);let s='';
 const cell=(X,nx,ny,on,c)=>{let r='';for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)r+=box(X+i*S/nx,Y+j*S/ny,S/nx,S/ny,on(i,j)?c:'',on(i,j)?.65:1,1.2);return r+box(X,Y,S,S,'',1,2.8)};
 s+=cell(X1,b,m?d:1,i=>i===0,'orange')+cell(X2,m?b:1,d,(i,j)=>j===0,'cyan')+sT(170,Y+S/2+8,'＋',{s:22});
 const fr=(x,p,q)=>sT(x,162,p,{s:16})+sL(x-13,167,x+13,167,INK,2)+sT(x,184,q,{s:16});
 s+=m?fr(X1+S/2,d,n)+fr(X2+S/2,b,n):fr(X1+S/2,1,b)+fr(X2+S/2,1,d);
 return{svg:sW(194,s),html:m?`どちらも **${n}こ** に分けたから、1こ（1/${n}）の大きさがそろった。\n${d}こ ＋ ${b}こ ＝ ${b+d}こ　→　${b+d}/${n}`+(g>1?`　→　約分して ${n/g===1?'1':(b+d)/g+'/'+n/g}`:'')+(gcd(b,d)>1&&b!==d?`\n分母は、最小公倍数の ${n/gcd(b,d)} でもそろうよ。`:b===d?'\nこの2つは、はじめから分母が同じ。通分しなくてもたせるね。':''):`1/${b} と 1/${d}。`+(b===d?'分母が同じだから、このままたせるよ。':'1こ分の**大きさがちがう**から、「1こ＋1こ＝2こ」とは言えない。\n「通分する」をおして、大きさをそろえよう。')};
}};

/* 円に近づく正多角形 */
SIM.m5Poly={t:'正多角形が、円に近づく',s:'数',for:['MQ|正多角形と円','G|circle_len'],kw:['円周率','正多角形','円周は','中心角','内角'],
 c:[{k:'n',t:'辺の数',min:3,max:36,step:1,v:6}],draw(v){
 const n=v.n,cx=92,cy=98,r=78,pt=Array.from({length:n},(_,i)=>{const t=(90-i*360/n)*RD;return[cx+r*Math.cos(t),cy-r*Math.sin(t)]}),q=n*Math.sin(Math.PI/n);let s='';
 s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${V('yellow')}" fill-opacity=".35" stroke="${INK}" stroke-width="2" stroke-dasharray="4 3"/>`+pg(pt,'cyan',.5,2.8);
 if(n<=12)pt.forEach(p=>s+=sL(cx,cy,p[0],p[1],INK,1));s+=wd(cx,cy,24,90-360/n,90,'orange',.9)+sL(cx-r,cy,cx+r,cy,V('red'),2.5);
 s+=sT(256,40,`正${n}角形`,{s:18})+sT(256,72,'まわりの長さは',{s:13})+sT(256,92,'直径（赤い線）の',{s:13})+sT(256,122,n===6?'ちょうど3倍':`約${q.toFixed(2)}倍`,{s:20})+sT(256,158,'円は 約3.14倍',{s:14});
 const c=360/n,cs=Math.abs(c-Math.round(c*10)/10)<1e-9?fx1(c):'約'+fx1(c),i=180-c,is=Math.abs(i-Math.round(i*10)/10)<1e-9?fx1(i):'約'+fx1(i);
 return{svg:sW(196,s),html:`中心の角は 360 ÷ ${n} ＝ ${cs}度。1つの角は ${is}度。\n`+(n===6?'正六角形は、正三角形6つでできている。まわりは直径の**ちょうど3倍**。\n':'')+'辺をふやすほど円に近づき、まわりの長さも**直径の3.14倍に近づく**よ。'};
}};

/* がい数の数直線 */
SIM.m5Round={t:'四捨五入は、近いほうへ',s:'数',for:['MQ|がい数','G|round'],kw:['四捨五入','がい数'],
 c:[{k:'n',t:'もとの数',min:2000,max:3000,step:10,v:2760},{k:'m',t:'どの位まで？',opt:['千の位まで','百の位まで'],v:0}],draw(v){
 const n=v.n,u=v.m?100:1000,lo=n===3000?3000-u:Math.floor(n/u)*u,hi=lo+u,mid=lo+u/2,ans=n>=mid?hi:lo,X=40,W=260,x=k=>X+(k-lo)/u*W,Y=112;let s='';
 s+=box(X,Y-16,W/2,32,'cyan',.4,0)+box(X+W/2,Y-16,W/2,32,'orange',.4,0)+sL(X-14,Y,X+W+14,Y,INK,3);
 for(let i=0;i<=10;i++)s+=sL(x(lo+i*u/10),Y-(i%5?6:13),x(lo+i*u/10),Y+(i%5?6:13),INK,i%5?1.5:2.5);
 s+=sT(x(lo),Y+34,lo,{s:15})+sT(x(mid),Y+34,mid,{s:14})+sT(x(hi),Y+34,hi,{s:15})+sT(X+W/4,Y+58,'ここは切り捨て',{s:13})+sT(X+W*3/4,Y+58,'ここは切り上げ',{s:13});
 s+=sC(x(n),Y,7,V('red'),INK)+sT(Math.min(312,Math.max(28,x(n))),Y-24,n,{s:16});
 if(n!==ans){const a=x(n),e=x(ans);s+=sA(a,60,e,60,V('red'),4)+sL(a,60,a,72,V('red'),2)}
 s+=sT(170,30,`→ 約 ${ans}`,{s:18});
 const dg=Math.floor(n%u/(u/10));
 return{svg:sW(182,s),html:n===ans?`${n}は、ちょうど${v.m?'百':'千'}の数。四捨五入しても、そのまま**${n}**。\nつまみを動かして、どちらに動くか見てみよう。`:`見るのは、1つ下の${v.m?'十':'百'}の位の「**${dg}**」。\n${dg>=5?'5以上だから切り上げて':'4以下だから切り捨てて'}、**約${ans}**。\n四捨五入は、**近いほうの${v.m?'百':'千'}ちょうどの数**にすること（まん中の${mid}は、上にすると決めてある）。`};
}};

/* 小数でわる */
SIM.m5Div={t:'わる数と、とれるこ数',s:'数',for:['MQ|小数のわり算','G|dec_div'],kw:['わる数が1より','1より小さい数でわる','何こ分？','÷0.2','÷0.5'],
 c:[{k:'w',t:'ジュース',min:1,max:6,step:1,v:3,u:'L'},{k:'d',t:'1ぱいの量（わる数）',opt:['0.2L','0.5L','1L','2L'],v:1}],draw(v){
 const w=v.w,d=[.2,.5,1,2][v.d],X=26,U=48,q=+(w/d).toFixed(4),x=n=>X+n*U;let s='';
 for(let i=0;i<Math.ceil(q-1e-9);i++){const e=Math.min(w,(i+1)*d);s+=box(x(i*d),46,(e-i*d)*U,44,i===0?'orange':i%2?'cyan':'lime',.6,1.5)}
 if(d>w)s+=box(x(w),46,(d-w)*U,44,'',1,1.5,'4 4');
 s+=sL(X,108,x(6)+10,108,INK,3);for(let i=0;i<=6;i++)s+=sL(x(i),103,x(i),113,INK,2)+sT(x(i),130,i,{s:14});s+=sT(x(6)+14,130,'L',{s:13});
 s+=sL(X,38,x(d),38,V('red'),3)+sT(X,28,`1ぱい ${d}L`,{a:'start',s:14});
 return{svg:sW(154,s),html:`${w} ÷ ${d} ＝ **${N(q)}**（ぱい分）\n`+(d<1?`1ぱいが1Lより少ないから、**${w}より多くの数**がとれる。\nだから、1より小さい数でわると、答えは**大きくなる**。`:d===1?'1でわると、答えはそのまま。':'1ぱいが1Lより多いから、答えは**わられる数より小さく**なる。')};
}};

/* 公倍数 */
SIM.m5Lcm={t:'バスが出会う時こく',s:'数',for:['MQ|整数の性質','G|multiple'],kw:['公倍数','分おきに'],
 c:[{k:'a',t:'Aのバスは',min:2,max:8,step:1,v:4,u:'分おき'},{k:'b',t:'Bのバスは',min:2,max:9,step:1,v:6,u:'分おき'}],draw(v){
 const {a,b}=v,M=a*b/gcd(a,b),X=34,W=276,x=n=>X+n/M*W;let s='';
 const row=(p,y,c,nm)=>{let r=sL(X,y,X+W,y,INK,2.5)+sT(8,y+5,nm,{a:'start',s:15});for(let i=0;i<=M;i+=p){if(i)r+=hop(x(i-p),x(i),y,15,c);r+=sC(x(i),y,i===M||!i?6:4.5,V(i===M||!i?'red':c),INK)+sT(x(i),y+22,i,{s:13})}return r};
 s+=row(a,54,'orange','A')+row(b,128,'cyan','B')+sL(x(M),62,x(M),66,V('red'),2.5)+sL(x(M),82,x(M),120,V('red'),2.5,'5 4')+sT(170,182,`いっしょになるのは ${M}分後`,{s:15});
 return{svg:sW(192,s),html:`今、2台が同時に出た。Aは${a}の倍数、Bは${b}の倍数の分だけたつと、また出る。\nはじめて重なるのは **${M}分後**。これが **${a} と ${b} の最小公倍数**。\nそのあとも、${M}分ごと（${M}、${M*2}、${M*3}…）にいっしょになるよ。`+(M===a*b?'':`\n${a} × ${b} ＝ ${a*b} まで行かなくても、出会えるね。`)};
}};
}
