/* ===== 動かせる図（SIM）。画面に触れない部分：つまみの値 v → { svg, html } を返すだけの関数 =====
   SIM.id={t:題, s:教科, c:[つまみ], draw(v)}。つまみ：{k:'a',t:'名前',min,max,step,v:はじめの値,u:単位} か、えらぶ {k:'m',t:'名前',opt:['直列','並列'],v:0}（vは番号）
   draw の svg は viewBox="0 0 340 …"、色は var(--…) だけ。html は、いま図で何が起きているかの説明（つまみで変わる文と数字） */
const SIM={};
const fx1=n=>String(Math.round(n*10)/10).replace('-','−');
const fx2=n=>String(Math.round(n*100)/100).replace('-','−');
const sT=(x,y,t,o={})=>`<text x="${fx0(x)}" y="${fx0(y)}" font-size="${o.s||13}" text-anchor="${o.a||'middle'}" fill="${o.c||'var(--ink)'}">${t}</text>`;
const fx0=n=>Math.round(n*10)/10;
const sL=(x1,y1,x2,y2,c='var(--ink)',w=2.5,d='')=>`<line x1="${fx0(x1)}" y1="${fx0(y1)}" x2="${fx0(x2)}" y2="${fx0(y2)}" stroke="${c}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}/>`;
const sC=(x,y,r,c='var(--ink)',st='')=>`<circle cx="${fx0(x)}" cy="${fx0(y)}" r="${fx0(r)}" fill="${c}"${st?` stroke="${st}" stroke-width="2.5"`:''}/>`;
const sR=(x,y,w,h,c,st='',r=0)=>`<rect x="${fx0(x)}" y="${fx0(y)}" width="${fx0(Math.max(0,w))}" height="${fx0(Math.max(0,h))}" rx="${r}" fill="${c}"${st?` stroke="${st}" stroke-width="2.5"`:''}/>`;
/* 矢印（先に三角） */
const sA=(x1,y1,x2,y2,c='var(--ink)',w=3.5,d='')=>{const L=Math.hypot(x2-x1,y2-y1);if(L<3)return'';const u=(x2-x1)/L,v=(y2-y1)/L,h=Math.min(10,L*.6),bx=x2-u*h,by=y2-v*h;
 return sL(x1,y1,bx,by,c,w,d)+`<polygon points="${fx0(x2)},${fx0(y2)} ${fx0(bx-v*h*.55)},${fx0(by+u*h*.55)} ${fx0(bx+v*h*.55)},${fx0(by-u*h*.55)}" fill="${c}"/>`};
const sP=(pts,c='var(--pink)',w=4,d='')=>`<polyline points="${pts.map(p=>fx0(p[0])+','+fx0(p[1])).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${d?` stroke-dasharray="${d}"`:''}/>`;
const sW=(h,s)=>`<svg viewBox="0 0 340 ${h}">${s}</svg>`;
const simInit=(id,v)=>{const o={};SIM[id].c.forEach(c=>o[c.k]=v&&v[c.k]!==undefined?v[c.k]:c.v);return o};

/* 凸レンズ：物体の位置を動かすと、像の位置・大きさ・向きがどう変わるか */
SIM.lens={t:'凸レンズと像',s:'理',for:['SQ|物理/光と音'],kw:['凸レンズ','焦点','実像','虚像','像'],c:[{k:'a',t:'物体とレンズの距離',min:5,max:35,step:1,v:30,u:'cm'}],draw(v){
 const f=10,a=v.a,k=4.4,X=172,Y=112,h=7,px=c=>X+c*k,ho=h*4.4,b=a===f?Infinity:a*f/(a-f),real=a>f,N1=n=>(Math.abs(n*10-Math.round(n*10))>1e-9?'約':'')+fx1(n);let s='';
 s+=sL(6,Y,334,Y,'var(--tx2)',1.5);
 s+=`<ellipse cx="${X}" cy="${Y}" rx="9" ry="78" fill="var(--cyan)" opacity=".45" stroke="var(--ink)" stroke-width="2"/>`;
 for(const [d,n] of [[-20,'2F'],[-10,'F'],[10,'F'],[20,'2F']])s+=sC(px(d),Y,3.2)+(d<0?sT(px(d),Y+18,n,{s:12}):sT(px(d)+13,Y-7,n,{s:12}));
 const ox=px(-a),oy=Y-ho;
 if(a!==f){const m=b/a,ix=px(b),iy=Y+ho*m,ext=(x0,y0,x1,y1,xe)=>y0+(y1-y0)*(xe-x0)/(x1-x0);
  /* ①軸に平行→焦点 ②中心を直進 */
  const y1e=ext(X,oy,px(f),Y,340),y2e=ext(ox,oy,X,Y,340);
  s+=sP([[ox,oy],[X,oy],[340,y1e]],'var(--orange)',2.5)+sP([[ox,oy],[X,Y],[340,y2e]],'var(--green)',2.5);
  if(!real)s+=sP([[X,oy],[ix,iy]],'var(--orange)',2,'5 4')+sP([[ox,oy],[ix,iy]],'var(--green)',2,'5 4');
  if(real&&ix<332||!real&&ix>4)s+=sA(ix,Y,ix,iy,real?'var(--pink)':'var(--purple)',5)+sT(!real&&iy<22?ix-24:Math.min(306,Math.max(34,ix)),real?Math.min(222,iy+15):iy<22?iy+12:iy-7,real?'実像':'虚像',{s:13});
  else s+=real?sT(334,20,'実像は、図の右の外',{a:'end'}):sT(6,216,'虚像は、図の左の外',{a:'start'});
 }else s+=sP([[ox,oy],[X,oy],[340,oy+(Y-oy)*(340-X)/(px(f)-X)]],'var(--orange)',2.5)+sP([[ox,oy],[X,Y],[340,Y+(Y-oy)*(340-X)/(X-ox)]],'var(--green)',2.5);
 s+=sA(ox,Y,ox,oy,'var(--ink)',5)+sT(Math.max(22,ox),oy-7,'物体');
 const T=a>20?['2Fより外','**上下左右が逆の実像**。物体より**小さい**。像は F と 2F の間。','カメラ・目']:a===20?['ちょうど2F','**上下左右が逆の実像**。物体と**同じ大きさ**。像も 2F の位置。','コピー機（同じ大きさ）']:a>f?['F と 2F の間','**上下左右が逆の実像**。物体より**大きい**。像は 2F より外。','プロジェクター']:a===f?['ちょうどF','光が平行に進むので、**像はできない**。','サーチライト']:['Fより内側','スクリーンにうつらない**虚像**。同じ向きで、物体より**大きい**。','虫めがね'];
 return{svg:sW(228,s.replaceAll('var(--ink)','var(--tx)')),html:`物体は **${T[0]}**（レンズから${a}cm。焦点距離は10cm）\n${T[1]}${a===f?'':`\n像までの距離：${N1(Math.abs(b))}cm、大きさ：物体の${N1(Math.abs(b/a))}倍`}\n使われているもの：${T[2]}`};
}};

/* 世界の時間軸：えらんだ年に、日本と世界で何が起きていたか。データは 89-world.js（WORLD_ERA・WORLD_EV） */
const WR=['日本','中国','朝鮮','欧州','米州'];
const yTxt=y=>y<0?'紀元前'+(-y)+'年':y+'年';
SIM.world={t:'世界の時間軸',s:'社',for:[],kw:[],c:[{k:'y',t:'年',min:-300,max:2020,step:1,v:1600,show:y=>yTxt(y)}],draw(v){
 const y0=v.y,span=y0>=1840?60:y0>=1500?120:250,a=y0-span,b=y0+span,x=y=>52+(y-a)/(b-a)*284,C=['var(--pink)','var(--yellow)','var(--lime)','var(--cyan)','var(--orange)'];let s='';
 WR.forEach((r,i)=>{const t=16+i*32;s+=sT(4,t+18,r,{a:'start',s:13,c:'var(--tx)'});
  (WORLD_ERA[r]||[]).filter(e=>e[1]>a&&e[0]<b).forEach((e,j)=>{const x1=x(Math.max(a,e[0])),x2=x(Math.min(b,e[1])),w=x2-x1,fs=Math.min(13,(w-4)/e[2].length);s+=`<rect x="${fx0(x1)}" y="${t}" width="${fx0(w)}" height="26" fill="${C[i]}" opacity="${(WORLD_ERA[r].indexOf(e)%2)?.7:.95}" stroke="var(--ink)" stroke-width="1.5"/>`;if(fs>=12)s+=sT((x1+x2)/2,t+18,e[2],{s:fx0(fs),c:'var(--on)'})})});
 const st=span>=250?100:span>=120?50:20;for(let y=Math.ceil(a/st)*st;y<=b;y+=st)if(y&&y<=2026&&Math.abs(x(y)-x(y0))>(y0<0?56:36))s+=sL(x(y),178,x(y),184,'var(--tx2)',2)+sT(Math.min(320,Math.max(66,x(y))),197,y<0?'前'+(-y):y,{s:12,c:'var(--tx2)'});
 s+=sL(x(y0),8,x(y0),184,'var(--red)',3)+sT(x(y0),199,yTxt(y0),{s:14,c:'var(--tx)'});
 const near=WORLD_EV.filter(e=>e[0]>=y0-span*.6&&e[0]<=y0+span*.6).sort((p,q)=>Math.abs(p[0]-y0)-Math.abs(q[0]-y0)),pick=[];
 for(const jp of [true,false]){let n=0;for(const e of near)if((e[1]==='日本')===jp&&n<(jp?3:5)){pick.push(e);n++}}
 pick.sort((p,q)=>p[0]-q[0]);
 const eras=WR.map(r=>{const e=(WORLD_ERA[r]||[]).filter(e=>e[0]<=y0&&y0<e[1])[0];return e?r+'：'+(r==='日本'?'**'+e[2]+'**':e[2]):''}).filter(Boolean).join('／');
 return{svg:sW(206,s),html:eras+'\n**そのころ、日本と世界では**\n'+(pick.length?pick.map(e=>`${yTxt(e[0])}【${e[1]}】${e[1]==='日本'?'**'+e[2]+'**':e[2]}`).join('\n'):'（この前後の大きなできごとは、データにありません）')};
}};
/* 歴史の問題に合う年（問題・答え・解説に出てくる年。なければ WORLD_KW の言葉から。それもなければ時代のまん中） */
const ERA_MID={'古代':700,'中世':1300,'近世':1700,'近代':1900,'現代':1960,'世界史':1780};
function worldYear(it){
 if(!it||!(it.bank==='OT'||it.bank==='OQ'&&String(it.tag).startsWith('歴史/')))return null;
 for(const t of [it.a,it.q,it.exp,(it.seq||[]).join(' ')]){const m=String(t||'').match(/(紀元前)?(\d{2,4})年(?!間|以上|以内|ほど|後|前|ごと|分)/);if(m){const y=(m[1]?-1:1)*+m[2];if(y>=-300&&y<=2020&&(y>=57||y<0))return y}}
 if(it.bank==='OQ')for(const [y,w] of WORLD_KW)if(new RegExp(w).test(it.a+'|'+it.q))return y||null;
 const k=String(it.tag).split('/');return ERA_MID[k[1]||k[0]]||null;
}

/* この問題（またはカード n）に合う、動かせる図を max 個まで：for（教材|タグ）が合い、kw が問題・答え・解説・カードの題かポイントに出てくるもの。
   q:1 の図は、問題の文に言葉があるときだけ。at(it) のある図は、問題に合うはじめの値を返す（null なら出さない） */
function simsFor(it,n,max=2){
 const own=new Set((n.fig||[]).filter(f=>f.k==='sim').map(f=>f.id));
 const keys=it?[noteKey(it)]:n.for,tx=it?noteQ(it)+' '+noteAns(it)+' '+(it.exp||''):'',tn=n.t+' '+n.point+' '+(n.kw||[]).join(' '),out=[];
 for(const id in SIM){const m=SIM[id];if(own.has(id)||!m.for.some(f=>keys.some(k=>noteHit(f,k)||(!it&&noteHit(k,f)))))continue;
  const v=it&&m.at?m.at(it):undefined;if(v===null)continue;
  let s=v?20:0;for(const k of m.kw){if(tx.includes(k))s+=k.length*2;if(tn.includes(k))s+=k.length}
  if(!s||(it&&m.q&&!m.at&&!m.kw.some(k=>tx.includes(k))))continue;
  out.push({id,v,s})}
 return out.sort((a,b)=>b.s-a.s).slice(0,max);
}
