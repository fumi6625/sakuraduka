/* くわしい解説カード：英語の表現（EG・EO・EL・EC）。書き方は docs/NOTES-SPEC.md。
   色の役：だれが＝cyan・どうする＝yellow・何を（どんな）＝lime・どこで＝orange・いつ＝purple・合図の言葉＝pink。下の部品は、この中かっこの中だけで使う */
{
const v=k=>`var(--${k})`,r1=n=>Math.round(n*10)/10,W=(t,s=14)=>[...t].reduce((a,c)=>a+(/[\x20-\x7e]/.test(c)?.58:1),0)*s;
const T=(x,y,t,s=14,a='middle',f='ink')=>`<text x="${r1(x)}" y="${r1(y)}" font-size="${s}" text-anchor="${a}" fill="${v(f)}">${t}</text>`;
/* 箱：k＝色（''なら地の色、'-'なら点線）。\n で2行 */
const B=(x,y,w,h,t,k='',s=14,r=6)=>{const L=String(t).split('\n');return(k==='-'?`<rect x="${r1(x)}" y="${y}" width="${r1(w)}" height="${h}" rx="${r}" fill="none" stroke="${v('tx2')}" stroke-width="1.8" stroke-dasharray="5 4"/>`:`<rect x="${r1(x)}" y="${y}" width="${r1(w)}" height="${h}" rx="${r}" fill="${v(k||'pn')}" stroke="${v('ink')}" stroke-width="2.2"/>`)+L.map((z,i)=>z?T(x+w/2,y+h/2+s*.36+(i-(L.length-1)/2)*(s+3),z,s,'middle',k&&k!=='-'?'on':'ink'):'').join('')};
/* 箱を横にならべる：[[言葉,色,はば],…] → s＝絵、p[i]＝{x,w,c} */
const R=(y,L,o={})=>{const s=o.s||16,h=o.h||34,g=o.g===undefined?6:o.g,w=L.map(q=>q[2]||W(q[0],s)+(o.p||16)),t=w.reduce((a,b)=>a+b,0)+g*(L.length-1);let x=o.x===undefined?170-t/2:o.x,z='';const p=L.map((q,i)=>{const b={x,w:w[i],c:x+w[i]/2};z+=B(x,y,w[i],h,q[0],q[1]||'',s);x+=w[i]+g;return b});return{s:z,p}};
const Ln=(x1,y1,x2,y2,k='ink',w=2.5,d='')=>`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${v(k)}" stroke-width="${w}"${d?` stroke-dasharray="${d}"`:''}/>`;
const A=(x1,y1,x2,y2,k='pink',w=4)=>{const l=Math.hypot(x2-x1,y2-y1),a=(x2-x1)/l,b=(y2-y1)/l;return Ln(x1,y1,x2-a*9,y2-b*9,k,w)+`<polygon points="${r1(x2)},${r1(y2)} ${r1(x2-a*11-b*6.5)},${r1(y2-b*11+a*6.5)} ${r1(x2-a*11+b*6.5)},${r1(y2-b*11-a*6.5)}" fill="${v(k)}"/>`};
const C=(x,y,r,k='',t='',s=14)=>`<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${v(k||'pn')}" stroke="${v('ink')}" stroke-width="2.2"/>`+(t?T(x,y+s*.36,t,s,'middle',k?'on':'ink'):'');
const G=(x,y,k)=>`<path d="M${x-15} ${y+36} Q${x-15} ${y+12} ${x} ${y+12} Q${x+15} ${y+12} ${x+15} ${y+36} Z" fill="${v(k||'pn')}" stroke="${v('ink')}" stroke-width="2.2"/>`+C(x,y,10,k);
const X=(x,y,z=9)=>Ln(x-z,y-z,x+z,y+z,'red',5)+Ln(x-z,y+z,x+z,y-z,'red',5),OK=(x,y,r=9)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${v('green')}" stroke-width="4.5"/>`;
/* 会話：[[0=左の人/1=右の人, 英文, 意味],…] */
const talk=(L,a='',b='')=>{let s='',y=a?30:8;if(a)s+=T(12,20,a,13,'start')+T(328,20,b,13,'end');L.forEach(([w,e,j])=>{const q=Math.max(W(e,15),W(j,12))+22,x=w?328-q:12;s+=`<rect x="${r1(x)}" y="${y}" width="${r1(q)}" height="42" rx="12" fill="${v(w?'yellow':'cyan')}" stroke="${v('ink')}" stroke-width="2.2"/>`+T(x+q/2,y+18,e,15,'middle','on')+T(x+q/2,y+35,j,12,'middle','on');y+=50});return F(y+2,'',s)};
/* 時計 */
const ck=(x,y,r,h,m)=>{const p=(d,l)=>[x+Math.sin(d*Math.PI/180)*l,y-Math.cos(d*Math.PI/180)*l],a=p(h%12*30+m/2,r*.52),b=p(m*6,r*.8);return C(x,y,r)+Ln(x,y,a[0],a[1],'orange',4.5)+Ln(x,y,b[0],b[1],'cyan',3)};
const F=(h,cap,...s)=>({k:'svg',svg:`<svg viewBox="0 0 340 ${h}">${s.join('')}</svg>`,cap}),S=(id,x,cap)=>({k:'sim',id,v:x||{},cap}),tb=(head,rows,cap)=>({k:'table',head,rows,cap});
const L0=[],N=(id,u,t,f,kw,point,fig,body,miss,more,link,re)=>L0.push({id,s:'英',u,t,for:[].concat(f),kw,...(re?{re}:{}),point,fig:[].concat(fig),body:[].concat(body),miss,more,link:link||[]});

/* ==================== あいさつ・自己紹介 ==================== */
N('e-aisatsu','あいさつ','あいさつは、時間でえらぶ','EG|あいさつ・自己紹介',['Good ( )','See you','朝は','ねる前'],
 '英語のあいさつは、時間で変わる。朝は Good morning.、ねる前や夜の別れは Good night. だよ。',
 [F(178,'Good のうしろを、時間に合わせて変える',(()=>{const D=[['朝','morning','yellow',0],['昼すぎ〜','afternoon','orange',1],['夕方〜夜','evening','purple',2],['ねる前','night','cyan',3]];return Ln(20,70,320,70,'tx2',2)+D.map(([j,e,k,i])=>{const x=48+i*81;return(i===3?`<path d="M${x+3} 40 A13 13 0 1 0 ${x+13} 58 A11 11 0 0 1 ${x+3} 40 Z" fill="${v('yellow')}" stroke="${v('ink')}" stroke-width="2.2"/>`:C(x,[55,30,55][i],14,'yellow'))+B(x-38,86,76,52,'Good\n'+e,k,14)+T(x,160,j,13)}).join('')})()),
  tb(['','会ったとき','別れるとき'],[['昼まで','Good morning.','Goodbye.'],['夜','Good evening.','Good night.'],['いつでも','Hello. / Hi.','See you.']],'同じ夜でも、会ったときと別れるときでちがう')],
 ['日本語の「こんばんは」と「おやすみ」がちがうのと同じ。**Good evening.** は会ったとき、**Good night.** は別れるときやねる前に使うよ。','See you のうしろに later（あとで）や tomorrow（明日）をつけると、いつ会うかを伝えられる。'],
 '夜に会った人へ Good night. と言うと「さようなら」になる。会ったときは Good evening. だよ。',
 'goodbye は、もともと「神様があなたと いますように」という文がちぢまった言葉。good の仲間に見えるけれど、生まれはちがうんだ。',['e-henji','e-jiko']);
N('e-henji','あいさつ','返事は、セットで覚えよう',['EG|あいさつ・自己紹介','EG|誕生日・月日','EG|道案内','EO'],['Thank','welcome','Nice to','to meet you','How are you','are you? — I\'m fine','どういたしまして'],
 'Thank you. には You\'re welcome.。あいさつは、よびかけと返事を2つセットで覚えると早いよ。',
 [talk([[0,'Nice to meet you.','はじめまして。'],[1,'Nice to meet you, too.','こちらこそ、はじめまして。'],[0,'How are you?','元気ですか。'],[1,"I'm fine, thank you.",'元気です、ありがとう。']]),
  tb(['よびかけ','返事'],[['Thank you.',"You're welcome."],['Nice to meet you.','Nice to meet you, **too**.'],['How are you?',"I'm fine."],['Happy birthday!','Thank you.'],['See you.','See you.']])],
 ['Nice to meet you. は「あなたに会えて、うれしい」という意味。返事の **too** は「〜も」。「わたしも、会えてうれしい」と返しているんだ。','How は「どんなようす？」。How are you? は「あなたは、どんなようす？」だから、I\'m fine.（元気）のように、ようすで答えるよ。'],
 'How are you?（元気？）と How old are you?（何才？）は、old があるかないかで答えが変わる。How のすぐうしろを見よう。',
 'お礼は、何に対してかも言えるよ。Thank you for teaching me. なら「教えてくれて、ありがとう」。for のうしろに理由を置くんだ。',['e-aisatsu','e-jiko']);
N('e-jiko','あいさつ','I\'m 〜 で、自分のことを言おう',['EG|あいさつ・自己紹介','EG|人の紹介'],['I ( )','from','old','name?','spell','a student','年れい'],
 'I am は「わたし ＝ 〜」。名前・年れい・出身（しゅっしん）が、これ1つで言えるよ。',
 [F(190,'am は「＝（イコール）」の役',(()=>{const D=[['Ken.','名前','ケンです'],['eleven.','年れい','11才です'],['from Japan.','出身','日本の出身']];return B(14,74,74,44,'I am','cyan',18)+D.map(([e,k,j],i)=>{const y=14+i*60;return A(90,96,150,y+20,'pink',3.5)+B(154,y,104,40,e,'lime',16)+T(296,y+17,k,13)+T(296,y+35,j,12)}).join('')})()),
  tb(['きかれたこと','たずねる文','答え'],[['名前',"What's your name?","I'm Ken."],['年れい','How old are you?',"I'm eleven."],['出身','Where are you from?',"I'm from Osaka."],['つづり','Can you spell your name?','K-E-N.']])],
 ['「＝」の役の言葉は、だれの話かで形が変わる。**I なら am、You なら are、He・She なら is**。3つ組で口ならしをしよう。','from は「〜から」。生まれ育った場所が出発点だから、I\'m from Japan. で「日本の出身です」になるよ。'],
 '「わたしは11才」は I have eleven. とは言わない。「わたし ＝ 11才」だから I am eleven. だよ。',
 '英語の I（わたし）は、文のとちゅうに来ても、いつも大文字。he や you は、文のとちゅうなら小文字だね。',['e-my','e-gimon']);
N('e-my','あいさつ','I と my と me のちがい',['EG|あいさつ・自己紹介','EG|誕生日・月日','EG|人の紹介'],['「わたしの','「わたしたちの'],
 'うしろに物の名前がくっついたら「〜の」の形。My name は「わたしの名前」だよ。',
 [F(150,'「〜の」の言葉は、うしろの名前とくっつく',(()=>{const a=R(18,[['My','pink'],['name','lime'],['is','yellow'],['Mika.','']],{s:18,h:38,g:14}),b=R(92,[['I','cyan'],['am','yellow'],['Mika.','']],{s:18,h:38});return a.s+b.s+`<rect x="${r1(a.p[0].x-6)}" y="12" width="${r1(a.p[1].x+a.p[1].w-a.p[0].x+12)}" height="50" rx="10" fill="none" stroke="${v('pink')}" stroke-width="3" stroke-dasharray="6 4"/>`+T((a.p[0].x+a.p[1].x+a.p[1].w)/2,79,'2つで「わたしの名前」',13)})()),
  tb(['','〜は','〜の','〜を・〜に'],[['わたし','I','my','me'],['あなた','you','your','you'],['彼（かれ）','he','his','him'],['彼女（かのじょ）','she','her','her'],['わたしたち','we','our','us']])],
 ['日本語は「わたし」に「は・の・を」をつける。英語は「は・の・を」がないかわりに、**言葉の形そのもの**を変えて区別するんだ。','空らんのうしろを見よう。すぐうしろに name や birthday があれば「〜の」の形が入るよ。'],
 'I name is Ken. としないように。「わたし**の**名前」だから My name is Ken. だよ。',
 'mine は「わたしのもの」。This bag is mine. のように、うしろに物の名前を置かないで使う。くわしくは中学で習うよ。',['e-jiko','e-hito']," (my|our)$");

/* ==================== 好きなもの ==================== */
N('e-suki','好きなもの','「好き」のいろいろな言い方','EG|好きなもの',['really','very much','but','How about','like',"don't like"],
 '「好き」は like。really や very much をつけると強くなり、don\'t をつけると「好きではない」になるよ。',
 [F(196,'言葉をたすと、気持ちの強さが変わる',(()=>{const D=[['I love cats.','大好き',5,'pink'],['I really like cats.','本当に好き',4,'pink'],['I like cats.','好き',3,'yellow'],["I don't like cats.",'好きではない',1,'cyan']];return D.map(([e,j,n,k],i)=>{const y=12+i*45;return B(10,y,160,34,e,k,15)+T(180,y+23,j,14,'start')+[...Array(n)].map((_,q)=>i===3?'':C(286+(q-2)*11,y+17,5,'pink')).join('')}).join('')})()),
  tb(['言い方','意味'],[["I like dogs, **but** I don't like cats.",'犬は好きだけど、ねこは好きではない'],['I like music. I like **it** very much.','音楽が好き。**それ**が大好き'],['I like cats. **How about** you?','ねこが好き。あなたは？']])],
 ['like は「気持ち」を表す言葉。am（＝）とはちがう役だから、I am like cats. とは言わないよ。','話が反対に変わるときは **but**（でも）。同じ向きで続くときは **and**（そして）。「好き、でも、好きじゃない」は but だね。'],
 '犬全体が好きなら dogs と s をつける。I like dog. と言うと、犬の肉が好きだと取られてしまうことがあるよ。',
 'I like の like には「〜のような」という別の意味もある。同じ形で意味がちがう言葉は、文の中の場所で見分けるんだ。',['e-suki-what','e-kotae']);
N('e-suki-what','好きなもの','What のうしろに「種類」を置く',['EG|好きなもの','EO|小5'],['What color','What sport','What fruit','What animal','What subject','What food','What ( ) do you like','何の'],
 'What color は「何の色」。What のすぐうしろの言葉が、答えの種類を決めるよ。',
 [F(170,'真ん中の言葉を入れかえると、別の質問になる',(()=>{const a=R(16,[['What','pink'],['color','lime'],['do you like?','']],{s:17,h:38});const D=[['sport','soccer'],['fruit','peaches'],['subject','science']];return a.s+A(a.p[1].c,58,a.p[1].c,80,'ink',3)+D.map(([k,e],i)=>{const x=10+i*110;return B(x,84,100,32,k,'lime',16)+T(x+50,136,'↓ 答えの例',12)+T(x+50,158,e,16)}).join('')})()),
  tb(['種類','意味','答えの例'],[['color','色','blue / red'],['sport','スポーツ','soccer / tennis'],['fruit','くだもの','peaches / apples'],['animal','動物','pandas / dogs'],['subject','教科','math / science'],['food','食べ物','curry / pizza']])],
 ['What do you like? だけだと「何が好き？」で、答えは何でもいい。**color** を足すと「何色が好き？」と、はんいがせまくなるね。','答えの文から逆に考えるときは、答えの**仲間の名前**をさがそう。blue は色の仲間だから color だよ。'],
 'fruit と food を読みちがえないように。りんごは fruit（くだもの）、カレーは food（食べ物）だよ。',
 'subject には「教科」のほかに、「話題（わだい）」という意味もある。メールの「件名（けんめい）」も subject だよ。',['e-suki','e-gimon']);
N('e-kotae','質問と答え','聞かれた言葉で、そのまま答える',['EG|好きなもの','EG|できること','EG|行きたい所・したいこと','EG|町・地域','EG|将来の夢','EG|中学校でしたいこと','EG|人の紹介'],['Yes, I (','No, I (','Yes, he (','No, she (','Yes, we (','Yes, I can','で答える'],
 'Do で聞かれたら do、Can なら can、Is なら is。先頭の言葉が、答えの言葉になるよ。',
 [F(196,'質問の先頭と、答えの言葉が同じ',(()=>{const D=[['Do you like cats?','Yes, I do.',"No, I don't."],['Can you swim?','Yes, I can.',"No, I can't."],['Is he kind?','Yes, he is.',"No, he isn't."],['Did you go?','Yes, I did.',"No, I didn't."]];return D.map(([q,a,b],i)=>{const y=10+i*46;return B(6,y,130,34,q,['yellow','pink','cyan','purple'][i],13)+A(138,y+17,152,y+17,'ink',3)+T(196,y+22,a,13)+T(286,y+22,b,13)}).join('')})()),
  S('nBun',{k:1,f:2})],
 ['Yes, I do. の **do** は「好きです」のかわり。Yes, I like cats. と全部くり返すと長いから、短い1語でまとめているんだ。','聞くときの you（あなた）は、答えるときには **I（わたし）** に変わる。he や she のことなら、そのまま he・she で答えるよ。'],
 'Do you like fish? に Yes, I am. と答えない。先頭が Do なら、答えも do か don\'t だよ。',
 "don't は do not、can't は cannot、isn't は is not をちぢめた形。「'」は、文字を省いた印なんだ。",['e-can','e-gimon'],'(Yes|No), (I|he|she|we) \\( \\)');

/* ==================== できること ==================== */
N('e-can','できること','can のうしろは、もとの形','EG|できること',['I ( )',"can't",'can','but','原形','What can','What ( )'],
 '動作の言葉の前に can を置くと「〜できる」。うしろの動作の言葉は、いつも、もとの形だよ。',
 [F(190,'can を1つ、間に入れるだけ',(()=>{const a=R(14,[['I','cyan'],['swim.','yellow']],{s:18,h:38}),b=R(78,[['I','cyan'],['can','pink'],['swim.','yellow']],{s:18,h:38}),c=R(142,[['I','cyan'],["can't",'pink'],['swim.','yellow']],{s:18,h:38}),J=['泳ぐ','泳げる','泳げない'];return a.s+b.s+c.s+A(170,54,170,75,'pink',3.5)+J.map((t,i)=>T(330,39+i*64,t,14,'end')).join('')})()),
  tb(['○ 正しい','× まちがい'],[['I can **swim**.','I can swimming.'],['I can **ride** a bike.','I can riding a bike.'],['She can **play** tennis.','She can plays tennis.']],'can のうしろに ing・s・to は、つけない'),S('nBun',{k:2,f:1})],
 ['can は「できる」という合図だけの言葉。動作の中身は、うしろの言葉が受け持つ。合図が先にあるから、動作の言葉は形を変えなくていいんだ。','できることと、できないことをならべるときは **but**。I can play soccer, but I can\'t play tennis.'],
 'can と can\'t は、音がよくにている。can\'t は強く、つまるように言う。聞くときは but などの言葉もヒントにしよう。',
 'He や She のときも、can のうしろは同じ形のまま。「だれ」が変わっても形が変わらない、らくな言葉だよ。',['e-kotae','e-can-verb']);
N('e-can-verb','できること','play・do・ride のえらび方',['EG|できること','EG|好きなもの','EG|時間と日課','EG|中学校でしたいこと'],['kendo','math very','piano','a bike','楽器','singer','after school','dancing','guitar'],
 'スポーツや楽器（がっき）は play、剣道（けんどう）や宿題は do。物によって「する」の言葉がちがうよ。',
 [tb(['言葉','いっしょに使う物','例'],[['**play**','ボールなどを使うスポーツ','play soccer / play tennis'],['**play the**','楽器','play the piano'],['**do**','剣道・柔道・宿題・算数','do kendo / do my homework'],['**ride**','またがって乗る物','ride a bike / ride a horse'],['**go 〜ing**','出かけて楽しむこと','go fishing / go swimming']]),
  F(140,'楽器のときだけ、the が間に入る',(()=>{const a=R(16,[['play','yellow'],['tennis','lime']],{s:18,h:38}),b=R(82,[['play','yellow'],['the','pink'],['piano','lime']],{s:18,h:38});return a.s+b.s+T(330,41,'スポーツ',13,'end')+T(330,107,'楽器',13,'end')})())],
 ['日本語では全部「する・ひく」でも、英語は**相手の言葉とのセット**で決まる。play tennis、do kendo のように、2語まとめて声に出そう。','sing（歌う）→ singer（歌う人）、dance → dancer。er をつけると「〜する人」になる言葉も多いよ。'],
 'play soccer に the はいらない。the が入るのは play the piano のような楽器だよ。',
 'unicycle（一輪車）の uni は「1つ」、cycle は「輪」。2つの bi がつくと bicycle（自転車）、3つの tri で tricycle（三輪車）だよ。',['e-can','e-jikan-set']);

/* ==================== 誕生日・時間 ==================== */
N('e-inonat','いつを表す言葉','in・on・at は、時間の大きさ',['EG|誕生日・月日','EG|時間と日課','EO|小5'],['日づけの前は','日づけは on','月の前は in','時刻の前は at','What time do you','is in '],
 '月や季節は in、日や曜日は on、時こくは at。時間のはんいが、だんだんせまくなるよ。',
 [F(206,'大きい入れ物から、小さい点へ',B(10,10,320,186,'','cyan',14,14)+T(24,34,'in',20,'start','on')+T(60,33,'月・季節・年　in July',14,'start','on')+B(36,46,268,138,'','lime',14,12)+T(50,72,'on',20,'start','on')+T(88,71,'日・曜日　on July 7th',14,'start','on')+B(66,86,208,86,'','yellow',14,10)+T(80,112,'at',20,'start','on')+T(114,111,'時こく　at 6:30',14,'start','on')+C(170,146,8,'pink')+T(186,151,'ここだけ',13,'start','on')),
  tb(['','うしろに来る物','例'],[['**in**','月・季節・年','in May / in summer'],['**on**','日づけ・曜日','on May 5th / on Friday'],['**at**','時こく','at seven / at 7:30']])],
 ['in は「中」、on は「くっつく面」、at は「点」のイメージ。7月という広い入れ物の**中**、カレンダーの1日の**上**、時計のはりが指す**点**、と考えよう。'],
 '7月だけなら in July。でも7月7日なら on July 7th。日づけが入ったら on に変わるよ。',
 '朝・昼・夕方は in the morning、in the afternoon、in the evening。でも「夜に」は at night と言うことが多いよ。',['e-tsuki','e-jikan'],' (in|on|at)$');
N('e-tsuki','誕生日・月日','月・曜日・日づけの言い方',['EG|誕生日・月日'],['second','third','January','February','September','December','曜日','Friday','month of'],
 '月と曜日の名前は、いつも大文字で始まる。日づけは「1番目・2番目」の数で言うよ。',
 [F(196,'12か月（3か月ずつ）',(()=>['January','February','March','April','May','June','July','August','September','October','November','December'].map((m,i)=>{const x=8+i%3*109,y=8+Math.floor(i/3)*46;return B(x,y,106,38,'',['cyan','pink','lime','orange'][Math.floor(i/3)],13)+T(x+53,y+24,`${i+1} ${m}`,14,'middle','on')}).join(''))()),
  tb(['曜日','','曜日',''],[['日','Sunday','木','Thursday'],['月','Monday','金','Friday'],['火','Tuesday','土','Saturday'],['水','Wednesday','','']]),
  tb(['数','日づけ（〜番目）','しるし'],[['1','**first**','1st'],['2','**second**','2nd'],['3','**third**','3rd'],['4','four**th**','4th'],['5','fif**th**','5th'],['20','twentie**th**','20th']],'1・2・3は形がまるで変わる。4から20までは th がつく')],
 ['日づけは「その月の何番目の日か」。だから five（5）ではなく **fifth（5番目）** を使うんだ。書くときは May 5 や May 5th と短くすることもあるよ。'],
 'two（2）と second（2番目）、three（3）と third（3番目）。日づけでは「〜番目」のほうを選ぼう。',
 'Sunday は sun（太陽）の日、Monday は moon（月）の日。日本語の「日曜日・月曜日」と、組み合わせがそっくりだね。',['e-inonat','e-gimon']);
N('e-gimon','質問と答え','たずねる言葉は、答えから決まる',['EG|誕生日・月日','EG|行きたい所・したいこと','EG|人の紹介','EG|あいさつ・自己紹介','EG|時間と日課'],['( ) is your','Where','When','What month','What day','How old','Who','What are','たずねるときは','What time is'],
 '答えが「時」なら When、「場所」なら Where、「人」なら Who。答えを先に見るのがコツだよ。',
 [F(222,'答えの種類と、たずねる言葉をつなごう',(()=>{const D=[['物・こと','What','何','lime'],['時','When','いつ','purple'],['場所','Where','どこ','orange'],['人','Who','だれ','cyan'],['理由','Why','なぜ','pink'],['ようす・ていど','How','どう','yellow']];return D.map(([a,e,j,k],i)=>{const y=8+i*35;return B(10,y,124,28,a,'',14)+A(138,y+14,176,y+14,'ink',3)+B(180,y,84,28,e,k,16)+T(276,y+19,j,14,'start')}).join('')})()),
  tb(['たずねる文','答え'],[['**What time** is it?',"It's 8:15."],['**What day** is it today?',"It's Friday."],['**When** is your birthday?',"It's June 10th."],['**Where** do you want to go?','I want to go to Italy.'],['**How old** are you?',"I'm eleven."]])],
 ['英語の質問は、**いちばん知りたいこと**を先頭に置く。だから、はじめの1語を聞きのがさなければ、何を答えればよいかがわかるよ。'],
 'What day は曜日、What month は月、What time は時こく。What のうしろの1語まで、しっかり読もう。',
 'たずねる言葉の多くは wh で始まる。how だけは h で始まるけれど、w も入っているね。',['e-kotae','e-suki-what']);
N('e-jikan','時間と日課','1日のすごし方を英語で','EG|時間と日課',["o'clock",'8:15','to bed','up at'],
 '1日の動作は、言葉の組み合わせで覚える。起きる get up から、ねる go to bed まで、順に言ってみよう。',
 [F(246,'朝からねるまで（左上から下へ、次に右上へ）',(()=>{const D=[[6,30,'get up','起きる'],[7,0,'eat breakfast','朝ごはん'],[8,0,'go to school','学校へ行く'],[12,20,'have lunch','昼ごはん'],[4,0,'go home','家に帰る'],[6,30,'have dinner','夕ごはん'],[8,0,'take a bath','おふろ'],[10,0,'go to bed','ねる']];return D.map(([h,m,e,j],i)=>{const x=30+Math.floor(i/4)*168,y=34+i%4*58;return ck(x,y,21,h,m)+T(x+28,y-2,e,15,'start')+T(x+28,y+17,`${h}:${String(m).padStart(2,'0')} ${j}`,12,'start')}).join('')})()),
  S('nTokei',{h:6,m:30})],
 ['時こくは「時」と「分」の数を順に読むだけ。6:30 は six thirty。ちょうどのときは seven **o\'clock** と言えるよ。','「〜時に」は、時こくの前に **at** をつける。I get up **at** 6:30. だね。'],
 'go to bed は「ベッドへ行く」＝ねる。go home は「家へ帰る」。home の前に to はいらないよ。',
 'breakfast は break（やぶる・終わらせる）と fast（食べないこと）が合わさった言葉。夜の間の「食べない時間」を終わらせる食事なんだ。',['e-jikan-set','e-inonat']);
N('e-jikan-set','時間と日課','セットで覚える、毎日の動作',['EG|時間と日課'],['homework','a bath','teeth','the dishes','my room','TV'],
 '「宿題をする」は do、「おふろに入る」は take。日本語から考えず、セットで覚えよう。',
 [F(212,'左の言葉と、右の言葉はなかよし',(()=>[['do','my homework','宿題をする'],['take','a bath','おふろに入る'],['watch','TV','テレビを見る'],['wash','the dishes','お皿をあらう'],['brush','my teeth','歯をみがく'],['clean','my room','へやをそうじする']].map(([a,b,j],i)=>{const y=8+i*34;return B(10,y,64,27,a,'yellow',15)+Ln(74,y+13.5,84,y+13.5,'ink',3)+B(84,y,112,27,b,'lime',15)+T(206,y+19,j,14,'start')}).join(''))()),
  {k:'vs',a:['wash（水であらう）',['wash the dishes','wash my hands']],b:['clean（きれいにする）',['clean my room','clean the desk']],cap:'へやは水でじゃぶじゃぶあらわないから clean'}],
 ['英語の動作の言葉は、**いっしょに使う相手**が決まっていることが多い。take a bath を1つの言葉のように、まとめて口に出すと身につくよ。','テレビは、画面の動きをじっと追うから **watch**。see は「目に入る」、look は「目を向ける」だよ。'],
 '「宿題をする」を play my homework と言わない。play は球技・ゲーム・楽器に使う。宿題のように、やるべきことは do だよ。',
 '歯は1本なら tooth、2本以上なら teeth。足も foot → feet。真ん中が oo から ee に変わる仲間だね。',['e-jikan','e-can-verb']);

/* ==================== 行きたい所・理由 ==================== */
N('e-want','したいこと','want to ＋ 動作 ＝「〜したい」',['EG|行きたい所・したいこと','EO','EG|将来の夢','EG|誕生日・月日'],['want to','— I want a','がほしいです','I ( ) to go','したいです','行きたいです','たいです。','原形','to the moon'],
 'want は「ほしい」。to と動作の言葉をつなぐと「〜することがほしい」＝「〜したい」になるよ。',
 [F(196,'うしろの箱を入れかえれば、いろいろ言える',(()=>{const a=R(14,[['I','cyan'],['want to','pink'],['go','yellow'],['to Italy.','orange']],{s:17,h:38}),D=[['see','koalas.','コアラを見たい'],['eat','pizza.','ピザを食べたい'],['visit','a castle.','お城に行きたい']];return a.s+T(170,72,'イタリアへ行きたい',13)+D.map(([y1,o,j],i)=>{const y=84+i*36,p=R(y,[['want to','pink'],[y1,'yellow'],[o,'lime']],{s:14,h:28,x:14,p:10});return p.s+T(326,y+19,j,13,'end')}).join('')})()),
  {k:'vs',a:['want ＋ 物',['I want a bike.','自転車が**ほしい**']],b:['want to ＋ 動作',['I want to ride a bike.','自転車に**乗りたい**']]}],
 ['to のうしろの動作の言葉は、いつも**もとの形**。go なら go のまま。went や going のように、形を変えないよ。','行き先を言うときは go **to** Italy。want **to** go **to** Italy と、to が2回出てくるけれど、1つ目は動作へ、2つ目は場所への矢印だよ。'],
 'I want go とすると to がぬけている。「したい」は want to でひとかたまり、と覚えよう。',
 'want to は、会話では「ワナ」のように続けて聞こえることがある。聞きとれないときは、つながった音を思い出そう。',['e-riyu','e-yume']);
N('e-riyu','したいこと','理由は Because でつなぐ',['EG|行きたい所・したいこと','EG|将来の夢','EG|中学校でしたいこと'],['Why','Because','理由'],
 'Why?（なぜ？）と聞かれたら、Because 〜.（なぜなら〜）。この2つは、いつもセットだよ。',
 [talk([[0,'Where do you want to go?','どこへ行きたい？'],[1,'I want to go to Italy.','イタリアへ行きたい。'],[0,'Why?','どうして？'],[1,'Because I want to eat pizza.','ピザを食べたいから。']]),
  tb(['つなぐ言葉','はたらき','例'],[['**because**','理由','I like dogs because they are cute.'],['**so**','だから（結果）','I like dogs, so I want to be a vet.'],['**but**','でも（反対）',"I like dogs, but I don't have a dog."],['**and**','そして（つけたし）','I like dogs and cats.']])],
 ['because のうしろには**理由**、so のうしろには**結果**が来る。向きが反対だから、日本語にして「〜から」か「だから」かを、たしかめよう。'],
 'Because と But は、どちらも B で始まる。Why? と聞かれた返事なら、理由の Because だよ。',
 '理由を言えると、話がぐんと続く。日本語でも「好き」だけより「〜だから好き」のほうが、相手はもっと聞きたくなるね。',['e-want','e-yume']);

/* ==================== 道案内 ==================== */
N('e-michi','道案内','まっすぐ行って、角で曲がる',['EG|道案内','EO|小5','EL|小5'],['Turn','turn','straight','corner','left','right','曲がって','どう行けば'],
 'Go straight.（まっすぐ）と Turn right / left.（右・左に曲がる）の2つで、道案内はほとんどできるよ。',
 [S('nMichi',{t:0,n:1,d:0}),
  tb(['英語','意味'],[['Go straight.','まっすぐ行って'],['Go straight for two blocks.','2区画（くかく）まっすぐ行って'],['Turn right at the second corner.','2つ目の角で右に曲がって'],['Stop at the traffic light.','信号で止まって'],['You can see it on your left.','左手に見えるよ']])],
 ['「曲がって」のように、相手に動作を言うときは、You をつけずに**動作の言葉から**始める。Turn・Go・Stop が先頭に来るよ。','どこで曲がるかは **at**。角という「1つの点」だからだね。何番目かは first（1つ目）・second（2つ目）で言うよ。'],
 '右・左は、歩いている人から見た向き。地図の下へ向かう人の右は、地図では左がわになるよ。',
 'right には「正しい」という意味もある。left（左）と letter（手紙）など、にた形の言葉にも気をつけよう。',['e-basho','e-chumon']);
N('e-basho','道案内','場所の言葉を、絵で覚える',['EG|道案内','EO','EL|小5'],['next to','near','behind','between','Where is','is ( ) to the','is ( ) the','どこにありますか','どこですか','のとなり','近くに','Is there','Where ( )'],
 'next to はとなり、near は近く、behind はうしろ、between は2つの間。絵といっしょに覚えよう。',
 [S('nBasho',{p:4}),
  F(150,'学校・公園・図書館が、横にならんでいるよ',B(12,40,92,54,'school\n学校','cyan',14)+B(124,40,92,54,'park\n公園','lime',14)+B(236,40,92,54,'library\n図書館','yellow',14)+Ln(8,100,332,100,'tx2',2)+T(170,24,'公園は、学校と図書館の間',14)+T(170,122,'The park is between the school and the library.',12)+T(170,142,'The park is next to the school.',13)),
  tb(['たずねる文','答え'],[['Where is the station?',"It's next to the bank."],['Is there a bank near here?','Yes, there is.']])],
 ['場所の言葉は、**目印の前**に置く。日本語は「銀行**のとなり**」、英語は「**next to** the bank」。順番が反対になるのがポイントだよ。'],
 'next には to がつく。near や behind には、to をつけなくていい。near the park、behind the bank だよ。',
 '間に入る between は、2つの物を **and** でつなぐ。A **and** B の形を見つけたら、between が合図だよ。',['e-michi','e-machi']);

/* ==================== 注文・ねだん ==================== */
N('e-chumon','注文・買い物','お店でのやりとり','EG|注文・ねだん',['would you like',"I'd like",'please','Anything','Here','What ( )','( ) you are','dessert','parfait'],
 'お店では I\'d like 〜.（〜をお願いします）。want より、ていねいな言い方だよ。',
 [talk([[0,'What would you like?','何になさいますか。'],[1,"I'd like a hamburger, please.",'ハンバーガーをお願いします。'],[0,'Anything else?','ほかに何かありますか。'],[1,'No, thank you.','いいえ、けっこうです。'],[0,'Here you are.','はい、どうぞ。']],'お店の人','お客さん'),
  {k:'vs',a:['I want 〜.',['「〜がほしい」','家族や友だちに']],b:["I'd like 〜.",['「〜をお願いします」','お店の人やはじめての人に']]}],
 ["I'd は **I would** を短くした形。would を使うと「できれば〜がほしいのですが」という、ひかえめな気持ちが加わるんだ。",'Here you are. は、物やお金を**わたす人**が言う言葉。受け取る人は Thank you. と返すよ。'],
 'What would you like?（何がほしい？）と What do you like?（何が好き？）は、よくにている。would なら注文だよ。',
 'hamburger はドイツの町ハンブルク、sandwich はイギリスの伯爵（はくしゃく）サンドイッチの名前から来た言葉だよ。',['e-ikura','e-an']);
N('e-ikura','注文・買い物','How much と How many',['EG|注文・ねだん','EO|小5','EL|小5'],['How much','How many','How ( ) is','How ( ) apples','yen','いくら','円です'],
 'お金は How much、数は How many。How のうしろの言葉で、たずねることが変わるよ。',
 [{k:'vs',a:['How much（いくら）',['How much is this?',"It's 300 yen.",'お金・ねだん']],b:['How many（いくつ）',['How many apples?','Two, please.','1つ、2つと数える物']]},
  F(150,'1つなら is、2つ以上なら are',(()=>{const a=R(16,[['How much','pink'],['is','yellow'],['this cap?','lime']],{s:16}),b=R(86,[['How much','pink'],['are','yellow'],['these caps?','lime']],{s:16});return a.s+b.s+T(170,68,"→ It's 800 yen.",14)+T(170,138,"→ They're 800 yen.",14)})()),
  tb(['数','読み方'],[['100','one hundred'],['300','three hundred'],['500','five hundred'],['1,000','one thousand']])],
 ['「いくつ」の How many のうしろは、apple**s** のように s のついた形が来る。答えがいくつになるか、まだわからないからだよ。'],
 '100の位は three hundred。hundred に s はつけないよ。eight hundred（800）と eighty（80）も聞き分けよう。',
 'yen（円）は、いくつでも s がつかない。アメリカのお金は one dollar、two dollar**s** と s がつくよ。',['e-chumon','e-l-kazu']);
N('e-an','ことばのきまり','a と an と s のちがい',['EG|注文・ねだん','EG|将来の夢','EG|町・地域','EG|行きたい所・したいこと'],['母音ではじ','子音ではじ','( ) hamburger','( ) ice cream',"d like ( )",'( ) soccer game','( ) vet','Two (','sandwiches','of juice','glass'],
 '1つなら a。ただし、アイウエオのような音で始まる言葉の前は an。2つ以上なら s をつけるよ。',
 [F(190,'うしろの言葉の、はじめの音で決まる',B(8,30,156,150,'','cyan',14,12)+B(176,30,156,150,'','yellow',14,12)+T(86,20,'a',20)+T(254,20,'an',20)+['a hamburger','a singer','a vet','a bookstore'].map((t,i)=>T(86,60+i*33,t,16,'middle','on')).join('')+['an apple','an egg','an ice cream','an astronaut'].map((t,i)=>T(254,60+i*33,t,16,'middle','on')).join('')),
  tb(['','言い方'],[['1つ','**a** sandwich / **an** orange'],['2つ以上','two sandwich**es** / many tree**s**'],['コップ1ぱい','**a glass of** juice'],['紙1まい','**a piece of** paper']])],
 ['a apple は、アとアが続いて言いにくい。間に n を入れて **an apple（アナップル）** とつなぐと、すらすら言えるね。','ジュースや水は、形がなくて1つ、2つと数えられない。だから **a glass of**（コップ1ぱいの）と、入れ物で数えるよ。'],
 '見る所は、文字ではなく**音**。英語のア・イ・ウ・エ・オのような音で始まるかどうか、口に出してみよう。',
 'a と an は、もともと one（1つ）と同じ言葉から生まれた。だから two や many といっしょには使わないんだ。',['e-chumon','e-machi'],' an?$');

/* ==================== 人の紹介 ==================== */
N('e-hito','人の紹介','He・She・They を使い分ける','EG|人の紹介',['( ) is Ken','( ) is a nurse','They','He (','She (','( ) my sister','女の','男の'],
 '1人の男の人は He、1人の女の人は She、2人以上は They。「＝」の言葉は、He・She が is、They が are だよ。',
 [F(170,'だれの話かで、言葉が決まる',G(52,30,'cyan')+B(18,82,68,34,'He','cyan',18)+T(52,136,'男の人1人',13)+G(156,30,'pink')+B(122,82,68,34,'She','pink',18)+T(156,136,'女の人1人',13)+G(248,34,'lime')+G(288,34,'lime')+G(268,26,'lime')+B(230,82,76,34,'They','lime',18)+T(268,136,'2人以上',13)+T(104,160,'→ is',16)+T(268,160,'→ are',16)),
  tb(['だれ','「＝」の言葉','例'],[['I','am','I am eleven.'],['You','are','You are kind.'],['He / She','is','She is a nurse.'],['We / They','are','They are my friends.']])],
 ['はじめに This is Ken. と名前で紹介したら、次の文からは **He** と言いかえる。日本語で「こちらはケンです。彼は…」と言うのと同じだね。',"He is を短くすると **He's**、She is は **She's**、They are は **They're** になるよ。"],
 'This is my sister. の次は She。sister や mother など、うしろに出てくる言葉から、男の人か女の人かを読みとろう。',
 '1つの物や動物は It（それ）。2つ以上なら、物や動物も They。ペットは家族のように He・She でよぶ人も多いよ。',['e-hito-kaku','e-my']);
N('e-hito-kaku','人の紹介','人を紹介する文の作り方',['EG|人の紹介','EO|小5'],['Who','good at','kind and','can (','She ( ) swim','Can he','He is strong','new','works','teaches','nurse. She','hospital','「できる」'],
 '名前 → 仕事や関係 → 人がら → できること。この順に、1文ずつ足していこう。',
 [F(196,'1つの質問に、1文で答える',(()=>[['だれ？','This is my uncle.','cyan'],['仕事は？','He is a teacher.','yellow'],['人がらは？','He is kind and funny.','lime'],['何ができる？','He can play the piano.','pink']].map(([q,e,k],i)=>{const y=10+i*46;return B(10,y,106,34,q,k,14)+A(118,y+17,136,y+17,'ink',3)+B(140,y,190,34,e,'',15)}).join(''))()),
  tb(['うしろに来る物','例'],[['a ＋ 仕事・役わり','He is **a doctor**.'],['ようすの言葉','She is **kind**. / He is **strong**.'],['good at 〜','She is **good at** cooking.'],['can ＋ 動作','He **can** swim fast.']])],
 ['is のうしろには「仕事」も「ようす」も置ける。仕事には a がつき、kind や funny のような**ようすの言葉だけ**なら a はいらないよ。','be good at は「〜が得意」。at のうしろに cooking や math など、得意なことを入れよう。'],
 'She is can swim. のように is と can をならべない。「できる」と言うときは She can swim. だけでいいよ。',
 'teacher は teach（教える）＋ er（人）。singer・farmer・baker も同じ作り。er を見たら「〜する人かな」と考えてみよう。',['e-hito','e-can']);

/* ==================== 町 ==================== */
N('e-machi','町・地域','「〜があります」の2つの言い方',['EG|町・地域','EO'],['We have','We ( ) a','There (','There is','There are','has a','あります。','What do you have','複数','famous for','famous'],
 '町にある物は We have 〜. か There is 〜. で言うよ。There の文は、1つなら is、2つ以上なら are。',
 [F(196,'物の数で、is と are が変わる',(()=>{const tr=(x,y)=>`<rect x="${x-4}" y="${y-16}" width="8" height="18" fill="${v('orange')}" stroke="${v('ink')}" stroke-width="2"/>`+C(x,y-26,14,'lime');const pk=x=>B(x,30,64,44,'','cyan')+tr(x+20,70)+tr(x+46,70);return pk(46)+pk(178)+pk(254)+T(78,20,'公園が1つ',13)+T(248,20,'公園が2つ',13)+T(78,96,'There is a park.',14)+T(248,96,'There are two parks.',14)+Ln(10,112,330,112,'tx2',1.5,'5 4')+R(126,[['We','cyan'],['have','yellow'],['a park','lime'],['in our town.','orange']],{s:15,h:32}).s+T(170,180,'わたしたちの町には、公園がある',13)})()),
  tb(['言い方','考え方'],[['**We have** a park.','「わたしたちは公園を持っている」→ 町にある'],['**There is** a park.','「〜があるよ」と、はじめて教える'],['**My town has** a park.','「町が公園を持っている」→ 町にある']])],
 ['There is のあとに、あるものを言う。There には「そこ」の意味はほとんどなく、**「あるよ」の合図**だと思えばいいよ。','famous for は「〜で有名」。Our town is famous for its castle.（わたしたちの町はお城で有名）のように、町のじまんを言えるね。'],
 'There are のうしろは、park**s**・tree**s** のように s をつける。are と s は、いっしょに出てくるよ。',
 '日本語は物には「ある」、人や動物には「いる」を使う。英語の There is は、どちらにも使えるよ。There is a dog. は「犬がいる」。',['e-machi-na','e-basho']);
N('e-machi-na','ことばのきまり','名前・動作・ようす、どれが入る？',['EG|町・地域','EG|中学校でしたいこと'],['名詞','I want a','beautiful','クラブの名前','行事の名前','チームには','「生徒」','「いっしょうけんめい」','くわしくする','数えられる','visit','club','quiet','「釣り','study (','hard','team','volleyball','a good (','student','new'],
 'a や the のうしろは「物の名前」、can のうしろは「動作」、is のうしろは「ようす」。前の言葉で決まるよ。',
 [F(186,'空らんの、すぐ前を見よう',(()=>[['We have a','zoo','物の名前','lime'],['We can','visit it','動作','yellow'],['Our town is','beautiful','ようす','pink'],['study English','hard','どんなふうに','purple']].map(([a,b,j,k],i)=>{const y=10+i*43;return B(8,y,118,32,a,'',15)+B(132,y,92,32,b,k,15)+T(234,y+21,j,14,'start')}).join(''))()),
  tb(['仲間','言葉の例'],[['物・場所の名前','library / zoo / beach / temple'],['動作','go / run / swim / visit / enjoy'],['ようす','big / new / tall / beautiful / famous'],['クラブの名前','tennis / art / science']])],
 ['日本語にすると、どれも「それっぽく」見えてしまう。でも英語は、**席ごとに入れる言葉の種類**が決まっている。意味の前に、まず席を見よう。','new は things のような「名前」の前に置いて、くわしくする。new things は「新しいこと」だよ。'],
 'We have a beautiful. は×。ようすの言葉だけで、物の名前がない。We have a beautiful **park**. なら○だよ。',
 'hard は「かたい」のほかに「いっしょうけんめい」の意味もある。study hard は、かたい勉強ではないよ。',['e-machi','e-chu']);

/* ==================== 過去 ==================== */
N('e-kako','過去のこと','終わったことは、形を変える',['EG|過去のできごと','EG|思い出','EO|小6'],['yesterday','last','過去形','ました','I ( )','We ( )','ago'],
 'yesterday（きのう）や last week（先週）のことは、動作の言葉を過去の形に変えて言うよ。',
 [S('nToki',{w:1,t:1,f:0}),
  tb(['仲間','もと → 過去'],[['ed をつける','play → play**ed**\nenjoy → enjoy**ed**\nvisit → visit**ed**'],['形が変わる①','go → **went**\neat → **ate**\nsee → **saw**'],['形が変わる②','have → **had**\nmake → **made**\nbuy → **bought**'],['形が変わる③','take → **took**\nwrite → **wrote**\nmeet → **met**'],['つづりが同じ','read → **read**（読み方はレッド）']])],
 ['日本語も「行く → 行**った**」と、終わりの形が変わるね。英語も同じで、動作の言葉の形を見れば、もう終わったことだとわかるんだ。','go や eat のように、**とくによく使う言葉ほど、形が大きく変わる**ものが多い。何度も使うから、昔の形が残ったんだよ。'],
 'goed や eated とは言わない。ed をつけるだけではない仲間は、「go・went」と2つ組で声に出して覚えよう。',
 'go の過去が went なのは、もとは wend という別の言葉の過去の形だったから。ちがう言葉が、いつのまにか組になったんだ。',['e-did','e-was']);
N('e-did','過去のこと','Did が来たら、もとの形にもどる',['EG|過去のできごと','EG|思い出'],['Did you','didn\'t','did you','Did'],
 '過去の質問は Did you 〜?、「しなかった」は didn\'t。このとき動作の言葉は、もとの形にもどるよ。',
 [F(196,'「過去の印」は、1つの文に1回だけ',(()=>{const a=R(12,[['You','cyan'],['went','purple'],['to the park.','']],{s:16}),b=R(80,[['Did','purple'],['you','cyan'],['go','yellow'],['to the park?','']],{s:16}),c=R(146,[['I','cyan'],["didn't",'purple'],['go','yellow'],['to the park.','']],{s:16});return A(a.p[1].c-6,48,b.p[0].c,78,'purple',4)+a.s+b.s+c.s+T(326,70,'過去の印が、前へ引っこし',13,'end')+T(170,136,'「行かなかった」も同じ',13)})()),
  tb(['質問','答え'],[['Did you go to the park?',"Yes, I **did**. / No, I **didn't**."],['Where **did** you go?','I **went** to Kyoto.'],['What **did** you eat?','I **ate** sushi.']]),S('nToki',{w:1,t:1,f:2})],
 ['went は「go ＋ 過去の印」がくっついた形。質問になると、過去の印だけが **Did** になって前へ出る。だから、残った言葉は **go** にもどるんだ。','答えるときは Did がないので、また went や ate と、過去の形で答えるよ。'],
 'Did you went? や I didn\'t went は×。印が2つになってしまう。Did・didn\'t を見たら、うしろは、もとの形。',
 'ふだんのことなら Do you 〜?、過去なら Did you 〜?。Do が Did に変わっただけで、作り方は同じだね。',['e-kako','e-kotae']);
N('e-was','過去のこと','was と were で「〜でした」',['EG|過去のできごと','EG|思い出','EO|小6'],['was','were','It was','How was','( ) happy','でした。','かったです'],
 '「＝」の言葉も過去の形になる。am と is は was に、are は were に変わるよ。',
 [F(184,'今日の「＝」と、きのうの「＝」',T(76,24,'今',15)+T(262,24,'過去',15)+[['I am','I was','happy'],['It is','It was','rainy'],['We are','We were','hungry']].map(([a,b,c],i)=>{const y=36+i*48;return B(14,y,72,36,a,'cyan',16)+T(92,y+24,c,14,'start')+A(148,y+18,182,y+18,'pink',4)+B(188,y,84,36,b,'purple',16)+T(278,y+24,c,14,'start')}).join('')),
  tb(['感想の言葉','意味'],[['It was fun.','楽しかった'],['It was exciting.','わくわくした'],['It was delicious.','おいしかった'],['It was great.','すばらしかった'],['I was happy.','うれしかった']]),S('nToki',{w:18,t:1,f:0})],
 ['天気や感想は It で始める。**It was rainy yesterday.**（きのうは雨でした）のように、**It was ＋ ようすの言葉**の形をそのまま使えるよ。','「だれが」が1人・1つなら was、2人以上なら were。ただし You は、1人でも were だよ。'],
 '「きのうは雨だった」は It is ではなく It was。yesterday があったら、「＝」の言葉も過去にしよう。',
 '楽しい物事は exciting（わくわくさせる）、楽しんでいる人は excited（わくわくしている）。映画（えいが）は exciting だよ。',['e-kako','e-omoide'],' (was|were)$|I was ');

/* ==================== 将来の夢・思い出・中学校 ==================== */
N('e-yume','将来の夢','want to be ＋ 仕事の名前',['EG|将来の夢','EO|小6'],['want to be','want to ( ) a','dream is to be','職業','なりたい','夢は','like to (','選手','I like animals','I like cooking','I like drawing','I like flowers','数が得意'],
 '「〜になりたい」は I want to be a 〜.。be は am・is・are の、もとの形だよ。',
 [F(168,'「わたし ＝ 医者」になりたい、という文',(()=>{const a=R(14,[['I','cyan'],['am','yellow'],['a doctor.','lime']],{s:17,h:38}),b=R(98,[['I','cyan'],['want to','pink'],['be','yellow'],['a doctor.','lime']],{s:17,h:38});return a.s+A(a.p[1].c,54,b.p[2].c,96,'yellow',5)+b.s+T(330,40,'医者です',13,'end')+T(170,158,'医者になりたい（am → もとの形の be）',13)})()),
  tb(['仕事','意味','こんな人に'],[['vet','獣医（じゅうい）','I like animals.'],['florist','花屋さん','I like flowers.'],['cook','料理人','I like cooking.'],['designer','デザイナー','I like drawing.'],['scientist','科学者',"I'm good at math."],['nurse','看護師（かんごし）','I want to help sick people.']])],
 ['want to のうしろは、もとの形。am・is・are にも、もとの形があって、それが **be**。だから want to **be** になるんだ。','夢のあとに I like animals. のように理由を1文足すと、ぐっと伝わるよ。**理由と仕事がつながっているか**を考えよう。'],
 'I want to a doctor. は be がぬけている。逆に、動作をしたいときは I want to **help** people. で、be はいらないよ。',
 '仕事の名前には、終わりが er（baker）・or（doctor）・ist（florist）のものが多い。どれも「〜する人」を表すよ。I\'d like to be 〜. と言うと、want to より少していねいになる。',['e-want','e-riyu']);
N('e-omoide','思い出','思い出を、3つの文で話そう','EG|思い出',['best memory','memory','school trip','sports','school (','music (','a song','forget','fun'],
 'My best memory is 〜.（一番の思い出は〜）で始めて、したことと、感想をつなげよう。',
 [S('nSan',{p:2,a:0}),
  tb(['行事','英語'],[['修学旅行','school trip'],['運動会','sports day'],['遠足','field trip'],['音楽会','music festival'],['学芸会・文化祭','school festival'],['合唱コンクール','chorus contest']]),
  F(100,'「思い出 ＝ 行事」なので、is のうしろは行事の名前',R(20,[['My best memory','cyan'],['is','yellow'],['the school trip.','lime']],{s:14,p:12,h:36}).s+T(170,82,'一番の思い出 ＝ 修学旅行',13))],
 ['best は「一番よい」。good → best と、形が変わる言葉だよ。memory は「思い出・記憶（きおく）」。','思い出は終わったことだから、2文目からは went・saw・ate・enjoyed のように、**過去の形**にそろえよう。'],
 'My best memory のあとは is でも was でもよい。でも、したことの文は、かならず過去の形にするよ。',
 'memory は「覚えておくこと」の仲間の言葉。コンピューターのデータを覚える部品も「メモリー」とよぶね。',['e-kako','e-enjoy']);
N('e-enjoy','思い出','enjoy のうしろは 〜ing',['EG|思い出','EG|町・地域','EO|小6'],['enjoyed (','enjoy (','ing 形','enjoyed playing','を楽しみ','楽しみたい'],
 'enjoy は「楽しむ」。動作を楽しむときは、動作の言葉に ing をつけて「〜すること」にするよ。',
 [F(180,'ing をつけると「〜すること」になる',(()=>{const a=R(14,[['I','cyan'],['enjoyed','yellow'],['swimming.','lime']],{s:17,h:38});return a.s+A(a.p[2].c,86,a.p[2].c,56,'pink',4)+R(90,[['swim','yellow'],['ing','pink']],{s:17,h:34,x:a.p[2].c-62}).s+T(100,112,'泳ぐ ＋ こと',14)+T(170,160,'「泳ぐこと」を楽しんだ',14)})()),
  tb(['','もと → ing'],[['そのまま','play → play**ing**\ncook → cook**ing**'],['e を取る','make → mak**ing**\ndance → danc**ing**'],['最後を重ねる','swim → swi**mm**ing\nrun → ru**nn**ing']])],
 ['enjoy のうしろには「何を」が来る。動作の言葉のままでは「何を」の席にすわれないので、**ing で「〜すること」という名前に変身**させるんだ。','物や行事なら、そのまま置ける。I enjoyed **the festival**.（お祭りを楽しんだ）だね。'],
 'I enjoyed swim. は×。I want to **swim** は、もとの形、enjoy は **swimming**。前の言葉で形が変わるよ。',
 'camping・hiking・shopping・fishing。日本語でカタカナになった「〜ing」も、もとは動作の言葉だよ。',['e-omoide','e-kako']);
N('e-chu','中学校でしたいこと','中学校で、何をしたい？',['EG|中学校でしたいこと','EO|小6'],['junior high school','join','中学校で','部','friends','do my best','my best','by','乗り物','want to join','want to study','want to make','want to play','want to enjoy'],
 'I want to のうしろに、join（入る）・play・study・enjoy などを入れれば、したいことが言えるよ。',
 [F(222,'動作の言葉と、うしろの言葉をセットに',R(8,[['I','cyan'],['want to','pink'],['?','-',46],['in junior high school.','orange']],{s:13,h:32,p:10,g:5}).s+[['join','the brass band','ブラスバンドへ'],['play','basketball','バスケをする'],['study','English hard','英語をがんばる'],['make','many friends','友だちを作る'],['enjoy','the school festival','文化祭を楽しむ']].map(([a,b,j],i)=>{const y=52+i*34;return B(8,y,58,27,a,'yellow',14)+B(70,y,142,27,b,'lime',14)+T(220,y+18,j,13,'start')}).join('')),
  tb(['言い方','意味'],[['go to school **by** bike','自転車**で**学校へ行く'],['do **my best**','全力を出す'],['try **new** things','新しいことにちょう戦する']])],
 ['join は、人の集まりに「加わる」こと。クラブやチームに入るときに使うよ。「部屋に入る」の「入る」とは、ちがう言葉なんだ。','in junior high school（中学校で）は、場所を表すから文のうしろ。日本語では先に言うので、順番に気をつけよう。'],
 'by bike・by train のように、乗り物の前に a や the はつけない。「自転車という方法で」という意味だからだよ。',
 'junior は「年下の・下級の」、high school は「高校」。アメリカでは中学校を middle school（真ん中の学校）とよぶ所も多いよ。',['e-want','e-machi-na']);

/* ==================== 並べかえ ==================== */
N('e-o-sum','文を作る','英語の語順は「だれが・どうする」',['EO'],[],
 'だれが → どうする → 何を → どこで → いつ。日本語で最後の「する」が、英語では2番目に来るよ。',
 [S('nGojun',{m:0,k:2}),
  F(150,'席の順番には、質問がかくれている',(()=>{const a=R(66,[['I','cyan'],['eat','yellow'],['bread','lime'],['at home','orange'],['every day.','purple']],{s:14,h:34,p:14,g:5}),q=['だれが','どうする','何を','どこで','いつ'],px=[34,98,162,226,296];return q.map((t,i)=>T(px[i],24,t,14)+A(px[i],32,a.p[i].c,63,'ink',2.5)).join('')+a.s+T((a.p[0].x+a.p[2].x+a.p[2].w)/2,124,'中心',14)+T((a.p[3].x+a.p[4].x+a.p[4].w)/2,124,'くわしい説明',14)+Ln(a.p[0].x,107,a.p[2].x+a.p[2].w,107,'pink',4)+Ln(a.p[3].x,107,a.p[4].x+a.p[4].w,107,'tx2',4)})())],
 ['日本語には「は・を」がつくから、順番を入れかえても意味が通じる。英語には、それがない。だから**置く場所**が、だれが・何をの役を決めるんだ。','ならべるときは ①「だれが」をさがす ②「どうする」をすぐ横に置く ③ 残りを 何を → どこで → いつ の順に置く、と進めよう。'],
 '「わたしは公園でサッカーをします」を、I in the park … と始めないこと。I のすぐ次は、動作の play だよ。',
 '英語では「どこで」を小さい場所から言う。住所も、番地 → 町 → 市 → 国の順。日本の住所とは、ちょうど反対なんだ。',['e-o-q','e-o-be']);
N('e-o-q','文を作る','質問の文は、合図を先頭に',['EO'],['ますか。','ですか。','あなたは','Do you','What ','Where ','When ','Why ','Can you'],
 '質問は、たずねる言葉（What・Where など）→ do・is・can → you → 動作 の順にならべるよ。',
 [F(196,'同じ形が見えてくる',(()=>{const D=[[['','-',62],['Do','pink'],['you','cyan'],['like dogs?','yellow']],[['What','lime'],['do','pink'],['you','cyan'],['want?','yellow']],[['Where','orange'],['do','pink'],['you','cyan'],['want to go?','yellow']],[['When','purple'],['is','pink'],['your birthday?','cyan']]];return D.map((q,i)=>R(12+i*46,q.map(z=>[z[0],z[1],z[1]==='-'||/^(What|Where|When)$/.test(z[0])?66:0]),{s:15,h:34,x:20}).s).join('')})()),
  tb(['日本語','先頭の言葉'],[['〜が好きですか','Do you like 〜?'],['〜できますか','Can you 〜?'],['何時に〜','What time do you 〜?'],['どこへ〜','Where do you 〜?'],['いつですか','When is 〜?'],['なぜ〜','Why do you 〜?']])],
 ['日本語は文の最後の「か」で質問になる。英語は最後まで待たず、**はじめに「質問だよ」と知らせる**。だから合図の言葉が先頭に来るんだ。','What time・What sport のような2語の組は、はなさずに、くっつけたまま先頭に置こう。'],
 'What you like? のように do をわすれやすい。like や want を使う質問は、you の前に do が入るよ。',
 '書くときは、最後に「?」をつける。ふつうの文の「.」と同じで、わすれると文が終わっていないように見えるよ。',['e-o-sum','e-kotae']);
N('e-o-be','文を作る','「＝」の文：A is B.',['EO'],['わたしの好きな','こちらは','親切','名前は','誕生日は','才です','favorite','My name','思い出は','6年生です','得意です','住所','My dream is','近くにあります','子どもの日'],
 '「A は B です」で、A ＝ B になるときは is・am・are を真ん中に置くよ。',
 [F(190,'＝ を is に変えれば、英語の文になる',(()=>[[['My favorite color','cyan'],['is','yellow'],['blue.','lime'],'好きな色 ＝ 青'],[['This','cyan'],['is','yellow'],['my friend.','lime'],'こちら ＝ 友だち'],[['I','cyan'],['am','yellow'],['ten years old.','lime'],'わたし ＝ 10才']].map((q,i)=>R(10+i*60,q.slice(0,3),{s:15,h:32}).s+T(170,57+i*60,q[3],13)).join(''))()),
  {k:'vs',a:['＝ の文（is を使う）',['わたし ＝ 10才','I am ten.']],b:['＝ にならない文',['わたし ≠ サッカー','I like soccer.']],cap:'「わたしはサッカーが好き」は、わたし ＝ サッカーではない'}],
 ['My favorite color（わたしの好きな色）は、3語でひとかたまり。長くても、まるごと**1つの席**にすわるよ。先にかたまりを作ってから、is をつなごう。'],
 '「わたしは〜です」を、いつも I am にしない。「好きです」は I like。日本語の「です」にだまされないで。',
 'favorite（一番好きな）は、アメリカのつづり。イギリスでは favourite と u が入る。color も colour と書くよ。',['e-o-sum','e-jiko']);
N('e-o-can','文を作る',"can・can't・don't の置き場所",['EO|小5'],["can't",'I can','できません','できます','けます','泳げ','走れ','走るのが',"don't",'ではありません','ひけません','はい、'],
 "can・can't・don't は、「だれが」と「動作」の間に入れるよ。",
 [F(188,'間に、1まいだけ入る',(()=>{const D=[['','','swim well.','上手に泳ぐ'],['can','pink','swim well.','上手に泳げる'],["can't",'pink','swim well.','上手に泳げない'],["don't",'pink','like bananas.','好きではない']];return D.map(([a,k,b,j],i)=>{const y=8+i*45;return B(12,y,30,34,'I','cyan',16)+(a?B(48,y,58,34,a,k,16):B(48,y,58,34,'','-'))+B(112,y,112,34,b,'yellow',15)+T(230,y+22,j,13,'start')}).join('')})()),
  tb(['日本語','使う言葉'],[['〜できる・〜られる','**can**'],['〜できない',"**can't**"],['〜しない・好きではない',"**don't**"]]),S('nBun',{k:1,f:1})],
 ['日本語は「泳げ**ない**」と、いちばん最後で打ち消す。英語は動作の**前**で先に「ない」と知らせるんだ。話の向きが、早くわかるね。','well（上手に）や fast（速く）は、動作の**うしろ**に置く。swim well、run fast の順だよ。'],
 'I well swim は×。日本語は「上手に泳ぐ」でも、英語は swim well（泳ぐ・上手に）と反対になるよ。',
 'Yes, I can. / No, I can\'t. の「,」は、小さなひと休みの印。読むときも、Yes のあとで少し止まろう。',['e-can','e-o-sum']);
N('e-o-kako','文を作る','「いつ・どこで」は文のうしろに',['EO'],['yesterday','last ','at six','at seven','at eight','at nine','every day','朝、','夜、','by train','昨日','昨日、','去年','先週','日曜日に','with my','家族と','友だちと'],
 '「きのう」「家族と」「電車で」は、くわしい説明。文の中心ができてから、うしろに足すよ。',
 [F(206,'中心の文に、うしろからつなげていく',(()=>{const a=R(10,[['I went to Nara.','cyan']],{s:15,h:30,p:12}),b=R(76,[['I went to Nara','cyan'],['with my family.','lime']],{s:15,h:30,p:12}),c=R(142,[['I went to Nara','cyan'],['by train','orange'],['yesterday.','purple']],{s:14,h:30,p:12});return a.s+b.s+c.s+A(170,42,170,73,'pink',3.5)+A(170,108,170,139,'pink',3.5)+T(170,192,'だれと・どうやって・いつ を足す',13)})()),
  tb(['足す言葉','例'],[['だれと','**with** my friends'],['どうやって','**by** train'],['どこで','**in** the park / **at** home'],['いつ','**yesterday** / **last** summer / **at** six']])],
 ['いつを表す言葉は、文のはじめに置くこともできる。**Last summer, I went to the sea.** のように、はじめに置いたら「,」で区切るよ。まよったら、うしろに置けばだいじょうぶ。'],
 'I yesterday went … のように、「だれが」と「どうする」の間に入れない。yesterday の席は、文のうしろだよ。',
 '英語は、大事なことを先に言って、あとから説明を足していく。新聞の見出しと記事の順番に、にているね。',['e-o-sum','e-kako']);

/* ==================== リスニング ==================== */
N('e-l-sum','聞きとり','聞く前に、質問を先に読もう','EL',[],
 '先に質問を読んで「何を聞けばいいか」を決める。全部聞きとれなくても、答えは見つかるよ。',
 [{k:'flow',steps:['**質問を読む**：何を聞かれている？（いつ・どこ・だれ・何）','**選ぶ言葉をながめる**：英語で何と言うか思いうかべる','**1回目**：答えになりそうな言葉をつかまえる','**2回目**：本当に合っているか、たしかめる']},
  F(170,'強くはっきり聞こえる言葉に、耳を向ける',(()=>{const L=[['I',18,''],['want',34,'yellow'],['to',16,''],['go',34,'yellow'],['to',16,''],['Italy.',42,'lime']],w=[24,62,30,48,30,72];let x=20,s='';L.forEach(([t,h,k],i)=>{s+=B(x,92-h,w[i],h+(h>30?6:8),h>30?t:'',k,15)+(h>30?'':T(x+w[i]/2,120,t,13));x+=w[i]+7});return s+T(170,28,'大事な言葉は、強く長く読まれる',14)+T(170,150,'I・to・the などは、弱く短く読まれる',14)})())],
 ['英語は、**意味の中心になる言葉**（物の名前・動作・数）を強く言う。小さい言葉は弱くなるから、聞こえなくても、あわてなくてだいじょうぶ。','1文目がわからなくても、2文目にヒントがあることが多い。止まらずに、次を聞こう。'],
 '知っている単語が聞こえたら、すぐ選ぶ、はあぶない。選ぶ言葉には、文の中に出てきた「ちがう物」もまざっているよ。',
 '聞いた英文は、あとで文字を見ながら、まねして声に出そう。自分で言えるようになった文は、聞きとりやすくなるよ。',['e-l-kazu','e-l-hikkake']);
N('e-l-kazu','聞きとり','数・時こく・ねだんを聞き分ける','EL',['何時','いくらですか','何人','何びき','two ','twenty','hundred','at ten','何才'],
 'thirteen（13）は後ろを強く長く、thirty（30）は前を強く。数は、強く言う場所で聞き分けよう。',
 [F(214,'強く読む所が、反対になる',(()=>[['13','thir','teen','30','thir','ty'],['14','four','teen','40','for','ty'],['18','eigh','teen','80','eigh','ty']].map(([a,b,c,d,e,f],i)=>{const y=44+i*56;return T(22,y+22,a,17)+B(40,y+8,46,24,b,'',14)+B(88,y,60,38,c,'pink',17)+T(192,y+22,d,17)+B(212,y,62,38,e,'pink',17)+B(276,y+8,36,24,f,'',14)}).join('')+T(94,24,'teen（うしろが強い）',14)+T(254,24,'ty（前が強い）',14))()),
  tb(['聞かれること','待ちかまえる言葉'],[['何時','**at** six / **at** seven thirty'],['いくら','eight **hundred** yen'],['何人・何びき','**two** dogs / **twenty** children'],['何番目','**second** corner']]),
  S('nTokei',{h:7,m:0})],
 ['時こくが2つ出てくる文が多い。**I get up at six. I eat breakfast at seven.** で、朝ごはんの時こくなら、breakfast のすぐあとの数を聞こう。'],
 '最初に聞こえた数に、とびつかない。質問が「起きる時こく」か「朝ごはんの時こく」かを、先にたしかめよう。',
 '日本語は1万（10000）で区切り、英語は千（1,000）で区切る。大きな数の「,」が3けたごとなのは、英語の数え方に合わせたものなんだ。',['e-l-sum','e-ikura']);
N('e-l-itsu','聞きとり','「いつ」「どこ」を聞きとる','EL',['いつ','何曜日','何月','どこの','どこに住','どこから','on Friday','in August','in May'],
 '時は in・on・at、場所は in・at・next to のすぐあと。小さい言葉のうしろに、答えがあるよ。',
 [F(192,'小さな合図の、すぐうしろを聞く',(()=>[['on','Friday','金曜日に','purple'],['in','August','8月に','purple'],['every','Sunday','毎週日曜日','purple'],['next to','the park','公園のとなり','orange'],['from','the station','駅から','orange']].map(([a,b,j,k],i)=>{const y=8+i*36;return B(14,y,74,28,a,'pink',15)+B(94,y,106,28,b,k,15)+T(212,y+19,j,14,'start')}).join(''))()),
  tb(['まちがえやすい組','ちがい'],[['**Tuesday** 火 / **Thursday** 木','はじめの音が トゥ と サー（したを歯に当てる音）'],['**June** 6月 / **July** 7月','終わりが ン か ライ'],['**March** 3月 / **May** 5月','終わりの音が チ か エイ']])],
 ['every は「毎〜」。every Sunday は毎週日曜日、every day は毎日だよ。**every があれば、くり返していること**だとわかるね。','When I was a child は「子どものころ」、Now は「今」。時の言葉が2つあったら、どちらを聞かれたかに気をつけよう。'],
 'lived in Osaka（住んでいた）と live in Nagoya（住んでいる）。「今」を聞かれたら、過去の形ではないほうだよ。',
 'September（9月）の sept は「7」という意味の古い言葉から。大昔のローマのこよみでは、7番目の月だったんだ。',['e-inonat','e-basho']);
N('e-l-hikkake','聞きとり','but と because のうしろを聞こう','EL',['but','because','なぜ','ひけない','好きではない',"don't","can't",'好きなのは','No, I'],
 'but（でも）のうしろは反対の話、because（なぜなら）のうしろは理由。答えが、かくれている場所だよ。',
 [F(180,'but で、話の向きがひっくり返る',(()=>{const a=(x,t,k)=>B(x,20,118,44,t,k,15);return a(10,'I like apples','lime')+B(136,24,56,36,'but','pink',17)+a(200,"I don't like\ngrapes",'cyan')+T(69,84,'○ 好き',14)+T(262,84,'× 好きではない',14)+Ln(10,100,330,100,'tx2',1.5,'5 4')+B(10,112,104,38,'I like winter','lime',15)+B(120,112,84,38,'because','pink',16)+B(210,112,104,38,'I can ski','yellow',15)+T(62,170,'結果',14)+T(262,170,'理由',14)})()),
  tb(['聞こえた言葉','意味'],[["can / can't",'できる／できない'],["like / don't like",'好き／好きではない'],['No, I don\'t. I like dogs.','いいえ。犬が好き（こちらが答え）'],['too','〜も（同じ話が続く）']])],
 ["「ひけない楽器は？」と聞かれたら、**can't** のうしろを待つ。質問が「できる」か「できない」かで、聞く場所が変わるよ。",'No, I don\'t. のあとには、本当の答えが続くことが多い。No で終わりにせず、次の文まで聞こう。'],
 "can と can't は、にて聞こえる。but の前とうしろでは反対の意味になるので、but をヒントにしよう。",
 '日本語でも「でも」「なぜなら」のあとは大事な話。つなぐ言葉に気をつけるのは、国語の読みとりと同じだね。',['e-l-sum','e-riyu']);
N('e-l-kako','聞きとり','「何をしましたか」を聞きとる','EL|小6',['しましたか','見ましたか','食べましたか','作りましたか','went','saw','ate','enjoyed','思い出','夢は','したい','want to'],
 'went・ate・saw など、過去の動作の言葉と、そのすぐうしろの言葉が答えになるよ。',
 [tb(['聞こえた形','もとの形・意味','うしろを聞く'],[['**went** to','go 行った','どこへ？'],['**ate**','eat 食べた','何を？'],['**saw**','see 見た','何を？'],['**made**','make 作った','何を？'],['**read**（レッド）','read 読んだ','何を・何さつ？'],['**ran** / **swam**','run 走った／swim 泳いだ','どこで？'],['**took**','take 乗った・とった','乗り物・写真']]),
  F(150,'終わったことか、これからのことか',Ln(20,70,310,70,'tx2',3)+C(170,70,7,'yellow')+T(170,96,'今',14)+B(20,16,124,34,'I went to 〜.','purple',16)+T(82,96,'もう終わったこと',13)+B(196,16,134,34,'I want to 〜.','pink',16)+T(262,96,'これから したいこと',13)+T(170,132,'went と want は、音がにているよ！',14))],
 ['2つの文で「行った場所」→「そこでしたこと」と続くことが多い。**There は「そこで」**。前の文に出た場所のことだよ。','夢の話は My dream is to be 〜. か I want to be 〜.。仕事の名前は、be のうしろに来るよ。'],
 'went（行った）と want（〜したい）を聞きちがえやすい。yesterday や last があれば went、うしろに to go があれば want だよ。',
 '過去の ed は、いつも「エド」と読むわけではない。played は「プレイド」、watched は「ワッチト」、visited は「ヴィジティド」に近い音だよ。',['e-kako','e-l-itsu']);

/* ==================== 英作文 ==================== */
N('e-c-sum','英語で書く','英文を書く、4つのやくそく','EC',['自分の名前','食べ物を','教科を'],
 '大文字で始める・言葉の間をあける・最後にピリオド・I はいつも大文字。この4つを、最後にたしかめよう。',
 [F(196,'同じ文でも、書き方で読みやすさが変わる',X(20,30,7)+B(40,12,288,38,'ilikecats','',17)+OK(20,92,8)+R(74,[['I','cyan'],['like','yellow'],['cats','lime'],['.','pink']],{s:19,h:38,g:14,x:44}).s+[[57.5,'①大文字'],[152,'②間をあける'],[246.5,'③ピリオド']].map(([x,t])=>A(x,138,x,116,'pink',3)+T(x,153,t,13)).join('')+T(18,184,'④ I（わたし）は、文のとちゅうでも大文字',13,'start')),
  tb(['大文字で始める言葉','例'],[['文の最初','**M**y name is Ken.'],['人・国・町の名前','**K**en / **J**apan / **O**saka'],['月・曜日','**M**ay / **S**unday'],['わたし','**I**']])],
 ['日本語は言葉の間をあけないけれど、英語はあける。目安は**小文字 o が1こ入るくらい**。ここがつまると、別の言葉に見えてしまうんだ。','お手本とくらべるときは、①意味 ②順番 ③この4つのやくそく、の順にたしかめよう。お手本とちがう言葉でも、正しい文なら○だよ。'],
 'ピリオド「.」は、日本語の「。」とちがう。小さな黒い点を、線の上にちょこんと置くよ。',
 '全部大文字の HELLO! は、どなっているように見えることがある。書き方で、声の大きさまで伝わるんだね。',['e-c-jiko','e-o-sum']);
N('e-c-jiko','英語で書く','自分のことを書く、お手本','EC|小5',['好きな','できる','できない','誕生日','時刻','しょうかい'],
 '型の「〜」に、自分の言葉を入れるだけ。まず型を1つ選んで、書いてみよう。',
 [F(214,'〜 の所を、自分の言葉に入れかえよう',(()=>[["I'm",'Ken.','名前'],['I like','tennis.','好きなもの'],['I can','play the piano.','できること'],["I can't",'swim fast.','できないこと'],['My birthday is','June fifth.','たんじょう日'],['I get up at','six thirty.','起きる時こく']].map(([a,b,j],i)=>{const y=6+i*34;return B(8,y,110,28,a,'cyan',14)+B(122,y,114,28,b,'lime',14)+T(243,y+19,j,13,'start')}).join(''))()),
  tb(['2文のつなげ方','例'],[['好き ＋ 理由','I like cats. **They are** cute.'],['人 ＋ 人がら','This is Aki. **She is** kind.'],['名前 ＋ 好きなもの',"I'm Ken. **I like** tennis."]])],
 ['2文目は、1文目に出たものを **They・She・He・It** で受ける。cats は2ひき以上だから They、Aki は1人の女の子だから She だね。','「好きな動物」を書くときは、その動物全体が好きなので、I like cat**s**. と s をつけよう。'],
 'can のうしろは、もとの形。I can playing や I can to swim にしないで、I can play、I can swim と書こう。',
 '「何を書こう？」とまよったら、ほんとうのことを書くのが一番。自分のことだと、言葉も覚えやすいよ。',['e-c-sum','e-suki']);
N('e-c-omoide','英語で書く','思い出を書く、お手本',['EC'],['思い出','夏休み','食べたもの','行った場所','行事の思い出','My best memory','went','行事'],
 '「行った → した → どうだった」の順に書こう。動作の言葉は、過去の形にそろえるよ。',
 [S('nSan',{p:0,a:2}),
  tb(['書きたいこと','型'],[['行った所','I **went to** the sea.'],['楽しんだこと','I **enjoyed** swimming.'],['食べたもの','I **ate** watermelon.'],['見たもの','We **saw** many temples.'],['行事があった','We **had** a sports day.'],['感想','It **was** fun. / It **was** delicious.']])],
 ['感想の文があると、読む人に気持ちが伝わる。**It was ＋ ようすの言葉** の1つの型で、fun・great・exciting・delicious と、いろいろ書けるよ。'],
 '1文目を went で書いたら、2文目も過去の形で。I went to the sea. I enjoy swimming. だと、時がずれてしまうよ。',
 '日本語の日記も「行った・食べた・楽しかった」と書くね。英語の日記も、この3文から始められるよ。',['e-omoide','e-c-sum']);
N('e-c-yume','英語で書く','夢・したいこと・町を書く、お手本',['EC'],['夢','中学校','行きたい','行ってみたい','やりたい','町','おすすめ','感謝','がんばりたい','国','卒業'],
 'これからのことは I want to 〜.、町にある物は We have 〜.。まず型を選んで、理由や説明を1文足そう。',
 [F(206,'1文目 ＋ くわしい2文目',(()=>[['夢','I want to be a doctor.','I want to help people.','pink'],['国','I want to go to Canada.','I want to see the mountains.','orange'],['町','We have a nice castle.','You can see it from the station.','cyan']].map(([k,a,b,c],i)=>{const y=8+i*66;return C(26,y+28,18,c,k,15)+B(54,y,276,26,a,c,14)+B(54,y+30,276,26,b,'',14)}).join(''))()),
  tb(['書きたいこと','型'],[['夢','My dream is **to be** a teacher.'],['中学校でしたいこと','I want to **join** the brass band.'],['楽しみたい行事','I want to **enjoy** the school festival.'],['がんばりたいこと','I want to **do my best** in the contest.'],['お礼','**Thank you for** teaching me.']])],
 ['2文目は「どうして？」「そこで何をする？」「どこで見られる？」と、読む人が**次に聞きたくなること**を考えて書こう。','「〜してくれてありがとう」は Thank you for のうしろを **ing** の形にする。teach → teaching だね。'],
 'I want to a doctor. は be がわすれられている。「なる」のときは be、「する」のときは動作の言葉だよ。',
 '文を長くするより、短い文を2つ書くほうが、まちがいがへって伝わりやすい。まずは短い文から、書いてみよう。',['e-yume','e-c-sum']);
/* どの言葉にも当たらない問題は、先にならぶカードを出すので、単元のまとめを前にする */
const H=['e-o-sum','e-l-sum','e-c-sum','e-chu','e-omoide','e-yume','e-want','e-aisatsu','e-suki','e-can','e-tsuki','e-jikan','e-michi','e-chumon','e-hito','e-machi'];
[...H.map(i=>L0.find(n=>n.id===i)),...L0.filter(n=>!H.includes(n.id))].forEach(n=>NOTES.push(n));
}
