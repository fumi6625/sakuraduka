/* ===== 動かせる図：理科のじっくり講座（SIM.ds…）。共通の部品は 37-sims.js の s…、38-sims-sci.js の sci… ===== */
/* 電流を水の流れに：高さ＝電圧、くだの細さ＝抵抗 */
SIM.dsWater={t:'電圧と抵抗を、水で見る',s:'理',for:['SQ|物理/電流/用語','SQ|物理/電流/変化'],kw:['流れにくさ','流そうとするはたらき','電熱線の太さ','電熱線の長さ'],c:[{k:'V',t:'電圧（高さ）',min:1,max:6,step:1,v:3,u:'V'},{k:'R',t:'抵抗（細さ）',min:10,max:40,step:10,v:10,u:'Ω'}],draw(v){
 const I=v.V/v.R,h=30+v.V*20,y=196,t=y-h,x=54,r=216,w=240/v.R,n=Math.max(1,Math.round(I*40)),e=r+w/2-7;let s='';
 s+=sP([[e,y],[x,y],[x,t],[e,t]],'var(--ink)',19)+sL(r,t-9.5,r,y+9.5,'var(--ink)',w+5)+sP([[e,y],[x,y],[x,t],[e,t]],'var(--cyan)',14)+sL(r,t-7,r,y+7,'var(--cyan)',w)+sA(118,t,146,t,'var(--pn)',3)+sA(146,y,118,y,'var(--pn)',3);
 s+=sC(x,y-h/2,15,'var(--pink)','var(--ink)')+sT(x,y-h/2+5,'P',{c:'var(--on)'})+sA(x+24,y-h/2+13,x+24,y-h/2-13,'var(--pink)',3)+sT(96,y-h/2+5,'ポンプ＝電池',{a:'start',s:12});
 for(let i=0;i<n;i++)s+=sC(r+(w>9?(i%3-1)*w*.28:0),t+8+(h-14)*(i+.5)/n,w<8?2.4:3,'var(--pn)','var(--on)').replace('stroke-width="2.5"','stroke-width="1"');
 s+=sA(262,y-h/2,262,t,'var(--pink)',3)+sA(262,y-h/2,262,y,'var(--pink)',3)+sT(274,y-h/2+5,v.V+'V',{a:'start',s:16})+sT(170,226,`1秒に流れる量（電流） ${sciN(I)}A`,{s:14});
 return{svg:sciW(236,s),html:`電圧 ${v.V}V ÷ 抵抗 ${v.R}Ω ＝ 電流 **${sciN(I)}A**\n**高いほど、たくさん流れる**（電流は電圧に比例）。**細いほど、少ししか流れない**（電流は抵抗に反比例）。\n${v.R===10?'いま、いちばん太いくだ（10Ω）。':`10Ωのときの ${v.R/10}分の1 しか流れない。`}`};
}};
/* 電力・時間と、水100gの温度 */
SIM.dsWarm={t:'電力と、水の温まり方',s:'理',for:['SQ|物理/電流/変化','SQ|物理/電流/用語','SQ|物理/電流/単位','G|power'],kw:['上昇温度','熱量','電力量'],c:[{k:'P',t:'電力',min:6,max:18,step:6,v:12,u:'W'},{k:'m',t:'時間',min:0,max:10,step:1,v:5,u:'分'}],draw(v){
 const J=v.P*v.m*60,d=J/420,x=120,y=196,g=17,q=3,X=m=>x+m*g*1.1,Y=t=>y-t*5.4;let s='';
 s+=sR(16,86,70,96,'var(--pn)','var(--ink)',4)+sR(18,110,66,70,d>18?'var(--orange)':d>8?'var(--yellow)':'var(--cyan)')+sT(51,102,'水100g',{s:12})+sP([[30,150],[34,142],[42,158],[50,142],[58,158],[66,142],[70,150]],'var(--red)',3.5)+sT(51,202,v.P+'W');
 s+=sciAx(x,y,190,164,[0,2,4,6,8,10].map(m=>[m*g*1.1,m]),[0,10,20,30].map(t=>[t*5.4,t]))+sT(98,20,'上昇温度(℃)',{a:'start',s:12})+sT(330,226,'時間(分)',{a:'end',s:12});
 for(const p of [6,12,18])s+=sL(X(0),Y(0),X(10),Y(p*600/420),p===v.P?'var(--red)':'var(--tx2)',p===v.P?4:1.5,p===v.P?'':'4 4')+sT(X(10)+9,Y(p*600/420)+4,p+'W',{a:'start',s:12});
 s+=sC(X(v.m),Y(d),6,'var(--yellow)','var(--ink)');
 return{svg:sciW(232,s),html:`出る熱量 ＝ ${v.P}W × ${v.m*60}秒 ＝ **${J}J**\n水100gを1℃上げるのに 420J いるので、${J} ÷ 420 ＝ **${sciN(d,1)}℃** 上がる。\n上昇温度は、**電力にも、時間にも比例**する。（熱がにげないとき）`};
}};
/* 磁石の間の導線（⊙＝手前へ ⊗＝向こうへ） */
const dsWire=(x,y,o,k='var(--yellow)')=>sC(x,y,12,k,'var(--ink)')+(o?sC(x,y,3.5,'var(--on)'):sL(x-6,y-6,x+6,y+6,'var(--on)',2.5)+sL(x-6,y+6,x+6,y-6,'var(--on)',2.5));
const dsMags=(l,y=62)=>[[8,l],[276,l==='N'?'S':'N']].map(([x,t])=>sR(x,y,56,100,t==='N'?'var(--red)':'var(--cyan)','var(--ink)')+sT(x+28,y+57,t,{s:22,c:'var(--on)'})).join('');
SIM.dsFlem={t:'電流・磁界と、力の向き',s:'理',for:['SQ|物理/電流/関係','SQ|物理/電流/変化'],kw:['電流が受ける力','コイルが受ける力'],c:[{k:'e',t:'電流の向き',opt:['こちらへ','向こうへ'],v:0},{k:'m',t:'磁石',opt:['左がN極','右がN極'],v:0},{k:'i',t:'電流の大きさ',min:1,max:3,step:1,v:2,u:'A'}],draw(v){
 const o=!v.e,l=!v.m,up=o===l,d=l?1:-1,len=14+v.i*14,Y=112;let s=dsMags(l?'N':'S');
 for(const y of [72,92,132,152])s+=sA(l?72:268,y,l?268:72,y,'var(--green)',(y>Y)===up?4:1.5);
 s+=dsWire(170,Y,o)+sA(170,up?Y-14:Y+14,170,up?Y-14-len:Y+14+len,'var(--pink)',8)+sT(186,up?Y-len-4:Y+len+16,'力',{a:'start',s:17})+sT(170,24,'緑：磁石の磁界（N→S）')+sT(170,206,o?'●：電流は こちらへ来る':'×：電流は 向こうへ行く');
 return{svg:sciW(216,s),html:`導線は**${up?'上':'下'}**へおされる。\n電流だけ逆にすると、力も逆。磁石だけ逆にしても、力は逆。**両方なら、もとのまま**。\n電流が大きいほど、力も大きい（いま ${v.i}A）。\n緑の太い所は、2つの磁界が重なって強い。力は**強いほうから弱いほうへ**。`};
}};
/* モーター：コイルの断面を横から。磁界は右向き、⊙は上へ、⊗は下へ力を受ける */
SIM.dsMotor={t:'モーターが回るしくみ',s:'理',for:['SQ|物理/電流/関係','SQ|物理/電流/変化'],kw:['コイルが受ける力','磁界の中で電流'],c:[{k:'m',t:'整流子',opt:['なし','あり'],v:1},{k:'a',t:'コイルの角度',min:0,max:360,step:15,v:30,u:'°'}],draw(v){
 const X=170,Y=112,r=60,t=sciRad(v.a),c=Math.cos(t),n=Math.sin(t),fl=Math.abs(c)<1e-6,right=c>0,oA=v.m?right:true,p=[X+r*c,Y-r*n],q=[X-r*c,Y+r*n];let s=dsMags('N');
 for(const y of [72,112,152])s+=sA(72,y,268,y,'var(--green)',1.5);
 s+=sL(p[0],p[1],q[0],q[1],'var(--tx2)',8)+sC(X,Y,6,'var(--ink)');const f=(P,o)=>fl&&v.m?'':sA(P[0],P[1]+(o?-13:13),P[0],P[1]+(o?-44:44),'var(--pink)',6);
 s+=f(p,oA)+f(q,!oA)+(fl&&v.m?sC(p[0],p[1],12,'var(--orange)','var(--ink)')+sC(q[0],q[1],12,'var(--lime)','var(--ink)'):dsWire(p[0],p[1],oA,'var(--orange)')+dsWire(q[0],q[1],!oA,'var(--lime)'));
 const go=fl?0:(oA?1:-1)*(right?1:-1);s+=sT(X,20,go>0?'左回りに回す力':go<0?'右回り（逆）にもどす力':'回す力は0',{s:15})+sT(X,234,'●こちらへ ×向こうへ（だいだいの辺に注目）',{s:12});
 return{svg:sciW(242,s),html:fl?(v.m?'ここで**整流子が電流を切りかえる**。力は0だけど、いきおいで通りすぎる。':'コイルが**たて**になり、2つの力が一直線にならぶ。回す力は0。**ここから先は、もどされる**。'):v.m?`右がわの辺はいつも**上**へ、左がわはいつも**下**へ。だから、ずっと**同じ向き（左回り）**に回る。\n半回転ごとに、だいだいの辺の電流が ●→×→● と入れかわることに注目。`:go>0?'いまは左回り。だいだいの辺は、電流が ● のまま。**90°をこえると、どうなる？**':'だいだいの辺が左がわへ来ても、力は上向きのまま。だから**逆回り**になって、もどされる。回り続けられない！'};
}};
/* 電磁誘導：磁石の動き・極・速さと、検流計の針 */
SIM.dsInduc={t:'磁石で電流をつくる',s:'理',for:['SQ|物理/電流/用語','SQ|物理/電流/関係','SQ|物理/電流/変化'],kw:['電磁誘導','誘導電流','磁石の動','磁石を止めた'],c:[{k:'m',t:'磁石の動き',opt:['近づける','止める','遠ざける'],v:0},{k:'p',t:'コイル側の極',opt:['N極','S極'],v:0},{k:'q',t:'動かす速さ',min:1,max:3,step:1,v:2,u:''}],draw(v){
 const d=[1,0,-1][v.m]*(v.p?-1:1),z=sciRad(d*v.q*16),y=150,m=94;let s='';
 for(let i=0;i<3;i++)s+=`<ellipse cx="110" cy="${y+i*14}" rx="58" ry="14" fill="none" stroke="var(--tx2)" stroke-width="2"/>`;
 for(const a of [-40,-26,-12,12,26,40]){const t=Math.tan(sciRad(a));s+=sL(110,m,110+t*100,m+100,'var(--green)',2)}
 for(let i=0;i<3;i++)s+=`<path d="M52 ${y+i*14} A58 14 0 0 0 168 ${y+i*14}" fill="none" stroke="var(--orange)" stroke-width="5"/>`;
 s+=sR(94,m-56,32,28,v.p?'var(--red)':'var(--cyan)','var(--ink)')+sR(94,m-28,32,28,v.p?'var(--cyan)':'var(--red)','var(--ink)')+sT(110,m-37,v.p?'N':'S',{c:'var(--on)'})+sT(110,m-9,v.p?'S':'N',{c:'var(--on)'});
 if(v.m===0)s+=sA(66,68-v.q*12,66,68+v.q*6,'var(--pink)',4+v.q);else if(v.m===2)s+=sA(66,68+v.q*6,66,68-v.q*12,'var(--pink)',4+v.q);
 s+=sP([[168,150],[216,150]],'var(--orange)',3)+sP([[168,178],[200,178],[200,204],[262,204],[262,190]],'var(--orange)',3)+sC(258,142,48,'var(--pn)','var(--ink)')+sciArc(258,166,56,50,130,'var(--tx2)',2)+sT(222,136,'−')+sT(294,136,'＋')+sT(258,106,'0',{s:12})+sL(258,168,258+50*Math.sin(z),168-50*Math.cos(z),'var(--pink)',4)+sC(258,168,4,'var(--ink)')+sT(258,72,d?'針が'+(d>0?'＋':'−')+'へ':'針は0',{s:15});
 return{svg:sciW(214,s),html:v.m===1?'磁石が**止まっている**と、コイルを通る磁力線の数が変わらない。だから電流は**0**。\n磁石がすぐ近くにあっても、流れないよ。':`コイルを通る磁力線が${v.m?'**へっている**':'**ふえている**'}間だけ、電流が流れる。\n**動き**を逆にすると針も逆。**極**を逆にしても針は逆。\n**速く**動かすほど、電流は大きい。（針が＋・−のどちらへふれるかは、つなぎ方で変わる）`};
}};
/* 化学反応式の係数合わせ（O₂は1個にしておく） */
SIM.dsReact={t:'係数を合わせよう',s:'理',for:['SQ|化学/化学変化/反応式'],kw:['水素が燃えて','銅を空気中で','マグネシウムを燃焼'],c:[{k:'m',t:'反応',opt:['水ができる','銅の酸化','マグネシウム'],v:0},{k:'a',t:'左の係数',min:1,max:4,step:1,v:1,u:''},{k:'b',t:'右の係数',min:1,max:4,step:1,v:1,u:''}],draw(v){
 const M=[['H₂','H₂O','H',2],['Cu','CuO','Cu',1],['Mg','MgO','Mg',1]][v.m],k=v.m===0?'var(--pn)':v.m===1?'var(--orange)':'var(--lime)',O=(x,y)=>sC(x,y,12,'var(--red)','var(--ink)')+sT(x,y+4,'O',{s:12,c:'var(--on)'}),X=(x,y,r)=>sC(x,y,r,k,'var(--ink)')+sT(x,y+4,M[2],{s:12,c:v.m?'var(--on)':'var(--ink)'});let s='';
 for(let i=0;i<v.a;i++){const y=52+i*28;s+=v.m?X(46,y,12.5):X(37,y,9.5)+X(56,y,9.5)}
 s+=sT(84,98,'＋',{s:16})+O(112,94)+O(136,94)+sA(160,94,188,94,'var(--ink)',4);
 for(let i=0;i<v.b;i++){const x=226+(i%2)*66,y=70+Math.floor(i/2)*48;s+=v.m?X(x-12,y,12.5)+O(x+13,y):X(x-15,y+9,9.5)+X(x+15,y+9,9.5)+O(x,y)}
 const n=x=>x>1?x:'',l=v.a*M[3],r=v.b*M[3],ok=l===r,oo=v.b===2;
 s+=sT(170,22,`${n(v.a)}${M[0]} ＋ O₂ → ${n(v.b)}${M[1]}`,{s:18});
 [[M[2],l,r],['O',2,v.b]].forEach(([t,p,q],i)=>{const y=188+i*28;s+=sR(30,y-19,280,25,p===q?'var(--lime)':'var(--yellow)','var(--ink)',6)+sT(170,y,t,{s:15,c:'var(--on)'})+sT(96,y,'左 '+p+'個',{c:'var(--on)'})+sT(240,y,'右 '+q+'個',{c:'var(--on)'})});
 return{svg:sciW(230,s),html:ok&&oo?`**ぴったり！** 左右の原子の数がそろった。\n式は **${n(v.a)}${M[0]}＋O₂→${n(v.b)}${M[1]}**`:!oo?`Oは左に2個、右に${v.b}個。**右の${M[1]}の数**を変えて、Oをそろえよう。`:`Oは合った！ つぎは${M[2]}。左に${l}個、右に${r}個。**左の${M[0]}の数**を変えよう。`};
}};
/* 電子のやりとり：ダニエル電池と、塩化銅の電気分解（反応を1回ずつ進める） */
SIM.dsCell={t:'電子のやりとりを見る',s:'理',for:['SQ|化学/イオン/物質','SQ|化学/イオン/電池・電極'],kw:['ダニエル','塩化銅水溶液を電気分解'],c:[{k:'m',t:'しくみ',opt:['ダニエル電池','塩化銅の電気分解'],v:0},{k:'n',t:'反応の回数',min:0,max:4,step:1,v:1,u:'回'}],draw(v){
 const n=v.n,I='var(--ink)',io=(x,y,t,c)=>sC(x,y,14,c,'var(--on)').replace('stroke-width="2.5"','stroke-width="1.5"')+sT(x,y+4,t,{s:12,c:'var(--on)'}),el=(x,y)=>sC(x,y,6,'var(--cyan)','var(--on)').replace('stroke-width="2.5"','stroke-width="1.5"')+sL(x-3,y,x+3,y,'var(--on)',2);let s='';
 s+=`<rect x="24" y="92" width="292" height="112" fill="var(--cyan)" opacity=".25"/>`+sP([[24,80],[24,204],[316,204],[316,80]],I,3)+sP([[60,64],[60,32],[280,32],[280,64]],I,3);
 if(!v.m){
  s+=sL(170,84,170,202,I,3,'5 4')+sR(60-(12-n*2),62,24-n*4,126,'var(--tx2)',I)+sR(268,62,24+n*2,126,'var(--orange)',I)+sC(170,32,13,n?'var(--yellow)':'var(--pn)',I)+sT(28,22,'−極',{a:'start'})+sT(312,22,'＋極',{a:'end'});
  for(let i=0;i<4+n;i++)s+=io(90+(i%3)*29,114+Math.floor(i/3)*30,'Zn²⁺','var(--green)');for(let i=0;i<4-n;i++)s+=io(202+(i%2)*38,112+Math.floor(i/2)*28,'Cu²⁺','var(--orange)');
  if(n)s+=[86,112,204,230].map(x=>el(x,32)).join('')+sA(100,52,140,52,'var(--cyan)',4)+sT(120,72,'電子',{s:12});s+=sT(60,222,'亜鉛')+sT(280,222,'銅')+sT(170,222,`導線を通った電子 ${n*2}個`,{s:12});
  return{svg:sciW(230,s),html:!n?'スイッチを入れる前。左にZn²⁺が4個、右にCu²⁺が4個ある。\n「反応の回数」をふやすと、**どちらがふえて、どちらがへる？**':`亜鉛：Zn→Zn²⁺＋2e⁻ が${n}回。Zn²⁺は**${4+n}個**にふえ、板は**細く**なる。\n銅：Cu²⁺＋2e⁻→Cu が${n}回。Cu²⁺は**${4-n}個**にへり、板は**太く**なる。\n電子は、**亜鉛板（−極）→導線→銅板（＋極）**。\n（SO₄²⁻は図では省いた）`};
 }
 s+=sR(50,62,20,126,'var(--tx2)',I)+sR(270,62,20,126,'var(--tx2)',I)+sR(146,16,48,32,'var(--yellow)',I)+sT(170,37,'電源',{c:'var(--on)'})+sT(134,24,'−',{s:16})+sT(206,24,'＋',{s:16})+[84,110,230,256].map(x=>el(x,32)).join('')+(n?sA(122,52,86,52,'var(--cyan)',4)+sT(104,72,'電子',{s:12})+sA(254,52,218,52,'var(--cyan)',4)+sT(236,72,'電子',{s:12}):'');
 for(let i=0;i<n*2;i++)s+=sC(76+(Math.floor(i/4)*11),180-(i%4)*14,6,'var(--orange)',I);
 for(let i=0;i<4-n;i++)s+=io(122+(i%2)*34,112+Math.floor(i/2)*32,'Cu²⁺','var(--orange)');for(let i=0;i<8-2*n;i++)s+=io(192+(i%2)*32,108+Math.floor(i/2)*28,'Cl⁻','var(--lime)');
 for(let i=0;i<n;i++)s+=sC(298,170-i*24,6,'var(--pn)',I)+sC(298,159-i*24,6,'var(--pn)',I);
 s+=sT(60,222,'陰極')+sT(280,222,'陽極')+sT(170,222,'銅がつく・塩素が出る',{s:12});
 return{svg:sciW(230,s),html:!n?'電源を入れる前。Cu²⁺が4個、Cl⁻が8個ある（塩化銅は CuCl₂ だから、数は1：2）。\n「反応の回数」をふやしてみよう。':`陰極（−）：Cu²⁺＋2e⁻→Cu。Cu²⁺は**${4-n}個**にへり、**銅**がつく。\n陽極（＋）：2Cl⁻→Cl₂＋2e⁻。Cl⁻は**${8-2*n}個**にへり、**塩素の分子が${n}個**できる。\nCu²⁺が1個へるごとに、Cl⁻は**2個**へる。電子の数（2個）を合わせるため。`};
}};
/* 雲のでき方：地上28℃の空気を持ち上げる（100mで1℃、露点からは0.5℃。めやす） */
SIM.dsCloud={t:'上がる空気と、雲',s:'理',for:['SQ|地学/天気/用語','SQ|地学/天気/変化'],kw:['空気が上昇して','露点よりも'],c:[{k:'h',t:'高さ',min:0,max:3000,step:100,v:0,u:'m'},{k:'a',t:'空気1m³の水蒸気',min:10,max:22,step:2,v:16,u:'g'}],draw(v){
 const f=t=>217*6.1078*10**(7.5*t/(t+237.3))/(t+273.15);let td=-20;while(f(td)<v.a)td+=.05;td=Math.round(td);const hb=(28-td)*100,cl=v.h>=hb,T=cl?td-(v.h-hb)/200:28-v.h/100,sat=cl&&v.h===hb?v.a:f(T),Y=h=>192-h*.05,x=112,y=Y(v.h),r=15+v.h/300;let s='';
 for(const h of [0,1000,2000,3000])s+=sL(44,Y(h),196,Y(h),'var(--tx2)',.8)+sT(38,Y(h)+4,h,{s:12,a:'end'});
 s+=sL(8,206,200,206,'var(--ink)',4)+sL(44,Y(hb),196,Y(hb),'var(--pink)',2.5,'6 4')+sT(48,Y(hb)+([0,1000,2000,3000].some(q=>Y(q)>Y(hb)-17&&Y(q)<Y(hb)-1)?15:-5),'露点',{a:'start',s:12})+sT(8,20,'高さ(m)',{a:'start',s:12});
 if(cl)s+=[[-14,4,12],[0,-4,15],[14,4,12],[0,6,12]].map(([a,b,q])=>sC(x+a*r/20,y+b*r/20,q*r/18,'var(--pn)','var(--ink)')).join('')+[[-14,4,12],[0,-4,15],[14,4,12],[0,6,12]].map(([a,b,q])=>sC(x+a*r/20,y+b*r/20,q*r/18-1.5,'var(--pn)')).join('');else s+=sC(x,y,r,'var(--yellow)','var(--ink)');
 s+=sT(x,y+4,fx1(T)+'℃',{s:12,c:cl?'var(--ink)':'var(--on)'});
 const bx=262,by=192,k=5,ws=Math.min(v.a,sat);s+=sR(bx-24,by-ws*k,48,ws*k,'var(--cyan)')+sP([[bx-24,by-sat*k],[bx-24,by],[bx+24,by],[bx+24,by-sat*k]],'var(--ink)',3.5)+sT(bx,by+18,'コップと水蒸気',{s:12})+(v.a-sat>.4?sR(bx+30,by-(v.a-sat)*k,14,(v.a-sat)*k,'var(--orange)','var(--ink)'):'')+sT(bx,by-sat*k-10,cl?'満タン（100%）':'湿度 '+Math.round(v.a/sat*100)+'%',{s:13});
 return{svg:sciW(218,s),html:`高さ${v.h}m、温度は約${fx1(T)}℃。\n`+(cl?`露点（約${td}℃）まで冷えたので、**雲**ができた。だいだい＝水滴になった分（約${fx1(Math.max(0,v.a-sat))}g）。`:`まだ露点（約${td}℃）より高い。水蒸気は見えない。`)+`\nこの空気は、約**${hb}m**で雲ができはじめる。水蒸気が**多いほど、低い所**で雲になる。\n（100m上がるごとに1℃、雲の中では0.5℃下がるとした めやす）`};
}};
/* 前線が町を通りすぎる（断面。右が東） */
SIM.dsFront={t:'前線が町を通る1日',s:'理',for:['SQ|地学/天気/変化','SQ|地学/天気/用語'],kw:['寒冷前線が通過','温暖前線が通過','寒冷前線にともな','温暖前線にともな'],c:[{k:'t',t:'時間',min:0,max:22,step:1,v:4,u:'時間後'}],draw(v){
 const xc=-190+v.t*19,xw=xc+165,G=176,yw=x=>Math.max(58,G-(x-xw)*.42),yc=x=>Math.max(58,G-Math.max(0,xc-x)**.8*2.6),X=170;let s='';
 s+=`<rect x="4" y="40" width="332" height="136" fill="var(--orange)" opacity=".35"/>`;
 const rg=(a,b,f)=>{if(b-a<2)return'';const p=[];for(let i=0;i<=24;i++){const x=a+(b-a)*i/24;p.push([x,f(x)])}const q=[...p,[b,G],[a,G]].map(z=>fx0(z[0])+','+fx0(z[1])).join(' ');return`<polygon points="${q}" fill="var(--pn)"/><polygon points="${q}" fill="var(--cyan)" opacity=".55"/>`+sP(p,'var(--ink)',2.5)};
 s+=rg(Math.max(4,xw),336,yw)+rg(4,Math.min(336,xc),yc);
 const cl=(x,y,k)=>x<24||x>316?'':[[-14,3,11],[0,-3,15],[15,3,11]].map(([a,b,r])=>sC(x+a*k,y+b*k,(r+1.8)*k,'var(--ink)')).join('')+[[-14,3,11],[0,-3,15],[15,3,11],[0,5,10]].map(([a,b,r])=>sC(x+a*k,y+b*k,r*k,'var(--pn)')).join(''),rn=(x,y,l,w)=>x<8||x>334?'':sL(x,y,x-4,y+l,'var(--ink)',w);
 for(let i=0;i<7;i++)s+=rn(xw+58+i*16,yw(xw+58+i*16)+8,14,2);for(let i=0;i<4;i++)s+=cl(xw+44+i*36,yw(xw+44+i*36)-8,.85);for(const i of [192,236])s+=cl(xw+i,yw(xw+i)-8,.6);
 if(xc>30&&xc<326)for(let i=0;i<4;i++)s+=rn(xc-20+i*11,132,38,3);s+=cl(xc,116,1.2)+cl(xc-4,82,1.35)+cl(xc+4,54,1);
 s+=sL(4,G,336,G,'var(--ink)',4)+sL(X,40,X,G,'var(--pink)',1.5,'4 4')+sC(X,G,8,'var(--pink)','var(--ink)')+sT(X,G+24,'町',{s:14})+sT(20,G+24,'西')+sT(320,G+24,'東');
 const w=X-xw,c=X-xc,st=w>150?0:w>0?1:c>12?2:c>-26?3:4,D=[['くもり','約11℃','東寄り'],['弱い雨','約12℃','東寄り'],['晴れ・くもり','約19℃','南寄り'],['強い雨・かみなり','急に下がる','北寄りへ'],['晴れてくる','約9℃','北寄り']][st];
 s+=sT(8,22,`天気 ${D[0]}　気温 ${D[1]}　風 ${D[2]}`,{a:'start',s:12});
 return{svg:sciW(210,s),html:['温暖前線が、西から近づいている。空の高い所から雲が出はじめる。','**温暖前線の手前**。町の上には、うすく広い**乱層雲**。弱い雨が長くふる。','**温暖前線が通りすぎた**。町は暖気の中。気温が上がり、風は南寄り。','**寒冷前線が通過中**。**積乱雲**で、強い雨が短い時間ふる。','**寒冷前線が通りすぎた**。町は寒気の中。気温が下がり、風は北寄り。'][st]+'\n水色＝寒気（重い）、だいだい＝暖気（軽い）。どちらの前線でも、**上にのるのは暖気**。\n（気温と時間は、わかりやすくした例）'};
}};
/* 地球の自転：左は北極の上から、右は地上で南を向いて見た空（春分・秋分のころ） */
SIM.dsEarth={t:'自転と、太陽の動き',s:'理',for:['SQ|地学/天体/用語','SQ|地学/天体/数値','SQ|地学/天体/動き'],kw:['日周運動','1日1回転','地球の自転の向き','真南'],c:[{k:'t',t:'時刻',min:0,max:23,step:1,v:12,u:'時'}],draw(v){
 const f=(v.t-12)*15,a=sciRad(f),x=88,y=116,r=44,I='var(--ink)',q=(d,g=f)=>[x+d*Math.cos(sciRad(g)),y-d*Math.sin(sciRad(g))];let s='';
 s+=sC(x,y,r,'var(--on)')+`<path d="M${x} ${y-r} A${r} ${r} 0 0 1 ${x} ${y+r} Z" fill="var(--cyan)"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${I}" stroke-width="2"/>`+sC(x,y,3.5,'var(--pink)');
 for(const Y of [52,94,138,180])s+=sA(196,Y,168,Y,'var(--orange)',4);s+=sT(180,30,'太陽の光',{s:12});
 const p=q(r),h=q(r+18);s+=sL(p[0],p[1],h[0],h[1],'var(--pink)',5)+sC(h[0],h[1],6,'var(--pink)',I)+sciArc(x,y,20,20,120,'var(--green)',3)+sA(x+20*Math.cos(sciRad(112)),y-20*Math.sin(sciRad(112)),x+20*Math.cos(sciRad(150)),y-20*Math.sin(sciRad(150)),'var(--green)',3);
 s+=sT(x,18,'宇宙から見た図',{s:12})+sT(272,18,'地上で 南を見る',{s:12});
 const X=272,G=160,W=52,H=84,up=Math.cos(a)>=-1e-9;s+=sR(208,30,128,G-30,up?'var(--pn)':'var(--on)',I)+sP(Array.from({length:25},(_,i)=>{const b=sciRad(-90+i*7.5);return[X+W*Math.sin(b),G-H*Math.cos(b)]}),'var(--tx2)',1.5,'3 4');
 if(up)s+=sC(X+W*Math.sin(a),G-H*Math.cos(a),10,'var(--yellow)',I);else for(const [i,j] of [[222,52],[252,84],[290,46],[318,90],[240,126],[304,128]])s+=sC(i,j,2.5,'var(--yellow)');
 s+=sR(208,G,128,22,'var(--lime)',I)+sT(222,G+16,'東',{c:'var(--on)'})+sT(272,G+16,'南',{c:'var(--on)'})+sT(322,G+16,'西',{c:'var(--on)'})+sT(170,210,v.t+'時',{s:16});
 const N=v.t===12?'正午。太陽は**真南**で、いちばん高い（南中）。':v.t===6?'明け方。地球が太陽のほうへ回っていく。太陽は**東**から出る。':v.t===18?'夕方。太陽は**西**にしずむ。':v.t===0?'真夜中。太陽は、地球の反対がわ。':v.t>6&&v.t<12?`午前。太陽は南より**東がわ**。あと${12-v.t}時間で南中。`:v.t>12&&v.t<18?`午後。南中から${v.t-12}時間。太陽は**西へ${f}°**動いて見える。`:'夜。人は、太陽の光が当たらない側にいる。';
 return{svg:sciW(220,s),html:N+`\n地球は**西から東へ**（反時計まわりに）回る。だから太陽は**東から西へ**動いて見える。\n1時間に 360°÷24＝**15°**。（太陽の道は、春分・秋分のころ）`};
}};
/* 金星の見え方：太陽(118,92)・地球(118,206)。a＝太陽の向こう側から反時計まわり */
SIM.dsVenus={t:'金星の位置と、見える形',s:'理',for:['SQ|地学/天体/用語','SQ|地学/天体/天体名'],kw:['金星'],c:[{k:'a',t:'金星の位置（反時計まわり）',min:0,max:345,step:15,v:105,u:'°'}],draw(v){
 const I='var(--ink)',S=[118,92],E=[118,206],r=114*.723,a=sciRad(v.a),V=[S[0]-r*Math.sin(a),S[1]-r*Math.cos(a)],d=Math.hypot(V[0]-E[0],V[1]-E[1]),el=Math.acos(Math.min(1,(E[1]-V[1])/d))*180/Math.PI,cs=((S[0]-V[0])*(E[0]-V[0])+(S[1]-V[1])*(E[1]-V[1]))/(r*d),eve=v.a>0&&v.a<180,R=1250/d;let s='';
 s+=`<circle cx="${S[0]}" cy="${S[1]}" r="${fx0(r)}" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 4"/>`+sL(E[0],E[1],V[0],V[1],'var(--pink)',2,'5 4')+sL(E[0],E[1],S[0],S[1],'var(--orange)',1.5,'3 4')+sC(S[0],S[1],14,'var(--yellow)',I)+sT(S[0],S[1]+4,'太陽',{s:12,c:'var(--on)'})+sC(E[0],E[1],10,'var(--cyan)',I)+sT(E[0]+16,E[1]+6,'地球',{a:'start',s:12});
 /* 太陽に向いた半分が光る */
 const w=Math.atan2(S[1]-V[1],S[0]-V[0]),g=9,p=[V[0]+g*Math.sin(w),V[1]-g*Math.cos(w)],q=[V[0]-g*Math.sin(w),V[1]+g*Math.cos(w)];s+=sC(V[0],V[1],g,'var(--on)')+`<path d="M${fx0(p[0])} ${fx0(p[1])} A${g} ${g} 0 0 1 ${fx0(q[0])} ${fx0(q[1])} Z" fill="var(--yellow)"/><circle cx="${fx0(V[0])}" cy="${fx0(V[1])}" r="${g}" fill="none" stroke="${I}" stroke-width="2"/>`;
 const x=274,y=104,rr=fx0(R),rx=fx0(Math.abs(cs)*R),rt=eve,out=rt?1:0,back=(rt?cs>0:cs<0)?1:0;
 s+=sT(x,28,'地球から見た形',{s:13})+(v.a===180?sC(x,y,rr,'var(--on)',I):v.a===0?sC(x,y,rr,'var(--yellow)',I):sC(x,y,rr,'var(--on)')+`<path d="M${x} ${fx0(y-rr)} A${rr} ${rr} 0 0 ${out} ${x} ${fx0(y+rr)} A${rx} ${rr} 0 0 ${back} ${x} ${fx0(y-rr)} Z" fill="var(--yellow)"/><circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${I}" stroke-width="2"/>`);
 const near=el<9;s+=sT(x,176,near?'見えない':eve?'夕方・西の空':'明け方・東の空',{s:14})+sT(x,198,near?'（太陽と同じ向き）':'太陽から 約'+Math.round(el)+'°',{s:12});
 return{svg:sciW(226,s),html:near?(v.a<60||v.a>300?'太陽の**向こうがわ**。まぶしい太陽と同じ向きなので、見えない。':'地球と太陽の**間**。暗い側がこちらを向くので、見えない。'):`${eve?'太陽より**左（東）**にある → 太陽のあとからしずむ。**よいの明星**。光るのは右がわ。':'太陽より**右（西）**にある → 太陽より先にのぼる。**明けの明星**。光るのは左がわ。'}\n${d>120?'遠いので、**小さくて丸に近い**。':d>70?'半月のような形。':'近いので、**大きくて細い**。'}`+'\n地球より内がわを回るから、太陽から**約47°より はなれない**。真夜中には見えない。'};
}};
