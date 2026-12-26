/* ===== 動かせる図：理科（SIM.s…）。共通の部品は sci… ではじめる ===== */
const sciRad=d=>d*Math.PI/180;
/* 暗いテーマ（よる・ネオン）では --ink が地の色に近いので、線と文字は --tx にする */
const sciW=(h,s)=>sW(h,s.replaceAll('var(--ink)','var(--tx)'));
/* きりのいい数はそのまま、わり切れない数は「約」をつけて小数3けたまで */
const sciN=(x,p=3)=>{const k=10**p,r=Math.round(x*k)/k;return(Math.abs(r-x)>1e-9?'約':'')+r};
/* 角の弧（度。右が0・反時計回り） */
const sciArc=(cx,cy,r,a,b,c='var(--ink)',w=2.5)=>{if(b-a<1)return'';const p=t=>fx0(cx+r*Math.cos(sciRad(t)))+' '+fx0(cy-r*Math.sin(sciRad(t)));return `<path d="M${p(a)} A${r} ${r} 0 ${b-a>180?1:0} 0 ${p(b)}" fill="none" stroke="${c}" stroke-width="${w}"/>`};
/* とちゅうに向きの矢じりがある光の線 */
const sciRay=(x1,y1,x2,y2,c,w=4)=>sL(x1,y1,x2,y2,c,w)+sA(x1,y1,x1+(x2-x1)*.62,y1+(y2-y1)*.62,c,w);
/* グラフのわく：原点(x,y)、横の長さ w、縦の長さ h、目もり X=[[位置,字]…]・Y=同じ */
const sciAx=(x,y,w,h,X,Y)=>X.map(([p,t])=>sL(x+p,y,x+p,y-h,'var(--tx2)',.6)+sT(x+p,y+15,t,{s:12})).join('')+Y.map(([p,t])=>sL(x,y-p,x+w,y-p,'var(--tx2)',.6)+sT(x-4,y-p+4,t,{s:12,a:'end'})).join('')+sL(x,y-h-4,x,y)+sL(x,y,x+w+4,y);

/* ① 光の屈折（空気に対する水の屈折率 1.33） */
SIM.sRefr={t:'光の屈折と全反射',s:'理',for:['SQ|物理/光と音/用語'],kw:['屈折角','屈折','全反射'],c:[{k:'m',t:'光の進み方',opt:['空気→水','水→空気'],v:0},{k:'a',t:'入射角',min:0,max:80,step:1,v:45,u:'°'}],draw(v){
 const X=170,Y=115,L=112,a=v.a,S=Math.sin(sciRad(a)),C=Math.cos(sciRad(a)),k=v.m?S*1.33:S/1.33,all=k>1,r=all?0:Math.asin(k)*180/Math.PI,R=Math.round(r),sr=Math.sin(sciRad(r)),cr=Math.cos(sciRad(r)),o='var(--orange)',p='var(--pink)';
 let s=`<rect x="0" y="${Y}" width="340" height="115" fill="var(--cyan)" opacity=".28"/>`+sL(0,Y,340,Y,'var(--ink)',2.5)+sL(X,4,X,226,'var(--tx2)',1.5,'5 4')+sT(10,26,'空気',{a:'start'})+sT(10,Y+22,'水',{a:'start'});
 if(!v.m){
  s+=sL(X,Y,X+L*S,Y+L*C,'var(--tx2)',2,'3 5')+sciRay(X-L*S,Y-L*C,X,Y,o)+sciRay(X,Y,X+L*sr,Y+L*cr,p)+sciArc(X,Y,30,90,90+a,o)+sciArc(X,Y,38,270,270+r,p);
  s+=sT(X+8,20,`入射角 ${a}°`,{a:'start'})+sT(X-8,220,`屈折角 ${a?'約'+R:0}°`,{a:'end'});
 }else{
  if(!all)s+=sL(X,Y,X+L*S,Y-L*C,'var(--tx2)',2,'3 5')+sciRay(X,Y,X+L*sr,Y-L*cr,p)+sciArc(X,Y,38,90-r,90,p);
  else s+=sciRay(X,Y,X+L*S,Y+L*C,p,5)+sciArc(X,Y,38,270,270+a,p);
  s+=sciRay(X-L*S,Y+L*C,X,Y,o)+sciArc(X,Y,30,270-a,270,o)+sT(X+8,220,`入射角 ${a}°`,{a:'start'})+sT(X-8,20,all?'空気中へ出ない':`屈折角 ${a?'約'+R:0}°`,{a:'end'});
 }
 const h=a===0?'境界面に**垂直**に入った光は、**曲がらずにまっすぐ**進む。\n入射角を大きくしてみよう。'
  :!v.m?`空気→水：屈折角（約${R}°）は、入射角（${a}°）より**小さい**。\n光は、境界面から**遠ざかる**ように曲がる（点線は、曲がらないときの道）。\n入射角が大きいほど、曲がり方も大きい。`
  :all?`入射角${a}°：光は空気中へ出られず、**ぜんぶ反射する（全反射）**。\n水→空気では、入射角が**約49°**をこえると全反射。\n使われているもの：光ファイバー`
  :`水→空気：屈折角（約${R}°）は、入射角（${a}°）より**大きい**。\n光は、境界面に**近づく**ように曲がる（一部は水中へ反射する）。\nプールの底が浅く見えるのは、この屈折のため。`;
 return{svg:sciW(230,s),html:h};
}};

/* ② 鏡の反射と像（真上から見た図） */
SIM.sMirr={t:'鏡の反射と像の位置',s:'理',for:['SQ|物理/光と音/用語','SQ|物理/光と音/数値'],kw:['鏡の面','鏡で反射','反射角','反射の法則'],c:[{k:'d',t:'物体と鏡の距離',min:10,max:50,step:1,v:35,u:'cm'},{k:'e',t:'目の位置（手前へ）',min:10,max:50,step:1,v:40,u:'cm'}],draw(v){
 const M=170,Y=42,d=v.d*3,ex=M-90,ey=Y+v.e*3,py=Y+v.e*3*v.d/(v.d+30),i=Math.round(Math.atan2(v.e,v.d+30)*180/Math.PI),o='var(--orange)',p='var(--pink)';
 let s=sR(M,8,8,204,'var(--cyan)','var(--ink)')+sT(M+4,228,'鏡')+sL(M-120,py,M,py,'var(--tx2)',1.5,'5 4');
 s+=sP([[M,py],[M+d,Y]],'var(--purple)',2.5,'5 5')+sciRay(M-d,Y,M,py,o)+sciRay(M,py,ex,ey,p)+sciArc(M,py,34,180-i,180,o)+sciArc(M,py,42,180,180+i,p);
 s+=sC(M-d,Y,9,'var(--yellow)','var(--ink)')+`<circle cx="${M+d}" cy="${Y}" r="9" fill="var(--yellow)" opacity=".45" stroke="var(--ink)" stroke-width="2" stroke-dasharray="3 3"/>`+sT(M-d,24,'物体')+sT(M+d,24,'像');
 s+=`<ellipse cx="${fx0(ex)}" cy="${fx0(ey)}" rx="12" ry="7" fill="var(--pn)" stroke="var(--ink)" stroke-width="2.5"/>`+sC(ex,ey,4)+sT(ex,ey+23,'目');
 s+=sT(262,176,`入射角 約${i}°`)+sT(262,196,`反射角 約${i}°`);
 return{svg:sciW(234,s),html:`入射角と反射角は、いつも**等しい**（反射の法則）。角は、鏡に垂直な線（点線）からはかる。\n像は、鏡をはさんで物体と**対称の位置**：鏡の**${v.d}cmおく**にあるように見える。\n目の位置を変えても、像の位置は**変わらない**。`};
}};

/* ③ 音の波形（オシロスコープ。画面の横は 0.02秒） */
SIM.sWave={t:'音の大きさ・高さと波の形',s:'理',for:['SQ|物理/光と音/変化','SQ|物理/光と音/用語','SQ|物理/光と音/数値'],kw:['弦を','弦の','弦に','音の高さ','音の大きさ','振動数'],c:[{k:'a',t:'振幅（はじく強さ）',min:1,max:4,step:1,v:2,u:'目もり'},{k:'f',t:'振動数',min:100,max:500,step:50,v:200,u:'Hz'}],draw(v){
 const x0=20,W=300,Y=108,g=18,w=(A,f)=>Array.from({length:301},(_,i)=>[x0+i,Y-A*g*Math.sin(2*Math.PI*f*.02*i/300)]);let s=sR(x0,Y-86,W,172,'var(--pn)','var(--ink)');
 for(let i=-4;i<=4;i++)s+=sL(x0,Y+i*g,x0+W,Y+i*g,'var(--tx2)',i?.5:1.5);for(let i=1;i<10;i++)s+=sL(x0+i*30,Y-86,x0+i*30,Y+86,'var(--tx2)',.5);
 s+=sP(w(2,200),'var(--tx2)',2,'4 5')+sP(w(v.a,v.f),'var(--pink)',3.5);
 const T=300/(v.f*.02),q=x0+T/4;s+=sA(q,Y,q,Y-v.a*g,'var(--orange)',3)+sA(x0+T/2,Y+80,x0+T,Y+80,'var(--green)',3)+sA(x0+T/2,Y+80,x0,Y+80,'var(--green)',3);
 s+=sT(x0,15,'たて：振幅',{a:'start'})+sT(x0+W,15,'横：時間（全体で0.02秒）',{a:'end'})+sT(x0,212,`緑の矢印＝1回の振動　画面に${v.f*.02}回`,{a:'start'});
 const A=v.a>2?'**大きい音**':v.a<2?'**小さい音**':'同じ大きさ',F=v.f>200?'**高い音**':v.f<200?'**低い音**':'同じ高さ';
 return{svg:sciW(222,s),html:`点線（2目もり・200Hz）とくらべて：${A}、${F}。\n**振幅が大きい＝大きい音**、**振動数が多い＝高い音**。2つは別々に決まる。\n弦を強くはじく→大きい音。弦を短く・細く・強く張る→高い音。`};
}};

/* ④ オームの法則 */
SIM.sOhm={t:'オームの法則とグラフ',s:'理',for:['SQ|物理/電流','G|ohm'],kw:['オームの法則','抵抗が一定','電圧が一定','流れにくさ','抵抗が大きい','抵抗が小さい'],c:[{k:'V',t:'電圧',min:0,max:12,step:1,v:6,u:'V'},{k:'R',t:'抵抗',min:10,max:60,step:5,v:30,u:'Ω'}],draw(v){
 const x=46,y=186,px=20,py=130,I=v.V/v.R,E=R=>[x+240,y-12/R*py];
 let s=sciAx(x,y,240,160,[0,2,4,6,8,10,12].map(n=>[n*px,n]),[.2,.4,.6,.8,1,1.2].map(n=>[n*py,fx1(n)]));
 s+=sT(x+4,14,'電流(A)',{a:'start',s:12})+sT(x+240,219,'電圧(V)',{s:12,a:'end'});
 if(v.R!==20)s+=sP([[x,y],E(20)],'var(--tx2)',2,'5 5')+sT(296,E(20)[1]+4,'20Ω',{a:'start',s:12});
 s+=sP([[x,y],E(v.R)],'var(--pink)',4)+sT(296,E(v.R)[1]+4,v.R+'Ω',{a:'start',s:14});
 const X=x+v.V*px,Q=y-I*py;s+=sL(X,y,X,Q,'var(--orange)',2.5,'4 3')+sL(x,Q,X,Q,'var(--orange)',2.5,'4 3')+sC(X,Q,6,'var(--yellow)','var(--ink)');
 return{svg:sciW(226,s),html:`電流 ＝ 電圧 ÷ 抵抗 ＝ ${v.V} ÷ ${v.R} ＝ **${sciN(I)}A**（${sciN(I*1000,0)}mA）\n電流は電圧に**比例**する（原点を通る直線）。電圧が2倍なら、電流も2倍。\n抵抗が**大きい**ほど、グラフの傾きは**ゆるやか**＝電流が流れにくい。`};
}};

/* ⑤ 直列と並列（電源 6V） */
SIM.sCirc={t:'直列回路と並列回路',s:'理',for:['SQ|物理/電流/関係','G|ohm'],kw:['直列回路','並列回路','直列つなぎ','並列つなぎ','直列につない','並列につない'],c:[{k:'m',t:'つなぎ方',opt:['直列','並列'],v:0},{k:'a',t:'抵抗①',min:10,max:60,step:10,v:20,u:'Ω'},{k:'b',t:'抵抗②',min:10,max:60,step:10,v:30,u:'Ω'}],draw(v){
 const {a,b}=v,V=6,wi=(p,i)=>sP(p,'var(--ink)',1.5+i*4),res=(x,y,t)=>sR(x-29,y-11,58,22,'var(--yellow)','var(--ink)')+sT(x,y+5,t,{c:'var(--on)'}),ar=(x1,y1,x2,y2)=>sA(x1,y1,x2,y2,'var(--pink)',4);
 const bat=y=>sR(163,y-6,14,12,'var(--pn)')+sL(163,y-17,163,y+17,'var(--ink)',2.5)+sL(177,y-9,177,y+9,'var(--ink)',6)+sT(150,y-9,'＋')+sT(191,y-9,'−')+sT(170,y+34,'電源 6V');let s='',h;
 if(!v.m){const R=a+b,I=V/R;
  s+=wi([[163,178],[34,178],[34,62],[306,62],[306,178],[177,178]],I)+bat(178)+res(106,62,'①'+a+'Ω')+res(234,62,'②'+b+'Ω')+ar(34,140,34,104)+ar(152,62,190,62)+ar(306,104,306,140);
  s+=sT(106,42,`${sciN(I*a,2)}V`)+sT(234,42,`${sciN(I*b,2)}V`)+sT(170,116,`電流はどこも ${sciN(I)}A`,{s:14})+sT(170,20,'電圧は ①と②に分かれる');
  h=`全体の抵抗 ＝ ${a} ＋ ${b} ＝ **${R}Ω**（直列は**和**）\n電流 ＝ 6 ÷ ${R} ＝ **${sciN(I)}A**。通り道が1本なので、**どこでも同じ**。\n電圧は分かれて、和が電源の6Vになる（抵抗が大きいほうに大きい電圧）。`;
 }else{const R=a*b/(a+b),p=V/a,q=V/b,I=p+q;
  s+=wi([[163,196],[24,196],[24,80],[80,80]],I)+wi([[260,80],[316,80],[316,196],[177,196]],I)+wi([[80,80],[80,40],[260,40],[260,80]],p)+wi([[80,80],[80,120],[260,120],[260,80]],q)+sC(80,80,4)+sC(260,80,4)+bat(196);
  s+=res(170,40,'①'+a+'Ω')+res(170,120,'②'+b+'Ω')+ar(24,160,24,122)+ar(94,40,128,40)+ar(94,120,128,120)+ar(316,122,316,160)+sT(170,19,`6V・${sciN(p)}A`)+sT(170,99,`6V・${sciN(q)}A`)+sT(170,156,`全体の電流 ${sciN(I)}A`,{s:14});
  h=`電流 ＝ 6÷${a} ＋ 6÷${b} ＝ **${sciN(I)}A**（枝分かれした電流の**和**）\n全体の抵抗 ＝ **${sciN(R,1)}Ω**。小さいほうの${Math.min(a,b)}Ωより、**さらに小さい**。\n電圧はどちらも電源と同じ6V。家のコンセントも並列。`}
 return{svg:sciW(238,s),html:h};
}};

/* ⑥ ばねののび（自然の長さ 8cm） */
SIM.sSpr={t:'ばねののび',s:'理',for:['SQ|物理/力/用語','G|hooke'],kw:['フックの法則','ばねのの','ばねがある','ばね全体'],c:[{k:'F',t:'力の大きさ',min:0,max:5,step:.5,v:3,u:'N'},{k:'k',t:'1Nでのびる長さ',min:1,max:4,step:1,v:2,u:'cm'}],draw(v){
 const e=v.F*v.k,L=8+e,q=6,t=14,n=9,yb=t+L*q,X=50,pt=[[X,t],[X,t+4]];for(let i=0;i<n*2;i++)pt.push([X+(i%2?-13:13),t+4+(yb-t-8)*(i+.5)/(n*2)]);pt.push([X,yb-4],[X,yb]);
 let s=sL(14,t,130,t,'var(--ink)',6)+sP(pt,'var(--green)',3);const z=10+v.F*4;s+=v.F?sR(X-z/2,yb,z,z,'var(--yellow)','var(--ink)',2):'';
 s+=sL(X+18,t+48,104,t+48,'var(--tx2)',2,'4 3')+(e?sL(X+18,yb,104,yb,'var(--tx2)',2,'4 3'):'')+sA(94,t+48,94,yb,'var(--pink)',4)+sT(72,t+42,'もと8cm',{a:'start',s:12})+(e?sT(110,t+48+e*3+6,`${fx1(e)}cm`,{a:'start'}):'');
 const x=196,y=186,g=26,p=7.6;s+=sciAx(x,y,130,152,[0,1,2,3,4,5].map(i=>[i*g,i]),[5,10,15,20].map(i=>[i*p,i]))+sT(x+4,22,'のび(cm)',{a:'start',s:12})+sT(x+130,218,'力(N)',{a:'end',s:12})+sP([[x,y],[x+5*g,y-5*v.k*p]],'var(--pink)',4)+sL(x+v.F*g,y,x+v.F*g,y-e*p,'var(--orange)',2.5,'4 3')+sC(x+v.F*g,y-e*p,6,'var(--yellow)','var(--ink)');
 return{svg:sciW(226,s),html:`のび ＝ ${v.k}cm × ${v.F} ＝ **${fx1(e)}cm**（全体の長さは 8 ＋ ${fx1(e)} ＝ ${fx1(L)}cm）\nばねののびは、力の大きさに**比例**する（フックの法則）。力が2倍なら、のびも2倍。\n比例するのは「のび」。**全体の長さではない**。`};
}};

/* ⑦ 圧力 */
SIM.sPres={t:'圧力と、力・面積',s:'理',for:['SQ|物理/力/用語','SQ|物理/力/変化','G|press'],kw:['面積を小さく','力÷面積','面積'],c:[{k:'F',t:'おす力',min:10,max:100,step:10,v:60,u:'N'},{k:'S',t:'ふれる面積',min:.1,max:1,step:.1,v:.3,u:'m²'}],draw(v){
 const n=Math.round(v.S*10),P=v.F/v.S,w=n*24,x=170-w/2,D=4+52*Math.sqrt(P/1000),Y=128,b=Y+D;
 let s=`<path d="M10 ${Y} L${fx0(x-14)} ${Y} Q${fx0(x-2)} ${Y} ${fx0(x)} ${fx0(b)} L${fx0(x+w)} ${fx0(b)} Q${fx0(x+w+2)} ${Y} ${fx0(x+w+14)} ${Y} L330 ${Y} L330 214 L10 214 Z" fill="var(--lime)" stroke="var(--ink)" stroke-width="2.5"/>`;
 s+=sR(x,b-34,w,34,'var(--yellow)','var(--ink)');for(let i=1;i<n;i++)s+=sL(x+i*24,b-34,x+i*24,b,'var(--on)',1);
 const l=16+v.F*.42;s+=sA(170,b-34-l,170,b-34,'var(--pink)',7)+sT(182,Math.max(34,b-34-l+10),`${v.F}N`,{a:'start',s:15})+sT(24,204,'スポンジ',{a:'start',c:'var(--on)'})+sT(10,16,'黄色の1ます＝0.1m²',{a:'start',s:12});
 return{svg:sciW(222,s),html:`圧力 ＝ 力 ÷ 面積 ＝ ${v.F} ÷ ${fx1(v.S)} ＝ **${sciN(P,1)}Pa**（へこみは目安）\n同じ力でも、面積が**小さい**ほど圧力は**大きい**。面積が半分なら圧力は2倍。\n雪の上のスキー板は、面積を広げて圧力を小さくしている。`};
}};

/* ⑧ 浮力（高さ10cm・重さ6Nの物体。水100cm³＝1N） */
SIM.sBuoy={t:'浮力とばねばかり',s:'理',for:['SQ|物理/力/用語','SQ|物理/力/変化','G|buoy'],kw:['浮力','水中'],c:[{k:'d',t:'底の深さ',min:0,max:18,step:1,v:6,u:'cm'},{k:'V',t:'物体の体積',min:100,max:500,step:50,v:300,u:'cm³'}],draw(v){
 const sub=Math.min(v.d,10),vs=v.V*sub/10,B=vs/100,T=6-B,W0=88,k=7,X=88,w=24+v.V*.09,yb=W0+v.d*k,yt=yb-70;
 let s=sL(X,0,X,yt,'var(--ink)',2)+sR(X-w/2,yt,w,70,'var(--yellow)','var(--ink)')+`<rect x="14" y="${W0}" width="148" height="140" fill="var(--cyan)" opacity=".4"/>`+sP([[14,64],[14,228],[162,228],[162,64]],'var(--ink)',3)+sL(14,W0,162,W0,'var(--ink)',1.5);
 if(B)s+=sA(X,yb+2,X,yb+2-(14+B*10),'var(--pink)',6);
 const u=26,x=204,y=196;s+=sL(x-14,y,332,y)+sR(x,y-6*u,38,6*u,'var(--orange)','var(--ink)')+sR(x+66,y-T*u,38,T*u,'var(--lime)','var(--ink)')+(B?sR(x+66,y-6*u,38,B*u,'var(--pink)','var(--ink)'):'');
 s+=sT(x+19,y-6*u/2+5,'6N',{c:'var(--on)'})+(B*u>=16?sT(x+85,y-6*u+B*u/2+5,fx2(B)+'N',{c:'var(--on)'}):'')+sT(x+85,y-T*u/2+5,fx2(T)+'N',{c:'var(--on)'})+sT(x+19,y+17,'重さ')+sT(x+85,y+17,'水中',{})+sT(x+85,y-6*u-8,'浮力',{})+sT(x+72,y+34,'緑＝ばねばかりの値',{s:12});
 return{svg:sciW(236,s),html:`水の中の体積 ${fx1(vs)}cm³ → 浮力 **${fx2(B)}N**、ばねばかりは 6 − ${fx2(B)} ＝ **${fx2(T)}N**\n${v.d===0?'まだ水に入っていないので、浮力は0N。':v.d<10?'水に入っている部分がふえるほど、浮力は**大きくなる**。':'**ぜんぶ沈んだあとは、もっと深くしても浮力は変わらない**。'}\n浮力は「水の中にある体積」で決まる（水100cm³の重さを1Nとする）。`};
}};

/* ⑨ 力の合成 */
SIM.sForce={t:'力の合成と平行四辺形',s:'理',for:['SQ|物理/力/用語','SQ|物理/力/数値'],kw:['合力','分力','平行四辺形'],c:[{k:'a',t:'2つの力の角度',min:0,max:180,step:10,v:60,u:'°'},{k:'p',t:'力A',min:1,max:5,step:1,v:4,u:'N'},{k:'q',t:'力B',min:1,max:5,step:1,v:3,u:'N'}],draw(v){
 const u=20,X=122,Y=160,c=Math.cos(sciRad(v.a)),n=Math.sin(sciRad(v.a)),ax=X+v.p*u,bx=X+v.q*u*c,by=Y-v.q*u*n,rx=ax+bx-X,ry=by,R=Math.sqrt(Math.max(0,v.p**2+v.q**2+2*v.p*v.q*c)),line=v.a===0||v.a===180,o=line?26:0;let s='';
 if(!line)s+=`<polygon points="${X},${Y} ${fx0(ax)},${Y} ${fx0(rx)},${fx0(ry)} ${fx0(bx)},${fx0(by)}" fill="var(--yellow)" opacity=".35"/>`+sL(ax,Y,rx,ry,'var(--tx2)',2,'5 4')+sL(bx,by,rx,ry,'var(--tx2)',2,'5 4');
 const b0=v.a===0?-12:0;
 s+=sA(X,Y+o,rx,ry+o,'var(--pink)',7)+sA(X,Y,ax,Y,'var(--cyan)',5)+sA(X,Y+b0,bx,by+b0,'var(--green)',5)+(line?'':sciArc(X,Y,18,0,v.a))+sC(X,Y,5);
 s+=sT(X+v.p*u/2+4,Y+(line?-0+18:19),`A ${v.p}N`)+(v.a===0?sT(X+v.q*u/2,Y-20,`B ${v.q}N`):v.a===180?sT(bx+v.q*u/2,Y-10,`B ${v.q}N`):sT(v.a>90?bx-6:bx-10,v.a>90?by-8:by-8,`B ${v.q}N`));
 s+=sT(10,20,'ピンク＝合力',{a:'start'})+sT(330,20,`合力 ${sciN(R,1)}N`,{a:'end',s:16});
 return{svg:sciW(204,s),html:`合力は、A と B を2辺とする**平行四辺形の対角線**：**${sciN(R,1)}N**\n${v.a===0?`同じ向き → 合力は**和**（${v.p} ＋ ${v.q}）。いちばん大きい。`:v.a===180?(v.p===v.q?'反対向きで同じ大きさ → 合力は**0N**。**つり合っている**。':`反対向き → 合力は**差**（${Math.max(v.p,v.q)} − ${Math.min(v.p,v.q)}）。向きは大きいほうの力の向き。`):'角度が**大きくなるほど、合力は小さくなる**。'}\n荷物を2人で持つとき、うでを広げるほど1人の力は大きくなる。`};
}};

/* ⑩ 斜面（重力10Nの台車。摩擦なし） */
SIM.sSlope={t:'斜面の角度と、台車の速さ',s:'理',for:['SQ|物理/運動/変化'],kw:['斜面を下る','斜面に平行'],c:[{k:'a',t:'斜面の角度',min:10,max:70,step:5,v:30,u:'°'}],draw(v){
 const S=Math.sin(sciRad(v.a)),C=Math.cos(sciRad(v.a)),bx=12,by=178,L=158,u=6.4,P=10*S,N=10*C,mx=bx+92*C,my=by-92*S,cx=mx-14*S,cy=my-14*C;
 let s=`<polygon points="${bx},${by} ${fx0(bx+L*C)},${fx0(by-L*S)} ${fx0(bx+L*C)},${by}" fill="var(--cyan)" opacity=".5" stroke="var(--ink)" stroke-width="2.5"/>`;
 s+=`<g transform="translate(${fx0(mx)} ${fx0(my)}) rotate(${-v.a})"><rect x="-19" y="-24" width="38" height="16" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.5"/><circle cx="-11" cy="-5" r="5" fill="var(--ink)"/><circle cx="11" cy="-5" r="5" fill="var(--ink)"/></g>`;
 const px=-P*u*C,py=P*u*S,nx=N*u*S,ny=N*u*C;
 s+=sL(cx+px,cy+py,cx,cy+10*u,'var(--tx2)',2,'4 3')+sL(cx+nx,cy+ny,cx,cy+10*u,'var(--tx2)',2,'4 3')+sA(cx,cy,cx+nx,cy+ny,'var(--green)',3.5)+sA(cx,cy,cx,cy+10*u,'var(--ink)',4)+sA(cx,cy,cx+px,cy+py,'var(--pink)',6);
 s+=sT(8,18,`ピンク：斜面に平行な分力 ${sciN(P,1)}N`,{a:'start'})+sT(8,232,'下向き：重力10N　緑：斜面に垂直な分力',{a:'start',s:12});
 const x=228,y=186,g=88,p=14;s+=sciAx(x,y,g+10,140,[0,.5,1].map(i=>[i*g,i]),[2,4,6,8,10].map(i=>[i*p,i]))+sT(x-22,36,'速さ(m/s)',{a:'start',s:12})+sT(334,215,'時間(秒)',{a:'end',s:12});
 if(v.a!==30)s+=sP([[x,y],[x+g,y-4.9*p]],'var(--tx2)',2,'4 4');const V=9.8*S;s+=sP([[x,y],[x+g,y-V*p]],'var(--pink)',4)+sC(x+g,y-V*p,5,'var(--yellow)','var(--ink)');
 return{svg:sciW(238,s),html:`斜面の角度が大きいほど、**斜面に平行な分力が大きい** → 速さの**ふえ方も大きい**。\n1秒後の速さは約${fx1(V)}m/s（摩擦なし。点線は30°のとき）。\n下っている間、分力の大きさは**変わらない**。だから速さは一定の割合でふえる。`};
}};

/* ⑪ 仕事の原理（斜面は、高さの3倍の長さ） */
SIM.sWork={t:'仕事の原理',s:'理',for:['SQ|物理/運動/用語','SQ|物理/運動/変化','SQ|物理/運動/数値','G|work'],kw:['仕事の原理','動滑車','定滑車','斜面を使って','力の向きに','持ち上げるときの仕事'],c:[{k:'m',t:'方法',opt:['そのまま','動滑車','斜面'],v:1},{k:'w',t:'物体の重さ',min:30,max:90,step:30,v:60,u:'N'},{k:'h',t:'上げる高さ',min:1,max:3,step:1,v:2,u:'m'}],draw(v){
 const n=v.m+1,F=v.w/n,D=v.h*n,J=v.w*v.h,b=20+v.w*.16,G=198,q=30,pk='var(--pink)';let s=sL(6,G,164,G,'var(--ink)',3);
 const box=(x,y)=>sR(x-b/2,y-b,b,b,'var(--yellow)','var(--ink)'),hh=(x)=>sL(x-8,G-v.h*q,x+8,G-v.h*q,'var(--tx2)',2)+sA(x,G,x,G-v.h*q,'var(--cyan)',3)+sT(x+7,G-v.h*q/2+5,v.h+'m',{a:'start'});
 if(!v.m)s+=hh(16)+box(94,G-v.h*q)+sA(94,G-v.h*q-b,94,G-v.h*q-b-(14+F*.24),pk,6);
 else if(v.m===1){const y=G-v.h*q-b-8,X=94;s+=hh(16)+box(X,G-v.h*q)+sL(54,24,98,24,'var(--ink)',6)+sL(X-14,24,X-14,y-14,'var(--ink)',2.5)+sL(X+14,Math.min(62,y-30),X+14,y-14,'var(--ink)',2.5)+sL(X,y-14,X,y+9,'var(--ink)',3)+sC(X,y-14,14,'var(--lime)','var(--ink)')+sC(X,y-14,3)+sA(X+14,Math.min(62,y-30),X+14,Math.min(62,y-30)-(12+F*.24),pk,6)}
 else{const H=v.h*17,B=H*Math.sqrt(8),x0=8,t=.72,mx=x0+B*t,my=G-H*t,an=Math.asin(1/3)*180/Math.PI,z=b*.75;s+=`<polygon points="${x0},${G} ${fx0(x0+B)},${G} ${fx0(x0+B)},${fx0(G-H)}" fill="var(--cyan)" opacity=".5" stroke="var(--ink)" stroke-width="2.5"/><g transform="translate(${fx0(mx)} ${fx0(my)}) rotate(${fx0(-an)})"><rect x="${fx0(-z/2)}" y="${fx0(-z)}" width="${fx0(z)}" height="${fx0(z)}" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2.5"/></g>`;const c=Math.cos(sciRad(an)),d=1/3,ox=mx+z/2*c-z/2*d,oy=my-z/2*d-z/2*c,l=14+F*.24;s+=sA(ox,oy,ox+l*c,oy-l*d,pk,6)+sT(8,90,`高さ ${v.h}m`,{a:'start'})+sT(8,110,`斜面の長さ ${D}m`,{a:'start'})}
 const x=206,y=G-8,g=13.6,p=1.5;s+=sciAx(x,y,9*g,135,[0,3,6,9].map(i=>[i*g,i]),[30,60,90].map(i=>[i*p,i]))+sT(x-24,40,'力(N)',{a:'start',s:12})+sT(334,220,'動かす距離(m)',{a:'end',s:12});
 s+=sR(x,y-F*p,D*g,F*p,'var(--orange)','var(--ink)')+sT(334,18,`面積＝仕事 ${J}J`,{a:'end',s:14});
 return{svg:sciW(228,s),html:`力 **${fx1(F)}N** × 距離 **${D}m** ＝ 仕事 **${J}J**\n${v.m?`力は${n}分の1になるかわりに、動かす距離が**${n}倍**。`:'道具なし：重さと同じ力で、高さの分だけ動かす。'}\n方法を変えると四角の形は変わるけれど、**面積（仕事）は同じ**＝仕事の原理。（滑車の重さ・摩擦は無視）`};
}};

/* ⑫ 密度と浮き沈み */
SIM.sDens={t:'密度と、浮く・沈む',s:'理',for:['SQ|化学/物質/用語','SQ|化学/物質/変化','SQ|化学/物質/数値','SQ|物理/力/変化','G|dens','G|buoy'],kw:['密度','浮力が重力より','水に浮いて'],c:[{k:'q',t:'液体',opt:['水','濃い食塩水','エタノール'],v:0},{k:'m',t:'物体の質量',min:20,max:200,step:5,v:80,u:'g'},{k:'V',t:'物体の体積',min:50,max:150,step:10,v:100,u:'cm³'}],draw(v){
 const [ln,ld]=[['水',1],['濃い食塩水',1.2],['エタノール',.79]][v.q],r=v.m/v.V,eq=Math.abs(r-ld)<.005,fl=r<ld&&!eq,z=Math.sqrt(v.V)*6,Y=78,G=212,X=100,f=Math.min(1,r/ld),top=eq?Y+30:fl?Y-z*(1-f):G-3-z;
 let s=sR(X-z/2,top,z,z,'var(--yellow)','var(--ink)')+`<rect x="20" y="${Y}" width="160" height="${G-Y}" fill="var(--cyan)" opacity=".38"/>`+sL(20,Y,180,Y,'var(--ink)',1.5)+sP([[20,44],[20,G],[180,G],[180,44]],'var(--ink)',3)+sT(X,top+z/2+5,fx2(r),{c:'var(--on)',s:14});
 const x=226,p=y=>G-10-Math.min(4,y)*42;s+=sL(x,p(0),x,p(4)-6,'var(--ink)',3);for(let i=0;i<=4;i++)s+=sL(x-5,p(i),x+5,p(i),'var(--ink)',2)+sT(x-10,p(i)+4,i,{a:'end',s:12});
 let ya=p(r),yb=p(ld),la=ya+4,lb=yb+4;if(Math.abs(la-lb)<16){const m=(la+lb)/2,u=la<=lb?-1:1;la=m+8*u;lb=m-8*u}
 s+=sC(x,yb,6,'var(--cyan)','var(--ink)')+sC(x,ya,6,'var(--yellow)','var(--ink)')+sT(x+12,la,'物体 '+fx2(r),{a:'start'})+sT(x+12,lb,ln+' '+fx2(ld),{a:'start'})+sT(334,18,'密度(g/cm³)',{a:'end',s:12});
 return{svg:sciW(224,s),html:`密度 ＝ 質量 ÷ 体積 ＝ ${v.m} ÷ ${v.V} ＝ **${sciN(r,2)}g/cm³**\n${eq?`${ln}と密度が**同じ** → 液体の中で止まる（浮力＝重力）。`:fl?`${ln}（${fx2(ld)}）より**小さい → 浮く**。浮いて止まると、浮力＝重力。`:`${ln}（${fx2(ld)}）より**大きい → 沈む**（重力のほうが浮力より大きい）。`}\n決め手は重さではなく**密度**。氷（約0.92）は水に浮き、エタノールには沈む。`};
}};

/* ⑬ 質量パーセント濃度 */
SIM.sConc={t:'質量パーセント濃度',s:'理',for:['SQ|化学/物質/溶液','SQ|化学/物質/変化','G|conc'],kw:['濃度','溶質','溶媒'],c:[{k:'w',t:'水（溶媒）',min:50,max:300,step:10,v:160,u:'g'},{k:'s',t:'砂糖（溶質）',min:0,max:100,step:5,v:40,u:'g'}],draw(v){
 const T=v.w+v.s,P=v.s/T*100,H=T*.4,G=200,X=16,W=134,n=v.s/5;let s=`<rect x="${X}" y="${fx0(G-H)}" width="${W}" height="${fx0(H)}" fill="var(--cyan)" opacity=".3"/>`;
 const c=Math.max(1,Math.min(10,Math.ceil(Math.sqrt(n*W/H)))),rw=Math.ceil(n/c);for(let i=0;i<n;i++){const r=Math.floor(i/c);s+=sC(X+W*(i%c+.5+(r%2?.18:-.18))/c,G-H*(r+.5)/rw,3.6,'var(--orange)','')}
 s+=sL(X,G-H,X+W,G-H,'var(--ink)',1.5)+sP([[X,30],[X,G],[X+W,G],[X+W,30]],'var(--ink)',3)+sT(X+W/2,219,`溶液 ${T}g`)+sT(X+W/2,18,'点＝砂糖',{s:12});
 const x=186,y=70,w=140;s+=sT(x,y-34,'溶液全体の中の砂糖',{a:'start',s:12})+sR(x,y-24,w,30,'var(--cyan)','var(--ink)')+(v.s?sR(x,y-24,w*v.s/T,30,'var(--orange)','var(--ink)'):'')+sT(x,y+24,`砂糖 ${v.s}g`,{a:'start'})+sT(x+w,y+24,`水 ${v.w}g`,{a:'end'})+sT(x+w/2,146,sciN(P,1)+'%',{s:28})+sT(x+w/2,170,'質量パーセント濃度',{s:12});
 return{svg:sciW(228,s),html:`濃度 ＝ 溶質 ÷ **溶液** × 100 ＝ ${v.s} ÷ (${v.w}＋${v.s}) × 100 ＝ **${sciN(P,1)}%**\nわるのは「水」ではなく、「**水＋砂糖**」の${T}g。\n水をふやすと、砂糖の量は同じでも**うすくなる**。水を蒸発させると、こくなる。`};
}};

/* ⑭ 溶解度と再結晶（水100g。10℃ごとの教科書の値） */
SIM.sSolu={t:'溶解度と再結晶',s:'理',for:['SQ|化学/物質/溶液','SQ|化学/物質/方法','SQ|化学/物質/変化'],kw:['溶解度','再結晶','飽和水溶液','結晶'],c:[{k:'m',t:'とかす物質',opt:['硝酸カリウム','ミョウバン','食塩'],v:0},{k:'t',t:'水の温度',min:0,max:60,step:10,v:20,u:'℃'}],draw(v){
 const N=['硝酸カリウム','ミョウバン','食塩'],D=[[13.3,22,31.6,45.6,63.9,85.2,109.2],[5.6,7.6,11.4,16.6,23.8,36.4,57.4],[35.7,35.7,35.8,36.1,36.3,36.7,37.1]],d=D[v.m],i=v.t/10,S=d[i],M=d[6],R=Math.round((M-S)*10)/10,x=38,y=188,g=2.7,p=1.4;
 let s=sciAx(x,y,162,154,[0,20,40,60].map(n=>[n*g,n]),[20,40,60,80,100].map(n=>[n*p,n]))+sT(x+4,16,'水100gにとける量(g)',{a:'start',s:12})+sT(x+162,218,'温度(℃)',{a:'end',s:12});
 D.forEach((q,j)=>{if(j!==v.m)s+=sP(q.map((z,k)=>[x+k*10*g,y-z*p]),'var(--tx2)',1.5,'4 4')});
 const X=x+v.t*g;s+=sP(d.map((z,k)=>[x+k*10*g,y-z*p]),'var(--pink)',4)+(v.t<60?sL(x+60*g,y-M*p,X,y-M*p,'var(--orange)',2.5,'5 4'):'')+sL(X,y,X,y-S*p,'var(--cyan)',5)+(R*p>3?sL(X,y-S*p,X,y-M*p,'var(--orange)',6):'')+sC(X,y-S*p,5,'var(--yellow)','var(--ink)');
 const bx=222,bw=108;s+=`<rect x="${bx}" y="82" width="${bw}" height="106" fill="var(--cyan)" opacity=".35"/>`;
 const n=Math.min(48,Math.round(R/2)+(R>0?1:0)),pr=9;for(let k=0;k<n;k++){const r=Math.floor(k/pr),c=k%pr,qx=bx+9+c*10.6+(r%2?4:0),qy=180-r*10;s+=`<polygon points="${qx},${qy-5} ${qx+5},${qy} ${qx},${qy+5} ${qx-5},${qy}" fill="var(--orange)" stroke="var(--ink)" stroke-width="1"/>`}
 s+=sP([[bx,54],[bx,188],[bx+bw,188],[bx+bw,54]],'var(--ink)',3)+sT(bx+bw/2,44,`${v.t}℃`,{s:16})+sT(bx+bw/2,208,`結晶 ${fx1(R)}g`);
 return{svg:sciW(226,s),html:`60℃の水100gに、${N[v.m]}をとけるだけ（${fx1(M)}g）とかして冷やす。\n${v.t}℃でとけていられるのは${fx1(S)}g → ${v.t<60?`${fx1(M)} − ${fx1(S)} ＝ **${fx1(R)}g が結晶**になって出る（再結晶）`:'ちょうど飽和。結晶はまだ出ない'}。\n${v.m===2?'食塩は、温度で溶解度が**ほとんど変わらない** → 冷やしても結晶は少し。水を蒸発させてとり出す。':'溶解度が温度で**大きく変わる**物質は、冷やすとたくさん結晶が出る。'}`};
}};

/* ⑮ 状態変化の温度グラフ（−20℃の氷。熱の量の比は、とける：0→100℃：＝4：5 に合わせた目安） */
SIM.sHeat={t:'状態変化と温度のグラフ',s:'理',for:['SQ|化学/物質/状態変化','SQ|化学/物質/数値'],kw:['融点','沸点','融解','蒸発','固体が液体','沸騰','凝固'],c:[{k:'t',t:'加熱した時間',min:0,max:20,step:.5,v:2,u:'分'},{k:'m',t:'氷の量',opt:['ふつう','2倍'],v:0}],draw(v){
 const z=v.m+1,a=.4*z,b=3.6*z,c=7.6*z,T=t=>t<a?-20+20*t/a:t<=b?0:t<c?100*(t-b)/(c-b):100,x=42,y=184,g=9,p=1.2,Y=q=>y-(q+20)*p,t=v.t,q=T(t);
 let s=sciAx(x,y,180,148,[0,5,10,15,20].map(n=>[n*g,n]),[0,50,100].map(n=>[(n+20)*p,n]))+sT(x+4,20,'温度(℃)',{a:'start',s:12})+sT(x+180,214,'時間(分)',{a:'end',s:12});
 const cv=e=>[0,a,b,c,20].filter(n=>n<e).concat(e).map(n=>[x+n*g,Y(T(n))]);
 s+=sP(cv(20),'var(--tx2)',2,'5 4')+(t?sP(cv(t),'var(--pink)',4):'')+sC(x+t*g,Y(q),6,'var(--yellow)','var(--ink)');
 const st=t<a?0:t<b?1:t<c?2:3,ic=[1,Math.max(0,(b-t)/(b-a)),0,0][st],bx=242,bw=88;
 s+=sR(bx,52,bw,132,'var(--pn)','var(--ink)');
 const P=(X0,Y0,c0)=>sC(X0,Y0,5.5,c0,'var(--ink)'),K=Math.round(ic*12);for(let k=0;k<12;k++){
  if(k<K)s+=P(bx+20+(k%4)*13,174-Math.floor(k/4)*13,'var(--purple)');
  else if(st===3&&k>=8)s+=P(bx+14+(k-8)*20,72+((k*7)%4)*11,'var(--orange)');
  else s+=P(bx+11+(k%4)*21+(Math.floor(k/4)%2?5:0),172-Math.floor(k/4)*17-(k%3)*2,'var(--cyan)')}
 const N=['固体（氷）','固体＋液体','液体（水）','液体＋気体'][st];s+=sT(286,24,N)+sT(286,43,`${st%2||!t?'':'約'}${Math.round(q)}℃`.replace('-','−'),{s:14})+sT(286,204,'粒子のようす',{s:12});
 const W=['氷の温度が上がっている。もうすぐ**融点（0℃）**。','**とけている間は、加熱しても0℃のまま**。熱は、とけることに使われる（融点＝0℃）。','ぜんぶ水になった。また温度が上がっていく。','**沸騰している間は、100℃のまま**。熱は、気体になることに使われる（沸点＝100℃）。'][st];
 return{svg:sciW(222,s),html:`${fx1(t)}分後：${W}\nグラフが**平ら**な所が、融点と沸点。純物質だから平らになる。\n氷を2倍にすると、時間は長くなるが、**融点・沸点は変わらない**。（時間は目安。火の強さで変わる）`};
}};

/* ⑯ 金属の酸化と質量の比 */
SIM.sMass={t:'酸化と質量の比',s:'理',for:['SQ|化学/化学変化/数値','SQ|化学/化学変化/変化','G|chem_ratio'],kw:['銅と酸素','マグネシウムと酸素','銅の粉末'],c:[{k:'m',t:'金属',opt:['銅','マグネシウム'],v:0},{k:'g',t:'金属の質量',min:.3,max:3,step:.3,v:1.2,u:'g'}],draw(v){
 const N=['銅','マグネシウム'][v.m],[a,b]=[[4,1],[3,2]][v.m],m=Math.round(v.g*10)/10,o=m*b/a,t=m+o,x=40,y=190,g=56,p=31;
 let s=sciAx(x,y,168,160,[0,1,2,3].map(n=>[n*g,n]),[1,2,3,4,5].map(n=>[n*p,n]))+sT(x+4,16,'できた酸化物(g)',{a:'start',s:12})+sT(x+168,220,'金属の質量(g)',{a:'end',s:12});
 const k=v.m?5/4:5/3;s+=sP([[x,y],[x+3*g,y-3*k*p]],'var(--tx2)',1.5,'3 5')+sP([[x,y],[x+3*g,y-3*p]],'var(--tx2)',2)+sP([[x,y],[x+3*g,y-3*t/m*p]],'var(--pink)',4);
 const X=x+m*g;s+=sL(X,y,X,y-m*p,'var(--yellow)',7)+sL(X,y-m*p,X,y-t*p,'var(--cyan)',7)+sC(X,y-t*p,5,'var(--pink)','var(--ink)');
 const bx=246,h=30,bt=190;s+=sR(bx,bt-m*h,54,m*h,'var(--yellow)','var(--ink)')+sR(bx,bt-t*h,54,o*h,'var(--cyan)','var(--ink)')+(m*h>=18?sT(bx+27,bt-m*h/2+5,'金属',{c:'var(--on)',s:12}):'')+(o*h>=18?sT(bx+27,bt-m*h-o*h/2+5,'酸素',{c:'var(--on)',s:12}):'')+sT(bx+27,bt-t*h-8,sciN(t)+'g')+sT(bx+27,208,'酸化'+N,{s:12});
 return{svg:sciW(228,s),html:`${N} ${m}g ＋ 酸素 **${sciN(o)}g** → 酸化${N} **${sciN(t)}g**\n${N}：酸素 ＝ **${a}：${b}**。金属の量を変えても、**比はいつも同じ**。\nふえた分（水色）が、結びついた酸素の質量。細い実線は、もとの金属だけの質量。\n点線は、${v.m?'銅':'マグネシウム'}のとき（${v.m?'酸素が少ない':'酸素が多い'}ので、${v.m?'ゆるやか':'急'}）。`};
}};

/* ⑰ 中和（同じ濃さ。2cm³ にイオン1組） */
SIM.sNeut={t:'中和とイオンの数',s:'理',for:['SQ|化学/イオン/酸とアルカリ','SQ|化学/イオン/物質','SQ|化学/イオン/色'],kw:['打ち消し合う','中和の','塩酸と水酸化ナトリウム','BTB'],c:[{k:'b',t:'加える水酸化ナトリウム水溶液',min:0,max:20,step:2,v:4,u:'cm³'},{k:'a',t:'はじめの塩酸',min:6,max:14,step:2,v:10,u:'cm³'}],draw(v){
 const A=v.a/2,B=v.b/2,w=Math.min(A,B),h=A-w,o=B-w,st=h?0:o?2:1,col=['var(--yellow)','var(--green)','var(--cyan)'][st],Q=[],H=44+(v.a+v.b)*4;
 const put=(n,t,c)=>{for(let i=0;i<n;i++)Q.push([t,c])};put(h,'H⁺','var(--pink)');put(A,'Cl⁻','var(--lime)');put(B,'Na⁺','var(--orange)');put(o,'OH⁻','var(--cyan)');put(w,'H₂O','');
 let s=`<rect x="8" y="${210-H}" width="206" height="${H}" fill="${col}" opacity=".4"/>`+sP([[8,10],[8,210],[214,210],[214,10]],'var(--ink)',3);
 const rw=Math.ceil(Q.length/6),ph=(H-6)/rw;Q.map((q,i)=>[q,i*.618%1]).sort((p,q)=>p[1]-q[1]).forEach(([[t,c]],i)=>{const x=26+(i%6)*34,y=207-ph*(Math.floor(i/6)+.5);s+=c?sC(x,y,14.5,c,'var(--ink)')+sT(x,y+4,t,{s:12,c:'var(--on)'}):`<rect x="${x-15}" y="${y-10}" width="30" height="20" rx="8" fill="var(--pn)" stroke="var(--ink)" stroke-width="1.5" stroke-dasharray="3 2"/>`+sT(x,y+4,t,{s:12})});
 [['H⁺',h,'var(--pink)'],['OH⁻',o,'var(--cyan)'],['Cl⁻',A,'var(--lime)'],['Na⁺',B,'var(--orange)']].forEach(([t,n,c],i)=>{const y=62+i*34;s+=sT(224,y+13,t,{a:'start'})+(n?sR(254,y,n*6,17,c,'var(--ink)'):'')+sT(258+n*6,y+13,n,{a:'start'})});
 s+=sT(280,20,['酸性','中性','アルカリ性'][st],{s:16})+sT(280,42,'BTB：'+['黄色','緑色','青色'][st])+sT(280,206,'イオンの数',{s:12});
 return{svg:sciW(218,s),html:`**H⁺ ＋ OH⁻ → H₂O**（水）。1個ずつ結びつくので、多いほうだけが残る。\n${st===0?(B?`H⁺がまだ${h}個ある → **酸性**。中和は起きていても、H⁺が残っている。`:'H⁺がたくさんある → **酸性**。水酸化ナトリウムを加えてみよう。'):st===1?'H⁺もOH⁻も0個 → ちょうど**中性**。水を蒸発させると、食塩（塩化ナトリウム）が残る。':`H⁺がなくなり、OH⁻が${o}個残る → **アルカリ性**。もう中和は起きない。`}\nCl⁻は${A}個のまま、Na⁺は加えた分だけふえる（2つの水溶液は、同じ体積に同じ数のイオン）。`};
}};

/* ⑱ 飽和水蒸気量と湿度・露点（1℃ごとの教科書の値） */
SIM.sHumid={t:'湿度と露点',s:'理',for:['SQ|地学/天気/用語','SQ|地学/天気/変化'],kw:['飽和水蒸気量','露点','湿度','水滴に'],c:[{k:'t',t:'気温',min:2,max:35,step:1,v:25,u:'℃'},{k:'a',t:'空気1m³の水蒸気',min:5,max:30,step:1,v:13,u:'g'}],draw(v){
 const D=[4.8,5.2,5.6,5.9,6.4,6.8,7.3,7.8,8.3,8.8,9.4,10,10.7,11.4,12.1,12.8,13.6,14.5,15.4,16.3,17.3,18.3,19.4,20.6,21.8,23.1,24.4,25.8,27.2,28.8,30.4,32.1,33.8,35.7,37.6,39.6],S=D[v.t],over=v.a>S,H=over?100:v.a/S*100;
 let i=0;while(i<34&&D[i+1]<=v.a)i++;const dp=i+(v.a-D[i])/(D[i+1]-D[i]),R=Math.round(dp),x=36,y=190,g=6.2,p=4,Y=n=>y-n*p,X=x+v.t*g;
 let s=sciAx(x,y,217,162,[0,10,20,30].map(n=>[n*g,n]),[10,20,30,40].map(n=>[n*p,n]))+sT(x+4,14,'水蒸気の量(g/m³)',{a:'start',s:12})+sT(x+217,220,'気温(℃)',{a:'end',s:12});
 s+=sR(X-7,Y(S),14,S*p,'var(--pn)','var(--ink)')+sR(X-7,Y(Math.min(S,v.a)),14,Math.min(S,v.a)*p,'var(--cyan)','var(--ink)')+(over?sR(X-7,Y(v.a),14,(v.a-S)*p,'var(--orange)','var(--ink)'):'');
 s+=sL(x,Y(v.a),x+217,Y(v.a),'var(--orange)',2,'5 4')+sP(D.map((n,k)=>[x+k*g,Y(n)]),'var(--pink)',4)+sC(x+dp*g,Y(v.a),6,'var(--yellow)','var(--ink)')+sL(x+dp*g,Y(v.a)+6,x+dp*g,y,'var(--ink)',1.5,'3 3');
 s+=sT(298,70,'湿度',{s:14})+sT(298,96,(H===100||Number.isInteger(H)?'':'約')+Math.round(H)+'%',{s:20})+sT(298,134,'露点',{s:14})+sT(298,158,`約${R}℃`,{s:18});
 return{svg:sciW(226,s),html:`${v.t}℃の飽和水蒸気量は${S}g/m³。湿度 ＝ ${over?`${S} ÷ ${S}`:`${v.a} ÷ ${S}`} × 100 ＝ **${H===100?100:'約'+Math.round(H)}%**\n${over?`入りきらない${fx1(v.a-S)}g（オレンジ）が**水滴**になる。気温が露点より低い。`:v.a===S?'湿度100%で、ちょうど**露点**。少しでも冷えると、水滴ができ始める。':R===v.t?'もうすぐ湿度100%。気温がほんの少し下がると**露点**になり、水滴ができ始める。':`気温を下げていくと、**約${R}℃**（黄色の点＝**露点**）で湿度100%になり、水滴ができ始める。`}\n水蒸気の量が同じでも、気温が**高いほど湿度は低い**。冷たいコップの水滴も同じしくみ。`};
}};

/* ⑲ 地震の波（P波 8km/s・S波 4km/s） */
SIM.sQuake={t:'P波・S波の届き方',s:'理',for:['SQ|地学/大地/用語','SQ|地学/大地/性質'],kw:['初期微動','主要動','P波','S波','はじめに小さくゆれる'],c:[{k:'d',t:'震源からの距離',min:40,max:240,step:8,v:120,u:'km'}],draw(v){
 const x=44,y=214,g=4,p=.64,X=t=>x+t*g,Y=d=>y-d*p,tp=v.d/8,ts=v.d/4,A=17-v.d*.03;
 let s=sciAx(x,y,288,171,[0,10,20,30,40,50,60,70].map(n=>[n*g,n]),[80,160,240].map(n=>[n*p,n]))+sT(4,33,'距離(km)',{a:'start',s:12})+sT(332,242,'地震発生からの時間(秒)',{a:'end',s:12});
 s+=sP([[x,y],[X(270/8),Y(270)]],'var(--cyan)',3)+sP([[x,y],[X(270/4),Y(270)]],'var(--orange)',3)+sT(X(270/8),36,'P波')+sT(X(270/4)-2,36,'S波');
 s+=sL(X(tp),Y(v.d),X(ts),Y(v.d),'var(--yellow)',16);
 const w=[];for(let t=0;t<=72;t+=.25){const e=t-ts,q=t<tp?0:e<0?2.6*Math.sin((t-tp)*5):A*Math.exp(-e/7)*Math.sin(e*2.6)+1.2*Math.sin(e*5)*Math.exp(-e/14);w.push([X(t),Y(v.d)-q])}
 s+=sP(w,'var(--ink)',1.8)+sC(X(tp),Y(v.d),4.5,'var(--cyan)','var(--ink)')+sC(X(ts),Y(v.d),4.5,'var(--orange)','var(--ink)')+sR(6,5,18,12,'var(--yellow)','var(--ink)')+sT(30,16,`初期微動継続時間 ${ts-tp}秒`,{a:'start',s:14});
 return{svg:sciW(248,s),html:`P波（速い）は${tp}秒後、S波（おそい）は${ts}秒後に届く（P波8km/s・S波4km/sのとき）。\nはじめの小さなゆれ＝**初期微動**、あとの大きなゆれ＝**主要動**。\n震源から**遠いほど、初期微動継続時間は長い**（距離に比例）。緊急地震速報は、この差を利用している。`};
}};

/* ⑳ 月の満ち欠け（地球の北極の上から見た図。月は反時計回り） */
SIM.sMoon={t:'月の位置と満ち欠け',s:'理',for:['SQ|地学/天体/用語','SQ|地学/天体/数値','SQ|地学/天体/動き'],kw:['満ち欠け','満月','新月'],c:[{k:'d',t:'新月からの日数',min:0,max:29,step:1,v:7,u:'日'}],draw(v){
 const th=v.d/29.5*360,C=Math.cos(sciRad(th)),S=Math.sin(sciRad(th)),X=206,Y=120,O=58,lit='var(--yellow)',half=(x,y,r)=>`<circle cx="${fx0(x)}" cy="${fx0(y)}" r="${r}" fill="var(--on)"/><path d="M${fx0(x)} ${fx0(y-r)} A${r} ${r} 0 0 1 ${fx0(x)} ${fx0(y+r)} Z" fill="${lit}"/><circle cx="${fx0(x)}" cy="${fx0(y)}" r="${r}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 let s=`<circle cx="${X}" cy="${Y}" r="${O}" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 4"/>`;
 s+=half(X,Y,15)+sT(X,Y+32,'地球',{s:12})+sT(X,Y-O-16,'上弦の月',{s:12})+sT(X,Y+O+27,'下弦の月',{s:12})+sT(X-O-28,Y+4,'満月',{s:12})+sT(X+O+28,Y+4,'新月',{s:12});
 for(const y of [40,72,164,196])s+=sA(336,y,306,y,'var(--orange)',4);s+=sT(308,22,'太陽の光',{s:12});
 s+=sA(X+O*Math.cos(sciRad(th+14)),Y-O*Math.sin(sciRad(th+14)),X+O*Math.cos(sciRad(th+36)),Y-O*Math.sin(sciRad(th+36)),'var(--green)',3)+half(X+O*C,Y-O*S,11);
 /* 地球から見た形：右の半円（満ちるとき）か左の半円（欠けるとき）＋ 明暗の境の半だ円 */
 const x=58,R=42,rx=fx0(Math.abs(C)*R),wx=th<=180,cr=C>0,out=wx?1:0,back=(wx?cr:!cr)?0:1;
 s+=sC(x,Y,R,'var(--on)')+(v.d?`<path d="M${x} ${Y-R} A${R} ${R} 0 0 ${out} ${x} ${Y+R} A${rx} ${R} 0 0 ${back} ${x} ${Y-R} Z" fill="${lit}"/>`:'')+`<circle cx="${x}" cy="${Y}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2.5"/>`+sT(x,Y-R-14,'地球から見た形',{s:12});
 const d=v.d,N=d===0?'新月':d===1?'細い月':d<=3?'三日月':d<7?'三日月と上弦の間':d<=8?'上弦の月':d<14?'上弦と満月の間':d<=15?'満月':d<22?'満月と下弦の間':d===22?'下弦の月':d<29?'下弦と新月の間':'もうすぐ新月',h=d===7||d===8?18:d===14||d===15?0:Math.round(12+th/15)%24;
 s+=sT(x,Y+R+22,N,{s:N.length>6?12:14});
 const w=d===0||d===29?'月は太陽と**同じ向き**。光っている面が見えない。':d===14||d===15?'月は太陽の**反対側**。光っている面が全部見える。':wx?'**右（西）側**が光る。これから満ちていく。':'**左（東）側**が光る。だんだん欠けていく。';
 return{svg:sciW(220,s),html:`${N}：${w}\n月はいつも**太陽の側の半分**が光っている。見える形が変わるのは、月が**地球のまわりを公転**するから。\n南中は${h===0?'真夜中（0時ごろ）':h+'時ごろ'}。約29.5日で、もとの形にもどる。`};
}};

/* ㉑ 太陽の1日の動き（北緯35度・各月21日ごろ） */
SIM.sSun={t:'季節と太陽の南中高度',s:'理',for:['SQ|地学/天体/用語','SQ|地学/天体/数値','SQ|地学/天体/動き'],kw:['南中高度','真南','夏至','冬至','春分','地軸'],c:[{k:'m',t:'月（21日ごろ）',min:1,max:12,step:1,v:6,u:'月'}],draw(v){
 const f=sciRad(35),R=104,X=170,Y=138,ce=Math.cos(sciRad(22)),se=Math.sin(sciRad(22)),dec=m=>[-20,-10.7,0,11.8,20.1,23.4,20.5,12.2,0,-10.6,-19.8,-23.4][m-1],P=(n,w,u)=>[X+R*n,Y-R*(u*ce+w*se)];
 const path=dd=>{const d=sciRad(dd),H=Math.acos(-Math.tan(f)*Math.tan(d)),o=[];for(let i=0;i<=40;i++){const h=-H+2*H*i/40;o.push(P(Math.cos(f)*Math.sin(d)-Math.sin(f)*Math.cos(d)*Math.cos(h),Math.cos(d)*Math.sin(h),Math.sin(f)*Math.sin(d)+Math.cos(f)*Math.cos(d)*Math.cos(h)))}return o};
 const D=dec(v.m),al=55+D,ar=sciRad(al),L=2*Math.acos((Math.sin(sciRad(-.833))-Math.sin(f)*Math.sin(sciRad(D)))/(Math.cos(f)*Math.cos(sciRad(D))))*12/Math.PI,mn=Math.round(L*6)*10,Lt=`${Math.floor(mn/60)}時間${mn%60?mn%60+'分':''}`;
 let s=`<ellipse cx="${X}" cy="${Y}" rx="${R}" ry="${fx0(R*se)}" fill="var(--lime)" opacity=".45" stroke="var(--ink)" stroke-width="2"/><path d="M${X-R} ${Y} A${R} ${R} 0 0 1 ${X+R} ${Y}" fill="none" stroke="var(--ink)" stroke-width="2"/>`;
 for(const m of [6,3,12])if(Math.abs(dec(m)-D)>.1)s+=sP(path(dec(m)),'var(--tx2)',1.5,'3 5');
 const q=path(D),T=P(-Math.cos(ar),0,Math.sin(ar));s+=sL(X-R,Y,X+R,Y,'var(--tx2)',1)+sL(X,Y-R*se,X,Y+R*se,'var(--tx2)',1)+sL(X,Y,T[0],T[1],'var(--orange)',2.5)+sP(Array.from({length:13},(_,i)=>P(-.32*Math.cos(ar*i/12),0,.32*Math.sin(ar*i/12))),'var(--orange)',3)+sC(X,Y,4)+sP(q,'var(--pink)',4)+sA(q[8][0],q[8][1],q[11][0],q[11][1],'var(--pink)',4)+sC(q[0][0],q[0][1],5,'var(--pn)','var(--pink)')+sC(q[40][0],q[40][1],5,'var(--pn)','var(--pink)')+sC(T[0],T[1],9,'var(--yellow)','var(--ink)');
 s+=sT(X-R-14,Y+5,'南')+sT(X+R+14,Y+5,'北')+sT(X,Y+R*se+16,'東')+sR(X+15,Y-33,17,17,'var(--pn)','',4)+sT(X+23.5,Y-20,'西');
 const nm={3:'春分',6:'夏至',9:'秋分',12:'冬至'}[v.m];s+=sT(6,18,`南中高度 約${Math.round(al)}°`,{a:'start',s:14})+sT(334,18,v.m+'月'+(nm?'（'+nm+'）':''),{a:'end',s:14});
 const bx=26,bw=288,w=bw*mn/1440;s+=sR(bx,208,bw,20,'var(--on)','var(--ink)')+sR(bx+(bw-w)/2,208,w,20,'var(--yellow)','var(--ink)')+sT(170,223,'昼 '+Lt,{c:'var(--on)'});
 const E=v.m===3||v.m===9?['ほぼ真東','ほぼ真西']:D>0?['**北寄り**の東','**北寄り**の西']:['**南寄り**の東','**南寄り**の西'];
 return{svg:sciW(234,s),html:`南中高度 約${fx1(al)}°、昼の長さ 約${Lt}（北緯35度）\n太陽は${E[0]}から出て、南の空を通り、${E[1]}にしずむ。\n南中高度が**高いほど、昼が長い**。夏至が最も高く、冬至が最も低い。${nm?'':'（点線は夏至・春分秋分・冬至）'}\nわけ：地軸が約23.4度**傾いたまま、公転**しているから。`};
}};

/* ㉒ 星の日周運動・年周運動（オリオン座は12月中ごろの0時に南中。北緯35度） */
SIM.sStar={t:'星の1日の動き・1年の動き',s:'理',for:['SQ|地学/天体/用語','SQ|地学/天体/天体名','SQ|地学/天体/数値','SQ|地学/天体/動き'],kw:['日周運動','年周運動','北極星','オリオン座','のぼった星','1日1回転','1年かけて','北の空の星'],c:[{k:'m',t:'見る空',opt:['南の空','北の空'],v:0},{k:'h',t:'時刻',min:19,max:29,step:1,v:21,u:'時',show:x=>x>=24?'午前'+(x-24):'午後'+(x-12)},{k:'k',t:'月',min:0,max:3,step:1,v:0,u:'月（中ごろ）',show:x=>[12,1,2,3][x]}],draw(v){
 const X=170,A=15*(v.h-24)+30*v.k,mo=[12,1,2,3][v.k],tm=(v.h>=24?'午前'+(v.h-24):'午後'+(v.h-12))+'時';let s='',h;
 const st=(p,L,c)=>sP(L.map(i=>p[i]),'var(--tx2)',1.5)+p.map(q=>sC(q[0],q[1],4,c,'var(--ink)')).join('');
 if(!v.m){const G=192,W=138,U=W*.82,pos=a=>[X+W*Math.sin(sciRad(a)),G-U*Math.cos(sciRad(a))],up=Math.abs(A)<=90;
  s+=sP(Array.from({length:37},(_,i)=>pos(-90+i*5)),'var(--tx2)',1.5,'4 5');
  const c=pos(A),q=Math.atan(Math.sin(sciRad(A))/Math.tan(sciRad(35)))*180/Math.PI,O=[[-4.8,-7.4],[2.7,-6.3],[1,.3],[0,1.2],[-1.2,1.9],[-2.9,9.7],[5.4,8.2]].map(p=>[fx0(p[0]*3.4),fx0(p[1]*3.4)]);
  if(A<90){const e=Math.min(88,A+30),a1=pos(A+19),a2=pos(e);if(e>=A+30)s+=sA(a1[0],a1[1],a2[0],a2[1],'var(--green)',4)}
  if(up)s+=`<g transform="translate(${fx0(c[0])} ${fx0(c[1])}) rotate(${fx0(q)})">${st(O,[0,1,2,3,4,0],'var(--yellow)')+st([O[2],O[6],O[5],O[4]],[0,1,2,3],'var(--yellow)')}</g>`;
  s+=sR(0,G,340,40,'var(--lime)','var(--ink)')+sT(24,G+22,'東',{c:'var(--on)'})+sT(X,G+22,'南',{c:'var(--on)'})+sT(316,G+22,'西',{c:'var(--on)'});
  if(!up)s+=sT(X,120,'オリオン座は、もうしずんでいる');
  s+=sT(8,18,`${mo}月 ${tm}`,{a:'start',s:14})+sT(332,18,'オリオン座',{a:'end'});
  h=`${A===0?'いま**南中**（真南）。':A<0?`南中まで、あと約${-A}°（約${-A/15}時間）。`:up?`南中してから、約${A}°西へ動いた。`:'西の地平線の下。'}\n**1日の動き（日周運動）**：東→南→西へ、1時間に約**15°**。わけは地球の**自転**。\n**1年の動き（年周運動）**：同じ時刻に見ると、1か月に約**30°**西へ。わけは地球の**公転**。\nだから、南中は1か月に約2時間ずつ早くなる（${mo}月は${['午前0','午後10','午後8','午後6'][v.k]}時ごろ）。`;
 }else{const G=192,P=[X,115],k=2.2,T=5.6+(v.h-24)+2*v.k,pl=(ra,de)=>{const H=sciRad((T-ra)*15),r=(90-de)*k;return[P[0]-r*Math.sin(H),P[1]-r*Math.cos(H)]};
  const B=[[11.06,61.75],[11.03,56.4],[11.9,53.7],[12.26,57],[12.9,56],[13.4,54.9],[13.79,49.3]].map(p=>pl(...p)),Q=[[.15,59.1],[.68,56.5],[.95,60.7],[1.43,60.2],[1.91,63.7]].map(p=>pl(...p));
  s+=`<circle cx="${P[0]}" cy="${P[1]}" r="74" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 5"/>`+sciArc(P[0],P[1],40,150,200,'var(--green)',3)+sciArc(P[0],P[1],40,-30,20,'var(--green)',3)+[200,20].map(a=>{const c=40*Math.cos(sciRad(a)),n=40*Math.sin(sciRad(a)),g=a>90?1:-1;return sA(P[0]+c-1*g,P[1]-n-1*g,P[0]+c+3.4*g,P[1]-n+9.4*g,'var(--green)',3)}).join('')+st(B,[0,1,2,3,0],'var(--yellow)')+st(B,[3,4,5,6],'var(--yellow)')+st(Q,[0,1,2,3,4],'var(--cyan)')+sC(P[0],P[1],6,'var(--pink)','var(--ink)')+sT(P[0],P[1]+22,'北極星');
  s+=sR(0,G,340,40,'var(--lime)','var(--ink)')+sT(24,G+22,'西',{c:'var(--on)'})+sT(X,G+22,'北',{c:'var(--on)'})+sT(316,G+22,'東',{c:'var(--on)'})+sT(8,18,`${mo}月 ${tm}`,{a:'start',s:14})+sT(332,18,'黄：北斗七星',{a:'end',s:12})+sT(332,36,'水色：カシオペヤ座',{a:'end',s:12});
  h=`北の空の星は、**北極星を中心に反時計まわり**に回って見える。\n**日周運動**：1時間に約**15°**（地球の**自転**）。1日でほぼ1周。\n**年周運動**：同じ時刻に見ると、1か月に約**30°**（地球の**公転**）。\n北極星は、地軸の延長線の近くにあるので、ほとんど動かない。`}
 return{svg:sciW(228,s),html:h};
}};

/* ㉓ 遺伝のかけ合わせ */
SIM.sGene={t:'遺伝のかけ合わせと子の比',s:'理',for:['SQ|生物/遺伝/用語','SQ|生物/遺伝/形質','SQ|生物/遺伝/遺伝子の組み合わせ','SQ|生物/遺伝/数値'],kw:['丸い種子','しわ','AA','Aa','aa','顕性','潜性','分離の法則','対立形質'],c:[{k:'p',t:'親①',opt:['AA','Aa','aa'],v:1},{k:'q',t:'親②',opt:['AA','Aa','aa'],v:1}],draw(v){
 const G=['AA','Aa','aa'],P=G[v.p],Q=G[v.q],n={AA:0,Aa:0,aa:0},x0=104,y0=58,w=66;
 const seed=(x,y,r,g)=>g==='aa'?`<polygon points="${Array.from({length:14},(_,i)=>{const t=i*Math.PI/7,q=r*(i%2?.8:1.06);return fx0(x+q*Math.cos(t))+','+fx0(y+q*Math.sin(t))}).join(' ')}" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/>`:sC(x,y,r,'var(--yellow)','var(--ink)');
 let s=sT(x0+w,16,`親① ${P} の生殖細胞`)+sT(8,y0+w-22,'親②',{a:'start'})+sT(8,y0+w-4,Q+' の',{a:'start'})+sT(8,y0+w+14,'生殖細胞',{a:'start',s:12});
 for(let i=0;i<2;i++)s+=sC(x0+w*(i+.5),y0-20,13,'var(--cyan)','var(--ink)')+sT(x0+w*(i+.5),y0-15,P[i],{c:'var(--on)',s:15})+sC(x0-20,y0+w*(i+.5),13,'var(--pink)','var(--ink)')+sT(x0-20,y0+w*(i+.5)+5,Q[i],{c:'var(--on)',s:15});
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const g=[P[j],Q[i]].sort().join('');n[g]++;const x=x0+w*j,y=y0+w*i;s+=sR(x,y,w,w,'var(--pn)','var(--ink)')+seed(x+w/2,y+24,15,g)+sT(x+w/2,y+58,g,{s:15})}
 s+=seed(262,84,12,'AA')+sT(280,89,`丸 ${n.AA+n.Aa}`,{a:'start',s:15})+seed(262,122,12,'aa')+sT(280,127,`しわ ${n.aa}`,{a:'start',s:15})+sT(286,58,'4マスのうち',{s:12});
 const D=n.AA+n.Aa,ra=(()=>{const L=G.filter(g=>n[g]),m=L.length>1?Math.min(...L.map(g=>n[g])):n[L[0]];return L.length>1?L.join('：')+' ＝ '+L.map(g=>n[g]/m).join('：'):'すべて '+L[0]})(),ph=!n.aa?'**すべて丸**':!D?'**すべてしわ**':`**丸：しわ ＝ ${n.aa===2?'1：1':'3：1'}**`;
 return{svg:sciW(200,s),html:`${P} × ${Q} → 遺伝子の組み合わせ：${ra}\n形質：${ph}\n顕性の**A が1つでもあれば丸**。しわになるのは **aa だけ**。${v.p===1&&v.q===1?'\n純系の丸としわをかけた子は、すべて Aa。その子どうしをかけた孫が、この 3：1。':v.p+v.q===2&&v.p!==v.q?'\n対立形質の純系どうしをかけると、子に出るのは顕性形質だけ。':''}`};
}};

/* ㉔ 光合成と呼吸（呼吸を2とした目安） */
SIM.sPhoto={t:'光合成と呼吸',s:'理',for:['SQ|生物/植物/用語','SQ|生物/植物/色','SQ|生物/植物/薬品'],kw:['光合成のとき','光が当たらない','昼も夜も','光合成に必要','光合成の材料','呼吸で','光を受けて','二酸化炭素が溶けこむ','二酸化炭素が減って'],c:[{k:'L',t:'光の強さ',min:0,max:10,step:1,v:7,u:''}],draw(v){
 const L=v.L,p=Math.min(8,L),r=2,n=p-r,X=170,Y=104,gr='var(--green)',or='var(--orange)',ar=(x1,x2,y,c,q)=>q?sA(x1,y,x2,y,c,1.5+q*1.1):'';
 let s=`<path d="M${X-54} ${Y+4} Q${X-10} ${Y-52} ${X+56} ${Y} Q${X-6} ${Y+54} ${X-54} ${Y+4} Z" fill="var(--lime)" stroke="var(--ink)" stroke-width="2.5"/>`+sL(X-54,Y+4,X+40,Y,'var(--ink)',1.5)+sT(X,Y-10,'葉',{c:'var(--on)'});
 s+=sC(X,20,12,L?'var(--yellow)':'var(--on)','var(--ink)');for(let i=0;i<Math.ceil(L/2);i++){const d=i-(Math.ceil(L/2)-1)/2;s+=sL(X+d*13,37,X+d*17,52,'var(--orange)',3)}if(!L)s+=sT(X,50,'光なし',{s:12});
 s+=sT(8,Y-44,'二酸化炭素',{a:'start'})+sT(332,Y-44,'酸素',{a:'end'})+ar(24,108,Y-20,gr,p)+ar(108,24,Y+22,or,r)+ar(232,316,Y-20,gr,p)+ar(316,232,Y+22,or,r);
 const x=96,g=22,y=158;s+=sT(88,y+13,'光合成',{a:'end'})+(p?sR(x,y,p*g,17,gr,'var(--ink)'):'')+sT(x+p*g+8,y+13,p,{a:'start'})+sT(88,y+39,'呼吸',{a:'end'})+sR(x,y+26,r*g,17,or,'var(--ink)')+sT(x+r*g+8,y+39,r,{a:'start'});
 const h=!L?'光がない → **光合成はしない。呼吸だけ**。酸素をとり入れ、二酸化炭素を出す。\nBTB溶液なら、二酸化炭素がふえて**黄色**のほうへ。':n<0?'光が弱い → 光合成より呼吸のほうが多い。\n全体では、まだ**二酸化炭素を出している**。':n===0?'光合成と呼吸がちょうど同じ → 全体では、**気体の出入りがないように見える**。':`光合成のほうが多い → 全体では、**二酸化炭素をとり入れ、酸素を出す**（差は${n}）。\n${p===8?'光がある強さをこえると、光合成はそれ以上ふえない。':'BTB溶液なら、二酸化炭素がへって**青色**のほうへ。'}`;
 return{svg:sciW(210,s),html:h+`\n呼吸は**昼も夜も**同じように続いている。光で変わるのは、光合成（緑の矢印）だけ。（数字は、呼吸を2とした目安）`};
}};
