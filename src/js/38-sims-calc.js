/* ===== 動かせる図：微分・積分（高校のさきどり。じっくり講座 dp-calc-… から開く。ふつうの問題には出さないので for は []） =====
   色のきまり：曲線＝pink、傾き・接線＝orange、横のはば h＝green、たての ふえた分＝purple、面積＝cyan */
const calcK=(()=>{
 const n=(x,d=6)=>{const p=10**d,r=Math.round(x*p)/p;return String(r===0?0:r).replace('-','−')};
 const ab=(x,d=3)=>(Math.abs(x*10**d-Math.round(x*10**d))>1e-6?'約':'')+n(x,d);           /* きっちりでない数には「約」 */
 const sg=x=>(x<0?'−':'＋')+n(Math.abs(x));
 const fn=(X,Y,f,a,b,c='var(--pink)',w=4,d='',m=48)=>{const p=[];for(let i=0;i<=m;i++){const x=a+(b-a)*i/m;p.push([X(x),Y(f(x))])}return sP(p,c,w,d)};
 /* 曲線と x 軸の間をぬる */
 const fill=(X,Y,f,a,b,c='var(--cyan)',o=.55,m=40)=>{if(b<=a)return'';let d=`M${fx0(X(a))} ${fx0(Y(0))}`;for(let i=0;i<=m;i++){const x=a+(b-a)*i/m;d+=`L${fx0(X(x))} ${fx0(Y(f(x)))}`}return`<path d="${d}L${fx0(X(b))} ${fx0(Y(0))}Z" fill="${c}" opacity="${o}"/>`};
 /* 「だんだん小さくする」つまみ。左へ動かす（−をおす）ほど小さい。値は −番号 で、図の中では L[-v.h] */
 const small=(t,L,v,u='')=>({k:'h',t,min:1-L.length,max:0,step:1,v:v?-v:0,show:i=>n(L[-i])+u});
 return{n,ab,sg,fn,fill,small};
})();

/* ① 平均の速さ → 一瞬の速さ（落ちるボール。道のり＝5×時間×時間） */
SIM.cFall={t:'一瞬の速さに せまる（微分）',s:'数',for:[],kw:[],c:[{k:'t',t:'いつの速さを知りたい？',opt:['1秒後','2秒後'],v:0},calcK.small('はかる時間の はば',[1,.5,.2,.1,.05,.01,.001],0,'秒')],draw(v){
 const K=calcK,H=mathK.h,t=v.t+1,h=[1,.5,.2,.1,.05,.01,.001][-v.h],f=x=>5*x*x,Y=m=>26+m*4.5,a=f(t),b=f(t+h),V=(b-a)/h,tv=10*t;let s='';
 s+=sL(44,Y(0),44,Y(45.5),'var(--ink)',2.5);for(let m=0;m<=45;m+=5)s+=sL(m%10?38:34,Y(m),44,Y(m),'var(--ink)',1.5);for(let m=0;m<=40;m+=10)s+=sT(31,Y(m)+4,m,{a:'end',s:12});s+=sT(31,Y(45)+8,'m',{a:'end',s:12});
 s+=sL(76,Y(0),76,Y(45),'var(--tx2)',1.5,'3 5')+sC(76,Y(0),7,'var(--pn)','var(--tx2)');
 s+=sC(76,Y(b),9,'var(--pink)','var(--ink)')+sC(76,Y(a),9,'var(--yellow)','var(--ink)');
 if(b-a>4)s+=sA(58,Y(a),58,Y(b),'var(--purple)',4);
 const lo=Y(b)-Y(a)<18;s+=sT(92,Y(a)+(lo?-3:5),K.n(t)+'秒後',{a:'start'})+sT(92,Y(b)+(lo?15:5),K.n(t+h)+'秒後',{a:'start'});
 /* 右：計算と、速さの ものさし（めざす数から 5m/秒 上まで） */
 s+=sT(262,34,'その間に 落ちた道のり',{s:12,c:'var(--tx2)'})+sT(262,54,K.n(b-a)+'m',{s:17})+sT(262,82,'かかった時間',{s:12,c:'var(--tx2)'})+sT(262,102,K.n(h)+'秒',{s:17})+sL(200,114,324,114,'var(--ink)',2)+sT(262,134,'わり算すると 秒速',{s:12,c:'var(--tx2)'})+sT(262,158,K.n(V)+'m',{s:21});
 const X=q=>204+(q-tv)*23;s+=sL(200,204,328,204,'var(--ink)',2.5);for(let i=0;i<=5;i++)s+=sL(X(tv+i),198,X(tv+i),210,'var(--ink)',i?1.5:3);
 s+=sT(X(tv),226,tv,{s:13})+sT(X(tv+5),226,tv+5,{s:13})+`<polygon points="${fx0(X(V))},196 ${fx0(X(V)-7)},182 ${fx0(X(V)+7)},182" fill="var(--orange)" stroke="var(--ink)" stroke-width="1.5"/>`;
 return{svg:sW(242,s),html:`${K.n(t)}秒後から、${K.n(t+h)}秒後まで。${K.n(b-a)}m ÷ ${K.n(h)}秒 ＝ 平均の速さ **秒速${K.n(V)}m**。\n${h>.5?'はばが1秒もあると、とちゅうで速くなった分も まざってしまう。はばを ちぢめてみよう。':h>.01?`はばを ちぢめるほど、秒速${tv}m に近づいていく。`:`**秒速${tv}m** との ちがいは、もう ${K.n(V-tv)}m だけ。はばは とても短いけれど、0秒ではないから、ちゃんと わり算できる。`}\n近づいていく先の **秒速${tv}m** が、${t}秒後の「一瞬の速さ」。`};
}};

/* ② 2点をむすぶ直線 → 接線 */
SIM.cSec={t:'2点の直線が、接線に近づく（微分）',s:'数',for:[],kw:[],c:[{k:'a',t:'傾きを知りたい場所 x',min:-1,max:1.5,step:.5,v:1},calcK.small('もう1点までの はば h',[1.5,1,.5,.2,.1,.01,.001],0)],draw(v){
 const K=calcK,H=mathK.h,a=v.a,h=[1.5,1,.5,.2,.1,.01,.001][-v.h],f=x=>x*x,G=mathK.grid(142,214,56,20.5,-2.3,3.3,-1.9,9.8,{gy:1,t:1,ty:3}),m=2*a+h;let s=G.s;
 s+=K.fn(G.X,G.Y,f,-2.3,3.1)+G.line(2*a,-a*a,'var(--tx2)',2.5,'6 5')+G.line(m,a*a-m*a,'var(--orange)',3.5);
 if(h>=.2)s+=sL(G.X(a),G.Y(f(a)),G.X(a+h),G.Y(f(a)),'var(--green)',5)+sL(G.X(a+h),G.Y(f(a)),G.X(a+h),G.Y(f(a+h)),'var(--purple)',5);
 s+=G.l+sC(G.X(a+h),G.Y(f(a+h)),6,'var(--yellow)','var(--ink)')+sC(G.X(a),G.Y(f(a)),6,'var(--lime)','var(--ink)');
 s+=mathK.key(8,18,'var(--pink)','y＝x²')+mathK.key(8,38,'var(--orange)','2点の直線')+sL(8,53,21,53,'var(--tx2)',3,'5 3')+sT(26,58,'接線',{a:'start'});
 const d=f(a+h)-f(a);
 return{svg:sW(260,s),html:`横に ${K.n(h)} 進むと、たてに ${K.n(d)}。2点の直線の傾きは ${d<0?`(${K.n(d)})`:K.n(d)}÷${K.n(h)}＝**${K.n(m)}**\n${h>=.5?'2点がはなれていると、点線（接線）とは ずれている。はば h を ちぢめよう。':h>.05?'2点が近づくと、直線は 点線（接線）に 重なっていく。':'もう 目では 見分けられない。でも、h は0ではなく、2つの点は 別の点のまま。'}\n近づいていく先の傾きは **${K.n(2*a)}**。これが x＝${K.n(a)} での接線の傾き。`};
}};

/* ② 拡大すると、曲線も まっすぐ */
SIM.cZoom={t:'曲線を 拡大してみる（微分）',s:'数',for:[],kw:[],c:[{k:'k',t:'拡大',min:0,max:6,step:1,v:0,show:i=>[1,2,4,10,20,50,100][i]+'倍'},{k:'m',t:'グラフの形',opt:['なめらかな曲線','とがった角'],v:0}],draw(v){
 const K=calcK,k=[1,2,4,10,20,50,100][v.k],w=1/k,m=v.m,f=m?x=>1+Math.abs(x-1):x=>x*x;let s='';
 /* 左：全体の図 */
 const X=x=>22+x*44,Y=y=>214-y*44;s+=sA(6,Y(0),118,Y(0),'var(--ink)',1.8)+sA(X(0),232,X(0),30,'var(--ink)',1.8);
 s+=m?sP([[X(0),Y(2)],[X(1),Y(1)],[X(2.05),Y(2.05)]]):K.fn(X,Y,f,-.3,2.02);
 const q=Math.max(w*44,2.5);s+=`<rect x="${fx0(X(1)-q)}" y="${fx0(Y(1)-q)}" width="${fx0(2*q)}" height="${fx0(2*q)}" fill="var(--yellow)" opacity=".45"/>`+`<rect x="${fx0(X(1)-q)}" y="${fx0(Y(1)-q)}" width="${fx0(2*q)}" height="${fx0(2*q)}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 s+=sT(66,20,m?'角のあるグラフ':'y＝x² 全体',{s:13});
 /* 右：わくの中を拡大 */
 const x0=134,y0=30,S=198,cx=x0+S/2,cy=y0+S/2,U=S/2/w,px=x=>cx+(x-1)*U,py=y=>cy-(y-1)*U;
 s+=`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="var(--yellow)" opacity=".16"/>`;
 for(let i=1;i<4;i++)s+=`<g opacity=".3">${sL(x0+S*i/4,y0,x0+S*i/4,y0+S,'var(--tx2)',1)}${sL(x0,y0+S*i/4,x0+S,y0+S*i/4,'var(--tx2)',1)}</g>`;
 if(m)s+=sP([[x0,y0],[cx,cy],[x0+S,y0]],'var(--pink)',6);
 else{const lo=Math.max(1-w,Math.sqrt(Math.max(0,1-w))),hi=Math.sqrt(1+w);s+=K.fn(px,py,f,lo,hi,'var(--pink)',6)+sL(px(1-w/2),y0+S,px(1+w/2),y0,'var(--ink)',2,'6 5')}
 s+=sC(cx,cy,6,'var(--lime)','var(--ink)')+`<rect x="${x0}" y="${y0}" width="${S}" height="${S}" fill="none" stroke="var(--ink)" stroke-width="3"/>`+sT(cx,20,`黄色のわくの中を ${k}倍`,{s:13});
 return{svg:sW(238,s),html:m?`${k}倍に拡大しても、**角は 角のまま**。まっすぐにならない。\n角の左の傾きは −1、右の傾きは 1。1つに決まらないので、ここには接線がない（「微分できない」という）。`:`点線は、傾き2の直線（この点での接線）。わくのはしの方での 曲線とのずれは、わくの高さの **約${K.n(12.5/k,2)}%**。\n${k<4?'まだ、曲がっているのが見える。もっと拡大しよう。':k<20?'曲がりが 目立たなくなってきた。':'もう、**ほとんど まっすぐ**。点線と見分けがつかない。'}\n曲線の「その点での傾き」は、この まっすぐに見えた線の傾きのこと。`};
}};

/* ③ 傾きを集めて、もう1つのグラフを作る */
SIM.cGrad={t:'傾きのグラフを かいていく（導関数）',s:'数',for:[],kw:[],c:[{k:'x',t:'場所 x',min:-2,max:2,step:.1,v:-1.5},{k:'m',t:'もとのグラフ',opt:['y＝x²','山と谷のあるグラフ'],v:0}],draw(v){
 const K=calcK,H=mathK.h,x=v.x,m=v.m,f=m?x=>x*x*x-3*x:x=>x*x,g=m?x=>3*x*x-3:x=>2*x,X=q=>170+q*66,ky=m?24:21,o1=m?72:122,Y=y=>o1-y*ky,k2=m?9:12.5,o2=m?258:220,Y2=y=>o2-y*k2;let s='';
 const ax=(o,t,b)=>sA(20,o,324,o,'var(--ink)',1.8)+sA(170,b,170,t,'var(--ink)',1.8);
 s+=ax(o1,8,140)+ax(o2,156,292);
 for(let i=-2;i<=2;i++)if(i)s+=sL(X(i),o1-4,X(i),o1+4,'var(--ink)',1.5)+sL(X(i),o2-4,X(i),o2+4,'var(--ink)',1.5);
 s+=K.fn(X,Y,f,-2.06,2.06)+K.fn(X,Y2,g,-2,x+.0001,'var(--orange)',5);
 s+=sL(X(x),Y(f(x)),X(x),Y2(g(x)),'var(--tx2)',1.5,'4 4');
 const a=g(x),L=(m?38:46)/Math.hypot(66,a*ky);const up=a?Math.min(L,(Y(f(x))-3)/Math.abs(a*ky)):L,l1=a<0?up:L,l2=a>0?up:L;s+=sL(X(x-l1),Y(f(x)-a*l1),X(x+l2),Y(f(x)+a*l2),'var(--orange)',4)+sL(X(x),o2,X(x),Y2(a),'var(--purple)',4);
 s+=sC(X(x),Y(f(x)),6,'var(--lime)','var(--ink)')+sC(X(x),Y2(a),6,'var(--orange)','var(--ink)');
 for(const i of [-2,-1,1,2])s+=H(X(i),o1+17,K.n(i),{s:12});s+=H(182,18,'もとのグラフ',{a:'start',s:12,c:'var(--tx2)'})+H(334,290,'傾きを集めたグラフ',{a:'end',s:12,c:'var(--tx2)'});
 s+=x<=0?H(X(x)+10,Y2(a)+(a<0&&!m?15:-6),'傾き '+K.n(a,2),{a:'start'}):H(X(x)-10,Y2(a)+(a<0&&!m?15:-6),'傾き '+K.n(a,2),{a:'end'});
 const w=Math.abs(a)<.005?'**平ら**。だから、下のグラフの高さは 0':a>0?`**のぼり**。だから、下のグラフの高さは 0より上の ${K.n(a,2)}`:`**くだり**。だから、下のグラフの高さは 0より下の ${K.n(a,2)}`;
 return{svg:sW(296,s),html:`x＝${K.n(x)} の所は ${w}。\n${m?'山の頂上（x＝−1）と、谷の底（x＝1）で、下のグラフは ちょうど0を通る。':x<0?'右へ動かして、点をもっと集めよう。下のグラフは、どんな形になっていく？':`集めた点は、一直線にならんだ。どこでも **傾き＝2×x**（いまは 2×${K.n(x)}＝${K.n(a)}）。`}\n下のグラフの**高さ**は、上のグラフの**傾き**。上のグラフの高さではないよ。`};
}};

/* ④ x² の微分が 2x になる絵：正方形を少しだけ大きくする */
SIM.cSq={t:'正方形を少しだけ広げる（x² → 2x）',s:'数',for:[],kw:[],c:[{k:'x',t:'1辺 x',min:2,max:4,step:1,v:3,u:'cm'},calcK.small('のばす長さ h',[1,.5,.2,.1,.05,.01],0,'cm')],draw(v){
 const K=calcK,H=mathK.h,x=v.x,h=[1,.5,.2,.1,.05,.01][-v.h],k=38,L=30,B=218,q=x*k,e=h*k;let s='';
 s+=sR(L,B-q,q,q,'var(--cyan)')+sR(L+q,B-q,e,q,'var(--orange)')+sR(L,B-q-e,q,e,'var(--orange)')+sR(L+q,B-q-e,e,e,'var(--purple)');
 s+=`<rect x="${L}" y="${fx0(B-q)}" width="${q}" height="${q}" fill="none" stroke="var(--ink)" stroke-width="${h<.2?1:2}"/>`+`<rect x="${L}" y="${fx0(B-q-e)}" width="${fx0(q+e)}" height="${fx0(q+e)}" fill="none" stroke="var(--ink)" stroke-width="${h<.1?.8:1.5}"/>`;
 s+=sT(L+q/2,B-q/2+5,'x²',{s:17,c:'var(--on)'})+sT(L+q/2,B+16,'x＝'+x)+sT(L-14,B-q/2+5,'x');if(h>=.2)s+=sT(L+q+e/2,B+16,'h');
 /* 右：ふえた面積÷h の柱 */
 const bx=262,bw=34,u=17,by=218;s+=sR(bx,by-2*x*u,bw,2*x*u,'var(--orange)','var(--ink)')+(h*u>=2?sR(bx,by-(2*x+h)*u,bw,h*u,'var(--purple)','var(--ink)'):sL(bx,by-2*x*u-1,bx+bw,by-2*x*u-1,'var(--purple)',2));
 s+=sT(304,by-x*u+5,'2x',{a:'start',s:15})+sT(304,by-(2*x+h/2)*u+(h<.4?-1:5),'h',{a:'start',s:15})+sT(279,by+16,'ふえた面積÷h',{s:12});
 return{svg:sW(242,s),html:`オレンジの帯2本＝2×${x}×${K.n(h)}＝${K.n(2*x*h)}cm²、紫の角＝${K.n(h)}×${K.n(h)}＝${K.n(h*h)}cm²\nふえた面積÷h ＝ ${K.n(2*x*h+h*h)}÷${K.n(h)} ＝ **${2*x}＋${K.n(h)}**${h>=.5?'\nh を小さくすると、紫の角は、帯とくらべて どうなる？':`\n角は帯の約${K.n(h/2/x*100,2)}%。h を小さくするほど、**帯とくらべて** 小さくなる。`}\n近づく先は **2x＝${2*x}**。x がいくつでも、帯は2本だから「2×x」。`};
}};

/* ⑤ 上下に動かす・何倍かにすると、傾きはどうなる？ */
SIM.cShift={t:'動かす・のばすと、傾きは？（微分）',s:'数',for:[],kw:[],c:[{k:'a',t:'たてに a 倍',min:.5,max:2,step:.5,v:1},{k:'b',t:'上に b 動かす',min:-2,max:3,step:1,v:2},{k:'x',t:'場所 x',min:-1.5,max:1.5,step:.5,v:1}],draw(v){
 const K=calcK,{a,b,x}=v,f=q=>a*q*q+b,G=mathK.grid(170,186,62,19.4,-2.5,2.5,-3,9,{t:1,ty:2}),w=Math.min(2.4,Math.sqrt((8.7-b)/a)),same=a===1&&!b;let s=G.s;
 const tg=(m,y,c,wd,d)=>{const L=42/Math.hypot(62,m*19.4);return sL(G.X(x-L),G.Y(y-m*L),G.X(x+L),G.Y(y+m*L),c,wd,d)};
 s+=K.fn(G.X,G.Y,q=>q*q,-2.4,2.4,'var(--tx2)',2.5,'5 5');if(!same)s+=sL(G.X(x),G.Y(x*x),G.X(x),G.Y(f(x)),'var(--green)',3,'4 4');
 s+=K.fn(G.X,G.Y,f,-w,w)+tg(2*x,x*x,'var(--tx2)',3)+G.l+tg(2*a*x,f(x),'var(--orange)',5)+sC(G.X(x),G.Y(x*x),4.5,'var(--pn)','var(--ink)')+sC(G.X(x),G.Y(f(x)),6,'var(--lime)','var(--ink)');
 s+=mathK.key(8,231,'var(--pink)','y＝'+(a===1?'':K.n(a))+'x²'+(b?K.sg(b):''))+sL(8,244,21,244,'var(--tx2)',3,'5 3')+sT(26,249,'y＝x²',{a:'start'});
 const m=2*a*x;
 return{svg:sW(256,s),html:`x＝${K.n(x)} での傾き：y＝x² は ${K.n(2*x)}、動かしたグラフは **${K.n(m)}**\n${b?`${b>0?'上':'下'}に${Math.abs(b)}動いても、坂の急さは 変わらない。だから **ただの数（定数）は、微分すると0**。`:'b を動かして、上下にずらしてみよう。オレンジの傾きは 変わるかな？'}\n${a!==1?`たてに${K.n(a)}倍すると、同じ横はばで のぼる高さも${K.n(a)}倍。だから **傾きも${K.n(a)}倍**。`:'a を動かすと、傾きも a 倍になる。'}\n${a===1?'':K.n(a)}x²${b?K.sg(b):''} の微分は ${a===.5?'':K.n(2*a)}x`};
}};

/* ⑥ 厚紙で箱を作る：体積がいちばん大きくなる切り方 */
SIM.cBox={t:'箱の体積を いちばん大きく（微分）',s:'数',for:[],kw:[],c:[{k:'x',t:'切りとる正方形の1辺 x',min:.2,max:5.8,step:.2,v:.6,u:'cm'}],draw(v){
 const K=calcK,x=v.x,b=12-2*x,V=q=>q*(12-2*q)**2,D=12*x*x-96*x+144,U=10.4,L=20,T=20,W=12*U,c=x*U;let s='';
 /* 展開図 */
 s+=sR(L,T,W,W,'var(--yellow)','var(--ink)');for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]])s+=`<rect x="${fx0(L+i*(W-c))}" y="${fx0(T+j*(W-c))}" width="${fx0(c)}" height="${fx0(c)}" fill="var(--pn)" stroke="var(--red)" stroke-width="2" stroke-dasharray="4 3"/>`;
 s+=`<rect x="${fx0(L+c)}" y="${fx0(T+c)}" width="${fx0(b*U)}" height="${fx0(b*U)}" fill="var(--cyan)" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="5 3"/>`+sT(L+W/2,14,'12cm',{s:12});
 /* できる箱（ななめから見た図） */
 const k=8,bw=b*k,bh=x*k,dx=bw*.45,dy=bw*.3,ox=250-(bw+dx)/2,oy=128;const P=(p,c,o=1)=>mathK.poly(p,c,'var(--ink)',2,o);
 s+=P([[ox,oy],[ox+bw,oy],[ox+bw+dx,oy-dy],[ox+dx,oy-dy]],'var(--cyan)')+P([[ox+dx,oy-dy],[ox+bw+dx,oy-dy],[ox+bw+dx,oy-dy-bh],[ox+dx,oy-dy-bh]],'var(--yellow)',.75)+P([[ox,oy],[ox+dx,oy-dy],[ox+dx,oy-dy-bh],[ox,oy-bh]],'var(--yellow)',.75)+P([[ox+bw,oy],[ox+bw+dx,oy-dy],[ox+bw+dx,oy-dy-bh],[ox+bw,oy-bh]],'var(--yellow)',.45)+P([[ox,oy],[ox+bw,oy],[ox+bw,oy-bh],[ox,oy-bh]],'var(--yellow)',.45);
 s+=sT(250,146,`底 ${K.n(b)}×${K.n(b)}、高さ ${K.n(x)}`,{s:13});
 /* 体積のグラフ */
 const X=q=>40+q*46,Y=q=>272-q*.76;s+=sA(30,272,332,272,'var(--ink)',1.8)+sA(40,280,40,160,'var(--ink)',1.8);
 for(let i=1;i<=6;i++)s+=sL(X(i),268,X(i),276,'var(--ink)',1.5)+sT(X(i),289,i,{s:12});s+=sL(36,Y(100),44,Y(100),'var(--ink)',1.5)+sT(33,Y(100)+4,100,{s:12,a:'end'})+sT(50,168,'体積 cm³',{s:12,a:'start'});
 s+=K.fn(X,Y,V,0,6);const m=-D*.76/46,l=Math.min(38/Math.hypot(1,m),334-X(x));s+=sL(X(x)-l,Y(V(x))-m*l,X(x)+l,Y(V(x))+m*l,'var(--orange)',4)+sC(X(x),Y(V(x)),6,'var(--lime)','var(--ink)');
 const z=Math.abs(D)<1e-6;
 return{svg:sW(296,s),html:`体積＝${K.n(b)}×${K.n(b)}×${K.n(x)}＝**${K.ab(V(x),1)}cm³**\nグラフの傾きは ${K.ab(D,1)}。${z?'**傾きが0：ここが頂上**。体積はいちばん大きく、128cm³ になる。':D>0?'のぼり坂なので、x を**ふやす**と体積はもっと大きくなる。':'くだり坂なので、x を**へらす**と体積はもっと大きくなる。'}\n${x<2?'少ししか切らないと、底は広いけれど、浅い箱になる。':x>2?'大きく切ると、深いけれど、底がせまい箱になる。':'浅すぎず、せますぎない、ちょうどいい所。'}`};
}};

/* ⑦ 曲線の下の面積を、長方形で */
SIM.cRect={t:'長方形で 面積にせまる（積分）',s:'数',for:[],kw:[],c:[{k:'n',t:'長方形の本数',min:0,max:6,step:1,v:0,show:i=>[3,6,12,30,60,150,300][i]+'本'},{k:'m',t:'長方形の高さ',opt:['下から','上から','両方'],v:0}],draw(v){
 const K=calcK,n=[3,6,12,30,60,150,300][v.n],m=v.m,d=3/n,X=x=>46+x*88,Y=y=>232-y*23,lo=d**3*(n-1)*n*(2*n-1)/6,up=lo+27/n;let s='';
 const st=n>60?0:n>12?.8:1.5,bar=(top,c)=>{let r='';if(n>60){let p=`M${X(0)} ${Y(0)}`;for(let i=0;i<n;i++){const y=Y(((i+top)*d)**2);p+=`L${fx0(X(i*d))} ${fx0(y)}L${fx0(X((i+1)*d))} ${fx0(y)}`}return`<path d="${p}L${X(3)} ${Y(0)}Z" fill="${c}"/>`}
  for(let i=0;i<n;i++){const y=((i+top)*d)**2;if(y)r+=`<rect x="${fx0(X(i*d))}" y="${fx0(Y(y))}" width="${fx0(d*88)}" height="${fx0(y*23)}" fill="${c}" stroke="var(--ink)" stroke-width="${st}"/>`}return r};
 if(m)s+=bar(1,'var(--orange)');if(m!==1)s+=bar(0,'var(--cyan)');
 s+=sA(36,232,332,232,'var(--ink)',1.8)+sA(46,240,46,10,'var(--ink)',1.8)+K.fn(X,Y,x=>x*x,0,3.05);
 for(let i=1;i<=3;i++)s+=sL(X(i),228,X(i),236,'var(--ink)',1.5)+sT(X(i),248,i,{s:12});for(const y of [3,6,9])s+=sL(42,Y(y),50,Y(y),'var(--ink)',1.5)+sT(38,Y(y)+4,y,{a:'end',s:12});
 s+=sT(60,26,'y＝x²',{a:'start',s:15});if(m!==1)s+=mathK.key(60,48,'var(--cyan)','下から '+K.ab(lo));if(m)s+=mathK.key(60,m===1?48:70,'var(--orange)','上から '+K.ab(up));
 return{svg:sW(254,s),html:`1本のはばは 3÷${n}＝${K.n(d)}。${n}本の面積の合計は、${m===0?`**${K.ab(lo)}**（曲線の下に、すき間があるので小さめ。いちばん左の1本は、高さ0で見えない）`:m===1?`**${K.ab(up)}**（曲線の上に、はみ出すので大きめ）`:`下から **${K.ab(lo)}**、上から **${K.ab(up)}**`}\n${m===2?`本当の面積は、この2つの間。その差は 27÷${n}＝**${K.n(27/n)}**`:n<30?'本数をふやすと、段が細かくなって、曲線にぴったりしてくる。':'段は、もうほとんど見えない。'}\n${n<30?'もっとふやすと、どんな数に近づいていく？':'本数をふやすほど、下からも上からも **9** に近づいていく。'}`};
}};

/* ⑧ 水そう：入る速さ ⇄ たまった量 */
SIM.cTank={t:'水そうで見る 微分と積分',s:'数',for:[],kw:[],c:[{k:'t',t:'時間',min:0,max:10,step:.5,v:4,u:'分'},{k:'m',t:'じゃ口の開け方',opt:['ずっと同じ','だんだん強く','入れて、ぬく'],v:0}],draw(v){
 const K=calcK,H=mathK.h,t=v.t,m=v.m,f=[()=>2,q=>.4*q,q=>4-.8*q][m],A=[q=>2*q,q=>.2*q*q,q=>4*q-.4*q*q][m],r=f(t),a=Math.max(0,A(t)),X=q=>148+q*17.6,Y=q=>70-q*12.5,Y2=q=>262-q*5;let s='';
 /* 水そう */
 s+=sR(16,262-a*7,80,a*7,'var(--cyan)')+sP([[16,112],[16,262],[96,262],[96,112]],'var(--ink)',4);for(const l of [5,10,15,20])s+=sL(88,262-l*7,96,262-l*7,'var(--ink)',2)+sT(101,266-l*7,l,{a:'start',s:12});s+=sT(56,282,`${K.n(a,2)}L`,{s:15});
 s+=sP([[20,70],[56,70],[56,84]],'var(--ink)',9)+sP([[20,70],[56,70],[56,84]],'var(--tx2)',5);if(r>0)s+=sL(56,90,56,262-a*7,'var(--cyan)',2+r*3);if(r<0)s+=sL(110,258,122,258,'var(--ink)',0)+sL(96,257,112,257,'var(--ink)',8)+sL(112,257,112,284,'var(--cyan)',2-r*3);
 s+=sT(56,40,r<-1e-9?'毎分 '+K.n(-r)+'L':'毎分 '+K.n(r)+'L')+sT(56,56,r<-1e-9?'ぬける':'入る',{s:12,c:'var(--tx2)'});
 /* 上：入る速さ */
 s+=K.fill(X,Y,f,0,m===2?Math.min(t,5):t)+(m===2?K.fill(X,Y,f,5,t,'var(--orange)',.7):'');
 s+=sA(X(0),Y(0),334,Y(0),'var(--ink)',1.8)+sA(X(0),Y(-3.9),X(0),12,'var(--ink)',1.8)+K.fn(X,Y,f,0,10,'var(--pink)',3.5)+H(158,20,'入る速さ（L/分）',{a:'start',s:12});
 for(const y of [4,2,-2])s+=sL(X(0)-3,Y(y),X(0)+3,Y(y),'var(--ink)',1.5)+sT(X(0)-6,Y(y)+4,K.n(y),{a:'end',s:12});
 /* 下：たまった量 */
 s+=sA(X(0),Y2(0),334,Y2(0),'var(--ink)',1.8)+sA(X(0),270,X(0),142,'var(--ink)',1.8)+K.fn(X,Y2,A,0,10,'var(--tx2)',1.5,'2 6')+(t?K.fn(X,Y2,A,0,t,'var(--cyan)',5):'');
 for(const y of [10,20])s+=sL(X(0)-3,Y2(y),X(0)+3,Y2(y),'var(--ink)',1.5)+sT(X(0)-6,Y2(y)+4,y,{a:'end',s:12});for(const q of [5,10])s+=sL(X(q),Y2(0)-3,X(q),Y2(0)+3,'var(--ink)',1.5)+sT(X(q),279,q,{s:12});
 const l=30/Math.hypot(17.6,r*5),x1=X(t),y1=Y2(A(t)),lr=Math.min(l,(337-x1)/17.6);s+=sL(x1,Y(r),x1,y1,'var(--tx2)',1.5,'4 4')+H(158,150,'たまった量（L）',{a:'start',s:12})+sL(x1-l*17.6,y1+l*r*5,x1+lr*17.6,y1-lr*r*5,'var(--orange)',4)+sC(x1,Y(r),5.5,'var(--lime)','var(--ink)')+sC(x1,y1,5.5,'var(--lime)','var(--ink)');
 const S=m===0?`2×${K.n(t)}`:m===1?`${K.n(t)}×${K.n(r)}÷2`:t<=5?'水色の部分':'水色−オレンジ';
 return{svg:sW(292,s),html:`上の色のついた面積（${S}）＝**たまった量 ${K.n(a,2)}L**（速さ→量：積分）\n下のグラフの、いまの傾き＝**入る速さ 毎分${K.n(r)}L**（量→速さ：微分）\n${m===0?'速さが一定なら、たまった量は直線（一次関数）。':m===1?'入る速さが大きくなるほど、下のグラフの坂も 急になる。':Math.abs(r)<1e-9?'入る速さが0になった、いま。**たまった量は、ここで いちばん多い**。':r>0?'入る速さは へっているけれど、まだ入っているので、量は ふえている。':'速さがマイナス＝ぬけている。だから、量は へっていく。'}`};
}};

/* ⑧ 面積のふえる速さ＝その場所の高さ */
SIM.cArea={t:'面積のふえ方と 高さ（基本定理）',s:'数',for:[],kw:[],c:[{k:'x',t:'右はし x',min:.5,max:2.5,step:.25,v:2},calcK.small('のばす はば h',[.5,.3,.1,.05,.01,.001],0)],draw(v){
 const K=calcK,x=v.x,h=[.5,.3,.1,.05,.01,.001][-v.h],f=q=>q*q,X=q=>40+q*92,Y=q=>226-q*22.5,add=((x+h)**3-x**3)/3,r=add/h;let s='';
 s+=K.fill(X,Y,f,0,x)+K.fill(X,Y,f,x,x+h,'var(--orange)',1,8);
 s+=sL(X(x),Y(0),X(x),Y(f(x)),'var(--purple)',4.5)+sA(30,226,334,226,'var(--ink)',1.8)+sA(40,234,40,10,'var(--ink)',1.8)+K.fn(X,Y,f,0,3.04);
 if(h>=.1)s+=sL(X(x),Y(f(x)),X(x+h),Y(f(x)),'var(--ink)',1.5,'3 3');
 for(let i=1;i<=3;i++)s+=sL(X(i),222,X(i),230,'var(--ink)',1.5)+sT(X(i),243,i,{s:12});for(const y of [3,6,9])s+=sL(36,Y(y),44,Y(y),'var(--ink)',1.5)+sT(32,Y(y)+4,y,{a:'end',s:12});
 s+=sT(56,24,'y＝x²',{a:'start',s:15})+mathK.key(56,46,'var(--cyan)','0から x までの面積')+mathK.key(56,67,'var(--orange)','ふえた面積')+mathK.key(56,88,'var(--purple)','x での高さ '+K.ab(f(x)));
 return{svg:sW(252,s),html:`x から ${K.n(h)} だけ右へのばすと、面積は ${K.ab(add,h<.1?6:4)} ふえる。\nふえた面積 ÷ はば ＝ **${K.ab(r,4)}**、x での高さは **${K.ab(f(x),4)}**\n${h>=.3?'オレンジは、長方形より 上が少しはみ出している。はばを ちぢめてみよう。':'オレンジは、ほとんど **高さ x²、はば h の長方形**。だから、わり算すると 高さが出てくる。'}\n**面積の ふえる速さは、その場所の高さ** に近づく。`};
}};

/* ⑨ x 軸の下の面積はマイナス */
SIM.cSign={t:'x軸の下は マイナス（定積分）',s:'数',for:[],kw:[],c:[{k:'b',t:'0から どこまで？',min:0,max:6,step:.5,v:1}],draw(v){
 const K=calcK,H=mathK.h,b=v.b,f=x=>x-2,X=x=>40+x*47,Y=y=>172-y*36,lo=b<=2?2*b-b*b/2:2,up=b>2?(b-2)**2/2:0,I=up-lo;let s='';
 s+=K.fill(X,Y,f,0,Math.min(2,b),'var(--orange)',.8)+(b>2?K.fill(X,Y,f,2,b,'var(--cyan)',.8):'');
 s+=sA(28,172,334,172,'var(--ink)',1.8)+sA(40,252,40,14,'var(--ink)',1.8)+sL(X(0),Y(-2),X(6.1),Y(4.1),'var(--pink)',4)+sL(X(b),Y(0),X(b),Y(f(b)),'var(--ink)',2.5);
 for(let i=1;i<=6;i++)s+=sL(X(i),168,X(i),176,'var(--ink)',1.5)+(i<3?H(X(i)-(i-1)*9,163,i,{s:12}):sT(X(i),190,i,{s:12}));for(const y of [4,2,-2])s+=sL(36,Y(y),44,Y(y),'var(--ink)',1.5)+sT(32,Y(y)+4,K.n(y),{a:'end',s:12});
 s+=H(X(5.3)-20,Y(3.3)-10,'y＝x−2',{s:14,a:'end'});
 s+=sR(150,212,184,38,'var(--pn)','var(--ink)',8)+sT(242,237,`${K.n(up)} − ${K.n(lo)} ＝ ${K.n(I)}`,{s:17});if(up>=.5)s+=sT(X(2+(b-2)*.67),Y((b-2)*.33)+5,'＋',{s:18,c:'var(--on)'});if(b>=1)s+=sT(X(.55),Y(-.75)+6,'−',{s:18,c:'var(--on)'});
 return{svg:sW(256,s),html:`0 から ${K.n(b)} までの定積分は **${K.n(I)}**\n${!b?'まだ、はばが0。つまみを右へ動かそう。':b<=2?`x 軸の下は、高さがマイナス。だから、長方形を たした合計も **マイナス** になる（図の三角形・台形の広さは ${K.n(lo)}）。`:`下の三角形は −${K.n(lo)}、上の三角形は ＋${K.n(up)}。たすと ${K.n(I)}。`}\n${b===4?'下と上が**打ち消しあって0**。「面積が0」という意味ではないよ。':b>2?`図形としての広さがほしいなら、${K.n(lo)}＋${K.n(up)}＝${K.n(lo+up)} と、別々に求めてたす。`:'2 より右まで進むと、x 軸の上の部分も入ってくる。'}`};
}};

/* ⑩ 円の面積 → 円周、球の体積 → 表面積 */
SIM.cRing={t:'円や球を 少しだけ太らせる（微分）',s:'数',for:[],kw:[],c:[{k:'r',t:'半径 r',min:1,max:4,step:1,v:3,u:'cm'},calcK.small('ふやす半径 h',[1,.5,.2,.1,.01],0,'cm'),{k:'m',t:'形',opt:['円','球'],v:0}],draw(v){
 const K=calcK,r=v.r,h=[1,.5,.2,.1,.01][-v.h],m=v.m,k=m?16:10.2,cx=92,cy=m?100:70,p=x=>K.n(x,4)+'π';let s='';
 s+=sC(cx,cy,(r+h)*k,'var(--orange)','')+`<circle cx="${cx}" cy="${cy}" r="${fx0((r+h)*k)}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`+sC(cx,cy,r*k,'var(--cyan)')+(h>=.2?`<circle cx="${cx}" cy="${cy}" r="${fx0(r*k)}" fill="none" stroke="var(--ink)" stroke-width="1.2"/>`:'');
 if(m)s+=`<ellipse cx="${cx}" cy="${cy}" rx="${fx0(r*k)}" ry="${fx0(r*k*.42)}" fill="none" stroke="var(--on)" stroke-width="1.2" stroke-dasharray="4 3"/>`;
 s+=sL(cx,cy,cx+r*k,cy,'var(--on)',2.5)+(r>1?sT(cx+r*k/2,cy-5,'r',{c:'var(--on)'}):'');
 const g=m?4*r*r+4*r*h+4*h*h/3:2*r+h,G=m?4*r*r:2*r,ad=g*h;
 s+=sT(252,m?46:22,m?'ふえた体積':'ふえた面積',{s:12,c:'var(--tx2)'})+sT(252,m?68:44,(m&&Math.abs(ad*1e4-Math.round(ad*1e4))>1e-6?'約':'')+p(ad),{s:17})+sT(252,m?98:72,'÷h すると',{s:12,c:'var(--tx2)'})+sT(252,m?121:95,(Math.abs(g*1e4-Math.round(g*1e4))>1e-6?'約':'')+p(g),{s:19})+sT(252,m?150:120,`${m?'4πr²':'2πr'}＝${G}π`,{s:15});
 if(!m){const w=2*Math.PI*r*k,W=2*Math.PI*(r+h)*k,y=170,e=h*k;s+=mathK.poly([[170-W/2,y-e/2],[170+W/2,y-e/2],[170+w/2,y+e/2],[170-w/2,y+e/2]],'var(--orange)','var(--ink)',h<.2?.8:1.5)+sT(170,y-e/2-8,'オレンジの輪を 切って開くと',{s:12,c:'var(--tx2)'})+sA(170,196,170-w/2,196,'var(--ink)',2)+sA(170,196,170+w/2,196,'var(--ink)',2)+sT(170,215,'長さは だいたい 円周 2πr',{s:13})}
 return{svg:sW(m?200:224,s),html:m?`ふえたのは、うすい皮。皮の体積 ÷ 厚さ h は、h を小さくすると **${G}π** に近づく。\nこれは **4πr²＝表面積**。体積 4πr³/3 を r で微分すると、表面積になる。\n皮は「表面積 × 厚さ」に近い、と考えると なっとくできる。`:`ふえたのは、細い輪。輪の面積 ÷ はば h は、h を小さくすると **${G}π** に近づく。\nこれは **2πr＝円周**。円の面積 πr² を r で微分すると、円周になる。\n${h>=.5?'輪が太いと、内側と外側の長さが ちがう（開くと台形）。':'輪が細いと、ほとんど「円周 × h」の長方形。'}`};
}};
