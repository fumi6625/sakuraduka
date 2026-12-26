/* ===== 教材バンク：生データ → 問題オブジェクト → 出題の形 ===== */
const RAW={
 EW:typeof RAW_EW==='string'?RAW_EW:'',EV:typeof RAW_EV==='string'?RAW_EV:'',EG:typeof RAW_EG==='string'?RAW_EG:'',
 EO:typeof RAW_EO==='string'?RAW_EO:'',EL:typeof RAW_EL==='string'?RAW_EL:'',EC:typeof RAW_EC==='string'?RAW_EC:'',
 JK:typeof RAW_JK==='string'?RAW_JK:'',JW:typeof RAW_JW==='string'?RAW_JW:'',JI:typeof RAW_JI==='string'?RAW_JI:'',
 JS:typeof RAW_JS==='string'?RAW_JS:'',JG:typeof RAW_JG==='string'?RAW_JG:'',JC:typeof RAW_JC==='string'?RAW_JC:'',
 MQ:typeof RAW_MQ==='string'?RAW_MQ:'',MS:typeof RAW_MS==='string'?RAW_MS:'',SQ:typeof RAW_SQ==='string'?RAW_SQ:'',
 OQ:typeof RAW_OQ==='string'?RAW_OQ:'',OT:typeof RAW_OT==='string'?RAW_OT:''};
const PASS={E:typeof PASS_E!=='undefined'?PASS_E:[],J:typeof PASS_J!=='undefined'?PASS_J:[]};
const BANKS=[
 ['EW','英単語','英'],['EV','不規則動詞','英'],['EG','英文法','英'],['EO','英文の並べかえ','英'],['EL','リスニング','英'],['ER','英語の長文','英'],['EC','英作文','英'],
 ['JK','漢字の読み','国'],['JW','漢字の書き','国'],['JI','慣用句・ことわざ・四字熟語','国'],['JS','類義語・対義語','国'],['JG','国語の文法・敬語・古文','国'],['JR','国語の読解','国'],['JC','作文','国'],
 ['MQ','算数のきほん','数'],['MS','算数の考え方','数'],['SQ','理科 一問一答','理'],['OQ','社会 一問一答','社'],['OT','社会 年代ならべかえ','社']];
const BK={};const ITEMS={};
BANKS.forEach(b=>{BK[b[0]]={id:b[0],name:b[1],subj:b[2],items:[]}});
/* 問題文の直し：idは元の問題文から作るので、文だけを差しかえる（おぼえ具合の記録が消えないように）。元の文 → 直した文 */
const QFIX={
 '［ジコ］のことを話す。':'みんなの前で［ジコ］しょうかいをする。',
 '［セイトウ］の主張。':'選挙で、［セイトウ］が代表を立てる。',
 '電気は、光・熱・音・運動などに何できる？':'豆電球は、電気を何に変えて使う？',
 '［ガンカ］で目を見てもらう。':'［ガンカ］で目をみてもらう。',
 '工場で［セイゾウ］する。':'工場で自動車を［セイゾウ］する。',
 'この仕事には［イギ］がある。':'人の役に立つこの仕事には、大きな［イギ］がある。',
 '場所を［ウツ］す。':'つくえを、となりの部屋へ［ウツ］す。',
 '意見を［ハンエイ］する。':'みんなの意見を、計画に［ハンエイ］させる。',
 '学校の［タイサク］を考える。':'地しんの［タイサク］を考える。',
 '［ジシャク］で鉄を引く。':'［ジシャク］が鉄を引きつける。',
 '大きな［チイキ］。':'［チイキ］の人と協力する。',
 '紙に［タテ］に線を引く。':'紙に、［タテ］の線を引く。',
 '［イ］ふくをたたんで しまう。':'［イ］服を、たたんでしまう。',
 '新しい［ケン］物ができた。':'新しい［タテ］物ができた。',
 '暑い［コウ］になる。':'雨の多い気［コウ］の国へ行く。',
 '［ヤ］さいを畑で育てる。':'野［サイ］を畑で育てる。',
 'のこり時間が少し［ノコ］る。':'時間が少し［ノコ］る。',
 'みんなで［ショウ］歌する。':'みんなで校歌を合［ショウ］する。',
 '会に［セキ］を用意する。':'お客さんの［セキ］を用意する。',
 '夏の［セツ］目。':'夏は、海で泳げる季［セツ］だ。',
 '［タイ］隊の兵が進む。':'兵［タイ］が、ならんで進む。',
 'かもつの［チョウ］は数のたんい。':'一億の一万倍は、一［チョウ］だ。',
 '海の［テイ］をさぐる。':'海［テイ］のようすをさぐる。',
 '夜道を［トウ］台が照らす。':'［トウ］台の光が、夜の海を照らす。',
 '［ドウ］徳の授業を受ける。':'道［トク］の授業を受ける。',
 'わがままな［ボウ］を言う。':'学校への要［ボウ］を伝える。',
 '一週間の［マツ］。':'週［マツ］に、家族で出かける。',
 '［ヨウ］分を植物がすう。':'植物が、根から［ヨウ］分をすう。',
 '水［ヨク］びをして遊ぶ。':'海水［ヨク］をして遊ぶ。',
 '自転車の［リン］。':'自転車の車［リン］が回る。',
 '同じ［ルイ］の動物。':'同じ種［ルイ］の動物。',
 '先生の［レイ］を聞く。':'先生の号［レイ］で集まる。',
 '売り上げの［リエキ］が出る。':'お店に［リエキ］が出る。',
 '同じ目的の［ダンタイ］。':'同じ目的で集まった［ダンタイ］。',
 '水温を上げると、ミョウバンのとける量は？':'水温を上げると、とける量がぐんとふえるのは、食塩とミョウバンのどちら？',
 '回路に流れる電流の大きさをはかる道具は？':'電流の大きさを、A（アンペア）の数字で正しくはかる道具は？',
 'ろうそくにびんをかぶせると火が消えるのは、なぜ？':'びんをかぶせたろうそくの火が、しばらくして消えるのは、びんの中の何がへるから？',
 'ぬれタオルで火が消えるのは、なぜ？':'アルコールランプに、ふたをかぶせると火が消えるのは、なぜ？',
 '水をかけて火が消えるのは、なぜ？':'燃えている木に水をかけると火が消えるのは、おもに木の何が変わるから？',
 '料理に使う、すっぱい酸性の水溶液は？':'米などからつくり、すし飯の味つけに使う、酸性の水溶液は？',
 '手につくとあぶない、アルカリ性の水溶液は？':'アルミニウムをとかす、アルカリ性の水溶液は？',
 '中性で、水を蒸発させると白い固体が残る水溶液は？':'海の水のしょっぱい味のもとがとけた、中性の水溶液は？',
 'うでの長さが等しく、さらを下げて重さを比べる道具は？':'うでの長さが等しく、左右のさらにのせた物の重さを比べる道具は？',
 '荷台に荷物をのせて、タイヤの上を支点にして運ぶ道具は？':'荷台に荷物をのせて、車輪のじくを支点にして運ぶ道具は？',
 '磁石に引きつけられる、細かい鉄のつぶは？':'砂場の砂の中から、磁石で集められる、黒い細かいつぶは？',
 '電流を流すための、金属の線は？':'かん電池や豆電球などをつないで、回路をつくる線は？',
 '電磁石の強さを自由に変えるには、何を変える？':'コイルをまき直さずに、電磁石の強さを変えるには、何を変える？',
 '明るさや人の動きに反応して、あかりをつけたり消したりする部品は？':'明るさや、人の動きを感じとる部品は？',
 '電熱線に電流を流す時間を長くすると、温度は？':'水の中の電熱線に電流を流す時間を長くすると、水の温度は？',
 '光電池に光を当てるときに使うものは？':'くもりの日に、光電池に光を当てて実験するとき、日光のかわりに使うものは？',
 'コンデンサーにためた電気を使うと、豆電球は？':'電気をためたコンデンサーにつなぐと、豆電球はどうなる？',
 '電磁石の電源になる、持ち運べる電池は？':'出っぱりのある＋極と、平らな−極がある、つつの形の電池は？',
 '回路の中を流れる、電気の流れは？':'回路の中の、電気の流れを何という？',
 '物がとけて、すき通った液になったものは？':'物が水にとけて、すき通った液になったものは？',
 '水温を上げるととける量が大きくふえる、白い粉は？':'つけものの色をよくするのにも使う、水温を上げるととける量が大きくふえる物は？',
 '水溶液をかき混ぜる、ガラスの棒は？':'ビーカーの中の液を、かき混ぜるのに使う道具は？',
 'とけた食塩は、長く置くとどうなる？':'とけた食塩は、水溶液を長く置いておくと、底にしずむ？',
 'ろうそくの火が不完全に燃えると出る、黒い粉は？':'空気が足りないまま、ろうそくが燃えると出る、黒い粉は？',
 'ろうそくが燃えると、びんの内側につく水は、気体のときは？':'ろうそくが燃えるとできて、びんの内側で冷えると水のつぶになる気体は？',
 'ろうそくが燃えたあと、びんの内側が？':'びんの中でろうそくを燃やすと、びんの内側はどうなる？',
 'ガスコンロの火を消すには、何を止める？':'つまみを回すとガスコンロの火が消えるのは、燃える物の、何を止めたから？',
 'ものを燃やし続けるのに、必要なのは？':'びんの中で物を燃やし続けるには、何が入れかわるようにする？',
 '重さをくらべる、左右にさらがある道具は？':'分銅（ふんどう）を使って、物の重さをはかる道具は？',
 '水が氷になるように、液体が固体になることを何という？':'水が氷に変わることを何という？',
 '空気が入った注射器のピストンをおすと、手ごたえは？':'空気が入った注射器のピストンをおすと、手はどう感じる？',
 '輸入品に自由に税をかけられない、日本が持たなかった権利は？':'輸入品にかける税（関税）を、自分の国で自由に決める権利は？',
 'オランダ人と中国人が貿易を許された、長崎の島は？':'鎖国のころ、オランダ人が貿易をゆるされた、長崎のうめ立て地の島は？',
 '冬を、さなぎの姿で過ごす虫は？':'冬を、よう虫の姿で、土の中で過ごす虫は？',
 '骨と骨をつなぎ、関節で曲げられるようにしているのは？':'筋肉のはしにあって、筋肉と骨をつないでいるのは？',
 'うでの筋肉がちぢむと、うではどうなる？':'うでの内側の筋肉がちぢむと、うではどうなる？',
 '気温を、時間ごとに折れ線で表すグラフは？':'気温の変わり方を、点をうって線でつないで表すグラフは？',
 '雨水が地面にしみこむことを何という？':'雨水は、土のつぶのすきまを通って、地面の中へどうなる？',
 '水が土を通りぬける様子を、何という？':'土のつぶとつぶの間のすきまは、水にとって何になる？',
 '水が高い所から低い所へ流れる性質を何という？':'高い所にある水は、地面のかたむきにそって、どうなる？',
 '地面にしみこんだ水がたまって、水が出る場所は？':'井戸（いど）でくみ上げるのは、地面の中にたまった何という水？',
 '水を通りにくくするため、道路の表面を何で固める？':'道路の表面を固めていて、雨水がしみこみにくいものは？',
 '月のかげの部分が見えない月の形は？':'明るい面が地球から見えず、月がほとんど見えないときの月を何という？',
 '北の空で、7つの星がひしゃくの形に並ぶ星座は？':'北の空で、ひしゃくの形にならぶ7つの星を何という？',
 '月の形は、いつも同じ向きで見えるが、日がたつとどうなる？':'月の見える形は、日がたつとどうなる？',
 '電流が、モーターを回すとき、向きを変えるにはどうする？':'モーターの回る向きを反対にするには、どうする？',
 '電流が流れて、電球が光る道すじが切れているとき、電球はどうなる？':'かん電池と豆電球をつなぐ道すじが、とちゅうで切れているとき、豆電球は？',
 '水がこおるとき、まわりの温度は変わるか？':'水がこおり始めてから、全部こおるまでの間、水の温度は？',
 'かん電池の、−極から出た電流は、モーターを通ってどこに入る？':'かん電池の＋極から出た電流は、モーターを通ってどこに入る？',
 'かん電池の、プラスとマイナスのつつを何という？':'かん電池の両はしの、＋や−のところを何という？',
 '電流が流れているのに、道がとぎれていないつなぎ方は？':'電流が流れるのは、かん電池と豆電球の道すじが、どうなっているとき？',
 'とじこめた空気は、おせば体積が小さくなる。この性質は空気にあって水には？':'とじこめた空気は、おすと体積が小さくなる。では、とじこめた水の体積は？',
 '空気でっぽうで、玉が飛び出すとき、中の空気の体積は？':'空気でっぽうで、玉が飛び出す前、ぼうでおされた中の空気の体積は？',
 '水は、おしても体積が変わらないことを、何の性質というか？':'とじこめた水には、おしたとき、どんな性質がある？',
 '鎌倉幕府を開いた頼朝をまつる、鎌倉の神社は？':'鎌倉幕府を開いた源頼朝があつくうやまった、鎌倉の神社は？'};
const reg=it=>{if(QFIX[it.q]){it.q0=it.q;it.q=QFIX[it.q]}ITEMS[it.id]=it;BK[it.bank].items.push(it);return it};
const each=(raw,fn)=>{let g='';raw.split('\n').forEach(l=>{l=l.trim();if(!l||l.startsWith('//'))return;if(l[0]==='#'){g=l.slice(1).trim();return}fn(l.split('|').map(x=>x.trim()),g)})};
const mcRow=(bank,subj)=>(f,g)=>{const w=f.slice(2,5).filter(Boolean);if(f.length<5||w.length<3)return;reg({id:bank+':'+hid(f[0]),bank,subj,k:'mc',tag:g,q:f[0],c:f[1],w,exp:f[5]||''})};
each(RAW.EW,(f,g)=>{if(f.length<2)return;reg({id:'EW:'+f[0],bank:'EW',subj:'英',k:'word',en:f[0],ja:f[1],pos:f[2]||'x',ex:f[3]||'',exj:f[4]||'',grp:g,tag:'語'+g})});
each(RAW.EV,f=>{if(f.length<3)return;reg({id:'EV:'+f[0],bank:'EV',subj:'英',k:'verb',base:f[0],past:f[1],pp:f[2],ja:f[3]||'',tag:'不規則'})});
each(RAW.EG,mcRow('EG','英'));each(RAW.JW,mcRow('JW','国'));each(RAW.JG,mcRow('JG','国'));each(RAW.MQ,mcRow('MQ','数'));
each(RAW.EL,(f,g)=>{const w=f.slice(3,6).filter(Boolean);if(f.length<6||w.length<3)return;reg({id:'EL:'+hid(f[0]+f[1]),bank:'EL',subj:'英',k:'listen',tag:g,text:f[0],q:f[1],c:f[2],w,exp:f[6]||''})});
each(RAW.EO,(f,g)=>{if(f.length<2)return;const alts=f[1].split('/').map(x=>x.trim());reg({id:'EO:'+hid(f[1]),bank:'EO',subj:'英',k:'order',tag:g,ja:f[0],en:alts[0],alts})});
each(RAW.EC,(f,g)=>{if(f.length<2)return;reg({id:'EC:'+hid(f[0]),bank:'EC',subj:'英',k:'self',tag:g,q:f[0],a:f[1],exp:f[2]||''})});
each(RAW.JC,(f,g)=>{if(f.length<2)return;reg({id:'JC:'+hid(f[0]),bank:'JC',subj:'国',k:'self',tag:g,q:f[0],a:f[1],exp:f[2]||''})});
each(RAW.MS,(f,g)=>{if(f.length<2)return;reg({id:'MS:'+hid(f[0]),bank:'MS',subj:'数',k:'self',tag:g,q:f[0],a:f[1],exp:f[2]||''})});
each(RAW.JK,(f,g)=>{if(f.length<2)return;reg({id:'JK:'+f[0],bank:'JK',subj:'国',k:'yomi',tag:g,w:f[0],r:f[1],m:f[2]||''})});
each(RAW.JI,(f,g)=>{if(f.length<2)return;reg({id:'JI:'+f[0],bank:'JI',subj:'国',k:'term',tag:g,w:f[0],m:f[1],x:f[2]||''})});
each(RAW.JS,(f,g)=>{if(f.length<2)return;reg({id:'JS:'+f[0]+g,bank:'JS',subj:'国',k:'syn',tag:g,w:f[0],m:f[1],x:f[2]||''})});
each(RAW.SQ,(f,g)=>{if(f.length<2)return;reg({id:'SQ:'+hid(f[0]),bank:'SQ',subj:'理',k:'qa',tag:g,q:f[0],a:f[1],exp:f[2]||''})});
each(RAW.OQ,(f,g)=>{if(f.length<2)return;reg({id:'OQ:'+hid(f[0]),bank:'OQ',subj:'社',k:'qa',tag:g,q:f[0],a:f[1],exp:f[2]||''})});
each(RAW.OT,(f,g)=>{const seq=(f[0]||'').split('<').map(x=>x.trim()).filter(Boolean);if(seq.length<3)return;reg({id:'OT:'+hid(f[0]),bank:'OT',subj:'社',k:'seq',tag:g,seq,exp:f[1]||''})});
const regPass=(bank,subj,arr)=>arr.forEach(p=>p.qs.forEach((x,i)=>reg({id:bank+':'+p.id+':'+i,bank,subj,k:'read',tag:p.title,pid:p.id,title:p.title,text:p.text,q:x[0],c:x[1],w:[x[2],x[3],x[4]],exp:x[5]||''})));
regPass('ER','英',PASS.E);regPass('JR','国',PASS.J);

/* ----- 選択肢づくり ----- */
const POSJ={n:'名詞',v:'動詞',adj:'形容詞',adv:'副詞',prep:'前置詞',conj:'接続詞',pron:'代名詞',aux:'助動詞',int:'間投詞',num:'数詞',x:'語'};
const tagKeys=it=>{const p=(it.tag||'').split('/'),ks=[];for(let i=p.length;i>=1;i--)ks.push(it.bank+'|'+p.slice(0,i).join('/'));ks.push(it.bank+'|');return ks};
const POOL={};
['SQ','OQ','JI','JS'].forEach(b=>BK[b].items.forEach(it=>tagKeys(it).forEach(k=>(POOL[k]||(POOL[k]=[])).push(it))));
const EWPOS={};BK.EW.items.forEach(it=>(EWPOS[it.pos]||(EWPOS[it.pos]=[])).push(it));
const lenOK=(a,b)=>{const x=String(a).length,y=String(b).length;return x<=y*2+2&&y<=x*2+2};
/* 片方がもう片方をふくむ（例：「土一揆」と「正長の土一揆」）ものは、まぎらわしいので、まちがいの選択肢に使わない */
const nested=(a,b)=>{a=String(a);b=String(b);const s=a.length<=b.length?a:b,l=s===a?b:a;return s.length>=2&&l.includes(s)};
/* 「AとBのどちら？」「A？B？」の問いから、AとBを取り出す（なければ null）。2択の問いに、関係のない別の答えが並ばないようにするため */
function dochira(q){
 const w=q.match(/([^？]*)？([^、，？]{1,10})？$/);   // 「…は強い？弱い？」の形
 if(w){const seg=w[1].split(/[、，]/),A=(seg.length>1?seg.pop():seg[0].split(/では|は|が|を|に|の|より/).pop()),B=w[2];return A&&B&&A!==B&&A.length<=10?[A,B]:null}
 const k=q.search(/どちら|どっち/);if(k<0)return null;
 const head=q.slice(0,k).replace(/[、，]\s*$/,''),ms=[...head.matchAll(/と(?![こきもおう])/g)];if(!ms.length)return null;
 const i=ms[ms.length-1].index,A=head.slice(0,i).split(/[、，]|では|は/).pop(),B=head.slice(i+1).split(/では|で|の|、|，/)[0];
 return A&&B&&A!==B&&A.length<=12&&B.length<=12?[A,B]:null;
}
/* 一問一答の答えの「型」：問いの終わりの名詞（「…僧は？」「…年は？」「…気体は？」）で、人物・年・できごと・きまり・組織・場所・文化・理科の型に分ける。
   まちがいの選択肢は、同じ型の答えから選ぶ（正解だけが人物、のように、型で消去できないようにする）。同じ名詞の問いの答えは、さらに先に選ぶ。見分けられない問いは、型なし */
const QGROUP=[['year',/年$/],['person',/(人物|だれ|誰|人々|人|者|僧|宣教師|皇帝|天皇|将軍|学者|政治家|大統領|首相|王|女王|画家|武将|大名|大臣|作家|医師)$/],
 ['event',/(乱|戦争|戦い|戦|一揆|事件|変|革命|運動|改革|災害|出来事|できごと|会議|大会)$/],['law',/(法|条約|宣言|令|憲法|条例|同盟|協定|原則|権利|義務|制度|政策|条規|規則)$/],
 ['org',/(組織|機関|政党|幕府|藩|院|省|庁|裁判所|国会|内閣|議会|団体|軍|党)$/],['place',/(国|地域|地方|県|都市|川|山|山脈|湖|海|島|半島|平野|盆地|高原|海流|暖流|寒流|造山帯|州|大陸|洋|線|海峡|港|都)$/],
 ['culture',/(文化|様式|歌集|書物|作品|建築|寺|神社|仏像|絵|物語|日記|思想|宗教|学問)$/],['econ',/(農業|産業|工業|漁業|林業|貿易|経済|通貨|税|景気|燃料|資源)$/],['climate',/気候$/],
 ['gas',/気体$/],['matter',/(物質|金属|液体|薬品|試薬|溶液|化合物|元素|酸|塩基|塩|溶媒|溶質|混合物)$/],['organ',/(器官|組織|細胞|臓器|部分|つくり|はたらき|器)$/],
 ['unit',/単位$/],['rule',/(法則|原理|定理)$/],['phys',/(力|圧力|電流|電圧|抵抗|エネルギー|仕事|量|電力|速さ|密度|質量|熱)$/],['living',/(動物|植物|生物|なかま|種|類)$/],['astro',/(天体|星|惑星|月|太陽|銀河|星座)$/],
 ['earth',/(岩|岩石|鉱物|地層|火山|地震|雲|前線|気団|風)$/],['phenom',/(現象|反応|変化|運動|作用)$/]];
const qHead=it=>{const m=String(it.q).replace(/[（(][^）)]*[）)]/g,'').match(/([一-龥々ァ-ヶー]{1,8})(は|が)?[？?]\s*$/);return m?m[1]:''};
/* 答えのかたち：数・カタカナ・記号・「増える／減る」のような変化・短い漢字語・長い漢字語・かな交じりの語・文のような答え */
function ansShape(a){
 a=String(a).trim();
 if(/\d/.test(a))return'num';
 if(/^[ァ-ヶー・]+$/.test(a))return'kata';
 if(/^[A-Za-z .+\-×÷=²³⁺⁻()→/]+$/.test(a))return'latin';
 if(/^(増える|ふえる|減る|へる|多くなる|少なくなる|ぐんと多くなる|はやくなる|おそくなる|重くなる|軽くなる|変わらない|大きくなる|小さくなる|長くなる|短くなる|高くなる|低くなる|上がる|下がる|等しい|比例|反比例|急|ゆるやか|強くなる|弱くなる|速くなる|遅くなる)$/.test(a))return'chg';
 if(/[ぁ-ん]/.test(a)&&a.length>=5&&/[はがをにでとへのもるいう]/.test(a.slice(1)))return'phrase';
 if(/^[一-龥々]+$/.test(a))return a.length<=3?'k3':'k4';
 return'mix';
}
const shapeC=a=>{const x=ansShape(a);return x==='k3'||x==='k4'?'k':x};   // 漢字だけの答えは、3字以下も4字以上も同じ仲間
/* 「増える」と「大きくなる」のように、同じ向きの変化は同じ意味なので、まちがいの選択肢に並べない */
const chgDir=a=>/^(増える|ふえる|ぐんと多くなる|多くなる|大きくなる|長くなる|高くなる|上がる|強くなる|速くなる|はやくなる|はやく回る)$/.test(a)?'up':/^(減る|へる|少なくなる|小さくなる|短くなる|低くなる|下がる|弱くなる|遅くなる|おそくなる)$/.test(a)?'down':'';
function qGroup(it){
 if(it._qg!==undefined)return it._qg;
 let g='';
 if(it.k==='qa'){
  const h=qHead(it),hit=QGROUP.find(x=>x[1].test(h)&&!(x[0]==='organ'&&it.bank==='SQ'&&!/^生物/.test(it.tag)));   // 「両はしの部分は？」「容器は？」に、心臓やめしべが並ばないように
  g=ansShape(it.a)==='chg'?'s:chg':hit?hit[0]:/^[\d０-９]+年$/.test(String(it.a))?'year':h.length>=2&&!/^(もの|こと|場合|ところ|とき|方法|理由|特徴|目的|ようす|結果|原因|はたらき|ちがい|関係)$/.test(h)?'h:'+h:'s:'+ansShape(it.a);   // 型の一覧にない名詞は、その名詞どうし（「…血管は？」）。それもなければ、答えのかたちで
 }
 return it._qg=g;
}
/* 意味が近い言葉のグループ（類義語・対義語）。まちがいの選択肢に、正解や見出しと同じグループの語を入れない（どちらも正しく見えるため） */
const JSCL=[['注意','用心','慎重','用心深い','丁寧','入念','軽率'],['努力','精進','必死','懸命','一生懸命','ひたむき','苦労','苦心','真剣','本気'],['心配','不安','失望','落胆'],
 ['協力','提携','援助','支援','参加','加入','賛成','同意'],['正直','誠実','尊敬','敬意','思いやり','いたわり'],['経験','体験','熟練','熟達','利口','賢い','勉強','学習','成長','発育'],
 ['順調','好調','立派','見事','長所','美点','確実','確か','大切','重要','活発','活気'],['方法','手段','目的','目標','準備','用意','実行','実施','勇気','度胸'],['将来','未来','最近','このごろ','以前','かつて','突然','不意','偶然','たまたま']];
const jsC=w=>JSCL.findIndex(l=>l.includes(w));
const shareKanji=(a,b)=>{const A=new Set(String(a).match(/[一-龥]/g)||[]);return (String(b).match(/[一-龥]/g)||[]).some(x=>A.has(x))};
/* 同じものをさす別の言い方（一問一答）。まちがいの選択肢に、正解の別名を並べない（正解が2つに見えるため）。答えの書き方は、なるべく1つにそろえる */
const QALIAS=[['ソ連','ソビエト連邦','ソビエト'],['中国','中華人民共和国'],['アメリカ','アメリカ合衆国','米国'],['イギリス','英国'],['国連','国際連合'],['首相','内閣総理大臣','総理大臣']];
/* まちがいの選択肢を、手で決めた問い（自動で選ぶと、関係のない言葉や、もう1つの正解が並ぶもの）。キーは直したあとの問い文 */
const QWR={
 '支点からおもりの中心までの長さを何という？':["ふれはば", "1往復", "うでの長さ"],
 'ふりこが、行って帰ってくるまでを数える1回分は？':["片道", "半往復", "1回転"],
 '糸の先につけて、ふりこをゆらすものは？':["支点", "分度器", "スタンド"],
 '真下の位置から、ふりこがふれる角度の大きさは？':["ふりこの長さ", "1往復", "平均"],
 '1往復が約1秒になる、ふりこの長さは？':["約5cm", "約1m", "約2m"],
 'かん電池の+極と別のかん電池の−極をつなぐつなぎ方は？':["へい列つなぎ", "つながないまま", "輪になっていないつなぎ方"],
 'かん電池2このつなぎ方で、2このかん電池を一列につなぐつなぎ方は？':["へい列つなぎ", "ばらばらのつなぎ方", "輪になっていないつなぎ方"],
 'かん電池2このつなぎ方で、+極どうし、−極どうしをつなぐつなぎ方は？':["直列つなぎ", "ばらばらのつなぎ方", "輪になっていないつなぎ方"],
 'コイルの中に入れる鉄心に使える、細長いものは？':["木のわりばし", "えん筆", "ガラスぼう"],
 '電流を切ると、電磁石は？':["磁石のまま", "もっと強くなる", "極が入れかわる"],
 '電流の向きを反対にすると、電磁石の極は？':["変わらない", "なくなる", "2つともN極になる"],
 '鉄のくぎにコイルをまいて電流を流すと、くぎは？':["電池になる", "重くなる", "とける"],
 'コイルをまき直さずに、電磁石の強さを変えるには、何を変える？':["導線の色", "スイッチの形", "方位磁針の向き"],
 '電磁石と磁石で、同じ極どうしを近づけると？':["引き合う", "何も起こらない", "極がなくなる"],
 '電磁石と磁石で、ちがう極どうしを近づけると？':["しりぞけ合う", "何も起こらない", "極がなくなる"],
 '電流の大きさを、A（アンペア）の数字で正しくはかる道具は？':["方位磁針", "温度計", "上皿てんびん"],
 '電流の向きや大きさを調べる道具は？':["方位磁針", "温度計", "上皿てんびん"],
 '電流の向きや強さを調べる道具は？':["方位磁針", "温度計", "上皿てんびん"],
 '電熱線で切ることができる、白くてかるい材料は？':["ガラス", "鉄の板", "石"],
 '手回し発電機のハンドルを速く回すと、豆電球は？':["暗くなる", "つかなくなる", "色が変わる"],
 '手回し発電機のハンドルを反対に回すと、電流の向きは？':["変わらない", "なくなる", "行ったり来たりする"],
 '電気をためたコンデンサーにつなぐと、豆電球はどうなる？':["ずっと光り続ける", "まったく光らない", "だんだん明るくなる"],
 '豆電球にくらべて、発光ダイオードが使う電気は？':["多い", "ほぼ同じ", "2倍くらい"],
 '光電池に光を当てないと、モーターは？':["はやく回る", "反対に回る", "ゆっくり回り続ける"],
 '豆電球は、電気を何に変えて使う？':["音", "風", "水"],
 '水溶液を熱して、水を蒸発させるときに使う容器は？':["メスシリンダー", "集気びん", "ろうと"],
 '実験で目を守るために、つけるものは？':["虫めがね", "ろ紙", "手ぶくろ"],
 '水温を上げると、食塩のとける量は？':["ぐんと多くなる", "ぐんと少なくなる", "とけなくなる"],
 '燃やす実験で、火を入れる、ふたつきのガラスの入れ物は？':["ビーカー", "メスシリンダー", "ろうと"],
 'びんをかぶせたろうそくの火が、しばらくして消えるのは、びんの中の何がへるから？':["二酸化炭素", "ちっ素", "水蒸気"],
 'つまみを回すとガスコンロの火が消えるのは、燃える物の、何を止めたから？':["水", "電気", "光"],
 'びんの中で物を燃やし続けるには、何が入れかわるようにする？':["ろうそく", "水", "ガラスのふた"],
 '燃える物と酸素のほかに、燃えるために必要なのは？':["低い温度", "たくさんの水", "強い光"],
 'びんの中でろうそくを燃やすと、びんの内側はどうなる？':["青くなる", "とける", "何も変わらない"],
 '空気中の酸素は、どれくらい？':["約5割", "約8割", "約0割"],
 '空気中のちっ素は、どれくらい？':["約2割", "約4割", "約5割"],
 '左のうでの2に3個、右の3に2個かけると、棒は？':["左にかたむく", "右にかたむく", "回り続ける"],
 '重いおもりと軽いおもりでつりあわせるとき、重いほうは支点に？':["遠ざける", "上に持ち上げる", "同じきょりに置く"],
 '重いおもりと軽いおもりでつりあわせるとき、軽いほうは支点から？':["近づける", "上に持ち上げる", "同じきょりに置く"],
 'うでの長さのちがいを使って重さをはかる、昔のはかりは？':["上皿てんびん", "電子てんびん", "ばねばかり"],
 '棒を使って、小さな力で物を動かすしくみは？':["ふりこ", "電磁石", "ふっとう"],
 '重い岩を動かす、長い鉄の棒は？':["ピンセット", "クリップ", "スタンド"],
 '魚をつり上げる、しなる棒は？':["バール", "シーソー", "ガラスぼう"],
 'てこの棒が、水平になって止まる状態は？':["かたむき", "ふれはば", "回転"],
 '支点から力点や作用点までの長さは？':["ふりこの長さ", "ふれはば", "棒の太さ"],
 'かん電池と豆電球をつなぐ道すじが、とちゅうで切れているとき、豆電球は？':["明るくなる", "つく", "ついたり消えたりする"],
 '電流の向きを変えると、モーターの回る向きはどうなる？':["変わらない", "上向きになる", "でたらめになる"],
 'かん電池の＋極から出た電流は、モーターを通ってどこに入る？':["また＋極", "モーターの中で消える", "空気中"],
 'かん電池を直列につないだとき、+極と何をつなぐ？':["別の電池の＋極", "豆電球のガラス", "スイッチのつまみ"],
 '電流が流れるのは、かん電池と豆電球の道すじが、どうなっているとき？':["とちゅうで切れている", "一本道で行き止まり", "ばらばらになっている"],
 'モーターの回る向きを反対にするには、どうする？':["かん電池を2個にふやす", "導線を長くする", "スイッチを切る"],
 'とじこめた空気をおすと、もとにもどろうとする力を何という？':["すいこむ力", "引き合う力", "回る力"],
 '空気を入れたボールを強くおすと、中の空気はどうなる？':["ふえる", "水に変わる", "なくなる"],
 '空気でっぽうで、後ろの玉を押すと、前の玉は？':["動かない", "後ろにもどる", "つぶれて消える"],
 '空気は目に見えるか？':["見える", "夜だけ見える", "晴れた日だけ見える"],
 '空気は、どこにでもあるか？':["ない", "家の中にはない", "夜だけなくなる"],
 'とじこめた空気は、おすと体積が小さくなる。では、とじこめた水の体積は？':["同じように小さくなる", "半分になる", "大きくなる"],
 'とじこめた水には、おしたとき、どんな性質がある？':["半分に縮む", "空気に変わる", "ふくらむ"],
 '水中でさかさにしたコップに水が入らないのは、中に何があるから？':["氷", "油", "すな"],
 'ゴムボールがはずむのは、中の何がおし返すから？':["水", "すな", "氷"],
 '金ぞくのあたたまり方を調べるとき、温度を目で見やすくするために何をぬる？':["絵の具", "みそ", "BTB液"],
 '水の動きを見るために、水に入れる細かいかけらは？':["示温インク", "クリップ", "鉄のくぎ"],
 '水をあたためたときの、水の動きを調べるのに、何を入れる？':["砂鉄", "食塩", "クリップ"],
 '金ぞくの板の中央を熱したとき、熱はどう広がる？':["たてにだけ", "はしから中央へ", "三角形の形に"],
 '金ぞくの棒を熱すると、熱した所に近い方から順にどうなる？':["冷える", "とける", "軽くなる"],
 'あたためた水は、上へ動く。冷えた水は？':["上へ動く", "横にだけ動く", "まったく動かない"],
 '部屋のあたたかい空気は、天井に近い方に集まる。これは、あたたかい空気が何だから？':["重い", "かたい", "水っぽい"],
 'エアコンで部屋をあたためるとき、風向きを下向きにするのはなぜ？':["あたたかい空気は下にたまるから", "風の音を小さくするため", "電気を作るため"],
 '水が氷になるときの温度は、約何℃？':["15℃", "45℃", "75℃"],
 '水がふっとうする温度は、約何℃？':["25℃", "55℃", "85℃"],
 '氷がとけている間、温度は？':["どんどん上がる", "どんどん下がる", "55℃で止まる"],
 '水がこおり始めてから、全部こおるまでの間、水の温度は？':["どんどん下がる", "どんどん上がる", "55℃で止まる"],
 '水が水蒸気になることを何という？':["こおる", "とける", "しみこむ"],
};
const aliasKey=s=>{const g=QALIAS.find(l=>l.includes(String(s)));return g?g[0]:String(s)};
function distractQA(it,f,n=3){
 const ans=it[f],seen=new Set([ans]),out=[],keys=tagKeys(it),g=f==='a'?qGroup(it):'';
 for(const pass of g?[0,1,4,2,3]:[2,3]){   // 0：同じ型＋長さが近い／1：同じ型／4：答えのかたちが同じ（型が小さいグループ・単独の名詞の問いも、数やカタカナの答えと並ばないように）／2：長さが近い／3：なんでも
  for(const k of keys){
   const pool=POOL[k]||[];
   if(pool.length<n+2&&k!==keys[keys.length-1])continue;
   const h=g?qHead(it):'',sf=String(ans).slice(-2),sc=c=>(qHead(c)===h)*2+(String(c[f]).slice(-2)===sf);
   for(const c of g&&pass<=1?shuffle(pool).sort((x,y)=>sc(y)-sc(x)):shuffle(pool)){   // 同じ名詞の問い（「…気体は？」どうし）の答えを先に。つぎに、おわりの2字が同じ答え（「…の乱」「…一揆」どうし）
    if(out.length>=n)break;
    if(c.id===it.id||seen.has(c[f])||[...seen].some(x=>aliasKey(x)===aliasKey(c[f]))||nested(c[f],ans)||aliasKey(c[f])===aliasKey(ans))continue;
    if(f==='w'&&c.m===it.m)continue;
    if(it.k==='syn'&&(c.w===it.w||shareKanji(c[f],it.w)||shareKanji(c[f],ans)||(jsC(c[f])>=0&&(jsC(c[f])===jsC(ans)||jsC(c[f])===jsC(it.w)))))continue;   // 類義語・対義語：おなじ見出しのもうひとつの答えや、見出し・正解と同じ漢字をふくむ語（意味が近いかもしれない）は、まちがいに使わない
    if(chgDir(c[f])&&chgDir(c[f])===chgDir(ans))continue;   // 同じ向きの変化（増える／大きくなる）は同じ意味。どの型の問いでも、まちがいに並べない
    if(pass<=1&&qGroup(c)!==g)continue;
    if(pass===4&&shapeC(c[f])!==shapeC(ans))continue;
    if((pass===0||pass===2)&&!lenOK(c[f],ans))continue;
    seen.add(c[f]);out.push(c[f]);
   }
   if(out.length>=n)break;
  }
  if(out.length>=n)break;
 }
 return out;
}
const mt=s=>String(s).split(/[;；、,，／/・]/).map(x=>x.trim()).filter(Boolean);
const shareMean=(a,b)=>{const A=mt(a);return mt(b).some(x=>A.includes(x))};
/* つづりで答える問題：同じ品詞で、日本語の意味が重なる別の英単語（shop と store など）も正解にする */
const SYN_EW={};
const synOf=it=>SYN_EW[it.id]||(SYN_EW[it.id]=[it.en,...BK.EW.items.filter(x=>x.id!==it.id&&x.pos===it.pos&&shareMean(it.ja,x.ja)).map(x=>x.en)]);
function distractEW(it,f){
 const out=[],seen=new Set([it[f]]);
 for(const pool of [EWPOS[it.pos]||[],BK.EW.items]){
  for(const c of shuffle(pool)){
   if(out.length>=3)break;
   if(c.id===it.id||seen.has(c[f])||shareMean(it.ja,c.ja))continue;
   seen.add(c[f]);out.push(c[f]);
  }
  if(out.length>=3)break;
 }
 return out;
}
function distractYomi(it){
 const L=it.r.length,out=[],seen=new Set([it.r]);
 for(const c of shuffle(BK.JK.items)){
  if(out.length>=3)break;
  if(c.id===it.id||seen.has(c.r)||Math.abs(c.r.length-L)>1)continue;
  seen.add(c.r);out.push(c.r);
 }
 return out;
}
const edForm=b=>/e$/.test(b)?b+'d':/[^aeiou]y$/.test(b)?b.slice(0,-1)+'ied':b+'ed';
function evChoices(it,askPP){
 const form=(askPP?it.pp:it.past).split('/')[0];
 const cands=[askPP?it.past:it.pp,edForm(it.base),it.base,...shuffle(BK.EV.items.filter(x=>x.id!==it.id)).slice(0,5).map(x=>(askPP?x.pp:x.past).split('/')[0])];
 const out=[];
 for(const c of cands){const cc=c.split('/')[0];if(cc!==form&&!out.includes(cc))out.push(cc);if(out.length>=3)break}
 return mkC(form,out);
}
const mkC=(c,ws)=>shuffle([{t:c,ok:1},...ws.slice(0,3).map(t=>({t,ok:0}))]);
const boxOf=it=>{const s=S.srs[it.id];return s?s.b:-1};
const parity=it=>hashStr(it.id+dn(today()))%2;

/* ----- 出題の形（V）を作る ----- */
function present(it){
 const b=boxOf(it);
 switch(it.k){
  case 'word':
   if(b>=4)return{kind:'typ',q:it.ja,sub:'英語で書こう（'+POSJ[it.pos]+'）',accept:synOf(it),ph:'つづり',len:it.en.length,first:it.en[0],say:it.en,exp:it.en+'　＝　'+it.ja+(it.ex?'\n例：'+it.ex+(it.exj?'（'+it.exj+'）':''):'')};
   if(b>=2)return{kind:'mc',q:it.ja,sub:'英語にすると？',choices:mkC(it.en,distractEW(it,'en')),say:it.en,exp:it.en+'　＝　'+it.ja+(it.ex?'\n例：'+it.ex+(it.exj?'（'+it.exj+'）':''):'')};
   return{kind:'mc',q:it.en,sub:'意味は？',choices:mkC(it.ja,distractEW(it,'ja')),audio:it.en,say:it.en,exp:it.en+'　＝　'+it.ja+(it.ex?'\n例：'+it.ex+(it.exj?'（'+it.exj+'）':''):'')};
  case 'verb':{
   const pp=parity(it)===1,form=pp?it.pp:it.past,acc=form.split('/'),ex=it.base+' – '+it.past+' – '+it.pp+'　（'+it.ja+'）';
   if(b>=3)return{kind:'typ',q:it.base+'（'+it.ja+'）',sub:(pp?'過去分詞形':'過去形')+'を書こう',accept:acc,ph:pp?'過去分詞':'過去形',len:acc[0].length,first:acc[0][0],exp:ex};
   return{kind:'mc',q:it.base+'（'+it.ja+'）',sub:(pp?'過去分詞形':'過去形')+'は？',choices:evChoices(it,pp),exp:ex}}
  case 'mc':return{kind:'mc',q:it.q,sub:it.tag,choices:mkC(it.c,it.w),exp:it.exp};
  case 'listen':return{kind:'mc',q:it.q,sub:'英文を聞いて答えよう',choices:mkC(it.c,it.w),audio:it.text,reveal:it.text,exp:it.exp};
  case 'read':return{kind:'mc',q:it.q,sub:'長文読解',passage:{title:it.title,text:it.text},choices:mkC(it.c,it.w),exp:it.exp};
  case 'yomi':{
   const ex=it.w+'（'+it.r+'）'+(it.m?'　'+it.m:'');
   if(b>=3)return{kind:'typ',q:it.w,sub:'読みを ひらがなで書こう',accept:[it.r],ph:'よみ',hira:1,exp:ex};
   return{kind:'mc',q:it.w,sub:'読みは？',choices:mkC(it.r,distractYomi(it)),exp:ex}}
  case 'term':
   if(b>=3&&parity(it)===1)return{kind:'mc',q:it.m,sub:'あてはまる'+it.tag+'は？',choices:mkC(it.w,distractQA(it,'w')),exp:it.w+'：'+it.m+(it.x?'\n'+it.x:'')};
   return{kind:'mc',q:'「'+it.w+'」',sub:it.tag+'の意味は？',choices:mkC(it.m,distractQA(it,'m')),exp:it.w+'：'+it.m+(it.x?'\n'+it.x:'')};
  case 'syn':return{kind:'mc',q:'「'+it.w+'」',sub:it.tag==='対義語'?'反対の意味の言葉は？':'意味が近い言葉は？',choices:mkC(it.m,distractQA(it,'m')),exp:it.w+(it.tag==='対義語'?'　⇔　':'　≒　')+it.m+(it.x?'\n'+it.x:'')};
  case 'qa':{
   let ds=QWR[it.q]||null;const ab=ds?null:dochira(it.q);
   if(ab){const other=(ab[0]===it.a||ab[0].endsWith(it.a))?ab[1]:(ab[1]===it.a||ab[1].endsWith(it.a))?ab[0]:null;if(other)ds=[other,'どちらにも当てはまる','どちらにも当てはまらない']}   // 2択の問いは、もう一方の答え＋「どちらも／どちらでもない」で4択にする
   return{kind:'mc',q:it.q,sub:it.tag.split('/')[1]||it.tag,choices:mkC(it.a,ds||distractQA(it,'a')),exp:it.exp};
  }
  case 'order':{const t=it.en.split(' ');let s=shuffle(t);for(let i=0;i<8&&s.join(' ')===t.join(' ');i++)s=shuffle(t);
   return{kind:'order',q:it.ja,sub:'英語を正しい順にならべよう',tokens:s,answers:it.alts,join:' ',exp:it.en}}
  case 'seq':{let s=shuffle(it.seq);for(let i=0;i<8&&s.join('')===it.seq.join('');i++)s=shuffle(it.seq);
   return{kind:'order',q:'古い順に ならべよう',sub:it.tag,tokens:s,answers:[it.seq.join('\u0001')],join:'\u0001',exp:it.seq.join(' → ')+(it.exp?'　'+it.exp:'')}}
  case 'self':return{kind:'self',q:it.q,sub:it.tag,reveal:it.a,exp:it.exp};
  case 'gen':return{kind:it.ch?'mc':'num',q:it.q,sub:GEN[it.gid]?GEN[it.gid].name:'',choices:it.ch?mkC(it.ch[0],it.ch.slice(1)):null,accept:it.accept,unit:it.unit||'',disp:it.disp,exp:it.exp};
  case 'mist':return{kind:'self',q:it.q,sub:'学校のテストで まちがえた問題',reveal:it.a||'（自分の言葉で答えを言ってみよう）',exp:it.exp||''};
 }
 return{kind:'self',q:String(it.q||''),reveal:'',exp:''};
}

/* ----- 判定 ----- */
const normA=s=>String(s).replace(/[\s　]/g,'').replace(/[−‐‑–—－ー]/g,'-').replace(/＋/g,'+').replace(/[，、]/g,',').replace(/＝/g,'=').replace(/：/g,':').replace(/[０-９ａ-ｚＡ-Ｚ]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/pi/gi,'π').replace(/sqrt/gi,'√').replace(/（/g,'(').replace(/）/g,')').toLowerCase().replace(/^\+/,'');
const toHira=s=>String(s).replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[\s　]/g,'');
function judge(V,resp){
 if(V.kind==='mc')return !!(V.choices[resp]&&V.choices[resp].ok);
 if(V.kind==='num')return V.accept.some(a=>normA(a)===normA(resp));
 if(V.kind==='typ')return V.accept.some(a=>V.hira?toHira(a)===toHira(resp):String(a).toLowerCase()===String(resp).trim().toLowerCase().replace(/\s+/g,' '));
 if(V.kind==='order')return V.answers.includes(resp.join(V.join));
 if(V.kind==='tf')return V.truth===resp;
 return !!resp;
}
const correctText=V=>V.kind==='tf'?(V.truth?'合ってる（'+V.claim+'）':'ちがう！　正解は「'+V.okText+'」'):V.kind==='mc'?V.choices.find(c=>c.ok).t:V.kind==='order'?V.answers[0].split(V.join).join(V.join==='\u0001'?' → ':' '):V.kind==='self'?V.reveal:(V.disp||V.accept[0]);

/* ライバルの答えをチェックする形（○か×か）。4択の問題から作る */
function toTF(V){
 const ok=V.choices.find(c=>c.ok),ws=V.choices.filter(c=>!c.ok),right=Math.random()<.5;
 return{kind:'tf',q:V.q,sub:'ライバルの答えを チェック！',claim:right?ok.t:pick(ws).t,truth:right,okText:ok.t,exp:V.exp,passage:V.passage,say:V.say};
}
