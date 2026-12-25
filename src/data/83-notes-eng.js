/* くわしい解説カード：英語（文法・不規則動詞・英単語・並べかえ・リスニング・英作文・長文）。書き方は docs/NOTES-SPEC.md */
(function(){
const T=(x,y,s,a,fs)=>'<text x="'+x+'" y="'+y+'" font-size="'+(fs||14)+'" text-anchor="'+(a||'middle')+'" fill="var(--ink)">'+s+'</text>';
const TO=(x,y,s,a,fs)=>'<text x="'+x+'" y="'+y+'" font-size="'+(fs||14)+'" text-anchor="'+(a||'middle')+'" fill="var(--on)">'+s+'</text>';
const B=(x,y,w,h,s,f,fs)=>{fs=fs||14;const ls=s.split('|'),n=ls.length;let o='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="var(--'+f+')" stroke="var(--ink)" stroke-width="2"/>';ls.forEach((l,i)=>{o+=TO(x+w/2,Math.round(y+h/2-(n-1)*(fs+3)/2+i*(fs+3)+fs*.35),l,'middle',fs)});return o};
const L=(x1,y1,x2,y2,w,d)=>'<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="var(--ink)" stroke-width="'+(w||2)+'"'+(d?' stroke-dasharray="'+d+'"':'')+'/>';
const AR=(x1,y1,x2,y2)=>{const a=Math.atan2(y2-y1,x2-x1),c=Math.cos(a),s=Math.sin(a),bx=x2-11*c,by=y2-11*s,f=v=>Math.round(v*10)/10;return L(x1,y1,f(bx),f(by),2.5)+'<polygon points="'+f(x2)+','+f(y2)+' '+f(bx-5*s)+','+f(by+5*c)+' '+f(bx+5*s)+','+f(by-5*c)+'" fill="var(--ink)"/>'};
const RW=(y,lab,items,x0)=>{let x=x0||70,o=lab?T(8,y+20,lab,'start',13):'';items.forEach(it=>{const w=Math.max(34,Math.round(it[0].length*8.4+14));o+=B(x,y,w,28,it[0],it[1]);x+=w+5});return o};
const SV=(h,s,cap)=>({k:'svg',svg:'<svg viewBox="0 0 340 '+h+'">'+s+'</svg>',cap:cap||''});
const P=n=>NOTES.push(n);

/* ===== EW 英単語（まとめカードが受け皿になるように、文法カードより前に置く） ===== */
P({id:'e-w-sum',s:'英',u:'英単語',t:'単語は部品に分けて覚える',for:['EW'],kw:[],
 point:'長い単語は、「もとの語」と「前や後ろにつく部品」に分けると、覚えやすい。',
 fig:[SV(150,B(10,16,64,32,'teach','cyan')+T(86,38,'＋','middle',18)+B(98,16,40,32,'er','orange')+T(152,38,'＝','middle',18)+B(166,16,100,32,'teacher','lime')+T(276,38,'先生','start',13)+B(10,60,64,32,'care','cyan')+T(86,82,'＋','middle',18)+B(98,60,40,32,'ful','orange')+T(152,82,'＝','middle',18)+B(166,60,100,32,'careful','lime')+T(276,82,'注意深い','start',13)+B(10,104,64,32,'quick','cyan')+T(86,126,'＋','middle',18)+B(98,104,40,32,'ly','orange')+T(152,126,'＝','middle',18)+B(166,104,100,32,'quickly','lime')+T(276,126,'すばやく','start',13),'もとの語（水色）＋ 語尾（オレンジ）'),
  {k:'flow',steps:['見る（つづり）','声に出す（発音）','書く','文で使う'],cap:'覚える4ステップ'}],
 body:['**語尾を見れば、品詞（名詞・形容詞・副詞）がだいたいわかる**。teacher は名詞、careful は形容詞、quickly は副詞。','boy や dog のように分けられない短い語は、**声に出す・絵を思いうかべる・文で使う**。目・耳・口・手を使うほど、覚えやすいよ。'],
 miss:'すべての単語が部品に分けられるわけではない。water の er は「人」の意味ではない。部品として使えるものを選ぼう。',
 more:'英語の単語の多くは、ラテン語やフランス語などから来ている。部品を知ると、中学の単語だけでなく、高校や大学で習う語もわかるようになるよ。',
 link:['e-w-pos','e-w-ly']});
P({id:'e-w-tion',s:'英',u:'英単語',t:'-tion・-sion：動作を名詞に',for:['EW'],re:'(tion|sion)$',kw:[],
 point:'-tion・-sion は、おもに動詞から名詞をつくる語尾。ふつう「シャン」と読む。',
 fig:[{k:'table',head:['動詞','名詞','意味'],rows:[['invent','invention','発明'],['react','reaction','反応'],['compete','competition','競争'],['organize','organization','組織'],['pollute','pollution','汚染'],['permit','permission','許可']],cap:'動詞 → 名詞'},
  {k:'steps',rows:[['station','ス・テイ・シャン'],['information','イン・フォ・メイ・シャン'],['question','ク・ウェ・ス・チョン']],cap:'tion は「シャン」。question は例外'}],
 body:['tion・sion のついた単語は、**ほとんどが名詞**。「～すること」「～したもの」という意味になる（mention は「言及する」という動詞でもある）。','アクセントは、**tion の直前の母音** を強く読む（in-for-MA-tion）。名詞のくせとして、覚えておくと便利。'],
 miss:'question の -tion は「チョン」と読む。s のあとの -tion は「チョン」になるんだ。suggestion（提案）も同じ。',
 more:'invent（発明する）→ invention（発明）→ inventor（発明家）のように、1つの動詞から仲間の語がふえていく。仲間でまとめて覚えると、得だよ。',
 link:['e-w-sum']});
P({id:'e-w-er',s:'英',u:'英単語',t:'-er・-or：「～する人・もの」',for:['EW'],re:'^(teacher|farmer|singer|player|driver|leader|customer|foreigner|stranger|eraser|ruler|computer|doctor|visitor|actor|artist|scientist)$',kw:[],
 point:'動詞に -er・-or をつけると、「～する人」「～する道具」を表す名詞になる。',
 fig:[{k:'table',head:['動詞','＋ er / or','意味'],rows:[['teach','teacher','教える人'],['sing','singer','歌う人'],['drive','driver','運転する人'],['erase','eraser','消すもの'],['visit','visitor','訪れる人']],cap:'e で終わる動詞は r だけつける'}],
 body:['teach → teacher のように、**する人** を表す。e で終わる語は r だけ（drive → driver）。-or は doctor・actor・visitor などで使う。','erase（消す）→ eraser（消しゴム）、compute（計算する）→ computer。人だけでなく **道具や機械** も表すんだ。artist・scientist の -ist も「人」を表す部品。'],
 miss:'water・summer・number・letter・river の er は、「人」を表す語尾ではない。単語としてまとめて覚えよう。',
 more:'動詞ではない語につくこともある。foreign（外国の）→ foreigner（外国人）、strange（見知らぬ）→ stranger（見知らぬ人）。どれも「人」を表しているね。',
 link:['e-w-sum']});
P({id:'e-w-un',s:'英',u:'英単語',t:'un-・in-・dis-：反対の意味',for:['EW'],re:'^(unusual|unfortunately|disabled|impossible|independent|discover)$',kw:[],
 point:'語の前に un-・im-・in-・dis- がつくと、「反対」「～ない」の意味になることが多い。',
 fig:[{k:'table',head:['もとの語','反対の語','意味'],rows:[['usual','unusual','ふつうでない'],['fortunately','unfortunately','残念ながら'],['possible','impossible','不可能な'],['dependent','independent','独立した'],['able','disabled','障がいのある']],cap:'前につける部品'}],
 body:['**un-** がいちばん多い。in-（independent）は、**p・b・m の前** では im- にかわる（impossible）。dis-（disabled）もある。','fortunately（幸運にも）に un- をつけると、unfortunately（残念ながら）。意味を反対に変えられるよ。'],
 miss:'uncle・under・until・uniform の un は、反対の意味ではない。「un で始まる＝反対」とは限らない。',
 more:'happy → unhappy、kind → unkind も同じ。discover（発見する）は、dis- ＋ cover（おおう）。「おおいを取る」から「見つける」になったんだ。',
 link:['e-w-sum']});
P({id:'e-w-ful',s:'英',u:'英単語',t:'-ful・-ous・-able：形容詞',for:['EW'],re:'(ful|ous)$|^(comfortable|miserable|natural|national|international|personal|professional|creative|active|sunny|funny|lucky|tasty|dirty|electric)$',kw:[],
 point:'-ful は「～に満ちた」。-ous・-able なども、名詞や動詞を形容詞にする語尾。',
 fig:[{k:'table',head:['もとの語','形容詞','意味'],rows:[['care','careful','注意深い'],['help','helpful','役に立つ'],['use','useful','役に立つ'],['beauty','beautiful','美しい'],['danger','dangerous','危険な'],['fame','famous','有名な']],cap:'-ful・-ous のなかま'},
  {k:'table',head:['もとの語','形容詞','意味'],rows:[['comfort','comfortable','快適な'],['nature','natural','自然の'],['create','creative','創造的な'],['sun','sunny','晴れた']],cap:'-able・-al・-ive・-y のなかま'}],
 body:['-ful は **full（満ちた）** から来ている。care ＋ ful で「注意がいっぱい」→ 注意深い。ただし、つづりの l は1つ（full ではなく ful）。','-ous は「～の性質がある」。danger → dangerous、fame → famous（e をとって ous）。つづりの変化に注意。'],
 miss:'careful の反対は careless（-less は「ない」の意味）。useful と useless、helpful と helpless のように、ペアで覚える。',
 more:'-able は「～できる」。comfortable は comfort（快適）＋ able。ただし vegetable（野菜）は名詞。形だけで決めず、意味もたしかめよう。',
 link:['e-w-sum','e-w-ly']});
P({id:'e-w-ly',s:'英',u:'英単語',t:'-ly：副詞をつくる',for:['EW'],re:'^(carefully|quickly|slowly|easily|exactly|finally|really|suddenly|certainly|usually|especially|mostly|recently|actually|frequently|gradually|hardly|immediately|nearly|probably|properly|friendly|lonely|likely)$',kw:[],
 point:'形容詞に -ly をつけると、「どんなふうに」を表す副詞になる。',
 fig:[{k:'table',head:['形容詞','副詞','意味'],rows:[['quick','quickly','すばやく'],['slow','slowly','ゆっくり'],['careful','carefully','注意深く'],['easy','easily','簡単に（y→ily）'],['final','finally','ついに']],cap:'形容詞 → 副詞'},
  {k:'vs',a:['hard',['かたい／一生懸命に','He studies hard.']],b:['hardly',['ほとんど～ない','He hardly studies.']],cap:'-ly がつくと意味が全然ちがう語もある'}],
 body:['副詞は、動詞（走る）や形容詞をくわしくする。run **quickly**（すばやく走る）のように、**動詞のうしろ** に置くことが多い。usually（ふつう）のような回数の副詞は、一般動詞の前。','easy → easily は、y を i にかえて -ly。hardly・nearly・mostly のように、「どのくらい」を表すものもある。'],
 miss:'friendly・lonely・likely は、-ly で終わるけれど **形容詞**。family・July の ly は、部品ではなく、たまたま同じ形。',
 more:'fast（速い／速く）や early（早い／早く）は、形容詞と副詞が同じ形。-ly をつけない副詞もあるんだ。',
 link:['e-w-sum','e-w-pos']});
P({id:'e-w-ment',s:'英',u:'英単語',t:'-ment・-ness・-ity：名詞',for:['EW'],re:'^(environment|government|equipment|apartment|instrument|business|illness|activity|possibility|personality|responsibility|difference|convenience|entrance)$',kw:[],
 point:'-ment は動詞から、-ness は形容詞から名詞をつくる語尾。',
 fig:[{k:'table',head:['もとの語','名詞','意味'],rows:[['govern','government','政府'],['equip','equipment','設備・用具'],['ill','illness','病気'],['busy','business','仕事・商売'],['happy','happiness','幸せ']],cap:'-ment・-ness のなかま'},
  {k:'table',head:['もとの語','名詞','意味'],rows:[['active','activity','活動'],['possible','possibility','可能性'],['different','difference','違い'],['enter','entrance','入り口']],cap:'-ity・-ence・-ance も名詞の目印'}],
 body:['-ment は「動作や、その結果」。govern（治める）→ government（政府）。**-ness は「～であること」**（ill → illness）。','busy → business は、y を i にかえて ness。business はふつう、「ビズネス」と読む（ビジーネスではない）。つづりの i を忘れやすいので注意。'],
 miss:'moment・comment・apartment は、ment を取っても、もとになる英語の動詞が残らない。こういう語は、まるごと覚えよう。',
 more:'equipment は数えられない名詞。an equipment ✕、equipments ✕。a piece of equipment のように言うよ。',
 link:['e-w-sum','e-w-tion']});
P({id:'e-w-re',s:'英',u:'英単語',t:'re-：もう一度・もどす',for:['EW'],re:'^(recycle|review|replace|return|repeat)$',kw:[],
 point:'re- は「もう一度」「もどす」という意味の部品。',
 fig:[SV(150,B(10,16,50,30,'re','orange')+T(70,38,'＋','middle',18)+B(80,16,70,30,'cycle','cyan')+T(160,38,'→','middle',18)+T(176,38,'recycle（再利用する）','start',14)+B(10,56,50,30,'re','orange')+T(70,78,'＋','middle',18)+B(80,56,70,30,'view','cyan')+T(160,78,'→','middle',18)+T(176,78,'review（見直す）','start',14)+B(10,96,50,30,'re','orange')+T(70,118,'＋','middle',18)+B(80,96,70,30,'place','cyan')+T(160,118,'→','middle',18)+T(176,118,'replace（取り替える）','start',14),'re ＝ もう一度・もとへ')],
 body:['recycle は「また」＋「回る（循環）」。review は「もう一度」＋「見る」。replace は「もとの所に」＋「置く」→ 取り替える。','return は「もどる・返す」、repeat は「くり返す」。**もとの場所・状態にもどる** イメージ。'],
 miss:'read・real・ready・red の re は部品ではない。「re で始まる＝再び」とは限らない。',
 more:'ゲームの「リセット」「リスタート」の re も同じ意味。リプレイ（replay）は、もう一度プレイすることだよ。',
 link:['e-w-sum']});
P({id:'e-w-inged',s:'英',u:'英単語',t:'-ing と -ed の形容詞',for:['EW'],re:'^(interesting|boring|amazing|excited|tired|surprised|worried|crowded|scared)$',kw:[],
 point:'-ing は「(物・事が)人にそう感じさせる」、-ed は「(人が)そう感じている」。',
 fig:[{k:'vs',a:['～ing（ものの性質）',['The movie is exciting.','（人を）わくわくさせる映画','boring / amazing']],b:['～ed（人の気持ち）',['I am excited.','わくわくしている','tired / surprised']],cap:'「感じさせる」のか「感じている」のかで選ぶ'}],
 body:['**主語が物・事なら -ing、人の気持ちなら -ed**。The game is exciting. ／ I’m excited. と使い分ける。','interesting（おもしろい）と interested（興味がある）、boring（退屈な）と bored（退屈している）も同じペア。'],
 miss:'I am boring. は「私は退屈な人間だ」の意味になってしまう。「退屈している」は I am bored.（人でも、まわりを退屈させるなら -ing）',
 more:'もとは「～させる」という動詞。surprise（おどろかせる）→ surprised は「おどろかされた」＝おどろいた。日本語とちがうので、-ed になるんだ。crowded は「人でいっぱいの」。',
 link:['e-w-pos']});
P({id:'e-w-pos',s:'英',u:'英単語',t:'品詞の見分け：名詞と動詞',for:['EW'],re:'^(cook|answer|walk|talk|help|rest|record|report|research|request|display|supply|wish|promise|measure|search|exchange|treat|match|guide|sign|visit|play|use|work|love|call|water|watch|dance|drink|start|change|check|touch|rain|look|test|attack|cause|control|damage|design|end|experience|focus|guard|harm|increase|decrease|influence|interview|issue|judge|lack|limit|link|mail|mind|offer|order|paint|plan|point|practice|praise|process|progress|regret|respect|shock|sound|smile|sort|support|surprise|survey|taste|travel|trust|value|worry|wonder|blame|comment|concern|demand|dream|handle|broadcast|trick|benefit|approach|exhibit|feature|harvest|rescue|release|stress|name|turn|stop|cry|laugh)$',kw:[],
 point:'同じ形で、名詞にも動詞にもなる単語がある。文の中の位置で見分ける。',
 fig:[{k:'table',head:['単語','名詞','動詞'],rows:[['cook','料理人','料理する'],['answer','答え','答える'],['walk','散歩','歩く'],['rest','休息','休む'],['wish','願い','願う'],['sign','標識','署名する']],cap:'名詞・動詞のどちらにもなる語'},
  {k:'steps',rows:[['He is a good cook.','a の後ろ → 名詞'],['I cook dinner.','主語の後ろ → 動詞'],['I want to answer.','want to の後ろ → 動詞']],cap:'位置のヒント'}],
 body:['**a・the・my のあと** は名詞（間に形容詞が入ることも）。**主語のあと** は動詞。want to や can のあとも動詞の原形。これが見分けの基本。','辞書で最初に出てくる意味だけで決めない。文の中の場所を見て、「～する」なのか「～というもの」なのかを考えよう。'],
 miss:'cook は「料理人」と「料理する」、どちらも覚える。The answer is yes. と I answer him. のように、同じ形でも品詞がかわる。',
 more:'英語には、形をかえずに品詞だけかわる語が多い。water（水／水をやる）、visit（訪問／訪ねる）など。record は、名詞は前、動詞は後ろを強く読むよ。',
 link:['e-w-sum']});
P({id:'e-w-silent',s:'英',u:'英単語',t:'読まない字と gh のつづり',for:['EW'],re:'^(know|knock|write|wrong|listen|climb|island|answer|walk|talk|honest|hour|castle|Wednesday|knowledge|foreign|design|doubt)$|igh|eigh|ough',kw:[],
 point:'つづりにあっても読まない字（黙字）がある。gh も、night のように読まないことが多い。',
 fig:[{k:'table',head:['語','読まない字','読み方'],rows:[['know','k','ノウ'],['write','w','ライト'],['listen','t','リスン'],['climb','b','クライム'],['island','s','アイランド'],['walk','l','ウォーク'],['hour','h','アウア'],['Wednesday','最初の d','ウェンズデイ']],cap:'読まない字'},
  {k:'table',head:['つづり','読み方','例'],rows:[['igh','アイ','night / high / light'],['eigh','多くは「エイ」','eight / neighbor'],['ough','語ごとにちがう','enough / though / through']],cap:'gh のつづり'}],
 body:['つづりと発音がずれる単語は、**つづりのまま読んではいけない**。know の k や write の w は、昔は読んでいた。その音が消えて、つづりだけが残ったんだ。','night・light・right の igh は「アイ」。同じ形（igh）の語は、ほぼ同じ読み方になる。'],
 miss:'enough（イナフ）・though（ゾウ）・through（スルー）は、ough でも3種類の読み方。まとめて音で覚える。',
 more:'昔の英語では、gh を、のどの奥で息をこするような音で読んでいた。いっぽう island の s は、昔から読まない字。あとからつづりに加えられたんだよ。',
 link:['e-w-homo']});
P({id:'e-w-homo',s:'英',u:'英単語',t:'同じ発音でつづりがちがう語',for:['EW'],re:'^(write|right|see|sea|meat|meet|week|weak|hear|here|buy|by|two|too|to|one|wait|road|peace|whole|there|sun|eye|four)$',kw:[],
 point:'発音が同じで、つづりと意味がちがう語を、同音異義語という。',
 fig:[{k:'table',head:['発音','つづり①','つづり②'],rows:[['ライト','write 書く','right 正しい'],['シー','see 見る','sea 海'],['ミート','meet 会う','meat 肉'],['ウィーク','week 週','weak 弱い'],['ヒア','hear 聞こえる','here ここ'],['バイ','buy 買う','by ～によって'],['トゥー','to ～へ','too ～も／two 2']],cap:'同じ音の組'},
  {k:'table',head:['発音','つづり①','つづり②'],rows:[['ゼア','there そこに','their 彼らの'],['サン','sun 太陽','son 息子'],['ピース','peace 平和','piece 1切れ'],['ウェイト','wait 待つ','weight 重さ'],['ホウル','whole 全部の','hole 穴'],['ワン','one 1','won 勝った'],['ロウド','road 道路','rode 乗った'],['アイ','eye 目','I 私は'],['フォー','four 4','for ～のために']],cap:'ほかにもある同じ音の組'}],
 body:['聞いただけでは区別できないので、**文の流れ（品詞・意味）** で判断する。I see the sea. は、see が動詞、sea が名詞。','リスニングでは、前後の語から意味をたしかめるのがコツ。ふだんから、つづりで覚えておこう。'],
 miss:'to・too・two は、はっきり言うと同じ発音（文の中の to は、弱く短くなることが多い）。「～へ」は to、「～も・とても」は too、「2」は two。',
 more:'同音のペアは、言葉遊び（なぞなぞ、だじゃれ）によく使われる。英語でも、そういう遊びがあるんだ。',
 link:['e-w-silent']});

/* ===== EG be・一般動詞 ===== */
P({id:'e-g-be',s:'英',u:'英文法',t:'beと一般動詞のえらび方',for:['EG|be・一般動詞'],kw:[],
 point:'「～です・～にいる」は be動詞、そのほかの動作や気持ち（play・like・have など）は一般動詞。2つをそのままならべない。',
 fig:[{k:'vs',a:['be動詞',['「～です」「～にいる」','I am a student.','あとに名詞・形容詞・場所']],b:['一般動詞',['動作：play, go','状態・気持ち：live, like, have','I play soccer.']],cap:'「です・いる」なら be、それ以外は一般動詞'},
  {k:'table',head:['主語','be動詞（現在）'],rows:[['I','am'],['you / we / they など複数','are'],['he / she / it など単数','is']],cap:'be動詞は主語で形がかわる'}],
 body:['**「です」「いる」は be動詞、それ以外は一般動詞**。like（好きだ）や have（持っている）も一般動詞だよ。I am play soccer. ✕ のように、2つを重ねない。','be動詞は主語で形がかわる。This は単数だから is、These は複数だから are。Ken and I は2人だから are。'],
 miss:'「私はサッカーをする」は I play soccer.（be動詞はいらない）。「好きです」は日本語だと「です」だけれど、英語は like（一般動詞）で I like ～. になる。',
 more:'am・is・are のもとの形は be。I am a student. は「I ＝ student」という、イコールのはたらきをするよ。過去は was・were。受け身や進行形でも be動詞を使う。',
 link:['e-g-3sg','e-g-do']});
P({id:'e-g-3sg',s:'英',u:'英文法',t:'3人称単数の s・es',for:['EG|be・一般動詞'],kw:['原形','plays','goes','makes','has','watches','teaches','lives','likes'],
 point:'主語が I・you 以外の単数で、現在の文なら、動詞に s か es をつける。',
 fig:[{k:'table',head:['語の終わり','ルール','例'],rows:[['ふつう','s','play→plays'],['s x sh ch o','es','watch→watches'],['子音字＋y','y→ies','study→studies'],['have','とくべつ','have→has']],cap:'s・es のつけ方'},
  {k:'flow',steps:['主語は he・she・it・Tom など？','現在の文？','動詞に s / es をつける'],cap:'どちらも「はい」のときだけ'}],
 body:['「3人称」とは、話す人（I）・聞く人（you）以外のすべて。**3人称で単数** の主語（he, she, my mother, the cat…）が目印。','主語が複数（they, the boys）や I・you なら、動詞は原形のまま。we study / The boys play。'],
 miss:'play は a が母音字なので plays（playies ではない）。study のように「子音字＋y」のときだけ ies。',
 more:'s の音は3種類。plays は「ズ」、likes は「ス」、watches は「イズ」。声に出すと、つけ忘れに気づきやすいよ。',
 link:['e-g-be','e-g-do']});

/* ===== EG 疑問・否定 ===== */
P({id:'e-g-do',s:'英',u:'英文法',t:'Do・Does と be動詞の疑問文',for:['EG|疑問・否定'],kw:[],
 point:'be動詞の文は be動詞を動かす。一般動詞の文は Do・Does（過去は Did）を使い、動詞は原形。',
 fig:[SV(190,T(8,22,'be動詞のとき','start',13)+RW(30,'ふつう',[['You','cyan'],['are','orange'],['busy.','lime']])+RW(66,'疑問',[['Are','pink'],['you','cyan'],['busy?','lime']])+RW(102,'否定',[['You','cyan'],['are not','orange'],['busy.','lime']])+T(8,150,'一般動詞のとき','start',13)+RW(158,'疑問',[['Do','pink'],['you','cyan'],['like','orange'],['cats?','lime']]),'be動詞は動かす／一般動詞は Do を前に足す'),
  {k:'table',head:['','be動詞','一般動詞'],rows:[['疑問','Is he ～?','Does he play ～?'],['否定','He is not ～.','He does not play ～.'],['あとの形','そのまま','原形']],cap:'3単現なら Does・does not'}],
 body:['**be動詞の文**は、be動詞を主語の前に出せば疑問文、うしろに not で否定文。','**一般動詞の文**は、Do か Does を前に足す。主語が he・she・it などなら Does。足したら動詞は **原形** にもどす（s も取る）。'],
 miss:'Does he likes ～? ✕ → Does he like ～? ○。Does・doesn’t の中に「s」の仕事が入っているので、動詞には s をつけない。',
 more:'日本語は「～ですか」と最後に変えるけれど、英語は文のあたまで「これは質問だよ」と知らせる。だから Do・Does・Is・Are が前に来るんだ。',
 link:['e-g-ans','e-g-3sg']});
P({id:'e-g-ans',s:'英',u:'英文法',t:'Yes・No の答え方',for:['EG|疑問・否定'],kw:['Yes,','No,'],
 point:'聞かれた形で答える。Do には do、Does には does、Is には is。Are you ～? には I am。',
 fig:[{k:'table',head:['質問','Yes','No'],rows:[['Do you ～?','Yes, I do.','No, I don’t.'],['Does he ～?','Yes, he does.','No, he doesn’t.'],['Is she ～?','Yes, she is.','No, she isn’t.'],['Are you ～?','Yes, I am.','No, I’m not.']],cap:'聞かれた語で答える（Are you ～? は I am にかわる）'}],
 body:['Yes, I do. の do は、前の動詞のかわり。Do you like ～? への Yes, I do. は「はい、好きです」の意味。**Do で聞かれたら do** で答えよう。','Are you ～? と聞かれたら、you は「あなた」だから、答えは I am。「あなたたち」と聞かれたのなら we are。主語が入れかわるよ。'],
 miss:'Is she ～? に Yes, she does. ✕。be動詞の質問には be動詞で答える。Yes, I am. は短縮しない（Yes, I’m. は ✕）。',
 more:'会話では Yes だけでなく、Yes, I do. のようにあとを足すとていねいに聞こえる。No のあとに理由を一言足すと、もっと自然だよ。',
 link:['e-g-do']});

/* ===== EG 代名詞 ===== */
P({id:'e-g-pron',s:'英',u:'英文法',t:'I・my・me・mine の変化',for:['EG|代名詞','EW'],kw:[],re:'^(I|you|he|she|it|we|they|this|that|these|those)$',
 point:'人を表す代名詞は、文の中での役わりで4つの形にかわる。',
 fig:[{k:'table',head:['','～は','～の','～を・に','～のもの'],rows:[['私','I','my','me','mine'],['私たち','we','our','us','ours'],['あなた(たち)','you','your','you','yours'],['彼','he','his','him','his'],['彼女','she','her','her','hers'],['それ','it','its','it','―'],['彼ら','they','their','them','theirs']],cap:'横にそろえて覚える'},
  {k:'table',head:['ほかの形','意味','例'],rows:[['～self','自分自身で','I did it myself.'],['it','天気・時刻・曜日の主語','It is raining.'],['this / these','これ／これら（近く）','These are my pens.'],['that / those','あれ／あれら（遠く）','Who is that boy?']],cap:'this・that は1つ、these・those は2つ以上'}],
 body:['「～は」は主語、「～の」は名詞の前、「～を・に」は動詞や前置詞のあと、「～のもの」は名詞なしで使う。','1語ずつではなく、**I-my-me-mine の4つ組** で覚えよう。he なら he-his-him-his。'],
 miss:'its と it’s はちがう。its は「それの」、it’s は it is の短縮。「私に」は me（Give me ～）、I ではない。',
 more:'「ケンと私は」は Ken and I。主語の位置だから I。目的語の位置なら Ken and me になる（She saw Ken and me.）。迷ったら Ken and を消して考えよう。',
 link:['e-g-pron2']});
P({id:'e-g-pron2',s:'英',u:'英文法',t:'どの形？ 場所で決まる',for:['EG|代名詞'],kw:['目的語には','名詞の前では','名詞がなければ','目的格','のもの」'],
 point:'空らんの前後を見る。動詞の前なら「～は」、like など一般動詞のあとなら「～を・に」、名詞の前なら「～の」。',
 fig:[SV(172,T(12,26,'He likes soccer.','start')+B(190,8,140,28,'主語＝～は','cyan')+T(12,66,'I like him.','start')+B(190,48,140,28,'動詞のあと＝～を','lime')+T(12,106,'This is my bag.','start')+B(190,88,140,28,'名詞の前＝～の','orange')+T(12,146,'The bag is mine.','start')+B(190,128,140,28,'名詞なし＝～のもの','pink')+L(150,22,186,22,2)+L(150,62,186,62,2)+L(150,102,186,102,2)+L(150,142,186,142,2),'空らんの位置が答えをおしえてくれる')],
 body:['まず「空らんは文の何の部分か」を考える。主語なら主格（I, he, we）。「～を・～に」の位置なら目的格（me, him, us, them）。','bag のような名詞が **すぐあとにある** なら所有格（my, your）。名詞がなければ「～のもの」（mine, yours）。'],
 miss:'Please help ( ). のようなときは「私たちを」＝ us。we ではない。「～の」でも「～のもの」でもなく、help のあとだから目的格。',
 more:'前置詞のあとも「～を・に」の形になる。with me（私といっしょに）、for him（彼のために）、to them（彼らに）のように使うよ。',
 link:['e-g-pron']});

/* ===== EG 過去 ===== */
P({id:'e-g-past',s:'英',u:'英文法',t:'過去形のつくり方と目印',for:['EG|過去'],kw:[],
 point:'過去の目印（yesterday・last ～・～ ago）があれば、動詞は過去形。規則動詞は ed、不規則は形がかわる。',
 fig:[SV(120,L(20,60,316,60,3)+'<polygon points="326,60 314,54 314,66" fill="var(--ink)"/>'+B(30,22,170,30,'yesterday / last ～ / ～ ago','cyan',13)+T(110,86,'過去（went・played）','middle',13)+'<circle cx="250" cy="60" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(250,86,'いま（now）','middle',13),'「いま」より左側の話なら過去形'),
  {k:'table',head:['ルール','原形','過去形'],rows:[['ふつう','play','played'],['e で終わる','like','liked'],['子音字＋y','study','studied'],['短い母音＋子音字','stop','stopped'],['不規則','go','went']],cap:'ed のつけ方'}],
 body:['時を表す語（yesterday, last Sunday, two days ago）が見えたら、**過去形**にする。これが1つ目のヒント。','2つ目は動詞の形。ed をつけるのが規則動詞、go→went、make→made のようにかわるのが不規則動詞。'],
 miss:'last Sunday は「この前の日曜」＝過去。「次の日曜」は next Sunday。また、open・visit は最後を強く読まないので、字を重ねない（opened, visited）。',
 more:'不規則動詞は「ふだんよく使う動詞」に多い。よく使うから、昔の形がそのまま残ったと言われているよ。不規則動詞の表は、くり返し見て覚えよう。',
 link:['e-g-past2','e-v-pattern']});
P({id:'e-g-past2',s:'英',u:'英文法',t:'Did のあとは原形・was/were',for:['EG|過去'],kw:['Did','疑問文','didn','was','were'],
 point:'過去の疑問・否定は Did / did not ＋ 原形。be動詞は was・were。',
 fig:[{k:'steps',rows:[['She went to Kyoto.','ふつうの文（went は過去形）'],['Did she go to Kyoto?','Did が過去をうけもつ → go は原形'],['She did not go to Kyoto.','did not のあとも原形']],cap:'Did・did not のあとは、went ではなく go'},
  {k:'vs',a:['was / were',['I・he・she・it → was','you・we・they → were','Was he ～? / He was not ～.']],b:['Did',['Did you ＋ 原形 ～?','did not（didn’t）＋ 原形','動詞は過去形にしない']],cap:'be動詞か一般動詞かで分かれる'}],
 body:['過去を表す仕事は Did がやってくれる。だから **あとの動詞は原形**。Did she went ～? とすると、過去を2回言うことになってしまう。','be動詞の文は、主語で was か were。複数の主語（the students）や you は were。'],
 miss:'The movie we watched last night ( ) interesting. のように、間に別の文が入っても、主語は the movie（単数）。was が正解。',
 more:'read の過去形は read（つづりは同じ）。発音だけが「リード」から「レッド」にかわる。yesterday などの時の語や、He read のように s がないことで見分けるんだ。',
 link:['e-g-past','e-g-do']});

/* ===== EG 進行形 ===== */
P({id:'e-g-prog',s:'英',u:'英文法',t:'進行形：時間の線で見る',for:['EG|進行形'],kw:[],
 point:'「～している」は be動詞 ＋ ～ing。いま進行中なら am/is/are、過去のある時なら was/were。',
 fig:[SV(190,L(20,80,316,80,3)+'<polygon points="326,80 314,74 314,86" fill="var(--ink)"/>'+'<rect x="40" y="62" width="90" height="12" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/>'+'<rect x="190" y="62" width="90" height="12" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(85,48,'was cooking','middle',14)+T(235,48,'is cooking','middle',14)+T(85,111,'そのとき進行中','middle',13)+T(235,111,'いま進行中','middle',13)+'<line x1="85" y1="86" x2="85" y2="94" stroke="var(--ink)" stroke-width="2"/><line x1="235" y1="86" x2="235" y2="94" stroke="var(--ink)" stroke-width="2"/>'+T(170,152,'過去進行形：was / were ＋ ～ing','middle',14)+T(170,176,'現在進行形：am / is / are ＋ ～ing','middle',14),'色の帯＝動作が続いている間')],
 body:['進行形は「ちょうどその時、やっている最中」の文。**be動詞 ＋ ～ing** がセット。be動詞だけでも ing だけでもだめ。','be動詞は主語で形がかわる。疑問文は be動詞を前に（Is he running?）、否定は be動詞のあとに not。'],
 miss:'He ( ) running now. には is が必要。ing だけでは進行形にならない。We were watching TV. は「そのとき」を表す過去進行形。',
 more:'when the phone rang（電話が鳴ったとき）のように、「ちょうどその時にしていたこと」を言うのが過去進行形の得意技。物語の背景の説明によく使われる。',
 link:['e-g-ing']});
P({id:'e-g-ing',s:'英',u:'英文法',t:'ing のつけ方・進行形にしない動詞',for:['EG|進行形'],kw:['writing','swimming','having','raining'],
 point:'e で終わる語は e をとって ing。短い母音＋子音字1つで終わる短い語は、子音字を重ねて ing。',
 fig:[{k:'table',head:['ルール','原形','ing形'],rows:[['ふつう','play','playing'],['e で終わる','write','writing'],['短い母音＋子音字','swim','swimming'],['母音字が2つ','rain','raining'],['後ろを強く読まない','listen','listening']],cap:'ing のつけ方'},
  {k:'vs',a:['進行形にできる',['動作：run, eat, study','I am eating lunch.']],b:['ふつうは進行形にしない',['状態：know, like, want','I know him. （I am knowing ✕）']],cap:'「ずっと同じ状態」の動詞は、ふつう ing にしない'}],
 body:['write → writing のように、**e をとって ing**。swim → swimming は、短い母音（i）のあとの子音字（m）を重ねる。','know・like・want などは、「している最中」という動作ではなく「状態」。ふつうは進行形にしないよ。'],
 miss:'rain・wait・cook は母音字が2つなので、重ねない（raining, waiting, cooking）。listen・open も重ねない。また see は、e をとらずに seeing。',
 more:'have は「持っている」なら進行形にしないけれど、「食べる」の意味なら I’m having dinner. と進行形にできる。意味で決まるんだ。',
 link:['e-g-prog']});

/* ===== EG 疑問詞 ===== */
P({id:'e-g-wh',s:'英',u:'英文法',t:'疑問詞の一覧',for:['EG|疑問詞','EW'],kw:[],re:'^(what|who|whose|which|where|why|how)$',
 point:'疑問詞は文のはじめ。そのあとは疑問文の語順（Do you ～? など）。',
 fig:[{k:'table',head:['疑問詞','意味','答えの例'],rows:[['What','何','It’s a book.'],['What ＋ 名詞','何の・どんな～','What time ～? → It’s ten.'],['Who','だれ','He is Ken.'],['Whose','だれの','It’s mine.'],['Which','どちら・どれ','This one.'],['When','いつ','At six.'],['Where','どこ','In Osaka.'],['Why','なぜ','Because ～.'],['How','どう・どうやって','By bike.']],cap:'答えの形もセットで覚える'}],
 body:['日本語では「いつ」「どこ」を文の中ほどに入れるけれど、英語は **先頭に出す**。そのあとは、do you ～? や is he ～? のような、いつもの疑問文の語順になる。','ただし、Who や What が主語のときは、ふつうの文と同じ語順（Who plays soccer?）。do・does は入れない。'],
 miss:'Whose bag is this?（だれのかばん）の Whose は、名詞とくっついて前に出る。Which は「選ぶ範囲がある」ときに使う（Which do you like, tea or coffee?）。',
 more:'疑問詞は答えの形から考えると見分けやすい。「Because ～」で答える質問は why、「場所」で答えるなら where。まず答えを想像してみよう。',
 link:['e-g-how']});
P({id:'e-g-how',s:'英',u:'英文法',t:'How ～ の仲間',for:['EG|疑問詞'],kw:['How'],
 point:'How のあとに形容詞・副詞を続けると、「どれくらい～」とたずねられる。',
 fig:[{k:'table',head:['How ～','たずねること','答えの例'],rows:[['How old','年れい','I’m fourteen.'],['How many','数（数えられる）','Three.'],['How much','値段・量','1,000 yen.'],['How long','長さ・期間','For a week.'],['How often','回数・頻度','Twice a week.']],cap:'How ＋ ことば で1つの意味'}],
 body:['How は単独なら「どう・どうやって」。How ＋ **old / many / much / long** のようにセットで使うと、年れい・数・値段・期間などをたずねる。','数えられる名詞なら How many ＋ 複数名詞（How many pens do you have?）。数えられない量や値段は How much。'],
 miss:'What time（何時）、What day（何曜日）、What sport（どんなスポーツ）は What のグループ。How time ✕。すぐあとが名詞なら What、形容詞・副詞なら How。',
 more:'How are you? は体調など「どんなようす」とたずねる文。How is the weather? の How も「天気はどんなようす」という意味。',
 link:['e-g-wh']});

/* ===== EG 未来 ===== */
P({id:'e-g-fut',s:'英',u:'英文法',t:'will と be going to',for:['EG|未来'],kw:[],
 point:'未来は will ＋ 原形、または be going to ＋ 原形。どちらもあとは原形。',
 fig:[SV(120,L(20,60,316,60,3)+'<polygon points="326,60 314,54 314,66" fill="var(--ink)"/>'+'<circle cx="70" cy="60" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(70,86,'いま','middle',13)+T(70,40,'now','middle',13)+B(160,30,150,30,'tomorrow / next ～','cyan',13)+T(235,86,'未来（will / going to）','middle',13),'未来の目印：tomorrow・next ～・soon'),
  {k:'vs',a:['will',['その場で決めた','It will be sunny.（予想）','Yes, I will.']],b:['be going to',['前から決めていた予定','今にもそうなりそう','I’m going to visit Kyoto.']],cap:'どちらを使ってもよい場面も多い'}],
 body:['will は主語がだれでも **will のまま**（He will ～）。be going to は be動詞が主語で変わる（I am / He is / They are going to ～）。','どちらも **あとは原形**。will のあとに be をつけると「～になる」「～にいる」になる（It will be sunny.）。'],
 miss:'We going to play ✕。be動詞をわすれずに、We are going to play ○。この going に「行く」の意味はなく、be going to で1セット。',
 more:'会話では I’ll、he’ll、won’t（will not）のような短縮形をよく使う。be going to は、くだけた会話で gonna と言うこともある。',
 link:['e-g-fut2']});
P({id:'e-g-fut2',s:'英',u:'英文法',t:'未来の疑問・否定・答え方',for:['EG|未来'],kw:['Will','will not','Yes, I','arrive','call'],
 point:'will の疑問文は Will を前に出す。否定は will not（won’t）。',
 fig:[{k:'table',head:['','will','be going to'],rows:[['ふつう','He will come.','He is going to come.'],['疑問','Will he come?','Is he going to come?'],['否定','He will not come.','He is not going to come.'],['答え','Yes, he will.','Yes, he is.']],cap:'疑問は Will・be動詞を前へ、否定はそのあとに not'}],
 body:['will は助動詞だから、can と同じしくみ。**疑問は前に出す／否定は not をうしろに**。あとの動詞は原形のまま。','be going to は be動詞の文と同じ。Is he going to ～? と be動詞を前に出し、答えも Yes, he is. になる。'],
 miss:'What time will the train ( )? → arrive。will のあとは原形。arrives や to arrive にはしない。',
 more:'「もし～なら」の if や「～するとき」の when のあとは、未来のことでも現在形（If it rains tomorrow, ～）。will は、もう1つの文のほうに入れるよ。',
 link:['e-g-fut','e-g-conj2']});

/* ===== EG There is ===== */
P({id:'e-g-there',s:'英',u:'英文法',t:'There is / There are',for:['EG|There is','EO'],kw:[],re:'There is a big',
 point:'「～がある・いる」は There is / are ＋ 名詞。be動詞は、あとの名詞の数で決める。',
 fig:[SV(190,T(8,16,'単数','start',13)+RW(22,'',[['There','cyan'],['is','orange'],['a cat','lime'],['on the sofa.','pink']],8)+T(8,70,'複数','start',13)+RW(76,'',[['There','cyan'],['are','orange'],['two books','lime'],['on the desk.','pink']],8)+T(8,124,'疑問','start',13)+RW(130,'',[['Is','orange'],['there','cyan'],['a park','lime'],['near here?','pink']],8)+T(8,184,'本当の主語は、be動詞のあとの名詞（緑）','start',13),'be動詞のあとの名詞（緑）が単数か複数かを見る'),
  {k:'vs',a:['There is',['a cat（単数）','water（数えられない）']],b:['There are',['two books','many people','people は複数あつかい']],cap:'数えられない名詞は単数あつかい'}],
 body:['There は「そこに」という意味はうすくて、文のあたまのかざり。**本当の主語は、あとにくる名詞**。だから、その名詞の数で is か are を選ぶ。','疑問文は Is there ～?／Are there ～?。How many ～ are there? は数をたずねるときの形。'],
 miss:'There is a lot of water. のように、数えられない名詞（water, milk）は is。There are many people. の people は複数あつかいで are。',
 more:'「持っている」の have とはちがい、There is は「存在」を言う文。「机の上に本がある」のように、場所を言うときにぴったりだよ。',
 link:['e-g-there2','e-g-prep-pos']});
P({id:'e-g-there2',s:'英',u:'英文法',t:'a・an・any と数えられない名詞',for:['EG|There is','EW'],re:'^(some|any)$',kw:[' any','疑問文では any','母音','数えられない'],
 point:'a は子音、an は母音の前。疑問・否定では、ふつう some のかわりに any を使う。',
 fig:[{k:'table',head:['','ふつうの文','疑問・否定'],rows:[['数えられる','There are some apples.','Are there any apples?'],['数えられない','There is some milk.','There isn’t any milk.'],['a / an','a book / an apple','―']],cap:'some＝いくつか／any＝疑問では「1つでも」、否定では「1つも」'}],
 body:['an は **つづりではなく音が母音（ア・イ・ウ・エ・オ）** のとき。an apple、an hour（h は読まない）。a university（ユ＝子音の音）は a。','milk・water・juice などは数えられないから a をつけず、複数形にもしない。is でうける。'],
 miss:'Are there ( ) cats ～? は any。複数名詞に a や an はつかない。There is ( ) apple は an。',
 more:'数えられない名詞は、a glass of milk、two cups of tea のように、入れ物や単位をつけると数えられる。',
 link:['e-g-there']});

/* ===== EG 前置詞 ===== */
P({id:'e-g-prep-time',s:'英',u:'英文法',t:'at・on・in（時間と場所）',for:['EG|前置詞','EW'],kw:[],re:'^(at|on|in|from|January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|spring|summer|winter)$',
 point:'時は、せまい点が at、日・曜日が on、長い期間が in。',
 fig:[SV(190,'<rect x="10" y="8" width="320" height="174" rx="10" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/><rect x="26" y="58" width="288" height="116" rx="10" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/><rect x="42" y="108" width="256" height="58" rx="10" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+TO(170,38,'in：月・季節・年・午前／午後（広い）','middle',14)+TO(170,84,'on：日・曜日・特定の日','middle',14)+TO(170,132,'at：時刻・一点','middle',14)+TO(170,155,'at six / at noon / at night','middle',13),'外にいくほど長い・広い（時間のわく）'),
  {k:'table',head:['前置詞','例'],rows:[['at','at six / at noon'],['on','on Monday / on May 3'],['in','in May / in 2028 / in spring'],['for','for three days（3日間：長さ）'],['from','from here（ここから：出発点）']],cap:'for と from もいっしょに覚えよう'}],
 body:['at は「ここ！」という点、on は「その日」、in は「その中のどこか」というイメージ。','場所も同じ。at the station（駅という点）、in Osaka（大阪の中）。**せまい点は at、広いわくは in**。'],
 miss:'「朝に」は in the morning。でも「月曜の朝に」は on Monday morning。時刻と合わせるなら at seven in the morning。',
 more:'曜日や日付がつくと「その日の」と1日にしぼられるから、朝でも on になる。at night（夜に）は、そのまま覚えてしまおう。',
 link:['e-g-prep-pos','e-g-prep-set']});
P({id:'e-g-prep-pos',s:'英',u:'英文法',t:'位置の前置詞を図で',for:['EG|前置詞','EW'],re:'^(near|over|into|across|along|between|among|around|beside)$',kw:['under','接して','through'],
 point:'on＝上に接している、under＝下、in＝中、by＝そば。',
 fig:[SV(240,'<rect x="30" y="62" width="100" height="14" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/><circle cx="80" cy="50" r="11" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(80,106,'on（上に接して）')+'<rect x="200" y="30" width="100" height="14" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/><circle cx="250" cy="68" r="11" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(250,106,'under（下に）')+'<rect x="30" y="132" width="100" height="56" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/><circle cx="80" cy="160" r="11" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(80,214,'in（～の中に）')+'<rect x="200" y="140" width="56" height="40" fill="var(--yellow)" stroke="var(--ink)" stroke-width="2"/><circle cx="300" cy="160" r="11" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(250,214,'by / near（そば）'),'黄色＝基準になるもの、ピンクの丸＝探すもの'),
  {k:'table',head:['前置詞','イメージ','例'],rows:[['through','中を通りぬけて','through the park'],['across','横切って','across the street'],['along','～にそって','along the river'],['into','中へ入る動き','into the room'],['between','2つの間','between A and B'],['among','3つ以上の間','among the students'],['around','まわりに','around the table']],cap:'動きや「間」を表す前置詞'}],
 body:['on は「接している」ことが大事。かべにかかった絵も on the wall。under は「真下」、over は「上のほうに・上をこえて」。','through は「中を通りぬけて」、across は「横切って」。図で動きを思いうかべると覚えやすいよ。'],
 miss:'The cat is ( ) the chair.（いすの下に）は under。between は2つの間、among は3つ以上の間。どちらも「間」だから、いくつあるかで決めよう。',
 more:'前置詞は、日本語の「に・で・を」にあたる小さなことばだけれど、物と物の位置関係を決める大事な部品。かんたんな絵をかくと覚えやすいよ。',
 link:['e-g-prep-time']});
P({id:'e-g-prep-set',s:'英',u:'英文法',t:'前置詞のセット（熟語）',for:['EG|前置詞','EO'],re:'to school by bus',kw:['wait for','waiting','look at','good','interested','手段','道具は'],
 point:'動詞・形容詞と前置詞は、セットで覚える。意味から前置詞を決められないものが多い。',
 fig:[{k:'table',head:['セット','意味','ポイント'],rows:[['look at ～','～を見る','at は「目を向ける点」'],['wait for ～','～を待つ','for は「～を求めて」'],['be good at ～','～が得意だ','at のあとは名詞か ～ing'],['be interested in ～','～に興味がある','in は「関心の中」'],['by bus / with a pen','手段・道具','by＝手段、with＝道具']],cap:'セットのまま覚える'}],
 body:['look at ～ の at は、日本語の「～を」とずれている。だから **日本語の「を・に」で決めず、かたまりで覚える** のがコツ。','手段は by（by bus, by bike）、道具は with（with a pen）。手段の by のあとには、a や the をつけないよ。'],
 miss:'Look the picture. ✕ → Look at the picture. ○。同じ「見る」でも、look は at が必要で、see と watch はいらない。',
 more:'前置詞のあとに動詞をつなぐときは ～ing になる（good at swimming）。「前置詞のあとは ing」は、動名詞のカードで学ぼう。',
 link:['e-g-ger2']});

/* ===== EG 助動詞 ===== */
P({id:'e-g-aux',s:'英',u:'英文法',t:'助動詞の意味と形',for:['EG|助動詞','EO'],kw:[],re:'should study harder',
 point:'助動詞（can・must・may・should…）のあとは、いつも動詞の原形。主語が変わっても s はつけない。',
 fig:[{k:'table',head:['助動詞','意味','例'],rows:[['can','～できる／～してくれる？','Can you open it?'],['must','～しなければならない','You must study.'],['may','～してもよい','May I use it?'],['should','～したほうがよい','You should eat.'],['shall','～しましょうか','Shall we play?'],['can’t be ～','～のはずがない','It can’t be true.'],['Would you like ～?','～はいかが','Would you like tea?']],cap:'意味とつかい方'}],
 body:['助動詞は動詞に「できる」「しなければ」などの気持ちを足すことば。**あとの動詞は原形**。She can swims ✕、She can swim ○。','疑問文は助動詞を前に（Can you ～?）、否定は助動詞のあとに not（cannot / can’t）。'],
 miss:'過去の「できた」は could。Could you ～? は、Can you ～? よりていねいな頼み方。また Don’t のあとも原形なので、「遅れるな」は Don’t be late.',
 more:'助動詞は「話す人の気持ち」を表す。must は強い義務、should は軽いアドバイス。同じ「勉強しなさい」でも、言い方で強さがかわるよ。',
 link:['e-g-must']});
P({id:'e-g-must',s:'英',u:'英文法',t:'must not と don’t have to',for:['EG|助動詞','EO'],kw:['must','have to','has to'],
 point:'must not は「してはいけない」（禁止）。don’t have to は「しなくてよい」（不必要）。',
 fig:[{k:'vs',a:['must not ～',['禁止「～してはいけない」','You must not run here.','NO！']],b:['don’t have to ～',['不必要「しなくてよい」','You don’t have to run.','しても、しなくてもOK']],cap:'意味がぜんぜんちがう'},
  {k:'table',head:['','must','have to'],rows:[['肯定','You must go.','You have to go.'],['3単現','―（must のまま）','He has to go.'],['過去','―','had to go']],cap:'肯定の文では、ほぼ同じ意味'}],
 body:['must は、主語が he・she でも形がかわらない。過去形もないから、「しなければならなかった」は **have to の過去、had to** を使う。','否定は大ちがい。must not は禁止。don’t have to は「必要ない」。どちらも、あとの動詞は原形。主語が he・she なら doesn’t have to になる。'],
 miss:'He ( ) to go home now. は has。have to の have が3単現で has になる。must は to を取らない。',
 more:'must は「自分の気持ちから」、have to は「ほかの事情から」しなければならないときに使うことが多い。ルールや時間の決まりは have to。',
 link:['e-g-aux']});

/* ===== EG 不定詞 ===== */
P({id:'e-g-inf',s:'英',u:'英文法',t:'to ＋ 原形：3つの用法',for:['EG|不定詞','EO'],kw:[],re:'want to be a doctor\\.|something to (drink|eat)|eggs to make|dream is to|(surprised|glad) to hear',
 point:'to ＋ 原形（不定詞）は、はたらきで3つに分かれる。名詞・形容詞・副詞の役。',
 fig:[{k:'table',head:['用法','意味','例'],rows:[['名詞的','～すること','I want to be a doctor.'],['形容詞的','～するための','a lot of homework to do'],['副詞的（目的）','～するために','I went there to buy books.'],['副詞的（理由）','～して','I’m happy to see you.']],cap:'3つの用法'},
  {k:'flow',steps:['to ～ は名詞のかわり？','名詞を後ろから説明？','それ以外は目的・理由'],cap:'見分ける順番（上から考える）'}],
 body:['**名詞的**：「～すること」。want to ～、decide to ～ など。**形容詞的**：名詞のうしろについて「～するための」。something to drink。','**副詞的**：動詞や形容詞を説明して、「～するために（目的）」「～して（理由）」。感情の形容詞（glad, happy, surprised）のあとなら理由。'],
 miss:'want ～ing ✕ → want to ～ ○。want に動詞をつなぐときは to ＋ 原形。to のあとは、s も ing もつけない。would like to ～ は、want to ～ のていねいな言い方。',
 more:'to の本来の意味は「～へ向かって」。だから「これから先のこと」や「目的」を表すのが得意。この感覚が、動名詞とのちがいにつながるよ。',
 link:['e-g-inf2','e-g-ger']});
P({id:'e-g-inf2',s:'英',u:'英文法',t:'too ～ to・It is ～ to など',for:['EG|不定詞','EG|その他','EO'],re:'want my teacher to|how to (get|go)|too young to|easy for me to read|asked him to|told us to|\\( \\) young to drive|is old \\( \\) to|me how \\( \\) the',kw:['too ～','It is ～','疑問詞','how to ～','＋ 人 ＋'],
 point:'to ＋ 原形を使った決まった形。too ～ to ...、It is ～ to ...、want 人 to ～ など。',
 fig:[{k:'steps',rows:[['He was too tired to walk.','too ～ to ...＝「～すぎて…できない」'],['She is old enough to travel.','～ enough to ...＝「…できるほど～」'],['It is important to study.','It is ～ to ...＝「…することは～だ」'],['I know how to use it.','how to ～＝「～のしかた」'],['She wants me to help her.','want 人 to ～＝「人に～してほしい」'],['My mother told me to get up.','tell 人 to ～＝「人に～するよう言う」']],cap:'形ごとに意味を覚える'}],
 body:['too は「～すぎる」。too ～ to ... は「…するには～すぎる」→「～すぎて…できない」。**否定の意味が入っている** から not はいらない。','want・tell・ask は、あとに「人」を置いて、to ＋ 原形で「何をしてほしいか」を言う。人は me・him のような目的格。'],
 miss:'want me to ～ の me を I にしないこと。「人」の部分は目的格。I want he to ～ ✕ → I want him to ～ ○。',
 more:'how to ～、what to ～、where to ～ は、疑問詞と to の組み合わせ。how to は「～のしかた」、what to は「何を～すればよいか」。how to get to ～（～への行き方）は、道案内でよく使うよ。',
 link:['e-g-inf']});

/* ===== EG 動名詞 ===== */
P({id:'e-g-ger',s:'英',u:'英文法',t:'to と ing どっち？',for:['EG|動名詞','EO'],kw:[],re:'likes reading|enjoyed talking',
 point:'動名詞（～ing）は「～すること」。名詞と同じように、主語・目的語・補語になる。',
 fig:[{k:'table',head:['～ing だけ','to ～ だけ','どちらも'],rows:[['enjoy','want','like'],['finish','decide','love'],['mind','hope','start'],['give up','would like','begin']],cap:'動詞によって決まっている'}],
 body:['**enjoy・finish・mind・give up** のあとは ing だけ。**want・decide・hope** のあとは to だけ。like・love・start は、どちらでもOK。','目安は、「ing＝すでにやっていること・終わらせること」、「to＝これから先のこと」。ただし、まずは表のとおりに覚えるのが近道。'],
 miss:'I enjoyed to talk ✕ → I enjoyed talking ○。enjoy のあとは to を使わない。',
 more:'動名詞は主語にもなる。Studying English is fun.（英語を勉強することは楽しい）。このとき、be動詞は is。「～すること」全体を1つと考えるからだよ。',
 link:['e-g-ger2','e-g-inf']});
P({id:'e-g-ger2',s:'英',u:'英文法',t:'前置詞のあとは ing',for:['EG|動名詞','EO'],kw:['good at','Thank you for','interested in','looking forward','How about','afraid of','sorry for','stopped'],re:'without eating',
 point:'前置詞（at・for・in・of・about など）のあとに動詞を置くときは、かならず ing。',
 fig:[{k:'steps',rows:[['He is good at drawing.','at のあとは ing'],['Thank you for helping me.','for のあとは ing'],['I’m looking forward to seeing you.','この to は前置詞 → ing'],['How about going to the movies?','about のあとは ing'],['He stopped talking.','話すのをやめた'],['He stopped to talk.','話すために立ち止まった']],cap:'前置詞＋ing、stop のちがい'}],
 body:['前置詞のあとには名詞がくるきまり。動詞を名詞のはたらきにするために、**ing にする**。to ＋ 原形は使えない。','look forward to ～ の to は前置詞だから、あとは ing（seeing）。不定詞の to と見分けるのがコツ。stop は ing なら「やめる」、to なら「目的」。'],
 miss:'I’m looking forward to see you. ✕ → seeing ○。「to のあとは原形」と思いこむと、まちがえやすい。',
 more:'ほかにも、without ～ing（～しないで）、be afraid of ～ing、be sorry for ～ing、be interested in ～ing など。前置詞の熟語は、ing とセットで覚えよう。',
 link:['e-g-ger','e-g-prep-set']});

/* ===== EG 比較 ===== */
P({id:'e-g-comp',s:'英',u:'英文法',t:'比較級・最上級のつくり方',for:['EG|比較','EO'],kw:[],re:'taller than Ken|better than math|more difficult than that',
 point:'短い語は er / est、長い語は more / most をつける。than があれば比較級、the ～ in / of ... なら最上級。',
 fig:[{k:'table',head:['ルール','原級','比較級','最上級'],rows:[['ふつう','tall','taller','tallest'],['e で終わる','nice','nicer','nicest'],['子音字＋y','easy','easier','easiest'],['短母音＋子音字','big','bigger','biggest'],['長い語','difficult','more difficult','most difficult'],['不規則','good','better','best']],cap:'つくり方の表'}],
 body:['2つをくらべるのは **比較級**（～ er than ...）。3つ以上の中でいちばんは **最上級**（the ～ est in/of ...）。','短い語（tall）や -y で終わる語（easy, happy）は er・est。長い語（interesting）や、famous・useful・slowly などは more・most を前に置く。'],
 miss:'more taller ✕。more と er を重ねない。better は good と well の両方の比較級。「AよりBが好き」は like B better than A。',
 more:'good-better-best や many-more-most のように、昔から使われてきた形がそのまま残った不規則変化もある。形ごとに覚えよう。',
 link:['e-g-comp2']});
P({id:'e-g-comp2',s:'英',u:'英文法',t:'比較の3つの型を図で',for:['EG|比較','EG|その他','EO'],re:'as tall as|biggest of the three|tallest in my|any other mountain',kw:['as ～ as','範囲','of all','among'],
 point:'同じ＝as ～ as、ちがう＝比較級 than、いちばん＝the 最上級 in / of。',
 fig:[SV(236,T(8,22,'背の高さ','start',13)+B(70,32,204,30,'Tom 170cm','cyan')+B(70,70,180,30,'Ken 150cm','lime')+B(70,108,156,30,'Mike 130cm','pink')+T(8,170,'Tom is taller than Ken.','start')+T(8,192,'Ken is not as tall as Tom.','start')+T(8,214,'Tom is the tallest of the three.','start'),'棒の長さをくらべると、型の選び方がわかる')],
 body:['**as ～ as**：同じくらい。あいだの語は原級（as tall as）。not as ～ as は「～ほど…ではない」。','最上級のあとは、**範囲を表す語**。in ＋ 場所・集団（in Japan, in my class）、of ＋ 数や all（of the three, of all）。among ＋ 複数の人（among the students）は「～の間で」。'],
 miss:'Mt. Fuji is the highest mountain ( ) Japan. は in。「日本という範囲の中」だから。of は「3つの中で」「みんなの中で」。',
 more:'Mt. Fuji is higher than any other mountain in Japan.（ほかのどの山よりも高い）は、比較級なのに「いちばん高い」と同じ意味。any other のあとは単数の名詞だよ。',
 link:['e-g-comp']});

/* ===== EG 受け身 ===== */
P({id:'e-g-pass',s:'英',u:'英文法',t:'受け身：主語と目的語を入れかえ',for:['EG|受け身','EO'],kw:[],re:'is spoken in many|is cleaned every|was built 100',
 point:'受け身は be動詞 ＋ 過去分詞。「される」という意味。する人は by ～ で後ろに。',
 fig:[SV(204,T(10,20,'ふつうの文（する）','start',13)+B(10,28,44,30,'Ken','cyan')+B(60,28,56,30,'broke','orange')+B(122,28,100,30,'the window.','lime')+B(10,132,84,30,'The window','lime')+B(100,132,92,30,'was broken','orange')+B(198,132,70,30,'by Ken.','cyan')+T(10,190,'受け身の文（される）','start',13)+AR(172,62,60,130)+AR(32,62,232,130),'窓とケンの場所が入れかわる')],
 body:['主語と目的語を入れかえて、動詞を **be動詞 ＋ 過去分詞** に変える。する人は by ～ にして最後へ。','「だれがしたか」が大事でないときや、わからないときは by ～ をつけない（English is spoken in many countries.）。'],
 miss:'The window was broken.（窓がこわされた）の broken は過去分詞。break-broke-broken の3つめ。過去形 broke と混同しない。',
 more:'受け身は「主役を、される側にする」書き方。ニュースや説明文で、だれがやったかよりも「何が起きたか」を伝えたいときによく使われる。',
 link:['e-g-pass2','e-v-pattern']});
P({id:'e-g-pass2',s:'英',u:'英文法',t:'受け身の時制・疑問・否定',for:['EG|受け身'],kw:['was','were','Is','Were','can be','will be','by'],
 point:'時を表すのは be動詞。過去なら was / were ＋ 過去分詞。疑問は be動詞を前に出す。',
 fig:[{k:'table',head:['場面','形','例'],rows:[['現在','am / is / are ＋ pp','English is spoken.'],['過去','was / were ＋ pp','The window was broken.'],['疑問','be動詞を前に','Is French spoken here?'],['否定','be動詞 ＋ not ＋ pp','It was not made by me.'],['助動詞','can / will be ＋ pp','Dinner will be served.']],cap:'pp＝過去分詞。be動詞が「時」と「数」を決める'}],
 body:['過去かどうかは **be動詞** で見る。yesterday・last Sunday・～ ago があれば was / were。主語が複数なら were。','will や can のあとは be動詞の原形 be。Mt. Fuji can be seen. のように、〈助動詞 ＋ be ＋ 過去分詞〉の順。'],
 miss:'The cake ( ) not made ... last Sunday. → was。last Sunday があるので過去、cake は単数。複数なら were。',
 more:'by のあとの代名詞は目的格にする（by him, by us）。by を使わない熟語もある。be filled with ～（～でいっぱいだ）、be made of ～（～でできている）は、セットで覚えよう。',
 link:['e-g-pass']});

/* ===== EG 接続詞 ===== */
P({id:'e-g-conj',s:'英',u:'英文法',t:'接続詞のはたらき',for:['EG|接続詞','EG|その他','EO','EW'],kw:['until','think that'],re:'^(and|but|or|so|because|if|when|while|until|unless)$|so he (went|didn)|If it rains, I|think that he|know if he|sure \\( \\) he',
 point:'接続詞は文と文（語と語）をつなぐ。意味の向きを考えて選ぶ。',
 fig:[{k:'table',head:['接続詞','意味','ポイント'],rows:[['that','～ということ','think / know / say のあと'],['when','～するとき','時を表す'],['if','もし～なら','条件を表す'],['because','～なので','理由は because のうしろ'],['so','だから','結果が so のうしろ'],['but','しかし','反対の内容'],['while','～している間に','同時に起きること'],['until','～まで（ずっと）','続けて、そこで終わる']],cap:'つなぎことばの意味と使いどころ'}],
 body:['because は「理由」、so は「結果」が続く。**I was tired, so I went to bed. ＝ I went to bed because I was tired.** と書きかえられる。','that は「～ということ」を表し、よく省略される（I think he is kind.）。if には「もし」と「～かどうか」の2つの意味がある。'],
 miss:'「～するとき」の when、「もし～なら」の if、after・before のうしろは、未来でも **現在形**（If it rains tomorrow, ～）。「～かどうか」の if は will を使える（I don’t know if he will come.）。',
 more:'although（～だけれども）は、but とは2ついっしょに使わない。unless は「もし～でなければ」。both A and B（AもBも）のように、セットで使う形もあるよ。',
 link:['e-g-conj2']});
P({id:'e-g-conj2',s:'英',u:'英文法',t:'命令文 and/or と so ～ that',for:['EG|接続詞','EG|その他','EO'],re:'so heavy that|\\( \\) heavy that',kw:['命令文','so ～ that','Hurry','Study'],
 point:'命令文, and ～ は「そうすれば」、命令文, or ～ は「そうしないと」。',
 fig:[SV(170,B(10,60,86,34,'Hurry up!','yellow')+AR(100,70,132,38)+AR(100,84,132,116)+B(134,18,196,36,'and: you will be in time.','lime',13)+B(134,98,196,36,'or: you will be late.','pink',13)+T(232,76,'そうすれば','middle',13)+T(232,156,'そうしないと','middle',13),'どちらがつながるか、意味でえらぶ'),
  {k:'steps',rows:[['I was so happy that I cried.','so ～ that ...＝「とても～なので…」'],['It was so cold that we stayed home.','結果が that のあとに来る']],cap:'so ～ that の形'}],
 body:['**命令文 and ～**＝いい結果、**命令文 or ～**＝悪い結果。Study hard, and you will pass. は「勉強すれば受かる」。','so ～ that ... は「とても～なので…」。原因が so ～、結果が that のあと。that のあとが can’t なら、too ～ to ... とほぼ同じ意味。'],
 miss:'and は「そして」、or は「または」だけではない。命令文のあとでは、and「そうすれば」、or「そうしないと」。うしろが良いことか、困ることかで決めよう。',
 more:'This bag is so heavy that I can’t carry it. は This bag is too heavy to carry. と、ほぼ同じ内容。表現を言いかえられると、英作文にも役立つ。',
 link:['e-g-conj','e-g-inf2']});

/* ===== EG 現在完了 ===== */
P({id:'e-g-perf',s:'英',u:'英文法',t:'現在完了の3つの意味',for:['EG|現在完了'],kw:['現在完了','過去分詞'],
 point:'have / has ＋ 過去分詞。「過去のことが、いまにつながっている」ことを表す。',
 fig:[SV(190,T(8,30,'継続','start',13)+'<rect x="80" y="20" width="230" height="12" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/>'+T(8,86,'経験','start',13)+'<circle cx="110" cy="80" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/><circle cx="180" cy="80" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/><circle cx="250" cy="80" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(8,142,'完了','start',13)+'<circle cx="280" cy="136" r="7" fill="var(--orange)" stroke="var(--ink)" stroke-width="2"/>'+L(310,6,310,160,2,'5 4')+T(310,180,'いま','middle',13)+L(80,80,304,80,1.5)+L(80,136,304,136,1.5)+T(190,14,'for / since','middle',13)+T(190,66,'ever / never / ～ times','middle',13)+T(210,116,'just / already / yet','middle',13),'点線＝「いま」。左のできごとが、いまに届いている'),
  {k:'table',head:['意味','よく使うことば','例'],rows:[['継続','for / since / How long','I have lived here for ten years.'],['経験','ever / never / ～ times / before','I have been to Kyoto twice.'],['完了','just / already / yet','She has just finished.']],cap:'目印になる語'}],
 body:['過去形は「昔のこと」だけを言う。現在完了は、**過去のできごとが、いまの状態につながっている** ことを言う。','形は have / has ＋ **過去分詞**。主語が3単現（he, she, it）のときは has。'],
 miss:'yesterday, last year, ～ ago のように「過去のはっきりした時」は現在完了と使えない。I have visited Kyoto yesterday. ✕（since last year のように、since をつければ○）',
 more:'日本語の「～したことがある」「ずっと～している」「もう～した」は、どれも「いま」を意識した言い方。英語は、それを have ＋ 過去分詞でまとめて表すんだ。',
 link:['e-g-for','e-g-perf3','e-v-pattern']});
P({id:'e-g-for',s:'英',u:'英文法',t:'for と since のちがい',for:['EG|現在完了','EO','EW'],re:'^since$|for ten years\\.|since yesterday',kw:['since','How long','期間の長さ','for five','for ten','for two','for three'],
 point:'for は「期間の長さ」、since は「いつからか（起点）」。',
 fig:[SV(160,L(20,100,316,100,3)+'<polygon points="326,100 314,94 314,106" fill="var(--ink)"/>'+'<circle cx="60" cy="100" r="7" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/><circle cx="290" cy="100" r="7" fill="var(--orange)" stroke="var(--ink)" stroke-width="2"/>'+'<rect x="60" y="56" width="230" height="12" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/>'+T(175,44,'for eight years（8年間）','middle',14)+T(60,132,'since 2018','middle',14)+T(60,152,'（2018年から）','middle',13)+T(290,132,'いま','middle',14),'おびの長さ＝for、はじまりの点＝since（2026年の例）')],
 body:['for ＋ **期間**：for ten years / for a long time。since ＋ **起点**：since last year / since 2010 / since I was ten。','How long ～? の答えには、どちらも使える。How long have you lived here? — For eight years. / Since 2018.'],
 miss:'since のあとが「期間」だと ✕。since ten years ✕ → for ten years ○。数字が年（2010）か期間（ten years）かで決める。',
 more:'since のあとに、主語と動詞を続けることもできる（since I came to Japan）。この場合、since は接続詞のはたらきをしているよ。',
 link:['e-g-perf']});
P({id:'e-g-perf3',s:'英',u:'英文法',t:'ever・never・yet・been to',for:['EG|現在完了','EG|その他','EO'],re:'been to Kyoto three|already finished|ever eaten|never seen the|first time I',kw:['ever ','never','yet','just','already','been to','times'],
 point:'ever・never・just・already・yet は、現在完了とよく使う副詞。置く場所にも注意しよう。',
 fig:[{k:'table',head:['語','意味','位置'],rows:[['ever','今までに','Have you ever ～?'],['never','一度も～ない','have never ～'],['just','ちょうど～したところ','have just ～'],['already','もう（肯定）','have already ～'],['yet','まだ／もう','文の最後']],cap:'副詞の位置'},
  {k:'vs',a:['have been to ～',['～へ行ったことがある','I have been to Kyoto.']],b:['has gone to ～',['～へ行ってしまった（いまいない）','He has gone to Kyoto.']],cap:'been と gone の意味のちがい'}],
 body:['**never は have と過去分詞のあいだ**。I have never eaten sushi. never が not の意味を持つので、not はいらない。','yet は否定文なら「まだ（～ない）」、疑問文なら「もう（～したか）」。文の最後におく。'],
 miss:'I have been to Kyoto three ( ). → times。「3回」は three times。「～に行ったことがある」は been to、「行ってしまった」は gone to。',
 more:'This is the first time I have visited Kyoto.（京都に来たのは初めてだ）も、経験の話だから現在完了。過去のある時までの話は had ＋ 過去分詞で、高校でくわしく習うよ。',
 link:['e-g-perf']});

/* ===== EG 関係代名詞 ===== */
P({id:'e-g-rel',s:'英',u:'英文法',t:'who・which・that の選び方',for:['EG|関係代名詞','EG|その他','EO'],kw:[],re:'boy who is running|book that I bought|teacher that I|people who speak|pen \\( \\) well',
 point:'名詞（先行詞）をうしろから説明する。人なら who、物なら which、どちらも that でもOK。',
 fig:[{k:'table',head:['先行詞','主語','目的語','「～の」'],rows:[['人','who・that','that・who（whom）','whose'],['物・動物','which・that','which・that','whose'],['人＋物 / all など','that','that','―']],cap:'先行詞と、あとの役わりで決める'}],
 body:['先行詞が **人** なら who、**物** なら which。that は人にも物にも使える。the best / all / everything のあとでは that を使うことが多い。','後ろに動詞がすぐ来るなら主格（who runs）、主語と動詞がまた来るなら目的格（the book I bought）。'],
 miss:'who や which のあとに he・it をもう一度書かない。The boy who he is ～ ✕。主格のあとの動詞は先行詞に合わせる（a pen which writes well：a pen は単数だから writes）。',
 more:'The book (that) I bought の that（目的格）は省略できる。でも a friend who lives in Canada の who（主格）は省略できない。すぐあとが動詞なら、消さないで。',
 link:['e-g-rel2']});
P({id:'e-g-rel2',s:'英',u:'英文法',t:'2つの文を1つにする',for:['EG|関係代名詞'],kw:['that','whose','whom','最上級'],
 point:'同じ人・物をさす語を関係代名詞に変えて、先行詞のうしろにくっつける。',
 fig:[SV(210,B(10,20,70,30,'The boy','lime')+B(86,14,140,42,'who is running|over there','pink')+B(232,20,98,30,'is my brother.','yellow')+T(10,84,'① The boy is my brother.','start',13)+T(10,108,'② He is running over there.','start',13)+B(10,128,40,28,'He','cyan')+AR(56,142,92,142)+B(98,128,54,28,'who','pink')+T(162,148,'にかわる','start',13)+T(10,180,'そして、The boy のすぐ後ろへ入れる','start',13),'②の He → who にして、先行詞の後ろへ'),
  {k:'steps',rows:[['This is the book that I bought.','that は目的格（I bought の目的語）'],['This is the book I bought.','目的格は省略できる'],['The man whose car is red ～','whose ＋ 名詞（その人の車）']],cap:'目的格・省略・whose'}],
 body:['まず **2つの文に分ける**。共通する名詞を見つけ、もう1つの文の代名詞（he・it・his）を関係代名詞に変える。','「～の」にあたる his / its は **whose ＋ 名詞** にして、先行詞のうしろに置く（The man whose car is red）。'],
 miss:'This is the best movie ( ) I have ever seen. → that。最上級（best）のあとは、that を使うことが多い。',
 more:'関係代名詞を使うと、短い文を1つにして、長くくわしい文が作れる。作文でも、who や that を使えると、文章がぐんと上手になるよ。',
 link:['e-g-rel']});

/* ===== EG その他 ===== */
P({id:'e-g-oth2',s:'英',u:'英文法',t:'うしろから説明する分詞',for:['EG|その他','EO'],re:'girl standing|\\( \\) in Brazil is|book written by',kw:['sitting','standing','painted','closed','sent','現在分詞','過去分詞'],
 point:'～ing（している）・過去分詞（された）が、名詞のうしろから説明できる。',
 fig:[SV(150,T(8,20,'～している → ～ing','start',13)+B(10,28,58,30,'The boy','lime')+B(74,28,200,30,'sitting under the tree','cyan')+T(284,48,'is ～.','start')+T(8,82,'～された → 過去分詞','start',13)+B(10,90,76,30,'a picture','lime')+B(92,90,176,30,'painted by my father','cyan')+T(8,142,'名詞（緑）が、そのあとの語句（水色）でくわしくなる','start',13),'分詞のかたまりが、名詞を後ろから説明'),
  {k:'steps',rows:[['Keep the window closed.','keep ＋ 物 ＋ 過去分詞＝「～されたままにする」'],['I want this letter sent.','want ＋ 物 ＋ 過去分詞＝「～してもらいたい」']],cap:'物のあとの過去分詞も「～された」の意味'}],
 body:['**する側**なら ing（sitting：すわっている）、**される側**なら過去分詞（painted：かかれた）。名詞との関係を考えて選ぶ。','関係代名詞を使って言いかえると the boy who is sitting under the tree。who is を取った形、と考えるとわかりやすい。'],
 miss:'1語だけなら名詞の前（a sleeping baby）、2語以上のかたまりなら名詞のうしろ（the boy sitting there）。',
 more:'a broken window（こわれた窓）、a running boy（走っている少年）のように、名詞の前についた分詞は、形容詞のようなはたらき。',
 link:['e-g-rel2']});
P({id:'e-g-oth3',s:'英',u:'英文法',t:'間接疑問と付加疑問',for:['EG|その他','EO'],re:'know (where|what) \\( \\)|Tell me \\( \\) you|asked me \\( \\) I|wonder \\( \\)|, \\( \\) (you|she|it|we)\\?|where he lives|what he said|where she was',kw:['間接疑問','付加疑問','where he'],
 point:'疑問詞のあとは「主語＋動詞」の順。付加疑問は、前の文の反対の形をつける。',
 fig:[{k:'steps',rows:[['Where does he live?','ふつうの疑問文'],['Do you know where he lives?','間接疑問：疑問詞のあとは主語＋動詞'],['You like sushi, don’t you?','付加疑問：肯定→否定'],['It isn’t cold, is it?','付加疑問：否定→肯定'],['Let’s go, shall we?','Let’s ～, shall we?']],cap:'語順と形のルール'}],
 body:['文の中に疑問が入ると、do・does・did はいらない。know のあとは **where he lives**（○）、where does he live（✕）。does を取った分、lives の s がもどってくる。','付加疑問は「～でしょ？」の意味。前が can なら can’t、be動詞なら be動詞、一般動詞なら do・does・did を使う（She can swim, can’t she?）。'],
 miss:'疑問詞のない質問を文に入れるときは、if か whether（～かどうか）でつなぐ。He asked me if I liked sushi.（すしが好きかどうか）',
 more:'付加疑問の文末は、下げて言うと「確認」、上げて言うと「ほんとうにたずねる」という気持ちになる。会話では声の調子で意味がかわるよ。',
 link:['e-g-wh']});
P({id:'e-g-oth4',s:'英',u:'英文法',t:'時制の一致と、数の一致',for:['EG|その他'],re:'what time it \\( \\)|She said that she|^(The number of|A lot of students|Everyone|Each of)',kw:['時制の一致','単数あつかい','単数扱い','複数扱い','The number of','A lot of','Everyone','Each of'],
 point:'主節が過去なら、that 節も過去に。everyone・each は単数、a lot of ＋ 複数名詞は複数。',
 fig:[{k:'steps',rows:[['He said, “I am busy.”','もとの言葉（現在）'],['He said that he was busy.','that 節も過去に（時制の一致）'],['The number of students is ～','the number of ～ は「～の数」→ 単数'],['A lot of students are ～','a lot of ＋ 複数名詞 → 複数'],['Everyone is happy.','everyone・each → 単数']],cap:'前の動詞と、主語の中心を見て決める'}],
 body:['「彼は言った」が過去なら、言った内容もその時点の話。is → was、will → would のように、**その時にあわせて1つ前の形** にする。','主語の「数」は、**中心になることば** で決める。the number of ～ の中心は number（数）だから単数。Each of the boys も、中心は each（1人1人）だから単数。'],
 miss:'Everyone ( ) happy today. は is。「みんな」と日本語では複数っぽいけれど、everyone は単数あつかい。',
 more:'ふだんの会話では、時制の一致をくずすこともある。でも、テストでは決まりどおり。まずはルールどおりに書けるようにしよう。',
 link:['e-g-oth1']});
P({id:'e-g-oth1',s:'英',u:'英文法',t:'いろいろな形のまとめ',for:['EG|その他','EO'],kw:[],re:'\\( \\)|wish I were|made me clean|made us sad|call him Tom',
 point:'make・let・hear のあとの形、感嘆文、仮定法など、形ごとに意味が決まっているものをまとめて覚える。',
 fig:[{k:'table',head:['形','意味','例'],rows:[['make / let ＋ 人 ＋ 原形','人に～させる','She made me clean it.'],['hear / see ＋ 人 ＋ 原形','人が～するのが聞こえる・見える','I heard him sing.'],['make ＋ 人 ＋ 形容詞','人を～にする','The news made us sad.'],['call ＋ 人 ＋ 名前','人を～と呼ぶ','We call him Tom.']],cap:'「人」のあとに何がくるか'},
  {k:'table',head:['形','意味','例'],rows:[['What a ～!','なんて～な…だ','What a nice bag it is!'],['How ～!','なんて～だ','How fast he runs!'],['look like ～','～のように見える','She looks like a student.'],['I wish I were ～','～だったらなあ','I wish I were a bird.'],['If I were ～','もし～だったら','If I were rich, I would buy it.'],['It is ～ for 人 to','人にとって…は～だ','It is easy for me to swim.'],['It is ～ of 人 to','人が…するのは～だ','It is kind of you to help.']],cap:'形と意味をセットで'}],
 body:['make・let・see・hear のあとの動詞は **to のない原形**（make me clean）。make は「むりにでもさせる」、let は「したいようにさせてあげる」という感じ。','for と of のちがい：kind・nice・clever のように **人の性格** を言うときは of、そのほかは for。感嘆文は、最後が **主語＋動詞** の順（it is）になる。'],
 miss:'If I ( ) rich, I would ～. は、主語が I でも were。「もし（ほんとうはちがうけれど）～だったら」という仮定法では、be動詞は were を使う。',
 more:'仮定法は、「ほんとうはそうではない」ときの言い方。現実からはなれた話だということを、過去形（were や would）で表すんだ。昔の話をしているわけではないよ。',
 link:['e-g-oth2','e-g-oth3']});

/* ===== EV 不規則動詞 ===== */
P({id:'e-v-pattern',s:'英',u:'不規則動詞',t:'不規則動詞の4つの型',for:['EV','EW'],kw:[],re:'^(have|say|tell|make|get|think|sell|sleep|stand|sit|bring|teach|find|send|catch|win|lose|build|feel|keep|lead|leave|lend|mean|pay|spend)$',
 point:'原形・過去形・過去分詞の3つが、同じか・ちがうかでだいたい4つの型に分けられる。',
 fig:[SV(200,T(106,20,'原形','middle',13)+T(186,20,'過去形','middle',13)+T(266,20,'過去分詞','middle',13)+T(8,54,'A-A-A','start',13)+B(68,34,76,28,'cut','cyan')+B(148,34,76,28,'cut','cyan')+B(228,34,76,28,'cut','cyan')+T(8,94,'A-B-B','start',13)+B(68,74,76,28,'buy','cyan')+B(148,74,76,28,'bought','orange')+B(228,74,76,28,'bought','orange')+T(8,134,'A-B-C','start',13)+B(68,114,76,28,'go','cyan')+B(148,114,76,28,'went','orange')+B(228,114,76,28,'gone','pink')+T(8,174,'A-B-A','start',13)+B(68,154,76,28,'come','cyan')+B(148,154,76,28,'came','orange')+B(228,154,76,28,'come','cyan'),'同じ色＝同じ形')],
 body:['**過去分詞** は、受け身（be ＋ 過去分詞）と現在完了（have ＋ 過去分詞）で使う大事な形。だから、過去形といっしょに覚える。','型で覚えると楽。A-B-B はいちばん多い。A-B-C は、過去分詞が -n で終わるものが多いよ。'],
 miss:'read は A-A-A。つづりは同じで、過去・過去分詞は発音が「レッド」にかわる。put・cut・hit も形がかわらない。beat-beat-beaten は、4つの型に入らない例外。',
 more:'不規則動詞は、昔の英語のなごり。よく使うことばほど、昔の形が残りやすかった。だから、go・have・see など、ふだんよく使う動詞に多いんだ。',
 link:['e-v-same','e-v-n','e-g-perf']});
P({id:'e-v-same',s:'英',u:'不規則動詞',t:'形がかわらない仲間と come',for:['EV','EW'],re:'^(come|run|read|put|hurt|become|quit)$|^(切る|傷つける|～させる|置く|やめる|読む|置く；設定する|閉める|広がる|（費用が）かかる|来る|～になる|走る)\\s*$',kw:[],
 point:'cut・put・let・hit などは、3つの形がぜんぶ同じ。come・become・run は、原形と過去分詞が同じ。',
 fig:[{k:'table',head:['型','原形','過去形','過去分詞'],rows:[['A-A-A','cut','cut','cut'],['A-A-A','put','put','put'],['A-A-A','read','read（発音：レッド）','read（レッド）'],['A-B-A','come','came','come'],['A-B-A','run','ran','run']],cap:'かわらない仲間'},
  {k:'steps',rows:[['I read a book every day.','現在：リード'],['I read it yesterday.','過去：レッド（つづりは同じ）']],cap:'read は文で見分ける'}],
 body:['A-A-A の動詞は、**過去かどうかは文の中の時の語（yesterday, last ～）で見分ける**。形からは分からない。','He cut his finger. が過去。He cuts bread every day. が現在（3単現の s）。s がつくかどうかも手がかり。'],
 miss:'come の過去形は came、過去分詞は come（ここだけ原形に戻る）。run も ran と run。become も同じ型。',
 more:'put・cut・hit・set・shut は、どれも t で終わる。昔は過去の語尾がついていたけれど、t の音とくっついて消え、同じ形になったんだ。',
 link:['e-v-pattern']});
P({id:'e-v-n',s:'英',u:'不規則動詞',t:'3つともちがう A-B-C の仲間',for:['EV','EW'],re:'^(be|go|eat|speak|take|give|begin|swim|sing|wake|draw|wear|show|throw|choose|forget|forgive|hide|ride|ring|rise|fall)$|^(始める|鳴る|歌う|沈む|かむ|吹く|こわす|選ぶ|（絵を）かく|飲む|運転する|食べる|落ちる|飛ぶ|忘れる|許す|凍る|与える|行く|育つ；成長する|隠す|知っている|乗る|のぼる|見る|振る|話す|盗む|泳ぐ|取る|引き裂く|投げる|目が覚める|着る|書く|見せる|である|する)\\s*$',kw:[],
 point:'A-B-C の動詞は、過去分詞が -n（-en）で終わる仲間と、i → a → u とかわる仲間がある。',
 fig:[{k:'table',head:['原形','過去形','過去分詞'],rows:[['break','broke','broken'],['eat','ate','eaten'],['give','gave','given'],['take','took','taken'],['write','wrote','written'],['see','saw','seen'],['know','knew','known']],cap:'仲間① -n で終わる過去分詞'},
  {k:'table',head:['原形 i','過去形 a','過去分詞 u'],rows:[['sing','sang','sung'],['drink','drank','drunk'],['swim','swam','swum'],['begin','began','begun'],['ring','rang','rung']],cap:'仲間② i → a → u とかわる'},
  {k:'vs',a:['be・go・do',['be → was/were → been','go → went → gone','do → did → done']],b:['使う場所',['過去の文：went','have のあと：gone','be のあと：done']],cap:'過去形と過去分詞をとりちがえない'}],
 body:['A-B-C 型は、過去形と過去分詞がちがうから、まちがえやすい。**受け身・現在完了の文では、過去分詞を使う** ことを意識する。','been は be の過去分詞、gone は go の、done は do の過去分詞。be・go・do は、とくに大事な3つ。'],
 miss:'English is spoke ✕ → spoken ○。I have ate ✕ → eaten ○。「be/have のあとは過去分詞」と決めておく。',
 more:'昔の英語では、このタイプの動詞の過去分詞に -en がついた。speak → spoken の -en は、そのなごり。sing などは、その -en が消えてしまった仲間だよ。',
 link:['e-v-pattern','e-g-pass']});

/* ===== EO 並べかえ ===== */
P({id:'e-o-sum',s:'英',u:'並べかえ',t:'語順は「箱」の順番で',for:['EO'],kw:[],re:'.',
 point:'英語の基本の語順は「だれが → する → なにを → どこで → いつ」。日本語とちがい、動詞が早く来る。',
 fig:[SV(204,RW(14,'',[['I','cyan'],['study','orange'],['English','lime'],['every day.','pink']],10)+RW(52,'',[['We','cyan'],['went','orange'],['to the park','lime'],['yesterday.','pink']],10)+RW(90,'',[['Tom','cyan'],['is','orange'],['in the library.','lime']],10)+B(10,140,62,28,'だれが','cyan')+B(78,140,50,28,'する','orange')+B(134,140,104,28,'なにを・どこ','lime',13)+B(244,140,50,28,'いつ','pink')+T(8,192,'日本語＝いつ・どこで・なにを・する の順','start',13),'ふつうの文なら、箱の順番はいつもこの形'),
  {k:'flow',steps:['主語（だれが）','動詞（する・です）','目的語・場所','時（いつ）'],cap:'語順の基本'}],
 body:['日本語は動詞が最後だけれど、英語は **主語のすぐあとに動詞**。まず「だれが」「どうする」の2つの箱を決める。','「いつ」を表すことば（every day, yesterday）は、**ふつう文の最後**（Yesterday, we ～. と先頭に出すこともある）。まずは動詞の箱をうめ、それから残りを並べよう。'],
 miss:'be動詞の文（Tom is in the library.）は、動詞の後ろに目的語ではなく「場所・様子」がくる。like や play の文とは箱の中身がちがう。',
 more:'英語は語順が大事なことば。日本語のように「は」「を」で役わりを示せないから、主語・動詞・目的語の順番が文の意味を決めているんだ。',
 link:['e-o-q']});
P({id:'e-o-q',s:'英',u:'並べかえ',t:'疑問文の語順',for:['EO'],re:'\\?',kw:['?','ですか'],
 point:'一般動詞なら、疑問詞 → do / does / did → 主語 → 動詞の原形の順。',
 fig:[SV(210,T(8,20,'一般動詞の疑問文','start',13)+RW(28,'',[['What','pink'],['do','orange'],['you','cyan'],['want to eat?','lime']],10)+T(8,86,'be動詞の疑問文','start',13)+RW(94,'',[['Where','pink'],['is','orange'],['Tom?','cyan']],10)+T(8,150,'疑問詞のない疑問文','start',13)+RW(158,'',[['Can','orange'],['you','cyan'],['play the piano?','lime']],10),'疑問詞（ピンク）が先頭'),
  {k:'table',head:['順番','1','2','3','4'],rows:[['一般動詞','疑問詞','do / does','主語','原形 ～?'],['be動詞','疑問詞','be','主語','～?'],['助動詞','疑問詞','can など','主語','原形 ～?']],cap:'基本の順番'}],
 body:['日本語の「何を食べたいですか」から、まず **疑問詞（What）** を先頭に置く。次に do、主語、動詞の原形と、決まった順番に並べる。','Who や What が主語のときは、ふつうの文と同じ語順（What is on the desk?）。**Whose bag**・**How many students** は、かたまりで先頭に出す。'],
 miss:'Do you know where he lives? のように、文の中に疑問が入ると、where のあとは **主語 → 動詞**。does は入れない。',
 more:'最後の「？」を忘れずに。並べかえでは、文頭の大文字と、文末のピリオド・クエスチョンマークも、ヒントになるよ。',
 link:['e-o-sum','e-g-oth3']});

/* ===== EL リスニング ===== */
P({id:'e-l-sum',s:'英',u:'リスニング',t:'リスニングのコツ',for:['EL'],kw:[],
 point:'先に質問と選択肢を読んでおくと、「何を聞けばいいか」がわかって、答えを聞き取りやすい。',
 fig:[{k:'flow',steps:['① 質問を読む','② 聞く：数字・名前・場所にメモ','③ えらぶ','④ 2回目に確かめる'],cap:'リスニングの流れ'},
  {k:'table',head:['質問','聞きとるもの','よくある表現'],rows:[['何時','時刻','six thirty / at noon'],['何を','物の名前','umbrella / panda'],['どこ','場所','library / station'],['だれ','人','my sister / Mr. Brown'],['なぜ','理由','because / so']],cap:'質問の種類としぼりこみ'}],
 body:['すべてを聞き取ろうとしなくていい。**質問に必要な部分だけ** を聞く。わからない語があっても、先を聞こう。','選択肢のまちがいは、「聞いた単語がふくまれているけれど、答えにはならない」ものが多い。聞いた単語だけで選ばないように。'],
 miss:'「いつもは歩くけれど、今日はバス」のような文は要注意。**今日の話** を聞いているのか、いつもの話なのか、質問文でたしかめよう。',
 more:'リスニングは、くり返し聞くほど上達する。同じ文を何度も聞き、「音の変化」に慣れよう。ゆっくり→ふつうの速さで。',
 link:['e-l-num']});
P({id:'e-l-num',s:'英',u:'リスニング',t:'数字・時刻・日付の聞き取り',for:['EL'],kw:['何時','何歳','誕生日','何日','いくら','いくつ','何番','何人','何分','何曜日','10歳'],
 point:'thirteen と thirty は、強く読む場所がちがう。thir-TEEN は後ろも強く、THIR-ty は前だけ強い。',
 fig:[SV(150,T(8,24,'thirteen（13）','start',14)+'<circle cx="190" cy="19" r="5" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/><circle cx="224" cy="19" r="10" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/>'+T(250,24,'thir-TEEN','start',13)+T(8,64,'thirty（30）','start',14)+'<circle cx="190" cy="59" r="10" fill="var(--pink)" stroke="var(--ink)" stroke-width="2"/><circle cx="224" cy="59" r="5" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/>'+T(250,64,'THIR-ty','start',13)+T(8,104,'大きい丸＝強く読む','start',13)+T(8,132,'-teen は「ティーン」とはっきり、-ty は弱く','start',13),'強く読む場所を聞き分ける'),
  {k:'table',head:['書く','読み方'],rows:[['6:30','six thirty'],['7:15','seven fifteen'],['6:50','six fifty / ten to seven（7時の10分前）'],['1,500','fifteen hundred（15×100）'],['March 10','March (the) tenth'],['10歳','ten years old']],cap:'時刻・数・日付の読み方'}],
 body:['時刻は「時 → 分」の順にそのまま読む（six thirty）。日付の「10日」は **序数（tenth）**。数字を聞いたら、メモを取る。','13～19 は -teen、20～90 は -ty（語尾が弱い）。fifteen と fifty も同じ。後ろに名詞が続くと -teen も弱めに聞こえるので、**最後の「ン」** も手がかりにしよう。'],
 miss:'年れいや日付は、1つだけでなく **2つの数字が出てくる** ことも多い。質問がどちらを聞いているのか、必ず確かめる。',
 more:'英語の大きな数は、3けたごとのコンマで読む。1,000 は one thousand、10,000 は ten thousand（10×1000）。日本語の「万」とは区切りがちがうんだ。',
 link:['e-l-sum']});

/* ===== EC 英作文 ===== */
P({id:'e-c-sum',s:'英',u:'英作文',t:'英作文の3ステップ',for:['EC'],kw:[],
 point:'まず「型」を決めて、1文ずつ作り、最後に見直す。長い文を一気に作らない。',
 fig:[{k:'flow',steps:['① 型を決める（I like ～. など）','② 1文ずつ作る','③ 見直す'],cap:'英作文の流れ'},
  {k:'table',head:['書きたいこと','使える型'],rows:[['好きなもの','I like ～. / My favorite ～ is ...'],['したいこと','I want to ～.'],['したこと','I went to ～. / I played ～.'],['予定','I’m going to ～. / I will ～.'],['理由','because ～ / so ～']],cap:'まずは型を使う'}],
 body:['日本語を直訳しないで、**自分が書ける英語の型に言いかえる**。「～が好きです」→ I like ～.。むずかしい表現は、さけてOK。','見直しのチェック：①文の最初は大文字 ②最後に . ③3単現の s ④過去の文なら過去形。この4つで、点が変わるよ。'],
 miss:'日本語の主語は省略されるけれど、英語は（命令文のほかは）**主語が必要**。like soccer. ✕ → I like soccer. ○。',
 more:'「3文で書こう」の問題では、1文目＝結論、2文目＝くわしく、3文目＝理由や気持ち、の順にすると、まとまった文章になるよ。',
 link:['e-c-because','e-c-tense']});
P({id:'e-c-because',s:'英',u:'英作文',t:'because・so・and・but でつなぐ',for:['EC'],kw:['because','so ','理由','目的'],
 point:'理由は because、結果は so。同じ内容でも、ならべる順番がちがう。',
 fig:[SV(170,B(10,18,120,32,'I was tired,','cyan')+T(148,40,'so','middle',16)+B(166,18,160,32,'I went to bed.','orange')+B(10,98,112,32,'I went to bed','orange',13)+T(165,120,'because','middle',15)+B(206,98,120,32,'I was tired.','cyan',13)+T(8,160,'水色＝理由、オレンジ＝結果','start',13),'so は「結果」を後ろに、because は「理由」を後ろに'),
  {k:'table',head:['つなぎ','意味','例'],rows:[['and','そして','I like tennis and soccer.'],['but','しかし','I like tennis, but I can’t play.'],['to ＋ 原形','～するために','I study hard to be a teacher.']],cap:'つなぎことば'}],
 body:['**because のあとに理由、so のあとに結果**。まず日本語で「～なので」「だから」のどちらを使うか考える。','1文で書くときは because ＋ 理由。2文に分けるなら、I like English. It is fun. のように、短い文を重ねてもOK。'],
 miss:'Because I was tired. だけでは文が完成していない。作文では、because ～ は結果の文とセットで1文にする（会話で Why ～? に答えるときは、これだけでもOK）。',
 more:'「目的」を言うなら to ＋ 原形（I study hard to be a teacher.）。「理由」と「目的」は、どちらも「なぜ」にこたえる表現だよ。',
 link:['e-c-sum']});
P({id:'e-c-tense',s:'英',u:'英作文',t:'時制を決めてから書く',for:['EC'],kw:['昨日','夏休み','明日','予定','10年後','将来','最近','今までに','がんばった','参加した','毎日'],
 point:'書く前に「いつの話か」を決める。過去は過去形、予定は will / be going to。',
 fig:[SV(210,'<rect x="10" y="14" width="98" height="40" rx="6" fill="var(--cyan)" stroke="var(--ink)" stroke-width="2"/><rect x="121" y="14" width="98" height="40" rx="6" fill="var(--lime)" stroke="var(--ink)" stroke-width="2"/><rect x="232" y="14" width="98" height="40" rx="6" fill="var(--orange)" stroke="var(--ink)" stroke-width="2"/>'+TO(59,40,'過去','middle',16)+TO(170,40,'いま・ふだん','middle',14)+TO(281,40,'未来','middle',16)+T(59,82,'yesterday','middle',13)+T(59,102,'went / played','middle',13)+T(170,82,'every day','middle',13)+T(170,102,'like / play(s)','middle',13)+T(281,82,'tomorrow','middle',13)+T(281,102,'will / going to','middle',13)+T(8,142,'例）I played soccer yesterday.','start',13)+T(8,166,'例）I like soccer.','start',13)+T(8,190,'例）I’m going to play soccer tomorrow.','start',13),'時の語（yesterday など）が、時制のヒント'),
  {k:'table',head:['話題','時制'],rows:[['したこと','過去形'],['いつものこと','現在形'],['将来したいこと','I want to ～ / I will ～'],['経験','have been to ～']],cap:'話題と時制'}],
 body:['まず問題文の「昨日」「ふだん」「明日」などの語をさがし、**時制を決める**。それから動詞の形を選ぶ。','過去の文では、動詞の過去形だけでなく、疑問・否定の did のあとの原形にも気をつける。'],
 miss:'時の語と動詞を合わせる。I go to the park yesterday. ✕ → I went to the park yesterday. ○。',
 more:'英作文では、むずかしい表現より、ミスがない表現のほうが点になりやすい。確実に書ける時制を使って、読みやすい文を作ろう。',
 link:['e-c-sum','e-g-past']});

/* ===== ER 長文 ===== */
P({id:'e-r-sum',s:'英',u:'長文',t:'長文の読み方：質問から',for:['ER'],kw:[],
 point:'本文を読む前に、質問を先に読む。聞かれていることがわかると、本文のどこを読むか決められる。',
 fig:[{k:'flow',steps:['① 質問を読む','② 答えの手がかりを本文でさがす','③ その前後を読む','④ 選択肢とあわせる'],cap:'長文の読み方の順番'},
  {k:'table',head:['質問','本文でさがす語'],rows:[['When / いつ','時間・曜日・季節（Sunday, autumn）'],['Where / どこ','場所の語（at, in ＋ 地名）'],['Who / だれ','人名・my brother など'],['What / 何','動詞のあとの名詞'],['Why / なぜ','because / so / too ～ to']],cap:'質問とヒント'}],
 body:['1語ずつ日本語に訳さなくて大丈夫。**質問のキーワード（名前・場所・数字）を本文でさがす**。','見つけたら、その **前後の1〜2文** を読む。答えは近くにあることが多いよ。「内容に合うもの」「いちばん伝えたいこと」は、全体を読んで、とくに最後の部分に注目。'],
 miss:'選択肢の言葉が本文と同じでも、答えとはかぎらない。**質問が何を聞いているか** をもう一度確認しよう。',
 more:'英語の文章は、段落のはじめの文に、その段落で言いたいことが書かれることが多い。段落の1文目をつなげて読むと、話の流れがつかめるよ。',
 link:['e-r-why']});
P({id:'e-r-why',s:'英',u:'長文',t:'why の答えは「理由のことば」',for:['ER'],kw:['Why','なぜ','どうして','理由'],
 point:'理由は because・so・too ～ to の近くにある。まず「結果」の文を見つけ、その前後で理由をさがそう。',
 fig:[SV(190,B(10,18,150,40,'but it was too|expensive.','pink')+AR(170,38,200,38)+B(204,18,126,40,'だから小さい|箱を買った','lime',13)+B(10,106,170,44,'He usually eats all|the sweets, so ～','pink',13)+AR(190,128,214,128)+B(218,106,112,44,'だから|おどろいた','lime',13)+T(10,184,'ピンク＝理由のことば、緑＝結果','start',13),'本文で、理由のことばを見つける'),
  {k:'table',head:['ことば','意味','理由はどこ？'],rows:[['because','～なので','because のうしろ'],['so','だから','so の「前」の文'],['too ～ to ...','～すぎて…できない','too ～ の部分'],['to ＋ 原形','～するために','to のうしろ']],cap:'理由のことば'}],
 body:['**why の答えは、本文のなかの「理由のことば」の近く**。because のうしろ、so の前をさがす。','選択肢は、本文の言葉を言いかえていることが多い。too expensive → cost too much のように、似た意味で選ぶ。'],
 miss:'so の前後を逆にしない。「A, so B」は A が理由、B が結果。because のときは逆で、「B because A」。',
 more:'登場人物の気持ち（surprised, happy）の理由も、よく問われる。気持ちのことばを見つけたら、「何があったから？」と前の文にもどってみよう。',
 link:['e-r-sum','e-c-because']});
})();
