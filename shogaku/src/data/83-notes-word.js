/* くわしい解説カード：英単語のなかま（小学校）と、不規則な過去の形。書き方は docs/NOTES-SPEC.md。re は英単語そのものに当てる */
(function(){
const T=(x,y,s,a,fs)=>'<text x="'+x+'" y="'+y+'" font-size="'+(fs||14)+'" text-anchor="'+(a||'middle')+'" fill="var(--ink)">'+s+'</text>';
const TO=(x,y,s,a,fs)=>'<text x="'+x+'" y="'+y+'" font-size="'+(fs||14)+'" text-anchor="'+(a||'middle')+'" fill="var(--on)">'+s+'</text>';
const R=(x,y,w,h,f,r)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r==null?6:r)+'" fill="'+(f?'var(--'+f+')':'none')+'" stroke="var(--ink)" stroke-width="2"/>';
const C=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f?'var(--'+f+')':'none')+'" stroke="var(--ink)" stroke-width="2"/>';
const DOT=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--ink)"/>';
const EL=(x,y,a,b,f)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+(f?'var(--'+f+')':'none')+'" stroke="var(--ink)" stroke-width="2"/>';
const PG=(p,f)=>'<polygon points="'+p+'" fill="var(--'+f+')" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>';
const PA=(d,f,w)=>'<path d="'+d+'" fill="'+(f?'var(--'+f+')':'none')+'" stroke="var(--ink)" stroke-width="'+(w||2)+'" stroke-linecap="round" stroke-linejoin="round"/>';
const B=(x,y,w,h,s,f,fs)=>{fs=fs||14;const ls=s.split('|'),n=ls.length;let o=R(x,y,w,h,f);ls.forEach((l,i)=>{o+=(f==='pn'?T:TO)(x+w/2,Math.round(y+h/2-(n-1)*(fs+3)/2+i*(fs+3)+fs*.35),l,'middle',fs)});return o};
const L=(x1,y1,x2,y2,w,d)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="var(--ink)" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
const AR=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),c=Math.cos(a),s=Math.sin(a),bx=x2-11*c,by=y2-11*s,f=v=>Math.round(v*10)/10;return L(x1,y1,f(bx),f(by),2.5)+'<polygon points="'+f(x2)+','+f(y2)+' '+f(bx-5*s)+','+f(by+5*c)+' '+f(bx+5*s)+','+f(by-5*c)+'" fill="var(--ink)"/>'};
/* 人（胸から上）・顔・太陽・月・雲 */
const MAN=(x,y,f)=>PA('M'+(x-14)+' '+(y+34)+' Q'+(x-14)+' '+(y+13)+' '+x+' '+(y+13)+' Q'+(x+14)+' '+(y+13)+' '+(x+14)+' '+(y+34)+' Z',f)+C(x,y,10,'pn');
const FACE=(x,y,r,f,eye,mouth)=>C(x,y,r,f)+eye+mouth;
const SUN=(x,y,r)=>{let o='';for(let i=0;i<8;i++){const a=i*Math.PI/4,q=v=>Math.round(v*10)/10;o+=L(q(x+(r+4)*Math.cos(a)),q(y+(r+4)*Math.sin(a)),q(x+(r+10)*Math.cos(a)),q(y+(r+10)*Math.sin(a)),2.5)}return o+C(x,y,r,'yellow')};
const MOON=(x,y,r)=>PA('M'+(x+r*.4)+' '+(y-r)+' A'+r+' '+r+' 0 1 0 '+(x+r*.4)+' '+(y+r)+' A'+r*1.15+' '+r*1.15+' 0 0 1 '+(x+r*.4)+' '+(y-r)+' Z','yellow');
const CLOUD=(x,y,f)=>PA('M'+(x-20)+' '+(y+10)+' a10 10 0 0 1 2 -19 a14 14 0 0 1 26 -4 a11 11 0 0 1 12 23 Z',f||'pn');
const STAR=(x,y,r,f)=>{let p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.42:r;p.push(Math.round((x+q*Math.cos(a))*10)/10+','+Math.round((y+q*Math.sin(a))*10)/10)}return PG(p.join(' '),f||'yellow')};
const TREE=(x,y)=>R(x-4,y-16,8,16,'orange',0)+C(x,y-28,16,'green');
const SV=(h,s,cap)=>({k:'svg',svg:'<svg viewBox="0 0 340 '+h+'">'+s+'</svg>',cap:cap||''});
const TB=(head,rows,cap)=>({k:'table',head,rows,cap:cap||''});
const EX=(rows,cap)=>({k:'steps',rows,cap:cap||''});
const VS=(a,al,b,bl,cap)=>({k:'vs',a:[a,al],b:[b,bl],cap:cap||''});
/* 「英語:意味」の配列を、4列の表にする */
const WT=(a,cap)=>{const r=[];for(let i=0;i<a.length;i+=2){const p=a[i].split(':'),q=(a[i+1]||':').split(':');r.push([p[0],p[1],q[0],q[1]])}return TB(['英語','意味','英語','意味'],r,cap)};
const W=s=>'^('+s.split(',').map(x=>x.trim().replace(/\./g,'\\.')).join('|')+')$';
const V=s=>'(^|\\s)('+s.split(',').join('|')+')$';
const P=n=>NOTES.push(Object.assign({s:'英',u:'英単語のなかま',kw:[],for:['EW']},n));
const PV=n=>NOTES.push(Object.assign({s:'英',u:'不規則な過去の形',kw:[],for:['EV']},n));

/* ===== あいさつ・人・数・色・日付 ===== */
P({id:'w-greet',t:'あいさつと返事のことば',re:W('hello,hi,goodbye,good morning,good afternoon,good evening,good night,thank you,please,sorry,yes,no,OK,wow,oh'),
 point:'あいさつは、時間で変わるよ。Good night は会ったときではなく、「おやすみ」と別れるときの言葉。',
 fig:[SV(150,[8,90,172,254].map((x,i)=>B(x,72,78,44,['Good|morning','Good|afternoon','Good|evening','Good|night'][i],['yellow','cyan','orange','purple'][i],13)+T(x+39,138,['朝','午後','夕方から夜','ねる前'][i],'middle',13)).join('')+PA('M31 56 A16 16 0 0 1 63 56 Z','yellow')+L(17,56,77,56)+SUN(129,36,12)+PA('M195 56 A16 16 0 0 1 227 56 Z','orange')+L(181,56,241,56)+MOON(290,38,14),'1日のあいさつ'),
  WT(['hello:こんにちは','hi:やあ（気軽）','thank you:ありがとう','sorry:ごめんなさい','please:お願いします','goodbye:さようなら','yes:はい','no:いいえ','OK:いいよ','wow:わあ（おどろき）','oh:おお（気づき）',':'],'会ったとき・別れるとき・返事')],
 body:['**hello と hi** は、一日中いつでも使える。hi は、友だちどうしの気軽な言い方だよ。','**please** は、たのむ言葉に付けると、ていねいになる。Water, please.（お水をお願いします）のように使おう。'],
 miss:'Good night は「おやすみ」。夜、人に会ったときのあいさつは Good evening. だよ。',
 more:'goodbye は、昔の God be with you が短くなった言葉。「神様がいっしょにいますように」という意味だよ。別れる人を思う気持ちが入っているんだ。',link:['w-daily','w-pron']});
P({id:'w-pron',t:'人やものを さす言葉',re:W('I,you,he,she,we,they,it,this,that,name'),
 point:'だれのことを言っているかで、言葉が変わる。自分は I、相手は you、ほかの人は he・she・they だよ。',
 fig:[SV(196,[[8,'I','わたし',1,'yellow'],[91,'you','あなた',1,'cyan'],[174,'he','彼',1,'lime'],[257,'she','彼女',1,'orange']].map(a=>MAN(a[0]+20,20,a[4])+T(a[0]+42,28,a[1],'start',16)+T(a[0]+36,72,a[2],'middle',13)).join('')+L(8,84,332,84,1.5,'4 4')+MAN(34,112,'yellow')+MAN(66,112,'cyan')+MAN(98,112,'lime')+T(66,168,'we','middle',16)+T(66,186,'わたしたち','middle',13)+MAN(208,112,'lime')+MAN(240,112,'orange')+MAN(272,112,'lime')+T(240,168,'they','middle',16)+T(240,186,'彼ら・彼女たち','middle',13),'上は1人、下は2人以上（you は「あなたたち」にも使う）'),
  SV(120,MAN(34,40,'yellow')+B(66,42,40,30,'本','orange',14)+T(88,96,'this（これ）','middle',14)+AR(150,57,236,57)+T(192,44,'はなれている','middle',13)+B(250,42,40,30,'本','cyan',14)+T(270,96,'that（あれ・それ）','middle',14),'近くのものは this、はなれたものは that')],
 body:['**I** は、仲間（なかま）がふえると **we**。**he・she** は、2人以上になると **they** に変わる。they は、ものにも使えるよ。','一度出てきたものは **it**（それ）で言いかえる。What’s this? — It’s a pen. のように答えよう。'],
 miss:'I は、文のとちゅうでも、いつも大文字。he は男の人、she は女の人だよ。',
 more:'人をしょうかいするときは This is Ken.（こちらはケンです）と言う。This は「この人」にも使えるんだ。name は My name is 〜. で自分の名前を言うときに使うよ。',link:['w-people','w-greet']});
P({id:'w-num1',t:'0から12までの数',re:W('zero,one,two,three,four,five,six,seven,eight,nine,ten,eleven,twelve'),
 point:'1から12までは、1つずつちがう名前。時計の数字といっしょに、声に出して覚えよう。',
 fig:[SV(252,C(170,126,116,'pn')+'one,two,three,four,five,six,seven,eight,nine,ten,eleven,twelve'.split(',').map((w,i)=>{const a=(i+1)*Math.PI/6,q=(r,k)=>Math.round((k?126-r*Math.cos(a):170+r*Math.sin(a))*10)/10;return T(q(91),q(93,1)+5,w,'middle',14)+T(q(58),q(58,1)+5,String(i+1),'middle',15)}).join('')+DOT(170,126,4)+L(170,126,170,92,3)+L(170,126,151,115,4),'時計で見る 1〜12（この時計は ten o’clock）'),
  TB(['まちがえやすい語','こう読む','気をつける所'],[['one','ワン','o から始まる'],['two','トゥー','w は読まない'],['eight','エイト','gh は読まない'],['twelve','トゥウェルヴ','最後は ve']],'カタカナは、だいたいの音')],
 body:['時こくも数で言える。**It’s ten o’clock.**（10時だよ）。年れいも I’m eleven. で通じるよ。','電話番号は、数を1つずつ読む。**0 は zero** と言おう。'],
 miss:'four（4）には u があるよ。「〜のために」の for と、音がにている。',
 more:'12こで1組を、英語で dozen（ダズン）と言う。日本語の「ダース」は、この言葉から来たよ。えんぴつ1ダースは12本だね。',link:['w-num2','w-daily']});
P({id:'w-num2',t:'-teen と -ty の数',re:W('thirteen,fourteen,fifteen,sixteen,seventeen,eighteen,nineteen,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety,hundred'),
 point:'-teen は「10といくつ」、-ty は「10がいくつ」。thirteen は13、thirty は30だよ。',
 fig:[SV(170,(()=>{const rod=(x,f)=>{let o='';for(let i=0;i<10;i++)o+=R(x,24+i*9,12,9,f,0);return o};return T(80,16,'thirteen ＝ 13','middle',14)+rod(44,'cyan')+[0,1,2].map(i=>R(76,96-i*9,12,9,'orange',0)).join('')+T(82,132,'10 と 3','middle',14)+T(80,156,'うしろを強く読む','middle',13)+L(170,8,170,162,1.5,'4 4')+T(258,16,'thirty ＝ 30','middle',14)+rod(226,'cyan')+rod(252,'cyan')+rod(278,'cyan')+T(258,132,'10 が 3つ','middle',14)+T(258,156,'前を強く読む','middle',13)})(),'10のぼうの数でくらべよう'),
  TB(['もとの数','10といくつ','10がいくつ'],[['two','twelve 12','twenty 20'],['three','thirteen 13','thirty 30'],['four','fourteen 14','forty 40'],['five','fifteen 15','fifty 50'],['six','sixteen 16','sixty 60'],['seven','seventeen 17','seventy 70'],['eight','eighteen 18','eighty 80'],['nine','nineteen 19','ninety 90']],'100は one hundred')],
 body:['**teen は ten（10）のなかま**。だから fourteen は「4と10」で14になる。','21からは **twenty-one** のように、間に「-」を入れてつなぐ。25は twenty-five だよ。'],
 miss:'40は forty。four には u があるのに、forty には u がない。5も、fifteen・fifty で「fif」に変わるよ。',
 more:'13才から19才の人を teenager（ティーンエイジャー）と言う。13から19は、どれも数の終わりに teen が付くからだよ。',link:['w-num1','w-shop']});
P({id:'w-color',t:'色のことば',re:W('red,blue,yellow,green,pink,orange,purple,brown,black,white,gray,gold,silver,color'),
 point:'色の言葉は、ものの前に置く。「赤いりんご」は a red apple。日本語と同じならび方だよ。',
 fig:[SV(140,R(50,20,240,64,'pn',32)+C(100,52,24,'green')+C(170,52,24,'yellow')+C(240,52,24,'red')+T(100,106,'green','middle',15)+T(170,106,'yellow','middle',15)+T(240,106,'red','middle',15)+T(100,128,'青信号','middle',13)+T(170,128,'黄信号','middle',13)+T(240,128,'赤信号','middle',13),'「青信号」は、英語では green light（緑の光）'),
  TB(['色','意味','身のまわりのもの'],[['red','赤','りんご・いちご'],['blue','青','晴れた空・海'],['yellow','黄色','バナナ・レモン'],['green','緑','木の葉・きゅうり'],['orange','オレンジ色','みかん・にんじん'],['purple','むらさき','ぶどう・なす'],['pink','ピンク','さくらの花・もも'],['brown','茶色','土・チョコレート'],['black','黒','かみの毛・夜空'],['white','白','雪・牛乳'],['gray','灰色','ぞう・雨の日の雲'],['gold','金色','金メダル'],['silver','銀色','銀メダル']],'色と、その色のもの')],
 body:['色をたずねるときは **What color do you like?**（何色が好き？）。color をうしろにつなげて聞くよ。','**orange** は、くだものの「オレンジ」と同じ言葉。くだものの色が、そのまま色の名前になったんだ。'],
 miss:'日本語で「青りんご」「青信号」と言うものは、英語では green。日本語の「青」は、緑もふくむことがあるんだね。',
 more:'紅茶は英語で black tea（黒いお茶）、緑茶は green tea。同じお茶でも、国によって、どこの色を見て名前を付けたかがちがうよ。',link:['w-fruit','w-size']});
P({id:'w-day',t:'曜日は -day のなかま',re:W('Sunday,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday'),
 point:'曜日は、ぜんぶ -day（日）で終わる。最初の文字は、いつも大文字で書くよ。',
 fig:[SV(118,'Sun,Mon,Tue,Wed,Thu,Fri,Sat'.split(',').map((w,i)=>B(8+i*46.5,34,45,40,w,i===0?'red':i===6?'cyan':'pn',14)+T(30.5+i*46.5,94,'日月火水木金土'[i],'middle',15)).join('')+T(170,22,'1週間（短い書き方）','middle',13),'カレンダーでは、3文字に短くすることが多い'),
  TB(['英語','意味','手がかり'],[['Sunday','日曜日','sun（太陽）の日'],['Monday','月曜日','moon（月）の日'],['Tuesday','火曜日','Tues ＋ day'],['Wednesday','水曜日','d は読まない'],['Thursday','木曜日','Thurs ＋ day'],['Friday','金曜日','Fri ＋ day'],['Saturday','土曜日','土星 Saturn の日']],'前の部分を覚えれば、あとは day')],
 body:['「〜曜日に」と言うときは **on** を付ける。on Sunday（日曜日に）のように使うよ。','**Sunday は太陽、Monday は月**。日本語の「日」「月」と同じだね。遠い国どうしなのに、もとの考え方がつながっているんだ。'],
 miss:'Tuesday（火）と Thursday（木）は、つづりも音もにている。Tu か Thu かを見て、見分けよう。',
 more:'Wednesday は「ウェンズデイ」と読む。つづりを覚えるときは「ウェド・ネス・デイ」と、書いてあるとおりに読んでみるといいよ。',link:['w-month','w-when']});
P({id:'w-month',t:'12か月の名前と季節',re:W('January,February,March,April,May,June,July,August,September,October,November,December'),
 point:'月の名前も、最初は大文字。9月から12月は、September のように -ber で終わるよ。',
 fig:[SV(196,[['春','March,April,May','lime'],['夏','June,July,August','cyan'],['秋','September,October,November','orange'],['冬','December,January,February','purple']].map((r,j)=>T(22,34+j*46,r[0],'middle',16)+r[1].split(',').map((m,i)=>B(42+i*98,8+j*46,94,40,((j*3+i+2)%12+1)+'月|'+m,r[2],13)).join('')).join(''),'日本の季節で分けた12か月'),
  TB(['短い書き方','月','短い書き方','月'],[['Jan.','1月','Jul.','7月'],['Feb.','2月','Aug.','8月'],['Mar.','3月','Sep.','9月'],['Apr.','4月','Oct.','10月'],['May','5月','Nov.','11月'],['Jun.','6月','Dec.','12月']],'カレンダーで見る短い書き方')],
 body:['「〜月に」は **in** を使う。in July（7月に）。日にちまで言うときは on July 7th のように on になるよ。','「何月生まれ？」と聞かれたら、**My birthday is in May.** のように答えよう。'],
 miss:'June（6月）と July（7月）がまざりやすい。夏休みが始まる7月は、y で終わる July と覚えよう。',
 more:'October の octo は「8」の意味。たこ（octopus）は足が8本だね。昔のローマのこよみは3月から始まり、10月は8番目の月だったんだ。',link:['w-day','w-season']});

/* ===== 食べ物 ===== */
P({id:'w-fruit',t:'くだものと やさい',re:W('apple,banana,grape,peach,melon,lemon,strawberry,cherry,pineapple,watermelon,fruit,potato,tomato,carrot,onion,cucumber,cabbage,vegetable'),
 point:'2つ以上なら、うしろに s を付ける。「りんごが好き」も、I like apples. と s を付けて言うよ。',
 fig:[SV(150,C(48,46,20,'red')+PA('M48 27 Q48 18 54 14',null,3)+T(48,88,'an apple','middle',14)+T(48,108,'1こ','middle',13)+AR(86,46,122,46)+[150,188,226].map(x=>C(x,46,17,'red')+PA('M'+x+' 30 Q'+x+' 22 '+(x+5)+' 18',null,3)).join('')+T(188,88,'apples','middle',14)+T(188,108,'2こ以上は s','middle',13)+B(262,30,70,34,'cherry','pn',14)+T(297,88,'cherries','middle',14)+T(297,108,'y → ies','middle',13)+T(170,138,'strawberry も strawberries になる','middle',13),'数で形が変わる'),
  WT(['apple:りんご','banana:バナナ','grape:ぶどう','peach:もも','melon:メロン','watermelon:すいか','lemon:レモン','pineapple:パイナップル','strawberry:いちご','cherry:さくらんぼ'],'くだもの（fruit）'),
  WT(['potato:じゃがいも','tomato:トマト','carrot:にんじん','onion:たまねぎ','cucumber:きゅうり','cabbage:キャベツ'],'やさい（vegetable）')],
 body:['a・i・u・e・o の音で始まる語の前は、a ではなく **an**。an apple、an onion と言うよ。','**ぶどうは grapes** と言うことが多い。grape だけだと、ひとつぶのぶどうのことになるからだよ。'],
 miss:'potato と tomato は、2つ以上のとき es を付ける。potatoes、tomatoes だよ。',
 more:'言葉がくっついた名前をさがそう。watermelon は water（水）＋ melon。すいかは、水分がたっぷりだね。pineapple には apple が入っているよ。',link:['w-meal','w-color']});
P({id:'w-meal',t:'食事と メニューのことば',re:W('rice,bread,egg,milk,water,tea,juice,cake,cookie,ice cream,pizza,salad,soup,sandwich,hamburger,spaghetti,curry,noodles,food,menu,dessert,steak,parfait,french fries,sausage'),
 point:'お店では I’d like 〜.（〜をお願いします）と注文する。飲み物やごはんは、ふつう1こ2こと数えないよ。',
 fig:[SV(196,R(12,10,316,176,'pn',10)+T(170,32,'MENU','middle',17)+L(24,42,316,42)+[['Food','steak,hamburger,spaghetti,curry','yellow'],['Drink','water,milk,tea,juice','cyan'],['Dessert','cake,ice cream,parfait,cookies','orange']].map((c,i)=>B(20+i*102,50,96,28,c[0],c[2],14)+c[1].split(',').map((w,k)=>T(68+i*102,100+k*22,w,'middle',14)).join('')).join(''),'メニュー（menu）は3つに分けて見よう'),
  TB(['日本語','英語','ちがい'],[['フライドポテト','french fries','potato と言わない'],['パン','bread','ポルトガル語から来た'],['ごはん・米','rice','どちらも rice'],['アイス','ice cream','ice だけだと「氷」']],'カタカナのまま言うと、通じにくいもの'),
  WT(['egg:たまご','salad:サラダ','soup:スープ','sandwich:サンドイッチ','noodles:めん','sausage:ソーセージ','pizza:ピザ','cookie:クッキー'],'そのほかの食べ物')],
 body:['水や牛乳は、形が決まっていない。だから a glass of milk（コップ1ぱいの牛乳）のように、**入れ物で数える**よ。','朝・昼・晩の食事の名前は、breakfast・lunch・dinner。食べ物ぜんぶをまとめて **food** と言う。'],
 miss:'dessert（デザート）は s が2つ。1つだけの desert は「さばく」だよ。',
 more:'hamburger は、ドイツの町ハンブルクの名前から来た言葉。中に入っているのは、ハム（ham）ではなく、ふつうは牛肉だね。',link:['w-meat','w-taste']});
P({id:'w-meat',t:'動物の名前と 肉の名前',re:W('fish,meat,chicken,beef,pork'),
 point:'牛は cow、牛肉は beef。英語では、動物と肉とで名前がちがうことがあるよ。',
 fig:[SV(196,[['cow','牛','beef','牛肉','yellow'],['pig','ぶた','pork','ぶた肉','orange'],['chicken','にわとり','chicken','とり肉','lime'],['fish','魚','fish','魚（食べ物）','cyan']].map((r,i)=>B(14,10+i*46,130,38,r[0]+'　'+r[1],r[4],14)+AR(150,29+i*46,190,29+i*46)+B(196,10+i*46,132,38,r[2]+'　'+r[3],r[4],14)).join(''),'左が動物、右が食べ物'),
  VS('名前が変わる',['cow → beef','pig → pork'],'名前が同じ',['chicken → chicken','fish → fish'],'肉ぜんぶは meat')],
 body:['日本語は「牛＋肉」のように、動物の名前に肉を付ける。英語は、**beef や pork という別の名前**を使うんだ。','**fish** は、何びきいても、ふつう形が同じ。two fish（2ひきの魚）と言うよ。'],
 miss:'英語の meat には、ふつう魚は入らない。だから meat と fish を分けて言うよ。',
 more:'beef や pork は、昔のフランス語からイギリスに入った言葉。動物の cow や pig は、もっと昔から英語にあった言葉なんだ。名前がちがうのは、そのためだよ。',link:['w-meal','w-animal']});
P({id:'w-taste',t:'味のことば',re:W('delicious,tasty,sweet,sour,salty,spicy,bitter'),
 point:'It’s sweet.（あまい）のように、It’s のあとに味の言葉を置けば、味を伝えられるよ。',
 fig:[SV(200,[['sweet','あまい','ケーキ・いちご','orange'],['sour','すっぱい','レモン・うめぼし','yellow'],['salty','しょっぱい','海の水・しお','cyan'],['spicy','からい','カレー・とうがらし','red'],['bitter','にがい','コーヒー・ゴーヤ','lime']].map((r,i)=>B(12,8+i*38,78,32,r[0],r[3],15)+T(100,29+i*38,r[1],'start',14)+L(178,24+i*38,192,24+i*38)+T(200,29+i*38,r[2],'start',13)).join(''),'味の言葉と、食べ物の例'),
  EX([['salt（しお）＋ y','salty しょっぱい'],['taste（味）→ tasty','味がよい＝おいしい'],['spice（スパイス）→ spicy','スパイスがきいて、からい']],'y を付けると「〜な」という言葉になる')],
 body:['「おいしい」は **delicious** と **tasty**。delicious は「とてもおいしい」という強い言い方だよ。','食べた感想は It was delicious.（おいしかった）。レストランや給食の話で使ってみよう。'],
 miss:'delicious は、もう「とてもおいしい」の意味。very を付けずに、そのまま言うことが多いよ。',
 more:'「からい」は hot とも言う。でも hot は「熱い」の意味もある。This curry is hot. は、熱いのか、からいのか、場面で考えるんだ。',link:['w-meal','w-season']});

/* ===== 動物・人・体 ===== */
P({id:'w-animal',t:'身近な動物のなかま',re:W('dog,cat,bird,rabbit,mouse,horse,cow,pig,sheep,duck,animal'),
 point:'動物も、2ひき以上なら s を付ける。でも sheep は変わらず、mouse は mice に変わるよ。',
 fig:[SV(140,(()=>{const sh=(x,y)=>EL(x,y,19,13,'pn')+EL(x-19,y-5,7,8,'yellow')+DOT(x-21,y-7,1.8)+L(x-8,y+13,x-8,y+24,3)+L(x+8,y+13,x+8,y+24,3);return sh(48,48)+AR(82,46,116,46)+sh(158,48)+sh(212,48)+sh(266,48)+T(48,98,'one sheep','middle',15)+T(212,98,'three sheep','middle',15)+T(170,126,'何びきでも sheep のまま','middle',14)})(),'ひつじは、形が変わらない'),
  TB(['1ぴき','2ひき以上','どうなる？'],[['a dog','dogs','s を付ける'],['a cat','cats','s を付ける'],['a mouse','mice','形が変わる'],['a sheep','sheep','変わらない']],'数で形が変わる'),
  WT(['dog:犬','cat:ねこ','bird:鳥','rabbit:うさぎ','horse:馬','cow:牛','pig:ぶた','duck:あひる'],'家や牧場で会える動物')],
 body:['「犬が好き」は **I like dogs.** と s を付ける。世の中の犬ぜんぶが好き、という意味になるからだよ。','**animal** は、動物をまとめて言う言葉。What animal do you like? で、好きな動物を聞けるよ。'],
 miss:'duck は「あひる・かも」。日本語では分けるけれど、英語ではどちらも duck と言うよ。',
 more:'パソコンのマウスも、同じ mouse。小さくて、しっぽのようなコードが付いた形が、ねずみににているからだよ。',link:['w-wild','w-meat']});
P({id:'w-wild',t:'野生の動物と 海の生き物',re:W('monkey,bear,lion,tiger,elephant,giraffe,panda,fox,frog,snake,turtle,penguin,dolphin,whale,shark'),
 point:'すんでいる所で分けると、覚えやすい。I can see 〜.（〜が見える）で、動物園の話もできるよ。',
 fig:[SV(206,R(8,8,324,90,'lime',8)+R(8,98,324,100,'cyan',8)+TO(20,28,'陸','start',15)+'monkey,bear,lion,tiger,snake'.split(',').map((w,i)=>TO(74+i*56,30,w,'middle',14)).join('')+'elephant,giraffe,panda,fox'.split(',').map((w,i)=>TO(72+i*74,54,w,'middle',14)).join('')+TO(20,186,'海','start',15)+R(62,72,216,50,'yellow',8)+TO(170,92,'水と陸の両方','middle',13)+TO(170,112,'frog　turtle　penguin','middle',14)+'dolphin,whale,shark'.split(',').map((w,i)=>TO(90+i*82,152,w,'middle',15)).join('')+'イルカ,くじら,サメ'.split(',').map((w,i)=>TO(90+i*82,174,w,'middle',13)).join(''),'すんでいる所のちがい（おもな所）'),
  WT(['monkey:さる','bear:くま','lion:ライオン','tiger:トラ','elephant:ぞう','giraffe:キリン','fox:きつね','snake:へび','frog:かえる','turtle:かめ'],'つづりの長い elephant・giraffe は、声に出して')],
 body:['**elephant** は e から始まるので、an elephant。a ではなく an を付けるよ。','できることも言える。Dolphins **can** jump.（イルカはとべる）、Penguins **can’t** fly.（ペンギンは飛べない）。'],
 miss:'frog（かえる）の2文字目は、l ではなく r。giraffe は、f が2つと最後の e に注意しよう。',
 more:'イルカとくじらは、サメとちがって魚のなかまではない。わたしたちと同じように肺（はい）で息をするので、水の上に顔を出すんだ。理科ともつながるね。',link:['w-animal','w-nature']});
P({id:'w-family',t:'家族のよび名',re:W('father,mother,brother,sister,grandfather,grandmother,family'),
 point:'英語では、兄も弟も brother、姉も妹も sister。年上か年下かは、ふつう言わないよ。',
 fig:[SV(226,B(28,8,128,44,'grandfather|祖父','cyan',14)+B(184,8,128,44,'grandmother|祖母','orange',14)+L(156,30,184,30)+L(170,30,170,66)+L(108,66,170,66)+L(108,66,108,84)+B(56,84,104,44,'father|父','cyan',14)+B(196,84,104,44,'mother|母','orange',14)+L(160,106,196,106)+L(178,106,178,148)+L(62,148,278,148)+L(62,148,62,166)+L(170,148,170,166)+L(278,148,278,166)+B(12,166,100,48,'brother|兄・弟','cyan',14)+B(130,166,80,48,'I|わたし','yellow',14)+B(228,166,100,48,'sister|姉・妹','orange',14),'わたしから見た家族（図の祖父母は、父の父と母）'),
  EX([['grand ＋ father','grandfather 祖父'],['grand ＋ mother','grandmother 祖母']],'grand を付けると、1つ上の世代')],
 body:['father・mother・brother は、どれも **-ther** で終わる。つづりをまとめて覚えると楽だね。','しょうかいは **This is my sister.**（こちらは姉です）。He is や She is を続けて、とくいなことも言ってみよう。'],
 miss:'年上か年下かを言いたいときは、前に言葉を足す。兄は big brother、弟は little brother だよ。',
 more:'お父さんをよぶときは Dad、お母さんは Mom がよく使われる。Father や Mother より、親しい言い方なんだ。',link:['w-people','w-pron']});
P({id:'w-people',t:'まわりの人たち',re:W('friend,boy,girl,man,woman,baby,student'),
 point:'man（男の人）が2人以上だと men、woman（女の人）は women。真ん中の文字が変わるよ。',
 fig:[SV(178,[['man','men','a → e','cyan'],['woman','women','a → e','orange'],['baby','babies','y → ies','yellow'],['boy','boys','s を付ける','lime']].map((r,i)=>B(14,8+i*42,92,34,r[0],r[3],15)+AR(112,25+i*42,146,25+i*42)+B(152,8+i*42,92,34,r[1],r[3],15)+T(290,30+i*42,r[2],'middle',14)).join(''),'1人 → 2人以上'),
  TB(['','男','女'],[['大人','man','woman'],['子ども','boy','girl'],['家族','brother','sister']],'組にして覚えよう')],
 body:['**woman のつづりは wo ＋ man**。men と women の e は「1人ではない」の目印だと考えよう。','**friend** は、つづりに注意。fri のあとに end。「さいご（end）まで友だち」と覚える人もいるよ。'],
 miss:'baby は y を i に変えて es を付ける。boy は y の前が o なので、そのまま boys だよ。',
 more:'women は「ウィミン」と読む。文字は a が e になるだけなのに、前の o の所の音まで変わる、めずらしい言葉だよ。',link:['w-family','w-person']});
P({id:'w-body',t:'体と顔のことば',re:W('head,face,eye,ear,nose,mouth,hand,arm,leg,foot'),
 point:'日本語の「あし」は、英語では2つに分かれる。ももから足首までが leg、足首から先が foot だよ。',
 fig:[SV(232,C(110,34,22,'pn')+R(88,60,44,66,'cyan',8)+PA('M88 68 L58 104 L46 128',null,9)+PA('M132 68 L162 104 L174 128',null,9)+C(43,136,8,'yellow')+C(177,136,8,'yellow')+R(91,126,15,70,'orange',3)+R(114,126,15,70,'orange',3)+EL(94,202,14,7,'lime')+EL(126,202,14,7,'lime')+L(134,30,216,30,1.5)+T(220,35,'head 頭','start',15)+L(156,88,216,80,1.5)+T(220,85,'arm うで','start',15)+L(187,136,216,130,1.5)+T(220,135,'hand 手','start',15)+L(131,160,216,174,1.5)+T(220,179,'leg あし','start',15)+L(142,203,216,212,1.5)+T(220,217,'foot あし','start',15),'体の部分'),
  SV(176,C(170,88,66,'pn')+EL(102,88,10,17,'orange')+EL(238,88,10,17,'orange')+EL(146,72,12,8,'cyan')+EL(194,72,12,8,'cyan')+DOT(146,72,4)+DOT(194,72,4)+PA('M170 80 L162 102 L174 102')+PA('M144 122 Q170 142 196 122 Z','red')+L(146,62,96,26,1.5)+T(60,24,'eye 目','middle',15)+L(92,92,72,104,1.5)+T(42,112,'ear 耳','middle',15)+L(174,96,262,52,1.5)+T(294,50,'nose 鼻','middle',15)+L(194,128,246,144,1.5)+T(286,152,'mouth 口','middle',15),'顔（face）の部分')],
 body:['手も同じ。肩（かた）から手首までが **arm**、手首から先が **hand**。英語は、区切りを細かく見るんだ。','目・耳・手・足は2つある。両方なら **eyes・ears・hands** と s を付けるよ。'],
 miss:'foot が2つになると feet。foots とは言わないよ。',
 more:'英語の head は、首から上ぜんぶのこと。face（顔）も head の一部なんだ。日本語の「頭」より、広いところをさすことがあるよ。',link:['w-clothes','w-sense']});
P({id:'w-size',t:'反対のことばで覚えよう',re:W('big,small,tall,long,short,old,new,young,fast'),
 point:'反対の言葉は、組にすると、一度に2つ覚えられる。short には「短い」と「背が低い」の2つの意味があるよ。',
 fig:[SV(196,C(48,42,30,'cyan')+C(112,58,13,'cyan')+T(48,92,'big','middle',15)+T(112,92,'small','middle',15)+R(186,30,136,16,'lime',3)+R(186,58,50,16,'orange',3)+T(254,24,'long','middle',15)+T(262,72,'short','middle',15)+L(8,102,332,102,1.5,'4 4')+C(48,122,9,'pn')+R(40,131,16,40,'yellow',4)+C(112,146,8,'pn')+R(105,154,14,17,'yellow',4)+L(20,171,140,171)+T(48,190,'tall','middle',15)+T(112,190,'short','middle',15)+B(172,118,56,34,'old','purple',15)+T(200,172,'古い','middle',13)+AR(250,135,270,135)+AR(254,135,234,135)+B(276,118,56,34,'new','yellow',15)+T(304,172,'新しい','middle',13),'絵で見る反対の言葉'),
  TB(['言葉','反対の言葉','何について？'],[['big 大きい','small 小さい','大きさ'],['long 長い','short 短い','長さ'],['tall 背が高い','short 背が低い','背の高さ'],['new 新しい','old 古い','もの'],['young 若い','old 年をとった','人'],['fast 速い','slow おそい','速さ']],'slow もいっしょに覚えよう')],
 body:['**old** の反対は2つ。ものなら new、人なら young。何の話かで変わるんだ。','年れいを聞く How old are you? の old は「年が〜才の」という意味。赤ちゃんにも使えるよ。'],
 miss:'背の高さは tall。big は「体やものが大きい」だよ。長い鼻やかみの毛には long を使おう。',
 more:'速い電車も、速い人も fast。He is fast.（足が速い）、He can run fast.（速く走れる）の、どちらの使い方もできるよ。',link:['w-person','w-color']});

/* ===== 学校・持ち物・しゅみ ===== */
P({id:'w-subject',t:'教科の名前',re:W("Japanese,English,math,Japanese class,science,social studies,music,art,P.E.,home economics,moral education,calligraphy,subject"),
 point:'「〜がある」は have。We have math on Monday.（月曜日に算数がある）で、時間わりを伝えられるよ。',
 fig:[TB(['','Mon. 月','Tue. 火','Wed. 水'],[['1','math','English','Japanese'],['2','P.E.','science','music'],['3','Japanese','math','art'],['4','social studies','Japanese','math']],'時間わりの例。I have P.E. on Monday. のように言う'),
  SV(150,B(12,10,150,38,'P.E.','lime',17)+AR(170,29,196,29)+T(202,26,'Physical Education','start',13)+T(204,44,'体の・教育','start',13)+B(12,58,150,38,'math','cyan',17)+AR(170,77,196,77)+T(204,74,'mathematics','start',14)+T(204,92,'を短くした形','start',13)+B(12,106,150,38,'social studies','yellow',15)+AR(170,125,196,125)+T(204,122,'社会の・勉強','start',14)+T(204,140,'studies と複数の形','start',13),'もとの意味がわかると覚えやすい'),
  WT(['science:理科','art:図工','music:音楽','calligraphy:書写','home economics:家庭科','moral education:道徳'],'そのほかの教科')],
 body:['**English と Japanese** は、国や言葉の名前から来ているので、いつも大文字で書き始めるよ。','好きな教科は **What subject do you like?** と聞く。答えは I like science. のように言おう。'],
 miss:'P.E. は、P と E のあとに点（.）を付ける。どちらも大文字だよ。',
 more:'Japanese には「日本語」「日本人」「日本の」の3つの意味がある。Japanese food なら「日本の食べ物」だね。',link:['w-school','w-day']});
P({id:'w-school',t:'学校の中の部屋',re:W("school,classroom,library,gym,playground,lunch room,music room,computer room,science room,restroom,teachers' room"),
 point:'「〜室」は、〜 room と言うことが多い。music room は音楽室、science room は理科室だよ。',
 fig:[SV(226,R(8,8,226,150,'pn',4)+[['music|room','purple'],['science|room','lime'],['computer|room','cyan'],['library','yellow'],['classroom','orange'],["teachers’|room",'pink']].map((r,i)=>B(14+(i%3)*73,14+(i>2?72:0),68,66,r[0],r[1],r[0]==='classroom'?12:14)).join('')+B(246,8,86,72,'gym','orange',16)+B(246,88,86,70,'lunch|room','yellow',15)+B(8,168,324,48,'playground','lime',16),'学校の図の例（左の校舎は、上が2階、下が1階）'),
  WT(['library:図書室・図書館','gym:体育館','playground:運動場',"teachers' room:職員室",'restroom:トイレ','lunch room:給食室'],'room が付かない所もある')],
 body:['場所は **Where is the music room?** と聞く。答えは It’s on the second floor.（2階です）のように言うよ。','**classroom** は、class と room を1語につなげて書く。music room は2語で書くよ。'],
 miss:'トイレは toilet とも言うけれど、アメリカでは便器（べんき）そのものをさすことが多い。だから restroom を使うよ。',
 more:"teachers' room の「'」は、「〜の」の印。先生は何人もいるから、teacher に s を付けて、そのあとに「'」を書くんだ。",link:['w-subject','w-class']});
P({id:'w-pen',t:'文ぼう具と 和製英語',re:W('notebook,pencil,pen,eraser,ruler,scissors,glue,crayon,pencil case,paper'),
 point:'日本語のカタカナ語と、本当の英語がちがうものに注意。ノートは notebook だよ。',
 fig:[SV(170,PG('20,30 104,30 104,50 20,50','yellow')+PG('104,30 126,40 104,50','pn')+PG('118,36 126,40 118,44','ink')+T(73,72,'pencil','middle',15)+R(150,30,60,24,'pink',5)+L(174,30,174,54)+T(180,74,'eraser','middle',15)+R(236,32,88,22,'cyan',2)+[0,1,2,3,4,5,6,7].map(i=>L(246+i*10,32,246+i*10,i%2?38:42,1.5)).join('')+T(280,74,'ruler','middle',15)+R(30,92,50,48,'lime',3)+L(38,92,38,140)+L(46,106,72,106,1.5)+L(46,116,72,116,1.5)+T(55,160,'notebook','middle',15)+L(152,96,194,128,4)+L(152,128,194,96,4)+C(200,92,7,'orange')+C(200,132,7,'orange')+T(176,160,'scissors','middle',15)+R(256,108,46,32,'yellow',4)+PG('268,108 290,108 284,94 274,94','red')+T(280,160,'glue','middle',15),'いつも使う文ぼう具'),
  TB(['日本語','本当の英語','ちがい'],[['ノート','notebook','note は「メモ」'],['シャープペンシル','mechanical pencil','機械（きかい）じかけの'],['ホッチキス','stapler','staple は「はり」'],['ボールペン','ballpoint pen','英語も「ボール」']],'カタカナ語と英語')],
 body:['**scissors** は、はが2まいで1組なので、1つでも s が付く。数えるときは a pair of scissors と言うよ。','**eraser** は「消す（erase）もの」。**ruler** は「線を引く（rule）もの」。-er には「〜するもの」の意味もあるんだ。'],
 miss:'glue（のり）や paper（紙）は、ふつう a を付けない。some glue、some paper と言おう。',
 more:'消しゴムは、イギリスでは rubber（ゴム）と言うよ。日本語の「消しゴム」とにているね。',link:['w-class','w-clothes']});
P({id:'w-class',t:'教室とつくえの まわり',re:W('desk,chair,book,bag,dictionary,calendar,clock,board,tablet,computer'),
 point:'ものの場所は on（上）、in（中）、under（下）で言える。The bag is on the desk. のように使おう。',
 fig:[SV(160,C(84,66,48,'yellow')+C(84,66,38,'pn')+L(84,66,84,38,3)+L(84,66,104,76,4)+DOT(84,66,4)+T(84,138,'clock','middle',16)+T(84,156,'かべや つくえの時計','middle',13)+R(246,8,22,112,'orange',4)+C(257,64,26,'yellow')+C(257,64,20,'pn')+L(257,64,257,49,3)+L(257,64,267,69,3.5)+T(257,138,'watch','middle',16)+T(257,156,'うで時計','middle',13),'時計は2つの言葉に分かれる'),
  WT(['desk:つくえ','chair:いす','book:本','bag:かばん','dictionary:辞書','calendar:カレンダー','board:黒板','tablet:タブレット','computer:コンピューター',':'],'教室にあるもの')],
 body:['**desk** は勉強や仕事のつくえ。食事をするテーブルは table と言って、使い分けるよ。','**board** は「板」のこと。黒板は blackboard、白い板は whiteboard。ただ board と言っても通じるよ。'],
 miss:'clock は -ck で終わる。calendar は、最後が -dar だよ。',
 more:'computer は「計算する（compute）もの」という意味の言葉。昔のコンピューターは、大きな計算をするための機械だったんだ。',link:['w-pen','w-place']});
P({id:'w-clothes',t:'身に着けるもの',re:W('umbrella,cap,shirt,T-shirt,pants,skirt,dress,shoes,socks,jacket,sweater,glasses,watch,ring'),
 point:'くつ・くつした・ズボン・めがねは、左右で1組。だから shoes・pants のように、ふつう s を付けて言うよ。',
 fig:[SV(232,C(110,48,20,'pn')+PA('M88 42 Q110 12 132 42 L146 44 L146 48 L88 46 Z','cyan')+PG('92,74 128,74 156,96 144,110 134,102 134,134 86,134 86,102 76,110 64,96','yellow')+TO(110,112,'T','middle',18)+PG('88,134 132,134 134,196 114,196 110,154 106,196 86,196','purple')+R(88,196,15,12,'pn',2)+R(117,196,15,12,'pn',2)+EL(92,215,17,8,'red')+EL(128,215,17,8,'red')+L(134,38,214,28,1.5)+T(220,33,'cap','start',15)+L(142,92,214,84,1.5)+T(220,89,'T-shirt','start',15)+L(132,166,214,150,1.5)+T(220,155,'pants','start',15)+L(133,202,214,188,1.5)+T(220,193,'socks','start',15)+L(146,216,214,218,1.5)+T(220,223,'shoes','start',15),'1組でも s が付くもの：pants・socks・shoes'),
  TB(['日本語','本当の英語','ちがい'],[['ワンピース','dress','one-piece とは言わない'],['トレーナー','sweatshirt','trainer は「教える人」'],['ズボン','pants','イギリスでは trousers'],['ぼうし','cap・hat','つばが前だけなら cap']],'服の名前のちがい'),
  WT(['shirt:シャツ','skirt:スカート','jacket:上着','sweater:セーター','glasses:めがね','watch:うで時計','ring:指輪','umbrella:かさ'],'そのほか')],
 body:['「この〜は」と言うとき、1組のものには **these** を使う。These shoes are new.（このくつは新しい）だよ。','数えるなら **a pair of shoes**（くつ1足）。pair は「1組」の意味だね。'],
 miss:'shirt（シャツ）と skirt（スカート）は、2文字目がちがうだけ。h と k を見よう。',
 more:'glass は「ガラス・コップ」。2まいのレンズが付いた glasses は「めがね」になる。s が付くと、意味がふえるんだ。',link:['w-body','w-pen']});
P({id:'w-sport',t:'スポーツは play・do・go',re:W('soccer,baseball,basketball,volleyball,tennis,table tennis,badminton,swimming,dodgeball,golf,rugby,judo,kendo,skiing,skating,sport'),
 point:'ボールや羽根（はね）を使うスポーツは play。柔道・剣道は do。水泳やスキーは「go ＋ 〜ing」と言うよ。',
 fig:[SV(182,[['play','cyan','soccer,tennis,baseball,badminton','相手と勝負'],['do','yellow','judo,kendo','日本の武道'],['go','lime','swimming,skiing,skating,fishing','行って楽しむ']].map((c,i)=>B(10+i*110,10,100,34,c[0],c[1],17)+T(60+i*110,62,c[3],'middle',13)+c[2].split(',').map((w,k)=>T(60+i*110,92+k*24,w,'middle',14)).join('')).join('')+L(115,10,115,174,1.5,'4 4')+L(225,10,225,174,1.5,'4 4'),'「する」の言い方は3つ'),
  EX([['base ＋ ball','baseball 野球（base は「るい」）'],['basket ＋ ball','basketball（basket は「かご」）'],['volley ＋ ball','volleyball（落とさず打ち返す）'],['dodge ＋ ball','dodgeball（dodge は「よける」）']],'-ball のなかま')],
 body:['スポーツの名前の前には **the も a も付けない**。I play soccer. でいいよ。楽器とのちがいに注意。','「とくい」は **I’m good at swimming.** と言う。at のあとに、スポーツの名前や 〜ing を置こう。'],
 miss:'「水泳をする」は play swimming とは言わない。I swim. か I go swimming. だよ。',
 more:'サッカーは、イギリスなど多くの国で football と言う。アメリカで football と言うと、アメリカンフットボールのことになるよ。',link:['w-music','w-hobby']});
P({id:'w-music',t:'楽器と音楽のことば',re:W('piano,guitar,violin,drum,recorder,flute,trumpet,song,dance'),
 point:'「楽器をひく・ふく・たたく」は、どれも play the 〜。楽器の前には the を付けるよ。',
 fig:[SV(120,B(10,14,64,38,'play','cyan',16)+B(82,14,54,38,'the','red',16)+B(144,14,100,38,'piano','yellow',16)+T(256,39,'← 楽器','start',14)+B(10,66,64,38,'play','cyan',16)+R(82,66,54,38,null)+L(88,72,130,98)+B(144,66,100,38,'soccer','lime',16)+T(256,91,'← スポーツ','start',14),'楽器は the あり、スポーツは the なし'),
  TB(['日本語','楽器','英語'],[['ひく','ピアノ・ギター・バイオリン','play the piano'],['ふく','リコーダー・フルート・トランペット','play the flute'],['たたく','太鼓・ドラム','play the drums']],'日本語は3つ、英語は play ひとつ')],
 body:['ドラムセットは、いくつもの太鼓の集まり。だから **the drums** と s を付けることが多いよ。','**song** は「歌」、**sing** は「歌う」。i が o に変わると、「する」ことから「もの」になるんだ。'],
 miss:'violin は v から始まる。guitar は、g のあとの u をわすれやすいよ。',
 more:'ピアノは、もとはイタリア語。「弱い音も強い音も出せる」という意味の長い名前を、短くしたものだよ。音楽で習う p（弱く）は、ピアノと読むね。',link:['w-sport','w-event']});
P({id:'w-hobby',t:'しゅみは 〜ing で言える',re:W('running,cooking,reading,drawing,singing,fishing,camping,shopping,hiking,cycling,walking,hobby,picture,camera,movie,TV,radio,game'),
 point:'動きを表す言葉に ing を付けると、「〜すること」になる。read（読む）→ reading（読書）だよ。',
 fig:[TB(['付け方','もとの形','〜ing'],[['そのまま ing','cook・read・sing','cooking・reading・singing'],['最後の文字を重ねる','run・swim・shop','running・swimming・shopping'],['e をとって ing','hike・cycle・skate','hiking・cycling・skating']],'ing の付け方は3つ'),
  SV(130,B(10,12,96,40,'I like','cyan',16)+B(112,12,110,40,'reading.','yellow',16)+T(232,37,'読書が好き','start',14)+B(10,72,96,40,'I enjoyed','lime',15)+B(112,72,110,40,'fishing.','yellow',16)+T(232,91,'つりを','start',14)+T(232,109,'楽しんだ','start',14),'好き・楽しんだ のあとに置ける'),
  WT(['picture:絵・写真','camera:カメラ','movie:映画','TV:テレビ','radio:ラジオ','game:ゲーム・試合'],'しゅみに出てくるもの')],
 body:['しゅみは **My hobby is reading.** や I like reading books. と言える。','行ってする遊びは **go ＋ 〜ing**。go shopping（買い物に行く）、go camping（キャンプに行く）のように使おう。'],
 miss:'run に ing を付けると running。n を2つ書く。swim も m を2つ書くよ。',
 more:'TV は television を短くした形。tele には「遠くの」という意味がある。電話の telephone も、同じなかまだよ。',link:['w-sport','w-move']});

/* ===== 動作 ===== */
P({id:'w-like',t:'気持ち・できることを言う',re:W("like,love,want,want to,can,let's,have,enjoy"),
 point:'like は「好き」、want は「ほしい」、want to は「〜したい」。to があると、うしろに動きの言葉が来るよ。',
 fig:[SV(180,[['want','a dog','犬がほしい','もの','cyan'],['want to','eat','食べたい','動き','orange'],['can','swim','泳げる','動き','lime'],["let’s",'sing','歌おう','動き','yellow']].map((r,i)=>B(10,8+i*42,74,34,r[0],r[4],15)+AR(88,25+i*42,110,25+i*42)+B(114,8+i*42,74,34,r[1],'pn',15)+T(198,30+i*42,r[2],'start',14)+T(308,30+i*42,r[3],'middle',14)).join(''),'うしろに来るのは「もの」？「動き」？'),
  EX([['I like cats.','ねこが好き'],['I love cats.','ねこが大好き'],['I have a cat.','ねこを飼っている'],['I enjoyed the party.','パーティーを楽しんだ']],'ものをうしろに置く言葉')],
 body:['**can** のうしろは、もとの形のまま。He can run. のように、he でも形は変わらないよ。','**Let’s** は「いっしょに〜しよう」とさそう言葉。Yes, let’s. と答えられるよ。'],
 miss:'「行きたい」は I want to go. と言う。want go と、to をぬかさないようにしよう。',
 more:"let's は、let us を短くした形。「'」は、文字をはぶいた印だよ。I'm（I am）や can't（cannot）も同じしくみなんだ。",link:['w-move','w-hobby']});
P({id:'w-sense',t:'目・耳・口を使う動き',re:W('see,look,read,listen,eat,drink,speak,sing,cry,laugh,call'),
 point:'look は「見ようとして見る」、see は「見える」。「〜を見る」は look at、「〜を聞く」は listen to だよ。',
 fig:[SV(196,C(86,98,60,'pn')+EL(64,84,11,8,'cyan')+EL(108,84,11,8,'cyan')+DOT(64,84,4)+DOT(108,84,4)+EL(148,98,9,16,'orange')+PA('M62 122 Q86 146 110 122 Z','red')+AR(122,78,184,42)+B(190,12,140,52,'目|look see read','cyan',14)+AR(160,98,184,98)+B(190,72,140,52,'耳|listen','orange',14)+AR(114,130,184,156)+B(190,132,140,54,'口|eat drink speak sing','red',13),'体のどこを使う？'),
  TB(['言葉','意味','例'],[['look at','〜を見る','Look at the board.'],['see','見える・見る','I can see a bird.'],['listen to','〜を聞く','Listen to the song.'],['speak','話す','I can speak English.'],['laugh','笑う','We laugh a lot.'],['cry','泣く','Don’t cry.'],['call','よぶ・電話する','Please call me Ken.']],'使い方のちがい')],
 body:['**read は本を読む、see は映画などを見る**。日本語の「見る」は、英語では場面で言葉が変わるよ。','テレビは **watch TV**。動いているものを、しばらくじっと見るときの言葉だよ。'],
 miss:'laugh は「ラフ」と読む。gh が「フ」の音になる、めずらしいつづりだよ。',
 more:'スープを「飲む」は、スプーンを使うなら eat soup と言う。drink は、コップなどから直接飲むときの言葉なんだ。',link:['w-body','w-learn']});
P({id:'w-hand',t:'手を使う動き',re:W('write,draw,make,use,cook,wash,open,close,clean,take,help,find'),
 point:'日本語の「かく」は2つに分かれる。文字を書くのは write、絵をかくのは draw だよ。',
 fig:[SV(150,R(14,14,140,72,'pn',4)+T(84,60,'ABC','middle',30)+T(84,108,'write','middle',16)+T(84,130,'文字を書く','middle',13)+R(186,14,140,72,'pn',4)+C(232,50,16,'yellow')+PG('276,76 296,34 316,76','lime')+L(192,76,320,76)+T(256,108,'draw','middle',16)+T(256,130,'線で絵をかく','middle',13),'「かく」は、何をかくかで変わる'),
  TB(['言葉','意味','いっしょに使う言葉'],[['make','作る','make a cake'],['cook','（火を使って）料理する','cook curry'],['use','使う','use a computer'],['wash','洗う','wash the dishes'],['clean','そうじする','clean my room'],['open','開ける','open the door'],['close','閉める','close the window'],['take','取る・入る','take a bath'],['help','手伝う','help my mother'],['find','見つける','find my cap']],'2語や3語のかたまりで覚えよう')],
 body:['**cook** は、焼く・にるなど、火や熱を使うとき。サラダやサンドイッチは make を使うよ。','**open と close** は反対の動き。Open your book.（本を開いて）は、授業でもよく聞くね。'],
 miss:'write の w は読まない。つづりには w と e があるから、わすれずに書こう。',
 more:'take は、組み合わせで意味が広がる。take a bath（おふろに入る）、take a picture（写真をとる）。よく使うものから覚えよう。',link:['w-sense','w-daily']});
P({id:'w-move',t:'体を動かす・行く・来る',re:W('play,swim,run,jump,walk,ride,fly,stand,sit,go,come'),
 point:'can といっしょに使うと、できることを言える。I can swim.（泳げる）、I can’t fly.（飛べない）。',
 fig:[SV(196,R(8,8,324,52,'pn',8)+R(8,66,324,64,'lime',8)+R(8,136,324,52,'cyan',8)+T(30,39,'空','middle',16)+TO(30,103,'陸','middle',16)+TO(30,167,'水','middle',16)+T(170,40,'fly 飛ぶ','middle',15)+TO(112,92,'walk 歩く','middle',15)+TO(200,92,'run 走る','middle',15)+TO(284,92,'jump とぶ','middle',15)+TO(112,118,'ride 乗る','middle',15)+TO(200,118,'stand 立つ','middle',15)+TO(284,118,'sit すわる','middle',15)+TO(170,167,'swim 泳ぐ','middle',15),'どこでする動き？'),
  SV(110,MAN(170,30,'yellow')+T(170,88,'自分','middle',14)+AR(196,48,300,48)+T(250,36,'go 行く','middle',15)+AR(30,48,142,48)+T(84,36,'come 来る','middle',15)+T(250,72,'はなれていく','middle',13)+T(84,72,'近づいてくる','middle',13),'go と come は向きが反対')],
 body:['「とぶ」は2つ。ぴょんとはねるのは **jump**、空を飛ぶのは **fly** だよ。','**play** は「（スポーツを）する」「（楽器を）ひく」「遊ぶ」と、よく使う便利な言葉だね。'],
 miss:'「立って」は Stand up.、「すわって」は Sit down. だよ。up（上へ）と down（下へ）を付けることが多いよ。',
 more:'fly は、名詞だと「ハエ」。飛ぶ虫だね。butterfly（ちょう）にも fly が入っているよ。',link:['w-sport','w-road']});
P({id:'w-learn',t:'学ぶ・教える・会う',re:W('study,learn,teach,practice,ask,answer,meet,visit,wait'),
 point:'teach は「教える」、learn は「教わって身につける」。同じ場面を、反対のがわから見た言葉だよ。',
 fig:[SV(150,MAN(48,40,'orange')+T(48,96,'teacher','middle',15)+MAN(292,40,'cyan')+T(292,96,'student','middle',15)+AR(78,46,262,46)+T(170,36,'teach 教える','middle',15)+AR(262,72,78,72)+T(170,92,'ask たずねる','middle',15)+T(170,134,'先生は teach、生徒は learn','middle',14),'先生と生徒の間で起きること'),
  TB(['言葉','中心の意味','例'],[['study','（時間をかけて）勉強する','study math'],['learn','学ぶ・身につける','learn English'],['practice','くり返し練習する','practice the piano'],['ask','たずねる','ask my teacher'],['answer','答える','answer the question'],['meet','（人に）会う','meet my friend'],['visit','（人や場所を）たずねる','visit Kyoto'],['wait','待つ','wait here']],'勉強と出会いの言葉')],
 body:['**ask と answer** は組になる言葉。answer は「答える」と「答え」の、両方の意味で使えるよ。','はじめて会った人には **Nice to meet you.**（会えてうれしいです）。meet を使ったあいさつだね。'],
 miss:'answer の w は読まない。「アンサー」という音にだまされず、w を書こう。',
 more:'teach に er を付けると teacher（先生）。「〜する人」の -er だね。learn からは learner（学ぶ人）という言葉もできるよ。',link:['w-job','w-school']});
P({id:'w-daily',t:'1日のくらしの ことば',re:W('morning,afternoon,evening,night,breakfast,lunch,dinner,homework,get up,go to bed,go home,bath'),
 point:'時こくは at を付ける。I get up at six.（6時に起きる）の形で、1日の生活を言えるよ。',
 fig:[SV(232,L(84,18,84,216,3)+[['6:30','get up','起きる','yellow'],['7:00','eat breakfast','朝ごはん','yellow'],['12:30','eat lunch','昼ごはん','cyan'],['3:30','go home','帰宅','cyan'],['6:30','eat dinner','晩ごはん','orange'],['8:00','take a bath','おふろ','purple'],['9:30','go to bed','ねる','purple']].map((r,i)=>T(70,27+i*32,r[0],'end',14)+C(84,22+i*32,7,r[3])+T(104,27+i*32,r[1],'start',15)+T(222,27+i*32,r[2],'start',14)).join(''),'ある子の1日'),
  TB(['いつ','英語','言い方'],[['朝','morning','in the morning'],['午後','afternoon','in the afternoon'],['夕方・夜','evening','in the evening'],['夜','night','at night']],'night だけ at を使う')],
 body:['**go to bed** は「ふとんに入る」こと、つまり「ねる」。go home は「家に帰る」。home の前に to は付けないよ。','「宿題をする」は **do my homework**。homework は home（家）＋ work（すること）だね。'],
 miss:'homework には s を付けない。宿題がたくさんあっても homeworks とは言わないよ。',
 more:'breakfast は break（やぶる）＋ fast（食べずにいること）。夜の間、食べていなかったのを終える食事、という意味なんだ。',link:['w-greet','w-when']});
P({id:'w-when',t:'きのう・きょう・あした',re:W('today,tomorrow,yesterday,week,weekend,month,year,day,birthday,time,now,then'),
 point:'昨日のことを言うときは、動きの言葉が過去の形になる。I went to the park yesterday. だよ。',
 fig:[SV(112,B(10,34,96,42,'yesterday|昨日','orange',14)+B(122,34,96,42,'today|今日','yellow',14)+B(234,34,96,42,'tomorrow|明日','cyan',14)+AR(20,96,320,96)+T(170,22,'now（今）は today の中','middle',13),'時間の流れ'),
  TB(['言葉','意味','どれくらい？'],[['day','日','24時間'],['week','週','7日'],['month','月','28〜31日'],['year','年','12か月']],'小さい順にならべよう'),
  EX([['birth ＋ day','birthday 生まれた日＝誕生日'],['week ＋ end','weekend 週の終わり＝週末']],'くっついた言葉')],
 body:['「この前の」は **last**、「次の」は **next**。last week（先週）、next year（来年）のように使えるよ。','**What time is it?** は時こく、**What day is it?** は曜日を聞く言い方だよ。'],
 miss:'today や yesterday の前には、on も in も付けない。そのまま文の最後に置こう。',
 more:'空の月は moon、こよみの月は month。にているのは、昔、月の満ち欠け（みちかけ）で1か月を数えたからだよ。',link:['w-day','w-daily']});

/* ===== 家・町・道 ===== */
P({id:'w-house',t:'家の中の ことば',re:W('home,house,room,kitchen,garden,bed'),
 point:'house は「建物の家」、home は「自分が帰る家・わが家」。go home は、わが家に帰ることだよ。',
 fig:[SV(210,PG('20,52 130,10 240,52','red')+R(30,52,200,144,'pn',0)+L(130,52,130,196)+L(30,124,230,124)+B(36,58,88,60,'bedroom|ねる部屋','purple',13)+B(136,58,88,60,'my room|自分の部屋','yellow',13)+B(36,130,88,60,'kitchen|台所','orange',14)+B(136,130,88,60,'bathroom|ふろ場','cyan',13)+R(242,166,90,30,'lime',4)+T(287,136,'garden 庭','middle',14)+TREE(287,190),'家（house）の中と外'),
  VS('house',['建物としての家','This is my house.','a big house（大きな家）'],'home',['くらす場所・わが家','I’m home.（ただいま）','go home（家に帰る）'],'どちらも「家」')],
 body:['部屋の名前には **room** がよく付く。bed（ベッド）＋ room で bedroom、bath（ふろ）＋ room で bathroom だね。','**garden** は花や木を植えた庭。We have a garden.（庭があります）と言えるよ。'],
 miss:'日本語の「マンション」を mansion と言うと「大きなおやしき」のこと。集合住宅は apartment と言うよ。',
 more:'アメリカの家では、bathroom にトイレもあることが多い。だから「トイレはどこ？」を Where is the bathroom? と聞くこともあるよ。',link:['w-town','w-daily']});
P({id:'w-town',t:'町の たてもの',re:W('park,station,bus stop,hospital,post office,bank,museum,zoo,aquarium,castle,temple,shrine,stadium,pool,fire station,police station,building'),
 point:'「何をしに行く所か」と組にして覚えよう。We can see fish at the aquarium. のように説明もできるよ。',
 fig:[SV(196,[['station','電車に乗る','cyan'],['hospital','病気をみてもらう','pink'],['bank','お金をあずける','yellow'],['post office','手紙を出す','red'],['zoo','動物を見る','lime'],['aquarium','魚を見る','cyan']].map((r,i)=>{const x=10+(i%3)*110,y=i>2?104:8;return PG(x+','+(y+22)+' '+(x+50)+','+y+' '+(x+100)+','+(y+22),r[2])+B(x+5,y+22,90,34,r[0],r[2],14)+T(x+50,y+76,r[1],'middle',13)}).join(''),'行く理由といっしょに覚えよう'),
  WT(['park:公園','bus stop:バス停','museum:博物館・美術館','castle:城','temple:寺','shrine:神社','stadium:競技場','pool:プール','fire station:消防署','police station:警察署'],'町や観光地にある所')],
 body:['**station** は「人が決まった場所で仕事をする所」の意味もある。だから、消防署も警察署も station だよ。','町のしょうかいは **We have a big park.**（大きな公園があります）の形でできるよ。'],
 miss:'temple は寺、shrine は神社。鳥居（とりい）があれば shrine と見分けることが多いよ。',
 more:'zoo は zoological garden（動物の園）を短くした言葉。aquarium の aqua は「水」の意味で、水に関する言葉によく使われるよ。',link:['w-shop','w-road']});
P({id:'w-shop',t:'お店と お金のことば',re:W('bookstore,supermarket,convenience store,department store,flower shop,bakery,restaurant,cafe,buy,sell,how much,yen,dollar,price'),
 point:'ねだんは How much is it? と聞く。答えは It’s 300 yen. のように、It’s のあとに金がくを言うよ。',
 fig:[SV(150,MAN(46,36,'cyan')+T(46,92,'お客さん','middle',14)+MAN(294,36,'orange')+T(294,92,'お店の人','middle',14)+AR(78,40,262,40)+T(170,30,'お金 300 yen','middle',14)+AR(262,66,78,66)+T(170,86,'品物','middle',14)+T(46,124,'buy 買う','middle',15)+T(294,124,'sell 売る','middle',15)+L(100,119,240,119,1.5,'4 4')+T(170,142,'同じ場面の、反対のがわ','middle',13),'買う人と売る人'),
  TB(['日本語','英語','しくみ'],[['コンビニ','convenience store','便利な（店）'],['スーパー','supermarket','super ＋ market'],['デパート','department store','売り場に分かれた店'],['本屋','bookstore','book ＋ store'],['花屋','flower shop','flower ＋ shop'],['パン屋','bakery','焼く（bake）所']],'上の3つは、日本語では短くして言う')],
 body:['**yen** は、いくらになっても s を付けない。300 yen だよ。**dollar** は two dollars のように s を付ける。','レストランで注文するときは **I’d like 〜.** と言う。What would you like? と聞かれたら、こう答えよう。'],
 miss:'「いくつ？」は How many、「いくら？」は How much。数か、ねだんかで使い分けるよ。',
 more:'restaurant と cafe は、フランス語から来た言葉。cafe は、もとは「コーヒー」の意味なんだ。',link:['w-num2','w-meal']});
P({id:'w-road',t:'道案内と 町の道',re:W('city,town,village,street,road,bridge,corner,traffic light,turn right,turn left,go straight,stop,right,left,straight'),
 point:'道案内は「まっすぐ→曲がる→見える」の順。右・左は、歩いている人の向きで考えるよ。',
 fig:[SV(236,[[10,10],[10,130],[230,10],[230,130]].map(p=>R(p[0],p[1],100,p[1]===10?78:96,'lime',4)).join('')+TO(60,54,'park','middle',16)+TO(280,54,'bank','middle',16)+TO(60,184,'school','middle',16)+TO(280,184,'zoo','middle',16)+MAN(170,190,'yellow')+AR(170,174,170,118)+AR(178,108,224,108)+AR(162,108,116,108)+T(170,82,'corner','middle',14)+T(170,100,'かど','middle',13)+T(170,30,'go straight','middle',13)+T(170,48,'まっすぐ','middle',13)+T(128,132,'left','middle',14)+T(212,132,'right','middle',14)+T(128,150,'左','middle',14)+T(212,150,'右','middle',14),'かどで right に曲がると、bank と zoo の間に出る'),
  {k:'flow',steps:['Go straight for two blocks.（2ブロックまっすぐ）','Turn right at the corner.（かどで右に）','You can see it on your left.（左に見えるよ）'],cap:'道案内の順番'},
  WT(['street:（町の）通り','road:道路','bridge:橋','traffic light:信号','city:市（大きい）','town:町（中くらい）','village:村（小さい）',':'],'道と町の大きさ')],
 body:['**right** には「右」と「正しい」の2つの意味がある。That’s right. は「そのとおり」だよ。','**block** は、道と道で区切られた四角い1区画。two blocks は「2区画分」進むことだね。'],
 miss:'つづりは right・light・straight の gh に注意。gh は読まないけれど、書くときは必要だよ。',
 more:'日本の車は道の左がわ、アメリカの車は右がわを走る。国によって、道路のルールもちがうんだね。',link:['w-place','w-town']});
P({id:'w-place',t:'どこにある？ 位置のことば',re:W('near,by,next to,in front of,behind,on,under,in,between'),
 point:'on は「くっついて上」、in は「中」、under は「下」。場所の前に置いて、It’s on the desk. と言うよ。',
 fig:[SV(286,[['in','中に',(x,y)=>C(x,y+3,9,'orange')+PA('M'+(x-20)+' '+(y-14)+' L'+(x-20)+' '+(y+18)+' L'+(x+20)+' '+(y+18)+' L'+(x+20)+' '+(y-14),null,3)],['on','上に',(x,y)=>R(x-20,y-8,40,26,'cyan',2)+C(x,y-17,9,'orange')],['under','下に',(x,y)=>L(x-26,y-14,x+26,y-14,4)+L(x-22,y-14,x-22,y+18,3)+L(x+22,y-14,x+22,y+18,3)+C(x,y+8,9,'orange')],['by / near','そばに・近くに',(x,y)=>R(x-32,y-10,30,28,'cyan',2)+C(x+22,y+8,9,'orange')],['next to','となりに',(x,y)=>R(x-24,y-10,30,28,'cyan',2)+C(x+17,y+8,9,'orange')],['between','間に',(x,y)=>R(x-42,y-10,28,28,'cyan',2)+R(x+14,y-10,28,28,'cyan',2)+C(x,y+8,9,'orange')],['in front of','前に',(x,y)=>R(x-22,y-16,38,30,'cyan',2)+C(x+6,y+10,10,'orange')],['behind','うしろに',(x,y)=>C(x+12,y-14,10,'orange')+R(x-22,y-12,38,30,'cyan',2)]].map((r,i)=>{const w=i<6?113:170,x=i<6?57+(i%3)*113:85+(i-6)*170,y=(i<3?0:i<6?96:192)+32;return r[2](x,y)+T(x,y+38,r[0],'middle',15)+T(x,y+55,r[1],'middle',13)}).join(''),'ボールは、箱（つくえ）のどこ？'),
  EX([['The cat is on the bed.','ベッドの上に'],['The bank is next to the park.','公園のとなりに'],['It’s between the zoo and the school.','動物園と学校の間に']],'場所の言葉の前に置く')],
 body:['**on** は、くっついていれば上でなくてもよい。かべの時計も on the wall と言うよ。','**between** は「2つの間」。between A and B と、and でつないで使おう。'],
 miss:'near は「近く」、next to は「すぐとなり」。next to は、間にほかのものがないときに使うよ。',
 more:'日本語は「つくえの上に」と、位置の言葉が後ろ。英語は on the desk と、前に来る。順番が逆なのがおもしろいね。',link:['w-prep','w-class']});
P({id:'w-prep',t:'at・to・from のなかま',re:W('at,to,from,with,for,of'),
 point:'to は「向かう先」、from は「出発した所」。矢印（やじるし）の先が to、もとが from だよ。',
 fig:[SV(110,B(10,28,92,42,'Japan','red',16)+B(238,28,92,42,'Italy','lime',16)+AR(108,49,232,49)+T(56,94,'from Japan','middle',15)+T(284,94,'to Italy','middle',15)+T(170,38,'go','middle',15),'from は出発点、to は行き先'),
  TB(['言葉','中心の意味','例'],[['at','ある1点で（場所・時こく）','at school / at six'],['to','〜へ（向かう先）','go to the park'],['from','〜から・〜出身','I’m from Japan.'],['with','〜といっしょに','with my family'],['for','〜のために','This is for you.'],['of','〜の','a picture of Kyoto']],'短いけれど大切な言葉')],
 body:['時の言い方も分かれる。時こくは **at** six、曜日や日にちは **on** Sunday、月や季節は **in** May だよ。','**I’m from 〜.** は、自己しょうかいで出身地を言う形。from のあとに国や町の名前を置こう。'],
 miss:'of は、日本語と順番が逆。「京都の写真」は a picture of Kyoto。「写真」が先に来るよ。',
 more:'せまい1点は at、広い中は in。学校なら at school、大阪の中なら in Osaka。広さのイメージで使い分けることが多いよ。',link:['w-place','w-when']});

/* ===== 自然・天気・季節・質問 ===== */
P({id:'w-nature',t:'自然と 空のことば',re:W('sea,mountain,river,lake,forest,beach,island,field,tree,flower,sky,sun,moon,star'),
 point:'We can see 〜.（〜が見えるよ）で、町や旅行先の自然をしょうかいできるよ。',
 fig:[SV(224,SUN(44,36,14)+T(84,41,'sun 太陽','start',13)+T(170,30,'sky 空','middle',15)+MOON(246,30,10)+T(262,35,'moon 月','start',13)+STAR(318,58,8)+T(306,63,'star 星','end',13)+PG('20,136 84,64 148,136','green')+TO(84,122,'mountain','middle',14)+R(0,136,340,42,'lime',0)+PA('M100 136 Q120 156 176 178 L204 178 Q150 156 116 136 Z','cyan')+T(152,108,'river 川','start',14)+L(162,113,142,150,1.5)+R(228,154,112,24,'yellow',0)+TREE(258,146)+TREE(286,146)+TREE(314,146)+T(286,96,'forest 森','middle',14)+TO(50,162,'field 野原','middle',14)+TO(284,171,'beach 海岸','middle',14)+R(0,178,340,46,'cyan',0)+TO(76,207,'sea 海','middle',15)+EL(232,204,56,14,'lime')+TO(232,209,'island 島','middle',14),'景色（けしき）の中で覚えよう'),
  WT(['tree:木','flower:花','lake:みずうみ','mountain:山'],'そのほか')],
 body:['**river は流れる水、lake は陸にかこまれた水、sea は広い海**。水の広がり方で言葉が変わるね。','sun・moon・sky・sea には、ふつう **the** を付ける。1つしかないものを「あの〜」とさす気持ちだよ。'],
 miss:'island の s は読まない。「アイランド」だよ。sea（海）と see（見る）は、同じ音で、つづりがちがう。',
 more:'富士山は Mt. Fuji。Mt. は mount（山）を短くした印だよ。地図や観光のちらしで見つけてみよう。',link:['w-weather','w-wild']});
P({id:'w-weather',t:'天気は y を付ける',re:W('rain,snow,wind,cloud,sunny,rainy,cloudy,snowy,windy,weather'),
 point:'rain（雨）に y を付けると rainy（雨の）。天気は It’s rainy. のように、It’s で言うよ。',
 fig:[SV(204,(()=>{const n=['sunny|晴れ','cloudy|くもり','rainy|雨','snowy|雪','windy|風が強い'],b=['sun','cloud','rain','snow','wind'];let o='';n.forEach((s,i)=>{const x=36+i*67,p=s.split('|');o+=T(x,92,b[i],'middle',15)+AR(x,100,x,126)+T(x,146,p[0],'middle',15)+T(x,168,p[1],'middle',13)});return o+SUN(36,42,14)+CLOUD(103,42)+CLOUD(170,34)+[160,170,180].map(x=>L(x,54,x-4,66,2.5)).join('')+CLOUD(237,34)+[226,237,248].map(x=>DOT(x,59,2.5)).join('')+PA('M280 32 L314 32 Q324 32 322 24 Q318 18 312 24',null,2.5)+PA('M284 44 L326 44',null,2.5)+PA('M280 56 L310 56 Q320 56 318 64 Q314 70 308 64',null,2.5)+T(170,194,'ものの名前 ＋ y → 天気のようす','middle',14)})(),'上がもの、下が天気のようす'),
  EX([['How is the weather?','天気はどうですか'],['It’s sunny in Tokyo.','東京は晴れです'],['It’s cloudy today.','今日はくもりです']],'たずね方と答え方')],
 body:['**sunny** だけ、n を2つ重ねる。sun ＋ n ＋ y だね。ほかの4つは、そのまま y を付ければいいよ。','天気を言う It は「それ」と訳さない。**天気・時こく・曜日**を言うときの、文の始まりの印だよ。'],
 miss:'It’s rain. ではなく It’s rainy. と言おう。「雨のようす」を伝えるので、y が付いた形だよ。',
 more:'weather の th は、舌（した）を歯に軽く当てて出す音。mother や brother の th と同じ音だよ。',link:['w-season','w-nature']});
P({id:'w-season',t:'季節と あつさ・寒さ',re:W('spring,summer,fall,winter,season,hot,warm,cool,cold'),
 point:'あつい順に hot → warm → cool → cold。季節と組み合わせて It’s hot in summer. と言えるよ。',
 fig:[SV(190,R(40,14,22,130,'pn',11)+R(46,62,10,90,'red',0)+C(51,156,18,'red')+[['hot','暑い・熱い','red'],['warm','あたたかい','orange'],['cool','すずしい','lime'],['cold','寒い・冷たい','cyan']].map((r,i)=>B(84,10+i*42,72,34,r[0],r[2],15)+T(168,32+i*42,r[1],'start',14)).join('')+[['summer',0],['spring',1],['fall',2],['winter',3]].map(r=>T(330,32+r[1]*42,r[0],'end',14)).join(''),'温度計で見る4つの言葉（日本の季節のめやす）'),
  TB(['季節','英語','よく出る話'],[['春','spring','cherry blossoms（桜）'],['夏','summer','swimming, fireworks'],['秋','fall','sports day'],['冬','winter','skiing, New Year']],'季節（season）は4つ')],
 body:['季節には **in** を付ける。in spring（春に）。日本は四季がはっきりしているので、季節の話は町のしょうかいにも使えるよ。','飲み物にも使える。hot tea（熱いお茶）、cold water（冷たい水）。**気温もものの温度も同じ言葉**だよ。'],
 miss:'cool には「すずしい」と「かっこいい」の意味がある。You are cool! は、ほめ言葉だよ。',
 more:'fall は「落ちる」という意味もある。木の葉が落ちる季節だからだよ。イギリスでは、秋を autumn と言うんだ。',link:['w-weather','w-month']});
P({id:'w-question',t:'たずねる言葉',re:W('where,what,who,when,which,how,why,how many'),
 point:'聞きたいことを、文のいちばん前に置く。場所なら Where、人なら Who で始めよう。',
 fig:[SV(248,[['Who','だれ','Ken.（人）','yellow'],['What','何','A book.（もの）','cyan'],['When','いつ','On Sunday.（時）','lime'],['Where','どこ','In the gym.（場所）','orange'],['Why','なぜ','Because 〜.（理由）','pink'],['Which','どちら','This one.（えらぶ）','purple'],['How','どう','By bus.（方法）','yellow']].map((r,i)=>B(10,8+i*34,70,28,r[0],r[3],15)+T(92,27+i*34,r[1],'start',14)+AR(150,22+i*34,176,22+i*34)+T(184,27+i*34,r[2],'start',14)).join(''),'たずねる言葉と、答えの例'),
  EX([['How many apples?','数（いくつ）を聞く'],['How much?','ねだん（いくら）を聞く'],['How old?','年れい（何才）を聞く'],['What time?','時こく（何時）を聞く']],'後ろに言葉を付けると、聞く中身がくわしくなる')],
 body:['答えを聞けば、質問がわかる。**In the park.** と答えていたら、聞かれたのは Where だね。','**How many** のうしろは2つ以上の形。How many books do you have? と、s を付けるよ。'],
 miss:'Who と How は、文字の順番だけがちがう。Who は「だれ」、How は「どう」だよ。',
 more:'who・what・when・where・why・which は、どれも wh で始まる。how だけ、w が最後に来るね。新聞記事は、この言葉の答えをよく入れて書かれるよ。',link:['w-road','w-conj']});

/* ===== 仕事・行事・国 ===== */
P({id:'w-job',t:'-er は「〜する人」',re:W('teacher,singer,dancer,writer,baker,farmer,designer,programmer,firefighter,police officer,bus driver,soccer player,baseball player,zookeeper,fashion designer'),
 point:'sing（歌う）＋ er で singer（歌う人＝歌手）。動きの言葉から、仕事の名前がわかるよ。',
 fig:[SV(204,[['sing','歌う','singer','歌手'],['teach','教える','teacher','先生'],['play','する','player','選手'],['dance','おどる','dancer','ダンサー'],['write','書く','writer','作家']].map((r,i)=>B(10,8+i*39,130,32,r[0]+' '+r[1],i>2?'orange':'cyan',14)+T(158,29+i*39,i>2?'＋ r':'＋ er','middle',13)+AR(180,24+i*39,204,24+i*39)+B(208,8+i*39,122,32,r[2]+' '+r[3],'yellow',14)).join(''),'e で終わる言葉は、r だけ付ける'),
  TB(['仕事','もとの言葉','何をする人？'],[['farmer 農家','farm（農場）','やさいや動物を育てる'],['baker パン屋さん','bake（焼く）','パンを焼く'],['firefighter 消防士','fire ＋ fight','火とたたかう'],['zookeeper 飼育員','zoo ＋ keep','動物園で世話をする'],['bus driver 運転手','bus ＋ drive','バスを運転する'],['police officer 警察官','police ＋ officer','町の安全を守る']],'分けてみると、意味が見える')],
 body:['なりたい仕事は **I want to be a singer.**（歌手になりたい）。be は「〜になる」の意味で使われているよ。','だれかのしょうかいは **He is a good soccer player.**（サッカーがじょうずです）とも言える。player は選手でなくても使えるよ。'],
 miss:'programmer は m が2つ。cooker は「料理をする人」ではなく、料理の道具のことだよ。',
 more:'「料理をする人」は、er を付けずに cook と言う。「作る」言葉と、「人」を表す言葉が同じ形なんだ。',link:['w-job2','w-learn']});
P({id:'w-job2',t:'-ist の人と いろいろな仕事',re:W('job,doctor,nurse,dentist,vet,scientist,astronaut,pilot,artist,actor,comedian,chef,fisherman,florist,carpenter,cartoonist,flight attendant'),
 point:'-ist も「〜する人・くわしい人」。science → scientist（科学者）、art → artist（芸術家）だよ。',
 fig:[SV(166,[['science 科学','scientist 科学者'],['art 芸術','artist 芸術家'],['cartoon まんが','cartoonist 漫画家'],['dent- 歯','dentist 歯医者']].map((r,i)=>B(10,8+i*39,140,32,r[0],'lime',14)+AR(154,24+i*39,180,24+i*39)+B(184,8+i*39,146,32,r[1],'yellow',14)).join(''),'-ist で終わる仕事'),
  TB(['だれを・何を？','仕事','意味'],[['病気の人','doctor・nurse','医者・看護師'],['病気の動物','vet','獣医（じゅうい）'],['空・宇宙','pilot・astronaut','パイロット・宇宙飛行士'],['飛行機の客','flight attendant','客室乗務員'],['料理','chef','シェフ'],['木や家','carpenter','大工'],['魚','fisherman','漁師（りょうし）'],['花','florist','花屋さん'],['げき・笑い','actor・comedian','俳優・お笑い芸人']],'だれのために働く？')],
 body:['夢は **I want to be a doctor.** と言う。理由は I want to help people.（人を助けたい）のように続けよう。','**artist・actor・astronaut** は母音（ぼいん）の音で始まるので、a ではなく an を付けるよ。'],
 miss:'scientist は sc、chef は ch で「シェ」。音とつづりがちがうので、よく見て覚えよう。',
 more:'vet は veterinarian という長い言葉を短くしたもの。astronaut の astro は「星」、naut は「船乗り」の意味だよ。',link:['w-job','w-dream']});
P({id:'w-event',t:'学校行事と 思い出',re:W('memory,trip,school trip,field trip,sports day,school festival,music festival,summer vacation,winter vacation,graduation,entrance ceremony,event'),
 point:'思い出は My best memory is sports day. と言おう。行事の名前をそのまま入れるだけだよ。',
 fig:[SV(170,[['school','trip','修学旅行','cyan'],['field','trip','遠足','lime'],['music','festival','音楽会','purple'],['summer','vacation','夏休み','orange']].map((r,i)=>B(10,8+i*40,84,32,r[0],r[3],15)+T(104,29+i*40,'＋','middle',14)+B(114,8+i*40,92,32,r[1],'yellow',15)+T(220,29+i*40,r[2],'start',15)).join(''),'2つの言葉を組み合わせた行事'),
  {k:'line',items:[['4月','entrance ceremony 入学式'],['5月','field trip 遠足'],['7・8月','summer vacation 夏休み'],['10月','sports day 運動会'],['11月','music festival 音楽会'],['12・1月','winter vacation 冬休み'],['3月','graduation 卒業']],cap:'1年の行事の例（月は学校によってちがう）'}],
 body:['**We went to 〜.／We saw 〜.／I enjoyed 〜.** の3つがあれば、思い出を話せる。It was fun. と感想もそえよう。','**ceremony** は「式」、**festival** は「祭り・もよおし」。分けて考えると、長い名前も短く覚えられるよ。'],
 miss:'memory（思い出）が2つ以上なら memories。y を i に変えて es を付けるよ。',
 more:'アメリカでは、多くの学校の1年は8月や9月に始まる。4月に入学式がある日本とは、1年の区切りがちがうんだ。',link:['w-dream','w-holiday']});
P({id:'w-dream',t:'中学校と しょうらいの夢',re:W('dream,future,club,brass band,chorus,junior high school,elementary school'),
 point:'中学校でしたいことは I want to join the brass band. のように言う。join は「入る」だよ。',
 fig:[SV(170,R(14,112,96,44,'yellow',2)+R(122,76,96,80,'cyan',2)+R(230,40,96,116,'lime',2)+TO(62,132,'elementary','middle',14)+TO(62,149,'school','middle',14)+TO(170,104,'junior high','middle',14)+TO(170,121,'school','middle',14)+TO(278,90,'high school','middle',14)+T(62,100,'小学校','middle',14)+T(170,64,'中学校','middle',14)+T(278,28,'高校','middle',14)+MAN(28,46,'orange')+AR(54,58,112,40),'日本の学校の階だん'),
  TB(['したいこと','英語','意味'],[['部活','join the tennis team','テニス部に入る'],['部活','join the chorus','合唱部に入る'],['勉強','study English hard','英語をがんばる'],['友だち','make many friends','友だちをたくさん作る']],'I want to のあとに続けよう')],
 body:['**junior** は「年下の・下の段階の」という意味。junior high school は、high school（高校）の前の学校だね。','**dream** は、ねているときの夢にも、しょうらいの夢にも使う。日本語の「夢」と同じだよ。'],
 miss:'brass band の brass は「しんちゅう」という金ぞく。トランペットなど、金色の管楽器のことだよ。',
 more:'「しょうらい」は in the future。What do you want to be? は「何になりたい？」と聞く文。答えは I want to be 〜. だよ。',link:['w-job2','w-event']});
P({id:'w-holiday',t:'1年の行事と お祝い',re:W('festival,fireworks,bon dance,New Year,Christmas,Halloween,present,card,party'),
 point:'お祝いの言葉は、Happy 〜! か Merry Christmas! だよ。Happy New Year! は「あけましておめでとう」。',
 fig:[{k:'line',items:[['1月','New Year お正月'],['7・8月','fireworks 花火'],['8月ごろ','bon dance 盆おどり'],['10月31日','Halloween ハロウィン'],['12月25日','Christmas クリスマス']],cap:'1年の行事'},
  SV(120,B(10,14,70,38,'fire','red',16)+T(94,38,'＋','middle',15)+B(108,14,70,38,'works','yellow',16)+AR(184,33,210,33)+T(218,30,'fireworks','start',16)+T(218,50,'花火','start',14)+B(10,70,70,38,'birth','cyan',16)+T(94,94,'＋','middle',15)+B(108,70,70,38,'day','lime',16)+AR(184,89,210,89)+T(218,86,'birthday','start',16)+T(218,106,'誕生日','start',14),'くっついてできた言葉')],
 body:['日本の行事は、**何をするかを足して**しょうかいしよう。We eat special food on New Year’s Day.（元日に特別なものを食べる）のように言えるね。','**present** は「おくり物」。This is for you. と言ってわたし、もらったら Thank you. と答えよう。'],
 miss:'Christmas の t は読まない。つづりは Christ ＋ mas。大文字で始めるよ。',
 more:'bon は、日本の「お盆」をそのまま英語の文字にしたもの。日本だけの行事は、日本語の音で伝えて、あとから説明を足すといいよ。',link:['w-event','w-japan']});
P({id:'w-asia',t:'国の名前（アジアとヨーロッパ）',re:W('Japan,the U.K.,China,Korea,India,France,Italy,Germany,Thailand,Singapore,Spain,Russia,Asia,Europe'),
 point:'国の名前は、大文字で始める。その国の「〜の・〜語・〜人」は、終わりの形が変わるよ。',
 fig:[SV(196,R(8,24,150,164,'cyan',10)+R(182,24,150,164,'yellow',10)+T(83,17,'Europe ヨーロッパ','middle',14)+T(257,17,'Asia アジア','middle',14)+['the U.K. イギリス','France フランス','Germany ドイツ','Italy イタリア','Spain スペイン'].map((w,i)=>TO(83,54+i*28,w,'middle',14)).join('')+['Japan 日本','China 中国','Korea 韓国','India インド','Thailand タイ','Singapore','シンガポール'].map((w,i)=>TO(257,46+i*22,w,'middle',14)).join(''),'Russia（ロシア）は、ヨーロッパとアジアにまたがる'),
  TB(['国','〜の・〜語','食べ物・有名なもの'],[['Japan','Japanese','sushi, kimono'],['China','Chinese','the Great Wall（万里の長城）'],['Italy','Italian','pizza, spaghetti'],['France','French','the Eiffel Tower（エッフェルとう）'],['Germany','German','sausages'],['Spain','Spanish','soccer, paella（パエリア）']],'国の名前が変化する')],
 body:['行きたい国は **I want to go to Italy.** と言う。理由は You can eat pizza. のように、できることで言うといいよ。','**イギリス** は、いくつかの地いきが集まった国。the U.K. は the United Kingdom（連合王国）を短くした名前だよ。'],
 miss:'日本語の国名と英語は、音がちがうものが多い。ドイツは Germany、イギリスは the U.K. だよ。',
 more:'「ドイツ」は、その国の人が自分の国をよぶ名前 Deutschland（ドイチュラント）に近い言い方。英語の Germany とは、もとがちがうんだ。',link:['w-world','w-japan']});
P({id:'w-world',t:'国の名前（世界）',re:W('America,Australia,Canada,Brazil,Egypt,Kenya,Peru,Mexico,Africa,country,world,language'),
 point:'America と Canada は北アメリカ、Brazil と Peru は南アメリカ。Egypt と Kenya はアフリカの国だよ。',
 fig:[SV(212,B(8,18,72,44,'Europe','cyan',14)+B(8,82,72,80,'Africa|Egypt|Kenya','orange',14)+B(88,18,92,74,'Asia|Japan','yellow',14)+B(118,140,92,44,'Australia','lime',14)+B(218,8,114,82,'Canada|America|Mexico','pink',14)+B(236,110,88,72,'Brazil|Peru','green',14)+T(200,120,'太平洋','middle',13)+T(170,204,'日本を真ん中に見た世界地図の、だいたいのならび','middle',13),'場所のイメージ（形と大きさは本当とちがう）'),
  TB(['国','できること・有名なもの','位置'],[['America','野球・自由の女神（めがみ）','北アメリカ'],['Canada','カエデの葉の国旗','北アメリカ'],['Brazil','サッカー・アマゾン川','南アメリカ'],['Peru','マチュピチュの遺跡（いせき）','南アメリカ'],['Egypt','ピラミッド','アフリカ'],['Kenya','ライオンやぞうのいる草原','アフリカ'],['Australia','コアラ・カンガルー','南半球']],'理由といっしょに覚えよう')],
 body:['**country** は「国」、**world** は「世界」、**language** は「言語」。What language do you speak? で、何語を話すか聞けるよ。','国の中には、いくつもの言語が使われる所もある。カナダでは、英語とフランス語が国の公用語だよ。'],
 miss:'country が2つ以上なら countries。y を i に変えて es を付けるよ。',
 more:'オーストラリアは南半球にあるので、日本と季節が逆。クリスマスが夏なんだ。12月に、海で遊ぶ人もいるよ。',link:['w-asia','w-season']});
P({id:'w-japan',t:'日本の文化を しょうかい',re:W('sushi,tempura,miso soup,kimono,origami,kabuki,sumo,manga,anime,tea ceremony,cherry blossom,Mt. Fuji'),
 point:'sushi や sumo は、そのまま英語になっている。We have 〜. で「日本には〜があります」と言えるよ。',
 fig:[SV(150,PG('12,118 106,26 138,26 232,118','cyan')+PG('84,48 106,26 138,26 160,48 144,58 132,46 120,60 106,46 94,58','pn')+T(122,140,'Mt. Fuji 富士山','middle',15)+[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*2/5;return C(Math.round(288+13*Math.cos(a)),Math.round(60+13*Math.sin(a)),9,'pink')}).join('')+C(288,60,5,'yellow')+T(288,104,'cherry','middle',14)+T(288,122,'blossom 桜','middle',14),'外国の人にも人気の、日本の景色'),
  TB(['そのまま伝わる','説明を足すなら','どんな場面で'],[['sushi','rice and fish','食べる'],['miso soup','soup with miso','食べる'],['kimono','traditional clothes','着る'],['origami','paper art','作る'],['sumo','a Japanese sport','見る'],['tea ceremony','make green tea','体験する']],'短い説明を足すと、もっと伝わる')],
 body:['紹介（しょうかい）は「ある → できる → 感想」の順がおすすめ。**We have sumo. You can see it in Tokyo. It’s exciting.** だね。','**tempura** の作り方は、昔、ポルトガルの人が伝えた料理がもとになったと考えられているよ。'],
 miss:'cherry blossom は桜の「花」。cherry だけだと「さくらんぼ」になるよ。',
 more:'manga や anime も、世界で使われる言葉。anime は、もとは英語の animation を日本で短くしたもの。それが英語にもどっていったんだ。',link:['w-holiday','w-asia']});

/* ===== ようす・気持ち・文をつなぐ語 ===== */
P({id:'w-good',t:'ほめる言葉を ふやそう',re:W('good,great,nice,beautiful,pretty,cute'),
 point:'good は「よい」、great は「すばらしい」。気持ちの強さで、言葉を選べるよ。',
 fig:[SV(150,PG('20,120 320,120 320,40','lime')+T(74,90,'nice','middle',16)+T(170,62,'good','middle',16)+T(262,34,'great!','middle',18)+T(74,142,'すてき・いいね','middle',13)+T(170,142,'よい','middle',13)+T(270,142,'すばらしい','middle',13),'右ほど、強くほめる（だいたいのイメージ）'),
  TB(['言葉','意味','よく使うもの'],[['beautiful','（とても）美しい','景色・花・音楽'],['pretty','きれいな・かわいい','花・服・人'],['cute','かわいい','子ども・動物・小物'],['nice','すてきな・感じがよい','持ち物・人・天気']],'「きれい」「かわいい」の使い分け')],
 body:['ほめるときは **That’s great!** や Your bag is nice. と言う。言われたら Thank you. と答えよう。','感想は It was great.（すばらしかった）。**It was** を付ければ、過去の思い出になるよ。'],
 miss:'beautiful は、つづりが長い。beau・ti・ful と3つに分けて覚えよう。',
 more:'beautiful の -ful は「〜でいっぱいの」という意味。beauty（美しさ）でいっぱい、で「美しい」になるんだね。colorful も同じしくみだよ。',link:['w-fun','w-person']});
P({id:'w-fun',t:'fun と funny はちがう',re:W('fun,funny,exciting,interesting,difficult,easy,popular,famous,special'),
 point:'fun は「楽しい」、funny は「笑える」。interesting は「もっと知りたくておもしろい」だよ。',
 fig:[SV(150,[['fun','楽しい','ゲーム・遠足','yellow'],['funny','笑える','お笑い・へん顔','orange'],['interesting','興味深い','実験・歴史の本','cyan']].map((r,i)=>{const x=60+i*110,y=36;return C(x,y,26,r[3])+(i===1?PA('M'+(x-14)+' '+(y-6)+' l5 -5 l5 5')+PA('M'+(x+4)+' '+(y-6)+' l5 -5 l5 5')+PA('M'+(x-13)+' '+(y+4)+' h26 a13 13 0 0 1 -26 0 Z','red'):DOT(x-9,y-5,i===2?4:3)+DOT(x+9,y-5,i===2?4:3)+(i===2?C(x,y+12,4,'pn'):PA('M'+(x-11)+' '+(y+7)+' q11 11 22 0')))+T(x,86,r[0],'middle',16)+T(x,108,r[1],'middle',14)+T(x,132,r[2],'middle',13)}).join(''),'「おもしろい」は3つに分かれる'),
  WT(['easy:かんたんな','difficult:むずかしい','popular:人気のある','famous:有名な','exciting:わくわくする','special:特別な'],'easy と difficult は反対の言葉')],
 body:['「楽しかった」は **It was fun.** だよ。友だちと遊んだ思い出には fun がぴったりだよ。','**famous** は「多くの人が知っている」、**popular** は「多くの人が好き」。にているけれど、ちがうね。'],
 miss:'It was funny. と言うと「笑えた」になる。楽しかった遠足には It was fun. を使おう。',
 more:'exciting は、試合や花火のように「ものや出来事」に使う。「わたしはわくわくしている」は I’m excited. と形が変わるよ。',link:['w-good','w-feel']});
P({id:'w-feel',t:'気持ちと 体のようす',re:W('happy,sad,angry,tired,hungry,thirsty,sleepy,busy'),
 point:'I’m のあとに置くだけで、気持ちが言える。I’m happy.（うれしい）、I’m hungry.（おなかがすいた）だよ。',
 fig:[SV(208,[['happy','うれしい','yellow'],['sad','悲しい','cyan'],['angry','おこった','red'],['tired','つかれた','purple'],['hungry','おなかが|すいた','orange'],['thirsty','のどが|かわいた','lime'],['sleepy','ねむい','cyan'],['busy','いそがしい','pink']].map((r,i)=>{const x=44+(i%4)*84,y=i>3?122:26,e=(a,b)=>DOT(x-7,y+a,2.6)+DOT(x+7,y+a,2.6)+b,ln=(d)=>PA(d);return C(x,y,20,r[2])+[()=>e(-4,ln('M'+(x-9)+' '+(y+5)+' q9 9 18 0')),()=>e(-4,ln('M'+(x-8)+' '+(y+11)+' q8 -8 16 0')),()=>e(-2,ln('M'+(x-12)+' '+(y-11)+' l8 5')+ln('M'+(x+12)+' '+(y-11)+' l-8 5')+ln('M'+(x-8)+' '+(y+11)+' q8 -7 16 0')),()=>ln('M'+(x-11)+' '+(y-4)+' h8')+ln('M'+(x+3)+' '+(y-4)+' h8')+ln('M'+(x-6)+' '+(y+9)+' h12'),()=>e(-4,EL(x,y+8,5,5,'pn')),()=>e(-4,ln('M'+(x-8)+' '+(y+5)+' h16')+PA('M'+(x-2)+' '+(y+5)+' v5 a3 3 0 0 0 6 0 v-5','red')),()=>ln('M'+(x-12)+' '+(y-4)+' q4 4 8 0')+ln('M'+(x+4)+' '+(y-4)+' q4 4 8 0')+C(x,y+9,3,'pn'),()=>e(-4,ln('M'+(x-9)+' '+(y+8)+' l5 -4 l4 4 l4 -4 l5 4'))][i]()+T(x,y+40,r[0],'middle',15)+r[1].split('|').map((q,k)=>T(x,y+58+k*16,q,'middle',13)).join('')}).join(''),'顔で見る気持ち'),
  EX([['Are you hungry?','おなかがすいた？ — Yes, I am.'],['How are you?','元気？ — I’m sleepy.']],'聞かれたときの答え方')],
 body:['**hungry・thirsty・sleepy・angry・happy・busy** は、どれも y で終わる。sleep（ねむる）＋ y で sleepy だね。','「とても」と言いたいときは **very** を前に置く。I’m very tired.（とてもつかれた）だよ。'],
 miss:'hungry（おなかがすいた）と angry（おこった）は、音がにている。h の音があるかどうかで聞き分けよう。',
 more:'hungry のもとは hunger（空腹）、thirsty のもとは thirst（のどのかわき）。もとの言葉に y が付いて、ようすを表すんだ。',link:['w-person','w-fun']});
P({id:'w-person',t:'人がらを 伝える言葉',re:W('kind,shy,brave,smart,friendly,strong'),
 point:'人のしょうかいは He is 〜. か She is 〜. で始める。kind や friendly を入れると、人がらが伝わるよ。',
 fig:[TB(['言葉','意味','たとえば、こんな人'],[['kind','親切な','こまっている人を助ける'],['friendly','人なつっこい','だれとでもすぐ話せる'],['brave','勇敢（ゆうかん）な','こわくても、ふみ出せる'],['smart','かしこい','考えるのがとくい'],['shy','はずかしがりの','はじめは静か'],['strong','強い','力や心が強い']],'行動とつなげて覚えよう'),
  SV(110,B(10,14,96,40,'friend','cyan',16)+T(124,39,'＋ ly','middle',15)+AR(144,34,174,34)+B(180,14,110,40,'friendly','yellow',16)+T(58,78,'友だち','middle',14)+T(235,78,'友だちのような','middle',14)+T(235,98,'＝人なつっこい','middle',14),'friend が入っている')],
 body:['**He is kind.** のあとに、理由を足そう。He is kind. He helps me.（親切です。手伝ってくれます）で、ぐっと伝わる。','**strong** の反対は weak（弱い）。コーヒーなどの「こい」味にも strong を使うよ。'],
 miss:'日本語の「スマート」は「体が細い」の意味で使うことがある。英語の smart は、ふつう「かしこい」だよ。',
 more:'kind には「種類」という意味もある。What kind of music do you like?（どんな種類の音楽が好き？）のように使うよ。',link:['w-feel','w-people']});
P({id:'w-freq',t:'どれくらい よくする？',re:W('always,usually,often,sometimes,never'),
 point:'「いつも」から「一度もない」まで、5つの言葉でならべられる。動きの言葉の前に置くよ。',
 fig:[SV(196,[['always','いつも',7,'red'],['usually','ふつうは',6,'orange'],['often','よく',4,'yellow'],['sometimes','ときどき',2,'lime'],['never','一度もない',0,'cyan']].map((r,i)=>T(8,28+i*38,r[0],'start',15)+T(88,28+i*38,r[1],'start',13)+[0,1,2,3,4,5,6].map(k=>k<r[2]?R(166+k*24,12+i*38,20,22,r[3],3):'<rect x="'+(166+k*24)+'" y="'+(12+i*38)+'" width="20" height="22" rx="3" fill="none" stroke="var(--ink)" stroke-width="1" stroke-dasharray="3 3"/>').join('')).join(''),'1週間（7日）のうち、何日くらい？（めやす）'),
  EX([['I always wash my hands.','いつも手を洗う'],['I sometimes cook.','ときどき料理をする'],['I never drink coffee.','コーヒーを一度も飲まない']],'I と動きの言葉の間に入れる')],
 body:['**never** は、それだけで「〜ない」の意味。だから don’t は付けないよ。','自分の1日を話すとき、**I usually get up at six.** のように使う。毎日とは言えないけれど、だいたいそう、という気持ちだね。'],
 miss:'I don’t never 〜 とは言わない。「ない」が2回重なってしまうからだよ。',
 more:'sometimes は、some（いくつかの）＋ times（回）。「何回かは」で「ときどき」になる。always には all（ぜんぶ）が短くなった al が入っているよ。',link:['w-daily','w-conj']});
P({id:'w-conj',t:'文をつなぐ・くわしくする語',re:W('very,too,well,and,but,or,because'),
 point:'and は「そして」、but は「しかし」、or は「または」、because は「理由」。文を長くできる言葉だよ。',
 fig:[SV(196,[['and','dogs ＋ cats','両方','lime'],['or','tea ？ milk','どちらか1つ','yellow'],['but','好き ↔ 好きではない','反対のこと','orange'],['because','夏が好き ← 泳げるから','理由','cyan']].map((r,i)=>B(10,8+i*47,82,36,r[0],r[3],15)+T(102,23+i*47,r[2],'start',14)+T(102,42+i*47,r[1],'start',14)).join(''),'4つの言葉のはたらき'),
  TB(['言葉','置く場所','例'],[['very とても','ようすの言葉の前','very big'],['too 〜も','文の最後','I like dogs, too.'],['well じょうずに','動きの言葉のあと','He can sing well.']],'くわしくする言葉')],
 body:['理由を足すと、話がぐっとおもしろくなる。**I like summer because I can swim.** のようにつなごう。','**good と well** はにているけれど、good は「よい（もの）」、well は「じょうずに（する）」。He is a good singer. ＝ He can sing well. だね。'],
 miss:'too は「〜も」のほかに「あまりにも」の意味もある。too big は「大きすぎる」だよ。',
 more:'to・too・two は、どれもほとんど同じ音。to は「〜へ」、too は「〜も」、two は「2」。文の中の場所と意味で見分けよう。',link:['w-freq','w-question']});

/* ===== 不規則な過去の形（EV） ===== */
const NOTE_PP='表の「過去分詞（かこぶんし）」は、中学で習う形。いまは「過去の形」を先に覚えよう。';
PV({id:'w-ev-a',t:'まん中が a に変わる動き',re:V('swim,sing,drink,sit,run,come,give'),
 point:'昨日したことを言うとき、sing は sang に変わる。まん中の文字が a になるなかまだよ。',
 fig:[SV(190,[['sing','sang','歌った'],['swim','swam','泳いだ'],['drink','drank','飲んだ'],['run','ran','走った']].map((r,i)=>B(10,28+i*40,92,32,r[0],'cyan',16)+AR(108,44+i*40,150,44+i*40)+B(156,28+i*40,92,32,r[1],'yellow',16)+T(260,49+i*40,r[2],'start',15)).join('')+T(56,18,'今・いつも','middle',14)+T(202,18,'過去','middle',14),'i や u が a になる'),
  TB(['もとの形','過去の形','過去分詞','にかた'],[['sing 歌う','sang','sung','i → a → u'],['swim 泳ぐ','swam','swum','i → a → u'],['drink 飲む','drank','drunk','i → a → u'],['sit すわる','sat','sat','あとの2つが同じ'],['run 走る','ran','run','はじめと同じ'],['come 来る','came','come','はじめと同じ'],['give あげる','gave','given','最後に n が付く']],'3つの形')],
 body:['英語の動きの言葉は、ふつう ed を付けると過去になる（play → played）。**よく使う言葉ほど、ちがう変わり方をする**ものが多いよ。',NOTE_PP],
 miss:'come は「カム」、came は「ケイム」。文字は1つちがうだけでも、音ははっきり変わるよ。',
 more:'「i・a・u」と口で唱えると覚えやすい。中学で習う begin（始まる）も、began、begun と同じなかまだよ。',link:['w-ev-o','w-ev-n']});
PV({id:'w-ev-o',t:'bought・told の なかま',re:V('buy,bring,think,sell,tell,win,find,stand'),
 point:'buy は bought、sell は sold。過去の形に o や ou が入るなかまだよ（stand は stood）。',
 fig:[SV(196,B(10,12,130,34,'-ought','yellow',17)+[['buy','bought'],['bring','brought'],['think','thought']].map((r,i)=>T(16,76+i*30,r[0],'start',15)+AR(62,71+i*30,82,71+i*30)+T(88,76+i*30,r[1],'start',15)).join('')+L(164,12,164,150,1.5,'4 4')+B(188,12,130,34,'-old','orange',17)+[['sell','sold'],['tell','told']].map((r,i)=>T(196,76+i*30,r[0],'start',15)+AR(236,71+i*30,258,71+i*30)+T(264,76+i*30,r[1],'start',15)).join('')+T(170,182,'終わりの形が同じものを、まとめて覚えよう','middle',14),'終わりの音がそろう'),
  TB(['もとの形','過去の形','過去分詞'],[['buy 買う','bought','bought'],['bring 持ってくる','brought','brought'],['think 思う','thought','thought'],['sell 売る','sold','sold'],['tell 伝える','told','told'],['find 見つける','found','found'],['win 勝つ','won','won'],['stand 立つ','stood','stood']],'過去の形と過去分詞が同じ')],
 body:['旅行の話でよく使うのが **bought**。I bought a T-shirt.（Tシャツを買った）と、おみやげの話ができるよ。',NOTE_PP],
 miss:'bought と brought は、r があるかどうか。bring には r があるから、brought にも r がある、と覚えよう。',
 more:'bought や thought の gh は読まない。night や right の gh と同じだね。中学で習う catch・teach は、caught・taught と、au のなかまになるよ。',link:['w-ev-t','w-ev-a']});
PV({id:'w-ev-t',t:'t や d で終わる 過去の形',re:V('get,meet,sleep,feel,leave,lose,send,make,have,say,hear'),
 point:'過去の形が t や d で終わるなかま。sleep → slept、make → made。ed の音ににているね。',
 fig:[SV(184,B(10,12,146,32,'t で終わる','cyan',15)+[['sleep','slept'],['send','sent'],['get','got'],['meet','met']].map((r,i)=>T(16,72+i*30,r[0],'start',15)+AR(66,67+i*30,90,67+i*30)+T(98,72+i*30,r[1],'start',15)).join('')+L(170,12,170,172,1.5,'4 4')+B(184,12,146,32,'d で終わる','lime',15)+[['make','made'],['have','had'],['say','said'],['hear','heard']].map((r,i)=>T(190,72+i*30,r[0],'start',15)+AR(240,67+i*30,264,67+i*30)+T(272,72+i*30,r[1],'start',15)).join(''),'最後の文字で2つに分けよう'),
  TB(['もとの形','過去の形','過去分詞'],[['get 手に入れる','got','got'],['meet 会う','met','met'],['sleep ねる','slept','slept'],['feel 感じる','felt','felt'],['leave 出発する','left','left'],['lose 負ける・なくす','lost','lost'],['send 送る','sent','sent'],['make 作る','made','made'],['have 持つ・食べる','had','had'],['say 言う','said','said'],['hear 聞こえる','heard','heard']],'過去の形と過去分詞が同じ')],
 body:['**ee が e 1つに**なるものがある。sleep → slept、meet → met。のばす音が、短い音に変わるんだ。',NOTE_PP],
 miss:'say の過去は said。「セイド」ではなく「セッド」と読む。つづりは ai だよ。',
 more:'had は「食べた」の意味でもよく使う。I had toast for breakfast. は「朝ごはんにトーストを食べた」だね。left は「左」の left と、まったく同じつづりだね。',link:['w-ev-o','w-ev-same']});
PV({id:'w-ev-same',t:'つづりが変わらない 過去の形',re:V('cut,put,read'),
 point:'cut・put・read は、過去になってもつづりが同じ。yesterday などの言葉で、過去だとわかるよ。',
 fig:[SV(150,B(10,14,320,34,'I read books every day.','cyan',15)+T(170,66,'「リード」 毎日読む（今・いつも）','middle',14)+B(10,86,320,34,'I read a book yesterday.','yellow',15)+T(170,138,'「レッド」 昨日読んだ（過去）','middle',14),'read は、つづりが同じで音が変わる'),
  TB(['もとの形','過去の形','過去分詞','音'],[['cut 切る','cut','cut','ずっと同じ'],['put 置く','put','put','ずっと同じ'],['read 読む','read','read','リード→レッド']],'3つとも同じ形')],
 body:['見分ける手がかりは、**時の言葉**。yesterday や last week があれば過去。前後の話の流れからもわかるよ。',NOTE_PP],
 miss:'過去の read は、色の red と同じ音。書くときは read のままだから、注意しよう。',
 more:'cut も put も t で終わる。形が変わらない動きの言葉には、このように t で終わるものが多いんだ。中学で習う hit（打つ）も同じだよ。',link:['w-ev-t','w-ev-n']});
PV({id:'w-ev-n',t:'went・saw・ate の なかま',re:V('go,eat,see,take,write,speak,know,do,be,wake,ride,fly,draw'),
 point:'go は went、see は saw、eat は ate。形が大きく変わるけれど、思い出の話でいちばんよく使うよ。',
 fig:[SV(210,[['go','went','行った','cyan'],['see','saw','見た','lime'],['eat','ate','食べた','orange'],['do','did','した','purple'],['am / is','was','〜だった','yellow']].map((r,i)=>B(10,8+i*39,92,32,r[0],r[3],16)+AR(108,24+i*39,150,24+i*39)+B(156,8+i*39,92,32,r[1],r[3],16)+T(260,29+i*39,r[2],'start',15)).join(''),'思い出を話すときの5つ（are の過去は were）'),
  TB(['もとの形','過去の形','過去分詞','過去の目印'],[['write 書く','wrote','written','o が入る'],['speak 話す','spoke','spoken','o が入る'],['wake 目をさます','woke','woken','o が入る'],['ride 乗る','rode','ridden','o が入る'],['know 知っている','knew','known','ew になる'],['fly 飛ぶ','flew','flown','ew になる'],['draw かく','drew','drawn','ew になる'],['take 取る','took','taken','oo になる'],['eat 食べる','ate','eaten','文字の順番がかわる'],['see 見る','saw','seen','aw になる'],['go 行く','went','gone','まったくちがう'],['do する','did','done','i になる'],['be 〜である','was・were','been','2つある']],'過去分詞は n で終わるものが多い')],
 body:['夏休みの話は **I went to 〜. I saw 〜. I ate 〜. It was fun.** の4つで作れる。まずこの形から覚えよう。',NOTE_PP],
 miss:'eat の過去 ate と、数の eight（8）は、アメリカではふつう同じ音。文の中の場所で見分けよう。',
 more:'went は、もとは wend という別の言葉の過去の形だった。それが go の過去として使われるようになったので、ぜんぜんにていないんだ。',link:['w-ev-a','w-ev-o']});
})();
