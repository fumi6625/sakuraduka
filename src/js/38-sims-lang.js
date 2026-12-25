/* ===== じっくり講座（英語・国語・日銀）で使う、動かせる図。for:[] なので、問題の解説には自動では出ない（88-deep-lang.js の中からだけ開く） ===== */
/* 言葉の箱を横に1列ならべる：L=[[言葉, 色, …]] → {s:図, p:[{x,w,c}]} */
const SL_C={S:'var(--cyan)',V:'var(--yellow)',O:'var(--lime)',P:'var(--orange)',T:'var(--purple)',N:'var(--pink)'};
const slWid=(t,s)=>[...t].reduce((a,c)=>a+(/[\x20-\x7e]/.test(c)?.58:1),0)*s;
const slRow=(L,y,o={})=>{const s=o.s||13,h=o.h||28,g=o.g||4,W=L.map(q=>slWid(q[0],s)+(o.p||11)),T=W.reduce((a,b)=>a+b,0)+g*(L.length-1);let x=o.x!==undefined?o.x:170-T/2,z='';
 const p=L.map((q,i)=>{const b={x,w:W[i],c:x+W[i]/2,y,h};z+=q[2]?`<rect x="${fx0(x)}" y="${y}" width="${fx0(W[i])}" height="${h}" rx="5" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 3"/>`+shT(b.c,y+h/2+s*.36,q[0],{s,c:'var(--tx2)'}):sR(x,y,W[i],h,SL_C[q[1]]||'var(--pn)','var(--ink)',5)+shT(b.c,y+h/2+s*.36,q[0],{s,c:SL_C[q[1]]?'var(--on)':'var(--tx)'});x+=W[i]+g;return b});return{s:z,p}};
/* 弓なりの矢印：(x1,y)から(x2,y)へ。h>0で上、h<0で下をまわる */
const slArc=(x1,x2,y,h,c='var(--pink)',w=3.5)=>{const mx=(x1+x2)/2,my=y-h*2,L=Math.hypot(x2-mx,y-my),u=(x2-mx)/L,v=(y-my)/L,bx=x2-u*9,by=y-v*9;return `<path d="M${fx0(x1)} ${fx0(y)} Q${fx0(mx)} ${fx0(my)} ${fx0(bx)} ${fx0(by)}" fill="none" stroke="${c}" stroke-width="${w}"/><polygon points="${fx0(x2)},${fx0(y)} ${fx0(bx-v*5.5)},${fx0(by+u*5.5)} ${fx0(bx+v*5.5)},${fx0(by-u*5.5)}" fill="${c}"/>`};

SIM.e_gojun={t:'箱を、英語の席へ',s:'英',for:[],kw:['語順'],
 c:[{k:'m',t:'文をえらぶ',opt:['テニス','勉強','夕食'],v:0},{k:'k',t:'うごかした箱の数',min:0,max:5,step:1,v:1,u:'こ'}],draw(v){
 const D=[{j:[['私は','S'],['日曜日に','T'],['公園で','P'],['テニスを','O'],['します','V']],e:['I','play','tennis','in the park','on Sunday']},
  {j:[['彼は','S'],['毎日','T'],['家で','P'],['英語を','O'],['勉強します','V']],e:['He','studies','English','at home','every day']},
  {j:[['彼女は','S'],['毎晩','T'],['台所で','P'],['夕食を','O'],['作ります','V']],e:['She','cooks','dinner','in the kitchen','every night']}][v.m];
 const O=['S','V','O','P','T'],Q=['だれが？','どうする？','なにを？','どこで？','いつ？'],k=v.k,J=slRow(D.j.map(q=>[q[0],q[1],k>O.indexOf(q[1])]),38,{s:14}),R=slRow(D.e.map((t,i)=>[t,O[i]]),142,{s:12,p:8,g:3});let s=shT(8,24,'日本語の順',{a:'start',s:13})+shT(8,192,'英語の席（左から順に）',{a:'start',s:13});
 R.p.forEach((p,i)=>{s+=`<rect x="${fx0(p.x)}" y="142" width="${fx0(p.w)}" height="28" rx="5" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 3"/>`});
 if(k){const i=k-1,a=J.p[D.j.findIndex(q=>q[1]===O[i])],b=R.p[i];s+=sA(a.c,70,b.c,138,'var(--pink)',4)}
 R.p.slice(0,k).forEach((p,i)=>{s+=slRow([[D.e[i],O[i]]],142,{s:12,p:8,x:p.x}).s});
 return{svg:sW(204,s+J.s),html:k?`${k}こめの席は「**${Q[k-1]}**」→ **${D.e[k-1]}**${k===2?'\n日本語でいちばん最後だった動詞が、2番目へとんできた！':k===5?`\n完成：**${D.e.join(' ')}.**`:''}\n席の順番：だれが → どうする → なにを → どこで → いつ`:'「＋」をおして、箱を1つずつ英語の席へ動かそう。'}}};

SIM.e_be={t:'be動詞と一般動詞',s:'英',for:[],kw:['be動詞'],
 c:[{k:'a',t:'主語',opt:['I','You','Tom','They'],v:2},{k:'d',t:'動詞',opt:['be動詞（いそがしい）','一般動詞（テニスをする）'],v:1},{k:'f',t:'文の形',opt:['ふつう','否定','疑問'],v:2}],draw(v){
 const S=['I','You','Tom','They'][v.a],lo=v.a===1||v.a===3?S.toLowerCase():S,be=['am','are','is','are'][v.a],s3=v.a===2,f=v.f,cap=t=>t[0].toUpperCase()+t.slice(1),d=s3?'does':'do';
 const A=v.d?[[S,'S'],[s3?'plays':'play','V'],['tennis.','O']]:[[S,'S'],[be,'V'],['busy.','P']];
 const B=v.d?[A,[[S,'S'],[d+' not','N'],['play','V'],['tennis.','O']],[[cap(d),'N'],[lo,'S'],['play','V'],['tennis?','O']]][f]:[A,[[S,'S'],[be,'V'],['not','N'],['busy.','P']],[[cap(be),'V'],[lo,'S'],['busy?','P']]][f];
 const a=slRow(A,34,{s:16,h:32,g:8}),b=slRow(B,130,{s:16,h:32,g:8});let s=shT(8,22,'もとの文',{a:'start'});
 A.forEach((q,i)=>B.forEach((r,j)=>{if(q[1]===r[1]&&r[1]!=='N')s+=sL(a.p[i].c,66,b.p[j].c,130,SL_C[q[1]],q[1]==='V'?6:3)}));
 if(v.d&&f&&s3)s+=sA(a.p[1].x+a.p[1].w-9,70,b.p[f===1?1:0].c+(f===1?0:12),127,'var(--pink)',4);
 s+=shT(8,182,['ふつうの文','否定文','疑問文'][f],{a:'start'});
 return{svg:sW(192,s+a.s+b.s),html:(v.d?['「＝」ではなく、動き。**play** が動詞のいすにすわる。'+(s3?'主語が Tom（I・You 以外の1人）なので **s** がつく。':''),`助っ人の **${d}** ＋ not を、play の前に入れる。`,`助っ人の **${cap(d)}** を、いちばん前に出す。`][f]+(f&&s3?'\n**s は does のほうへ引っこし**。だから play は、もとの形（原形）にもどる。':f?'\nplay は、もとの形（原形）のまま。':''):[`${S} ＝ busy。「＝」の役の **${be}** を使う。`,`**${be}** のすぐうしろに not。do は使わない。`,`**${cap(be)}** が、自分でいちばん前へ動く。do は使わない。`][f])}}};

SIM.e_toing={t:'to と ing をくらべる',s:'英',for:[],kw:['不定詞','動名詞'],
 c:[{k:'m',t:'前の動詞',sel:['want（〜したい）','hope（〜を望む）','decide（〜を決める）','enjoy（〜を楽しむ）','finish（〜を終える）','stop（〜をやめる）','like（〜が好き）'],v:0}],draw(v){
 const [e,j,p,n,vb]=[['I want to eat sushi.','すしを食べたい。',1,'食べるのは、**これから**','want'],['I hope to see you again.','また会えるといいな。',1,'会うのは、**これから**','hope'],['I decided to study English.','英語を勉強すると決めた。',1,'決めたときから見て、勉強は**これから**','decided'],['I enjoyed talking with him.','彼と話して楽しかった。',0,'楽しんだとき、話は**もう始まっている**','enjoyed'],['I finished doing my homework.','宿題をし終えた。',-1,'終えたとき、宿題は**もうした**','finished'],['I stopped talking.','話すのをやめた。',-1,'やめたとき、話は**それまでしていた**','stopped'],['I like to swim. / I like swimming.','泳ぐのが好き。',2,'**どちらでもよい**動詞','like']][v.m];
 let s=shT(170,24,e,{s:15})+shT(170,44,j,{s:13,c:'var(--tx2)'})+sA(14,120,328,120,'var(--tx2)',3)+shT(34,186,'前')+shT(306,186,'これから');
 const bx=(x,w,t,c)=>sR(x-w/2,104,w,32,c,'var(--ink)',8)+shT(x,125,t,{s:14,c:'var(--on)'});
 if(p===1||p===2)s+=slArc(178,262,98,16)+bx(265,p===2?96:88,p===2?'to swim':'to ＋ 原形','var(--orange)');
 if(p===0)s+=bx(158,150,'','var(--cyan)')+shT(112,125,'〜ing',{c:'var(--on)'});
 if(p===-1||p===2)s+=bx(85,p===2?96:100,p===2?'swimming':'〜ing','var(--cyan)');
 s+=sC(170,120,8,'var(--pink)','var(--ink)')+sL(170,130,170,150,'var(--pink)',2.5)+shT(170,166,vb+' のとき',{s:14});
 return{svg:sW(196,s),html:`${n}${p===1?' → **to ＋ 原形**':p===2?'':' → **〜ing**'}\n${p===2?'to は「さあ、しよう」、ing は「しているとき」の感じが少しある。':'to は「→ これから」、ing は「している・してきた」のイメージ。'}\n（イメージだけで決まらない動詞もある。よく出る形ごと覚えよう）`}}};

SIM.e_kankei={t:'2つの文を、1つに',s:'英',for:[],kw:['関係代名詞'],
 c:[{k:'m',t:'文をえらぶ',opt:['走っている少年','カナダの友だち','昨日買った本'],v:0},{k:'k',t:'すすめる',min:0,max:3,step:1,v:0,u:''}],draw(v){
 const D=[{a:[['The boy','S'],['is my brother.','V']],b:[['He','S'],['is running over there.','P']],c:[['who','N'],['is running over there','P']],r:[[['The boy','S'],['who','N'],['is running over there','P']],[['is my brother.','V']]],i:0,j:0,n:'The boy ＝ He',w:'He → who',jp:'あそこで走っている少年は、私の弟です。'},
  {a:[['I have','V'],['a friend.','S']],b:[['She','S'],['lives in Canada.','P']],c:[['who','N'],['lives in Canada','P']],r:[[['I have','V'],['a friend','S'],['who','N'],['lives in Canada.','P']]],i:1,j:0,n:'a friend ＝ She',w:'She → who',jp:'私には、カナダに住む友だちがいます。'},
  {a:[['This is','V'],['the book.','S']],b:[['I bought','P'],['it','S'],['yesterday.','P']],c:[['which','N'],['I bought','P'],['　','',1],['yesterday','P']],r:[[['This is','V'],['the book','S'],['which','N'],['I bought yesterday.','P']]],i:1,j:1,n:'the book ＝ it',w:'it → which（前へ動く）',jp:'これは、私が昨日買った本です。'}][v.m],k=v.k;
 let s=shT(8,22,'文①',{a:'start'})+shT(8,88,'文②',{a:'start'});const a=slRow(D.a,30,{s:14}),b=slRow(k<2?D.b:D.c,96,{s:14});
 if(k===1)s+=sL(a.p[D.i].c,58,b.p[D.j].c,96,'var(--pink)',5);
 s+=a.s+b.s;if(k===1)s+=`<rect x="${fx0(a.p[D.i].x-3)}" y="27" width="${fx0(a.p[D.i].w+6)}" height="34" rx="7" fill="none" stroke="var(--pink)" stroke-width="3.5"/><rect x="${fx0(b.p[D.j].x-3)}" y="93" width="${fx0(b.p[D.j].w+6)}" height="34" rx="7" fill="none" stroke="var(--pink)" stroke-width="3.5"/>`;
 if(k===2&&v.m===2)s+=slArc(b.p[2].c,b.p[0].c,126,-14);
 if(k===3){s+=sA(170,130,170,156,'var(--pink)',4);D.r.forEach((L,i)=>{s+=slRow(L,160+i*34,{s:D.r.length>1?13:12,g:3,p:8}).s})}
 return{svg:sW(k===3?(D.r.length>1?230:198):150,s),html:['まず、2つの文を見くらべよう。文②は、文①の人・物の説明。同じ人・物はどれ？',`**${D.n}**。同じ人・物だ。ここがつなぎ目になる。`,`つなぎ目の語を変える。**${D.w}**${v.m===2?'\nit がいた所は、あいたまま。':''}`,`文②を、つなぎ目の名詞の**すぐうしろ**へ入れる。\n${D.jp}`][k]}}};

SIM.e_kansetsu={t:'質問を、文の中へ',s:'英',for:[],kw:['間接疑問'],
 c:[{k:'q',t:'もとの質問',sel:['Where does he live?','What did she say?','Where is she?','When will it start?','Is he busy?'],v:0},{k:'f',t:'前につける文',opt:["I don't know",'Do you know','Please tell me'],v:0}],draw(v){
 const [A,B,n]=[[[['Where','P'],['does','N'],['he','S'],['live?','V']],[['where','P'],['he','S'],['lives','V']],'does は消えて、**s が lives にもどる**。'],[[['What','P'],['did','N'],['she','S'],['say?','V']],[['what','P'],['she','S'],['said','V']],'did は消えて、**過去の形が said にもどる**。'],[[['Where','P'],['is','V'],['she?','S']],[['where','P'],['she','S'],['is','V']],'is と she が入れかわって、**主語 → 動詞**の順にもどる。'],[[['When','P'],['will','N'],['it','S'],['start?','V']],[['when','P'],['it','S'],['will','N'],['start','V']],'will は消えず、**it のうしろ**にもどる。'],[[['Is','V'],['he','S'],['busy?','O']],[['if','P'],['he','S'],['is','V'],['busy','O']],'疑問詞がないので、**if（〜かどうか）** でつなぐ。']][v.q];
 const e=v.f===1?'?':'.',a=slRow(A,34,{s:15,h:30,g:6}),b=slRow(B,144,{s:15,h:30,g:6}),F=["I don't know",'Do you know','Please tell me'][v.f];let s=shT(8,22,'もとの質問',{a:'start'});
 A.forEach((q,i)=>B.forEach((r,j)=>{if(q[1]===r[1]&&(q[1]!=='P'||v.q<4))s+=sL(a.p[i].c,64,b.p[j].c,144,SL_C[q[1]],4)}));
 const x0=b.p[0].x-8,x1=b.p[b.p.length-1].x+b.p[b.p.length-1].w+8;s+=`<rect x="${fx0(x0)}" y="136" width="${fx0(x1-x0)}" height="46" rx="10" fill="none" stroke="var(--pink)" stroke-width="3" stroke-dasharray="6 4"/>`;
 s+=shT(170,204,`${F} ${B.map(r=>r[0]).join(' ')}${e}`,{s:15});
 return{svg:sW(214,s+a.s+b.s),html:`${n}\nピンクのわくの中は、もう質問ではなく「1つのかたまり」。だから **主語 → 動詞** の順。${v.f===1?'\n文ぜんたいは Do you know…? という質問なので、最後は「?」。':''}`}}};

SIM.e_katei={t:'ほんとう と もしも',s:'英',for:[],kw:['仮定法'],
 c:[{k:'m',t:'ほんとうは？',opt:['鳥ではない','お金持ちではない','時間がない','泳げない'],v:0}],draw(v){
 const [a,aj,b,bj,w,i,ch]=[["I'm not a bird.",'私は鳥ではない','I were a bird','鳥だったらなあ','I wish I were a bird.','If I were a bird, I would fly to you.','am → **were**'],["I'm not rich.",'お金持ちではない','I were rich','お金持ちならなあ','I wish I were rich.','If I were rich, I would buy a big house.','am → **were**'],["I don't have time.",'時間がない','I had time','時間があればなあ','I wish I had time.','If I had time, I would help you.','have → **had**'],["I can't swim.",'泳げない','I could swim','泳げたらなあ','I wish I could swim.','If I could swim, I would go to the sea.','can → **could**']][v.m];
 let s=sR(8,30,150,100,'var(--pn)','var(--tx)',10)+shT(83,50,'ほんとうの世界（今）')+shT(83,82,a,{s:15})+shT(83,110,aj,{s:13,c:'var(--tx2)'});
 s+=`<rect x="182" y="30" width="150" height="100" rx="10" fill="var(--purple)" opacity=".3"/><rect x="182" y="30" width="150" height="100" rx="10" fill="none" stroke="var(--purple)" stroke-width="3" stroke-dasharray="7 5"/>`+shT(257,50,'もしもの世界')+shT(257,82,b,{s:15})+shT(257,110,bj,{s:13,c:'var(--tx2)'})+slArc(100,240,26,9);
 s+=shT(170,156,w,{s:15})+shT(170,182,i,{s:14});
 return{svg:sW(194,s),html:`動詞・助動詞が1つ過去の形へ：${ch}\n**昔の話ではない**。「今のほんとうとはちがうよ」という合図の過去形。\nIf の文は、うしろを **would ＋ 原形** にする。`}}};

SIM.e_kugiri={t:'前から、かたまりで読む',s:'英',for:[],kw:['長文'],
 c:[{k:'m',t:'文をえらぶ',opt:['サッカー','友だち','家に帰ると'],v:0},{k:'k',t:'読んだかたまり',min:1,max:5,step:1,v:1,u:'こ'}],draw(v){
 const D=[[['Last Sunday,','この前の日曜日','何があった？'],['I went','私は行った','どこへ？'],['to the park','公園へ','だれと？'],['with my friend','友だちと','何のために？'],['to play soccer.','サッカーをしに','']],
  [['I have a friend','友だちが1人いる','どんな人？'],['who lives','その人は住んでいる','どこに？'],['in Canada','カナダに','それから？'],['and speaks','そして、話す','何を？'],['three languages.','3つの言葉を','']],
  [['When I got home,','家に着いたとき','どうだった？'],['my mother was cooking','母は作っていた','何を？'],['dinner','夕食を','だれのために？'],['for my brother','弟のために','なぜ？'],['because it was his birthday.','誕生日だから','']]][v.m],k=v.k;let s='';
 D.forEach((q,i)=>{const y=10+i*37,on=i===k-1;if(i<k){s+=slRow([[q[0],on?'N':'S']],y,{s:13,x:8}).s+shT(332,y+19,q[1],{a:'end',s:13})}else s+=sR(8,y,60,28,'var(--pn)','',5)+`<rect x="8" y="${y}" width="60" height="28" rx="5" fill="none" stroke="var(--tx2)" stroke-width="1.5" stroke-dasharray="4 3"/>`+shT(38,y+19,i===k?'？':'…',{c:'var(--tx2)'})+(i===k?shT(80,y+19,'次に知りたいこと：'+D[k-1][2],{a:'start',s:13,c:'var(--tx2)'}):'')});
 return{svg:sW(198,s),html:k<5?`ここまでの絵：**${D.slice(0,k).map(q=>q[1]).join(' → ')}**\n頭の中で「${D[k-1][2]}」と聞くと、次のかたまりが答えてくれる。`:`最後まで読めた！\n**${D.map(q=>q[1]).join(' → ')}**\nきれいな日本語に直さなくても、絵がうかべば読めている。`}}};

/* ---------- 国語 ---------- */
SIM.j_kakari={t:'文節は、どこへかかる？',s:'国',for:[],kw:['文節'],
 c:[{k:'m',t:'文をえらぶ',opt:['兄と魚','白い犬','私の妹'],v:0},{k:'k',t:'文節',min:0,max:4,step:1,v:2,u:'',show:x=>(x+1)+'つめ'}],draw(v){
 const D=[[['昨日',4,'連用修飾語','いつ？'],['兄は',4,'主語','だれが？'],['大きな',3,'連体修飾語','どんな？'],['魚を',4,'連用修飾語','何を？'],['釣った',-1,'述語','']],
  [['白い',1,'連体修飾語','どんな？'],['犬が',4,'主語','何が？'],['庭で',4,'連用修飾語','どこで？'],['うれしそうに',4,'連用修飾語','どのように？'],['ほえる',-1,'述語','']],
  [['私の',1,'連体修飾語','だれの？'],['妹は',4,'主語','だれが？'],['とても',3,'連用修飾語','どれくらい？'],['速く',4,'連用修飾語','どのように？'],['走る',-1,'述語','']]][v.m],k=v.k,q=D[k];
 const L=slRow(D.map((r,i)=>[r[0],i===k?'N':i===q[1]?'V':'']),92,{s:15,h:34,g:6});let s=L.s;
 if(q[1]>=0)s+=slArc(L.p[k].c,L.p[q[1]].c,88,q[1]-k>1?30:20,'var(--pink)',4.5)+shT(170,18,q[3]+' を教えている',{s:14});else D.forEach((r,i)=>{if(r[1]===4)s+=slArc(L.p[i].c,L.p[4].c,88,14+(4-i)*6,'var(--tx2)',2)});
 s+=shT(170,152,q[2],{s:16});const t=q[1]>=0?D[q[1]][0]:'';
 return{svg:sW(166,s),html:q[1]<0?`「**${q[0]}**」は**述語**。文のゴール。ほかの文節が、ここへ集まってくる。`:`「${q[0]}」と、うしろの文節をつないで読んでみる。\n→「**${q[0]}　${t}**」なら意味が通る。だから「${t}」にかかる。`+(q[2]==='連体修飾語'?`\n「${t}」は名詞（体言）をふくむので、**連体**修飾語。`:q[2]==='連用修飾語'?`\n「${t}」は${t==='速く'?'形容詞':'動詞'}（用言）なので、**連用**修飾語。`:'')}}};

SIM.j_reru={t:'「れる」を4つの道具で',s:'国',for:[],kw:['れる'],
 c:[{k:'m',t:'文をえらぶ',sel:['先生にほめられる','この魚は生で食べられる','昔のことが思い出される','先生が話される','妹にケーキを食べられた','ひとりで早く起きられる'],v:0}],draw(v){
 const [an,A]=[['受け身',['ほめることができる',0,'お ほめになる',0,'自然と ほめる',0,'先生から ほめる動作を受ける',1]],['可能',['生で食べることができる',1,'お 食べになる',0,'自然と 食べてしまう',0,'だれかから 食べられる',0]],['自発',['思い出すことができる',0,'お 思い出しになる',0,'自然と 思い出す',1,'だれかから 思い出される',0]],['尊敬',['話すことができる',0,'お 話しになる',1,'自然と 話してしまう',0,'だれかから 話される',0]],['受け身',['食べることができた',0,'お 食べになった',0,'自然と 食べてしまった',0,'妹から 食べる動作を受けた',1]],['可能',['起きることができる',1,'お 起きになる',0,'自然と 起きる',0,'だれかから 起きられる',0]]][v.m];
 const N=['可能','尊敬','自発','受け身'],H=['〜することができる','お〜になる','自然と〜','〜から動作を受ける'];let s='';
 N.forEach((n,i)=>{const y=8+i*46,ok=A[i*2+1];s+=(ok?sR(8,y,324,40,'var(--lime)','var(--ink)',8):`<rect x="8" y="${y}" width="324" height="40" rx="8" fill="none" stroke="var(--tx2)" stroke-width="1.5"/>`);const c=ok?'var(--on)':'var(--tx)';s+=shT(18,y+26,n,{a:'start',s:15,c})+shT(78,y+16,'道具：'+H[i],{a:'start',s:12,c:ok?'var(--on)':'var(--tx2)'})+shT(78,y+33,A[i*2],{a:'start',s:13,c})+shT(312,y+28,ok?'○':'×',{s:20,c})});
 return{svg:sW(196,s),html:`もとの文の意味とぴったり合うのは、**${an}**。\n言いかえて、**意味が変わらない**ものが答え。4つともためすのがコツ。`}}};

SIM.j_kana={t:'古い仮名を、今の仮名へ',s:'国',for:[],kw:['仮名遣い'],
 c:[{k:'m',t:'言葉をえらぶ',sel:['いふ（言う）','使ひけり','やうやう','けふ（今日）','うつくしう','ゐたり','こゑ（声）','よろづ','くわし（菓子）'],v:0},{k:'k',t:'すすめる',min:0,max:2,step:1,v:0,u:''}],draw(v){
 const [A,M,B,n]=[[['い','ふ'],'fu → u',['い','う'],'言葉のとちゅうの「ふ」は「う」。'],[['つか','ひ','けり'],'hi → i',['つか','い','けり'],'言葉のとちゅうの「ひ」は「い」。'],[['や','う','や','う'],'yau → yô',['よ','う','よ','う'],'「あ段＋う」は、のばす音「お段＋う」に。'],[['け','ふ'],'kefu → keu → kyô',['きょ','う'],'まず「ふ→う」。すると「え段＋う」になるので「きょう」。'],[['うつく','し','う'],'siu → syû',['うつく','しゅ','う'],'「い段＋う」は「〜ゅう」に。'],[['ゐ','たり'],'wi → i',['い','たり'],'ワ行の「ゐ」は「い」。'],[['こ','ゑ'],'we → e',['こ','え'],'ワ行の「ゑ」は「え」。'],[['よ','ろ','づ'],'du → zu',['よ','ろ','ず'],'「ぢ・づ」は「じ・ず」。'],[['くわ','し'],'kwa → ka',['か','し'],'「くわ・ぐわ」は「か・が」。']][v.m],k=v.k,df=A.length===B.length?A.map((x,i)=>x!==B[i]):A.map(()=>true);
 if(v.m===2)df[1]=df[3]=true;if(v.m===4)df[2]=true;if(v.m===3)df[1]=true;let s=shT(12,22,'書いてある形',{a:'start'})+slRow(A.map((x,i)=>[x,k>0&&df[i]?'N':'']),32,{s:20,h:38,g:6,p:16}).s;
 if(k>0)s+=sA(170,76,170,94,'var(--pink)',4)+shT(12,114,'音の変化',{a:'start'})+shT(170,115,M,{s:17});
 if(k>1)s+=sA(170,124,170,142,'var(--pink)',4)+shT(12,164,'今の形',{a:'start'})+slRow(B.map((x,i)=>[x,df[i]?'O':'']),148,{s:20,h:38,g:6,p:16}).s;
 return{svg:sW(196,s),html:k?`${n}${k===2?`\n→ **${B.join('')}**`:''}`:'どの字が変わる？ 予想してから、すすめよう。'}}};

SIM.j_kaeri={t:'返り点を、なぞろう',s:'国',for:[],kw:['返り点'],
 c:[{k:'m',t:'漢文をえらぶ',sel:['読[レ]書','不[レ]読[レ]書','思[二]故郷[一]','低[レ]頭 思[二]故郷[一]','有[レ]備 無[レ]患','不[レ]入[二]虎穴[一]'],v:0},{k:'k',t:'読んだ字の数',min:0,max:5,step:1,v:0,u:'字'}],draw(v){
 const D=[[[['読','レ','ム'],['書','','ヲ']],[1,0],['書を','読む'],'書を読む。'],[[['不','レ',''],['読','レ','マ'],['書','','ヲ']],[2,1,0],['書を','読ま','ず'],'書を読まず。（「不」はひらがなの「ず」）'],[[['思','二','フ'],['故','',''],['郷','一','ヲ']],[1,2,0],['故','郷を','思ふ'],'故郷を思ふ。'],[[['低','レ','レテ'],['頭','','ヲ'],['思','二','フ'],['故','',''],['郷','一','ヲ']],[1,0,3,4,2],['頭を','低れて','故','郷を','思ふ'],'頭を低れて故郷を思ふ。（李白「静夜思」）'],[[['有','レ','レバ'],['備','','ヘ'],['無','レ','シ'],['患','','ヒ']],[1,0,3,2],['備へ','有れば','患ひ','無し'],'備へ有れば患ひ無し。（備えがあれば心配ない）'],[[['不','レ',''],['入','二','ラ'],['虎','',''],['穴','一','ニ']],[2,3,1,0],['虎','穴に','入ら','ず'],'虎穴に入らず。']][v.m],C=D[0],N=C.length,k=Math.min(v.k,N),g=48,y=i=>14+i*g;let s='';
 C.forEach((c,i)=>{const o=D[1].indexOf(i),on=o<k,now=o===k-1;s+=sR(70,y(i),42,42,now?'var(--pink)':on?'var(--lime)':'var(--pn)','var(--ink)',6)+shT(91,y(i)+31,c[0],{s:28,c:on?'var(--on)':'var(--tx)'});if(c[1])s+=shT(60,y(i)+42,c[1],{s:15,c:'var(--tx)'});if(c[2])s+=shT(117,y(i)+38,c[2],{a:'start',s:13});if(on)s+=sC(24,y(i)+21,13,now?'var(--pink)':'var(--lime)','var(--ink)')+shT(24,y(i)+26,o+1,{s:14,c:'var(--on)'})});
 const H=Math.max(150,y(N)+4);s+=shT(250,26,'読んだ順に書くと',{s:13,c:'var(--tx2)'});for(let i=0;i<k;i++)s+=shT(250,56+i*28,D[2][i],{s:19})+(i===k-1?sC(200,50+i*28,5,'var(--pink)'):'');
 const nx=C[D[1][k]],pr=k<N?(nx[1]==='一'?`次は「${nx[0]}」（読んだら、二の字へとぶ）。`:nx[1]?`次は「${nx[0]}」（先に読む字がおわったので、返ってくる）。`:`次は「${nx[0]}」（返り点がないので、そのまま読む）。`):'',skip=C.slice(0,D[1][k]).filter((c,i)=>D[1].indexOf(i)>k&&c[1]);
 return{svg:sW(H,s),html:k<N?`${k?'':'上から見ていく。レ点や二のついた字は、いったん待つ。\n'}${pr}${skip.length?`\n待っている字：${skip.map(c=>'「'+c[0]+'」（'+(c[1]==='レ'?'レ点＝すぐ下を先に':'二＝一のついた字まで先に')+'）').join('、')}`:''}`:`読み終わり！ **${D[3]}**`}}};

SIM.j_setsuzoku={t:'接続語で、道がかわる',s:'国',for:[],kw:['接続'],
 c:[{k:'m',t:'接続語',opt:['だから','しかし','たとえば','つまり','また','なぜなら','ところで'],v:0}],draw(v){
 const m=v.m,W=['だから','しかし','たとえば','つまり','また','なぜなら','ところで'][m],[aft,n]=[['試合に勝てた。','**まっすぐ進む**。前が原因、あとが結果（順接）。'],['試合に負けた。','**道が曲がる**。予想と反対のことが来る（逆接）。あとの方に、言いたいことが来やすい。'],['毎日シュートを百本打った。','**細い道へ入る**。前の文の具体例。例がおわったら、大きな道にもどる。'],['本気だったということだ。','**同じ所を、短く言いなおす**（説明・まとめ）。筆者の言いたいことが来やすい。'],['作戦もみんなで考えた。','**となりに、もう1本**。同じ重さのことをならべる（並立・累加）。'],['勝ちたかったからだ。','**前へもどって、理由を言う**。文の終わりは「〜からだ」。'],['明日の天気はどうだろう。','**別の道へうつる**。話題がかわる（転換）。']][m];
 const bx=(x,y,t,c,o=1)=>sR(x,y,slWid(t,14)+18,34,c,'var(--ink)',8)+shT(x+slWid(t,14)/2+9,y+22,t,{s:14,c:'var(--on)'});let s='';
 const P=[()=>sA(66,58,66,118,'var(--tx2)',8),()=>sP([[66,58],[66,84],[262,84],[262,106]],'var(--tx2)',8)+sA(262,96,262,118,'var(--tx2)',8),()=>sA(66,58,66,118,'var(--tx2)',3,'5 4'),()=>sL(56,58,56,118,'var(--tx2)',4)+sL(68,58,68,118,'var(--tx2)',4),()=>sL(30,58,30,118,'var(--tx2)',8)+shT(60,96,'＋',{s:24}),()=>sA(66,118,66,60,'var(--tx2)',8),()=>sL(66,58,66,78,'var(--tx2)',8)+sL(52,78,80,78,'var(--red)',4)+sA(262,96,262,118,'var(--tx2)',8)][m]();
 const x=m===1||m===6?322-slWid(aft,14)-0:14;s+=bx(14,22,'毎日、練習した。','var(--cyan)')+P+sR(m===1?120:96,m===1?72:76,slWid(W,16)+20,26,'var(--pink)','var(--ink)',13)+shT((m===1?120:96)+slWid(W,16)/2+10,m===1?91:95,W,{s:16,c:'var(--on)'})+bx(x-(m===1||m===6?10:0),120,aft,m===3?'var(--cyan)':m===2?'var(--lime)':'var(--yellow)');
 return{svg:sW(168,s),html:n}}};

/* ---------- 社会：日本銀行の公開市場操作 ---------- */
SIM.h_nichigin={t:'日本銀行と、お金の流れ',s:'社',for:[],kw:['日本銀行'],
 c:[{k:'m',t:'今の景気は？',opt:['不景気','景気がよすぎる'],v:0},{k:'k',t:'すすめる',min:0,max:4,step:1,v:0,u:''}],draw(v){
 const m=v.m,k=v.k,bx=(x,y,w,t,c,on)=>sR(x,y,w,44,c,on?'var(--pink)':'var(--ink)',8)+shT(x+w/2,y+28,t,{s:14,c:'var(--on)'});let s='';
 const lv=k<2?3:m?1:6,coin=(x,y)=>sC(x,y,9,'var(--yellow)','var(--ink)')+shT(x,y+4,'円',{s:12,c:'var(--on)'});
 s+=bx(8,20,92,'日本銀行','var(--cyan)',k===1)+bx(228,20,104,'一般の銀行','var(--lime)',k===2)+bx(210,150,122,'会社・家庭','var(--orange)',k>2);
 if(k>0){const a=m?[104,224]:[224,104],b=m?[224,104]:[104,224];s+=sA(a[0],30,a[1],30,'var(--purple)',4)+shT(164,20,'国債',{s:14})+sA(b[0],56,b[1],56,'var(--orange)',5)+shT(164,76,'お金',{s:14})}
 for(let i=0;i<lv;i++)s+=coin(236+i*18,84);
 if(k>2)s+=sA(300,98,300,146,'var(--orange)',m?2:7)+shT(290,126,m?'かしにくい':'かしやすい',{a:'end',s:13});
 if(k>3)s+=shT(8,166,'買い物・工場づくりが',{a:'start',s:13})+shT(8,188,m?'へって、落ちつく':'ふえて、元気に',{a:'start',s:16})+sA(206,172,150,172,'var(--pink)',4);
 const T=m?['物が売れすぎて、物価が上がり続けそう。','日本銀行が、持っている**国債を売る**。銀行は国債を受け取り、お金をはらう。','銀行の手もとの**お金がへる**。','銀行は**かしにくく**なり、お金をかりるときの利子（金利）が上がる。','会社や家庭がお金を使う量がへり、**景気の熱がさめて**、物価の上がり方が落ちつく。']:['物が売れず、会社も家庭もお金を使わない。','日本銀行が、銀行から**国債を買う**。国債は日本銀行へ、代金は銀行へ。','銀行の手もとの**お金がふえる**。','銀行は**かしやすく**なり、お金をかりるときの利子（金利）が下がる。','会社や家庭がお金を使いやすくなり、**景気が上向く**。'];
 return{svg:sW(204,s),html:T[k]+(k===4?'\nこれを**公開市場操作**（金融政策）という。':'')}}};
