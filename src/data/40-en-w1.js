/* 英単語（中1レベル）  書式：英語|日本語|品詞  （品詞 n名詞 v動詞 adj形容詞 adv副詞 prep前置詞 conj接続詞 pron代名詞 aux助動詞 int間投詞 num数詞） */
let RAW_EW=`
#1
boy|男の子|n|The boy is playing with a ball.|その男の子はボールで遊んでいます。
girl|女の子|n|That girl is my classmate.|あの女の子は私の同級生です。
man|男の人|n|The man is reading a newspaper.|その男の人は新聞を読んでいます。
woman|女の人|n|A woman is waiting at the station.|女の人が駅で待っています。
child|子ども|n|Every child likes this park.|どの子どももこの公園が好きです。
baby|赤ちゃん|n|The baby is sleeping now.|赤ちゃんは今ねています。
friend|友だち|n|Ken is my best friend.|ケンは私の親友です。
family|家族|n|There are five people in my family.|私の家族は5人です。
father|父|n|My father works at a hospital.|父は病院で働いています。
mother|母|n|My mother makes breakfast every morning.|母は毎朝朝食を作ります。
brother|兄；弟|n|I have a brother and a sister.|私には兄と姉がいます。
sister|姉；妹|n|My sister plays the piano.|姉はピアノを弾きます。
grandfather|祖父|n|My grandfather lives in Osaka.|祖父は大阪に住んでいます。
grandmother|祖母|n|My grandmother makes good soup.|祖母はおいしいスープを作ります。
parent|親|n|Her parents are very kind.|彼女の両親はとても親切です。
uncle|おじ|n|My uncle has a small shop.|おじは小さな店を持っています。
aunt|おば|n|I visited my aunt last Sunday.|私は先週の日曜日におばを訪ねました。
cousin|いとこ|n|My cousin is twelve years old.|いとこは12歳です。
student|生徒；学生|n|She is a student at this school.|彼女はこの学校の生徒です。
teacher|先生|n|Our teacher speaks English well.|私たちの先生は英語を上手に話します。
classmate|同級生|n|Yuki is a kind classmate.|ユキは親切な同級生です。
doctor|医者|n|The doctor is very busy today.|その医者は今日とても忙しいです。
nurse|看護師|n|My aunt is a nurse.|おばは看護師です。
farmer|農家|n|The farmer has many cows.|その農家は牛をたくさん飼っています。
cook|料理人；料理する|n|My uncle is a good cook.|おじはじょうずな料理人です。
singer|歌手|n|She is a famous singer.|彼女は有名な歌手です。
player|選手|n|Tom is a good soccer player.|トムはじょうずなサッカー選手です。
driver|運転手|n|The bus driver is very kind.|そのバスの運転手はとても親切です。
scientist|科学者|n|He wants to be a scientist.|彼は科学者になりたいです。
artist|芸術家|n|My uncle is an artist.|おじは芸術家です。
king|王|n|The king lived in a big house.|王は大きな家に住んでいました。
queen|女王|n|The queen has a beautiful hat.|女王は美しいぼうしを持っています。
school|学校|n|I go to school by bike.|私は自転車で学校に行きます。
class|授業；クラス|n|We have a math class today.|今日は数学の授業があります。
classroom|教室|n|The classroom is clean.|教室はきれいです。
lesson|授業；レッスン|n|I have a piano lesson on Friday.|私は金曜日にピアノのレッスンがあります。
subject|教科；主題|n|Science is my favorite subject.|理科は私の大好きな教科です。
English|英語|n|I study English every day.|私は毎日英語を勉強します。
math|数学|n|Math is difficult for me.|数学は私には難しいです。
science|理科；科学|n|We have science in the morning.|午前中に理科があります。
music|音楽|n|I like music very much.|私は音楽が大好きです。
art|美術；芸術|n|Yuki likes art class.|ユキは美術の授業が好きです。
homework|宿題|n|I do my homework after dinner.|私は夕食のあとに宿題をします。
test|テスト|n|We have a test tomorrow.|明日はテストがあります。
desk|机|n|There is a book on the desk.|机の上に本があります。
chair|いす|n|Please sit on this chair.|このいすにすわってください。
book|本|n|I read a book every week.|私は毎週本を読みます。
notebook|ノート|n|Open your notebook, please.|ノートを開いてください。
pen|ペン|n|I need a new pen.|私は新しいペンが必要です。
pencil|えんぴつ|n|Do you have a pencil?|えんぴつを持っていますか。
bag|かばん|n|There are three books in my bag.|私のかばんの中には本が3冊あります。
eraser|消しゴム|n|Can I use your eraser?|あなたの消しゴムを使ってもいいですか。
ruler|定規|n|I have a long ruler.|私は長い定規を持っています。
library|図書館|n|We study in the library.|私たちは図書館で勉強します。
gym|体育館|n|The students are in the gym.|生徒たちは体育館にいます。
playground|運動場|n|Children are playing on the playground.|子どもたちは運動場で遊んでいます。
club|クラブ；部|n|I am in the tennis club.|私はテニス部に入っています。
team|チーム|n|Our team won the game.|私たちのチームは試合に勝ちました。
uniform|制服|n|He wears a school uniform.|彼は制服を着ています。
apple|りんご|n|I eat an apple every day.|私は毎日りんごを食べます。
banana|バナナ|n|I had a banana for breakfast.|私は朝食にバナナを食べました。
orange|オレンジ|n|I want an orange.|私はオレンジがほしいです。
grape|ぶどう|n|These grapes are sweet.|このぶどうはあまいです。
lemon|レモン|n|I put lemon in my tea.|私は紅茶にレモンを入れます。
peach|もも|n|This peach is very sweet.|このももはとてもあまいです。
melon|メロン|n|We ate a melon yesterday.|私たちは昨日メロンを食べました。
strawberry|いちご|n|I like strawberry cake.|私はいちごのケーキが好きです。
tomato|トマト|n|These red tomatoes are very sweet.|この赤いトマトはとてもあまいです。
potato|じゃがいも|n|I like potato soup.|私はじゃがいものスープが好きです。
carrot|にんじん|n|The rabbit likes carrots.|うさぎはにんじんが好きです。
onion|玉ねぎ|n|I don't like onions very much.|私は玉ねぎがあまり好きではありません。
rice|米；ごはん|n|We eat rice every day.|私たちは毎日ごはんを食べます。
bread|パン|n|I have bread for breakfast.|私は朝食にパンを食べます。
egg|卵|n|I want an egg for breakfast.|私は朝食に卵がほしいです。
meat|肉|n|My brother likes meat.|兄は肉が好きです。
fish|魚|n|We eat fish on Fridays.|私たちは金曜日に魚を食べます。
chicken|鶏肉；にわとり|n|I had chicken for dinner.|私は夕食に鶏肉を食べました。
beef|牛肉|n|This beef is very good.|この牛肉はとてもおいしいです。
pork|豚肉|n|Do you like pork?|あなたは豚肉が好きですか。
milk|牛乳|n|I drink milk every morning.|私は毎朝牛乳を飲みます。
water|水|n|Can I have some water?|水をいただけますか。
tea|お茶|n|Would you like some tea?|お茶はいかがですか。
coffee|コーヒー|n|My father drinks coffee.|父はコーヒーを飲みます。
juice|ジュース|n|I want orange juice.|私はオレンジジュースがほしいです。
soup|スープ|n|This soup is hot.|このスープは熱いです。
salad|サラダ|n|We had salad for lunch.|私たちは昼食にサラダを食べました。
cake|ケーキ|n|She made a birthday cake.|彼女は誕生日ケーキを作りました。
cookie|クッキー|n|These cookies are very good.|このクッキーはとてもおいしいです。
candy|あめ|n|I got some candy from Tom.|私はトムからあめをもらいました。
pizza|ピザ|n|Let's eat pizza tonight.|今夜ピザを食べましょう。
sandwich|サンドイッチ|n|He made a sandwich for lunch.|彼は昼食にサンドイッチを作りました。
breakfast|朝食|n|I eat breakfast at seven.|私は7時に朝食を食べます。
lunch|昼食|n|We eat lunch at noon.|私たちは正午に昼食を食べます。
dinner|夕食|n|Dinner is ready, so come here.|夕食の用意ができたので、来てください。
food|食べ物|n|I like Japanese food.|私は日本の食べ物が好きです。
vegetable|野菜|n|You should eat more vegetables.|もっと野菜を食べたほうがいいです。
fruit|果物|n|Fruit is good for you.|果物は体によいです。
sugar|砂糖|n|I don't put sugar in my tea.|私は紅茶に砂糖を入れません。
salt|塩|n|Please pass the salt.|塩を取ってください。
dog|犬|n|My dog runs very fast.|私の犬はとても速く走ります。
cat|ねこ|n|The cat is on the chair.|ねこはいすの上にいます。
bird|鳥|n|A bird is singing in the tree.|鳥が木の上で歌っています。
horse|馬|n|I can ride a horse.|私は馬に乗れます。
cow|牛|n|Cows give us milk.|牛は私たちに牛乳をくれます。
pig|ぶた|n|The pig is very big.|そのぶたはとても大きいです。
rabbit|うさぎ|n|The rabbit is white.|そのうさぎは白いです。
mouse|ねずみ|n|There is a mouse under the table.|テーブルの下にねずみがいます。
monkey|さる|n|The monkey likes bananas.|さるはバナナが好きです。
lion|ライオン|n|The lion is strong.|ライオンは強いです。
tiger|とら|n|I saw a tiger at the zoo.|私は動物園でとらを見ました。
elephant|ぞう|n|An elephant is very big.|ぞうはとても大きいです。
bear|くま|n|Bears sleep in winter.|くまは冬に眠ります。
sheep|羊|n|The sheep are in the field.|羊たちは野原にいます。
duck|あひる|n|Ducks are swimming in the lake.|あひるが湖で泳いでいます。
frog|かえる|n|A frog is jumping into the water.|かえるが水の中へ跳びこんでいます。
snake|へび|n|I am afraid of snakes.|私はへびがこわいです。
animal|動物|n|What animal do you like?|あなたはどんな動物が好きですか。
zoo|動物園|n|We went to the zoo yesterday.|私たちは昨日動物園に行きました。
head|頭|n|My head hurts today.|今日は頭が痛いです。
face|顔|n|Wash your face before breakfast.|朝食の前に顔を洗いなさい。
eye|目|n|She has big brown eyes.|彼女は大きな茶色の目をしています。
ear|耳|n|A rabbit has long ears.|うさぎは長い耳をしています。
nose|鼻|n|My dog has a black nose.|私の犬は黒い鼻をしています。
mouth|口|n|Open your mouth, please.|口を開けてください。
hand|手|n|Raise your hand, please.|手をあげてください。
arm|腕|n|He broke his arm last week.|彼は先週腕を骨折しました。
leg|脚|n|My legs are tired.|私の脚は疲れています。
foot|足|n|I hurt my foot in the game.|私は試合で足をけがしました。
finger|指|n|She has long fingers.|彼女は長い指をしています。
hair|髪|n|Her hair is very long.|彼女の髪はとても長いです。
tooth|歯|n|I brush my teeth after dinner.|私は夕食のあとに歯をみがきます。
body|体|n|Exercise is good for your body.|運動は体によいです。
heart|心；心臓|n|My heart was beating fast.|私の心臓はどきどきしていました。
day|日|n|It is a sunny day today.|今日は晴れた日です。
week|週|n|There are seven days in a week.|1週間は7日あります。
month|月|n|There are twelve months in a year.|1年には12か月あります。
year|年|n|I will be fourteen next year.|私は来年14歳になります。
today|今日|n|Today is my birthday.|今日は私の誕生日です。
tomorrow|明日|n|Tomorrow is Sunday.|明日は日曜日です。
yesterday|昨日|n|Yesterday was very cold.|昨日はとても寒かったです。
morning|朝|n|I get up at six in the morning.|私は朝6時に起きます。
afternoon|午後|n|We have two classes in the afternoon.|私たちは午後に授業が2つあります。
evening|夕方|n|I watch TV in the evening.|私は夕方にテレビを見ます。
night|夜|n|I go to bed at ten at night.|私は夜10時にねます。
time|時間；回|n|What time is it now?|今何時ですか。
hour|1時間|n|I studied for an hour.|私は1時間勉強しました。
minute|分|n|Wait a minute, please.|少し待ってください。
Monday|月曜日|n|I have a math test on Monday.|私は月曜日に数学のテストがあります。
Tuesday|火曜日|n|We play tennis every Tuesday.|私たちは毎週火曜日にテニスをします。
Wednesday|水曜日|n|Wednesday is my busy day.|水曜日は私の忙しい日です。
Thursday|木曜日|n|I have a piano lesson on Thursday.|私は木曜日にピアノのレッスンがあります。
Friday|金曜日|n|Today is Friday, so I am happy.|今日は金曜日なので、私はうれしいです。
Saturday|土曜日|n|We go shopping every Saturday.|私たちは毎週土曜日に買い物に行きます。
Sunday|日曜日|n|I will stay home on Sunday.|私は日曜日は家にいるつもりです。
January|1月|n|It is very cold in January.|1月はとても寒いです。
February|2月|n|February is the shortest month.|2月は一番短い月です。
March|3月|n|Spring begins in March.|春は3月に始まります。
April|4月|n|The school year begins in April.|学校の1年は4月に始まります。
May|5月|n|We have a long holiday in May.|5月には長い休みがあります。
June|6月|n|It rains a lot in June.|6月は雨がたくさん降ります。
July|7月|n|My birthday is in July.|私の誕生日は7月です。
August|8月|n|It is very hot in August.|8月はとても暑いです。
September|9月|n|It is still hot in September.|9月はまだ暑いです。
October|10月|n|We have a sports day in October.|10月に運動会があります。
November|11月|n|It gets cold in November.|11月は寒くなります。
December|12月|n|Christmas is in December.|クリスマスは12月です。
spring|春|n|I like spring the best.|私は春が一番好きです。
summer|夏|n|We go to the sea in summer.|私たちは夏に海へ行きます。
fall|秋；落ちる|n|Leaves turn red in fall.|秋には葉が赤くなります。
winter|冬|n|It snows a lot in winter.|冬は雪がたくさん降ります。
season|季節|n|Which season do you like?|あなたはどの季節が好きですか。
weekend|週末|n|What did you do last weekend?|先週末は何をしましたか。
birthday|誕生日|n|Happy birthday to you, Yuki!|お誕生日おめでとう、ユキ。
house|家|n|Our house has a small garden.|私たちの家には小さな庭があります。
home|家庭；家に|n|I am at home now.|私は今、家にいます。
room|部屋|n|My room is on the second floor.|私の部屋は2階にあります。
kitchen|台所|n|My mother is in the kitchen.|母は台所にいます。
bathroom|浴室|n|My father is cleaning the bathroom.|父は浴室をそうじしています。
garden|庭|n|We have flowers in our garden.|私たちの庭には花があります。
door|ドア|n|Please close the door.|ドアを閉めてください。
window|窓|n|Open the window, please.|窓を開けてください。
park|公園|n|We play soccer in the park.|私たちは公園でサッカーをします。
station|駅|n|The station is near my house.|駅は私の家の近くにあります。
shop|店|n|There is a flower shop near the station.|駅の近くに花屋があります。
store|店|n|I bought a bag at that store.|私はあの店でかばんを買いました。
hospital|病院|n|My mother works at a hospital.|母は病院で働いています。
city|都市|n|Osaka is a big city.|大阪は大きな都市です。
town|町|n|I live in a small town.|私は小さな町に住んでいます。
country|国；いなか|n|Japan is a beautiful country.|日本は美しい国です。
world|世界|n|I want to travel around the world.|私は世界じゅうを旅したいです。
Japan|日本|n|Japan has four seasons.|日本には四季があります。
America|アメリカ|n|Tom is from America.|トムはアメリカの出身です。
mountain|山|n|We climbed a high mountain.|私たちは高い山に登りました。
river|川|n|There is a river near my house.|私の家の近くに川があります。
sea|海|n|The sea is very blue today.|今日は海がとても青いです。
lake|湖|n|We swam in the lake.|私たちは湖で泳ぎました。
beach|浜辺|n|We went to the beach in summer.|私たちは夏に浜辺へ行きました。
tree|木|n|There is a bird in the tree.|木に鳥がいます。
flower|花|n|She likes red flowers.|彼女は赤い花が好きです。
sky|空|n|The sky is blue today.|今日は空が青いです。
sun|太陽|n|The sun is very hot.|太陽はとても熱いです。
moon|月|n|The moon is beautiful tonight.|今夜は月が美しいです。
star|星|n|I can see many stars tonight.|今夜はたくさんの星が見えます。
rain|雨|n|We had a lot of rain yesterday.|昨日は雨がたくさん降りました。
snow|雪|n|I like to play in the snow.|私は雪の中で遊ぶのが好きです。
wind|風|n|The wind is strong today.|今日は風が強いです。
cloud|雲|n|There are no clouds in the sky.|空には雲がありません。
weather|天気|n|How is the weather today?|今日の天気はどうですか。
car|車|n|My father drives a small car.|父は小さな車を運転します。
bus|バス|n|I go to school by bus.|私はバスで学校に行きます。
train|電車|n|The train is very fast.|その電車はとても速いです。
bike|自転車|n|I ride my bike to school.|私は自転車で学校に通います。
bicycle|自転車|n|I have a new bicycle.|私は新しい自転車を持っています。
plane|飛行機|n|The plane is very big.|その飛行機はとても大きいです。
ship|船|n|We saw a big ship at the port.|私たちは港で大きな船を見ました。
ball|ボール|n|We need a new ball.|私たちは新しいボールが必要です。
game|ゲーム；試合|n|We won the game yesterday.|私たちは昨日試合に勝ちました。
toy|おもちゃ|n|The baby has a new toy.|赤ちゃんは新しいおもちゃを持っています。
movie|映画|n|Let's see a movie tomorrow.|明日映画を見ましょう。
picture|絵；写真|n|She drew a picture of her cat.|彼女は自分のねこの絵をかきました。
song|歌|n|I like this song.|私はこの歌が好きです。
letter|手紙；文字|n|I wrote a letter to my uncle.|私はおじに手紙を書きました。
phone|電話|n|My phone is on the desk.|私の電話は机の上にあります。
computer|コンピューター|n|I use a computer at school.|私は学校でコンピューターを使います。
camera|カメラ|n|He has a new camera.|彼は新しいカメラを持っています。
clock|時計（置き）|n|The clock is on the wall.|時計は壁にかかっています。
watch|腕時計；見る|n|My father has a nice watch.|父はすてきな腕時計を持っています。
key|かぎ|n|I lost my key.|私はかぎをなくしました。
box|箱|n|There is a cat in the box.|箱の中にねこがいます。
umbrella|かさ|n|Don't forget your umbrella.|かさを忘れないでください。
hat|ぼうし|n|She is wearing a red hat.|彼女は赤いぼうしをかぶっています。
shirt|シャツ|n|I like your blue shirt.|あなたの青いシャツが好きです。
shoes|くつ|n|I need new shoes.|私は新しいくつが必要です。
clothes|衣服|n|She buys clothes every month.|彼女は毎月服を買います。
money|お金|n|I have no money today.|今日はお金を持っていません。
ticket|切符|n|I bought a train ticket.|私は電車の切符を買いました。
present|プレゼント；現在の|n|This is a present for you.|これはあなたへのプレゼントです。
party|パーティー|n|We had a party last night.|私たちは昨夜パーティーをしました。
name|名前|n|My name is Yuki.|私の名前はユキです。
number|数；番号|n|What is your phone number?|あなたの電話番号は何ですか。
color|色|n|What color do you like?|あなたは何色が好きですか。
word|単語|n|I don't know this word.|私はこの単語を知りません。
story|物語|n|This story is very interesting.|この物語はとてもおもしろいです。
idea|考え|n|That is a good idea.|それはよい考えです。
way|道；方法|n|Is this the way to the station?|これは駅へ行く道ですか。
place|場所|n|This is my favorite place.|ここは私の大好きな場所です。
thing|もの|n|I have many things to do.|私はやることがたくさんあります。
people|人々|n|Many people visit this town.|たくさんの人々がこの町を訪れます。
life|生活；人生|n|I like my school life.|私は学校生活が好きです。
work|仕事；働く|n|I have a lot of work today.|今日は仕事がたくさんあります。
be|である；いる|v|I want to be a teacher.|私は先生になりたいです。
have|持っている；食べる|v|I have two brothers.|私には兄弟が2人います。
go|行く|v|I go to school at eight.|私は8時に学校へ行きます。
come|来る|v|Please come to my house tomorrow.|明日、私の家に来てください。
see|見える；会う|v|I can see a bird in the tree.|木の上に鳥が見えます。
look|見る；～に見える|v|You look happy today.|あなたは今日うれしそうに見えます。
play|遊ぶ；演奏する|v|We play soccer after school.|私たちは放課後にサッカーをします。
study|勉強する|v|I study math every day.|私は毎日数学を勉強します。
like|好む|v|I like cats very much.|私はねこが大好きです。
love|愛する；大好きだ|v|I love my family.|私は家族を愛しています。
want|ほしい|v|I want a new bike.|私は新しい自転車がほしいです。
eat|食べる|v|We eat dinner at seven.|私たちは7時に夕食を食べます。
drink|飲む|v|Don't drink too much juice.|ジュースを飲みすぎてはいけません。
read|読む|v|I read a book every night.|私は毎晩本を読みます。
write|書く|v|Please write your name here.|ここに名前を書いてください。
speak|話す|v|Can you speak English?|あなたは英語を話せますか。
talk|話す；おしゃべりする|v|We talked about the test.|私たちはテストについて話しました。
say|言う|v|What did he say?|彼は何と言いましたか。
tell|伝える；教える|v|Please tell me your name.|あなたの名前を教えてください。
ask|たずねる|v|I will ask my teacher.|私は先生にたずねます。
answer|答える；答え|v|Please answer my question.|私の質問に答えてください。
help|助ける；手伝う|v|Can you help me with my homework?|宿題を手伝ってくれますか。
use|使う|v|May I use your pen?|あなたのペンを使ってもいいですか。
make|作る|v|My mother makes lunch for me.|母は私にお昼ごはんを作ってくれます。
take|取る；持っていく|v|Take an umbrella with you.|かさを持っていきなさい。
give|与える|v|I will give her a present.|私は彼女にプレゼントをあげます。
get|得る；手に入れる|v|Where did you get that bag?|そのかばんをどこで手に入れたのですか。
know|知っている|v|I know that boy.|私はあの男の子を知っています。
think|思う；考える|v|I think it is a good idea.|私はそれはよい考えだと思います。
live|住む；生きる|v|We live in Osaka.|私たちは大阪に住んでいます。
run|走る|v|I run in the park every morning.|私は毎朝公園を走ります。
walk|歩く|v|I walk to school every day.|私は毎日学校まで歩きます。
swim|泳ぐ|v|I can swim very fast.|私はとても速く泳げます。
sing|歌う|v|She sings very well.|彼女はとてもじょうずに歌います。
dance|おどる|v|We danced to the music.|私たちは音楽に合わせておどりました。
buy|買う|v|I want to buy a new bag.|私は新しいかばんを買いたいです。
sell|売る|v|That shop sells fresh vegetables.|あの店は新鮮な野菜を売っています。
open|開ける；開いている|v|Open your books, please.|本を開いてください。
close|閉める|v|Please close the window.|窓を閉めてください。
start|始まる；始める|v|The class starts at nine.|授業は9時に始まります。
begin|始まる；始める|v|Let's begin the lesson.|授業を始めましょう。
finish|終える|v|I finished my homework.|私は宿題を終えました。
wait|待つ|v|Please wait here for a minute.|ここで少し待ってください。
meet|会う|v|I will meet Ken at the station.|私は駅でケンに会います。
call|呼ぶ；電話する|v|Please call me tonight.|今夜私に電話してください。
visit|訪ねる|v|I want to visit Kyoto.|私は京都を訪れたいです。
enjoy|楽しむ|v|We enjoyed the party.|私たちはパーティーを楽しみました。
listen|聞く（耳をすます）|v|Listen to the teacher.|先生の話を聞きなさい。
hear|聞こえる|v|I can't hear you.|あなたの声が聞こえません。
sleep|眠る|v|The baby sleeps all day.|赤ちゃんは一日中ねています。
wake|目が覚める|v|I wake up at six.|私は6時に目が覚めます。
stand|立つ|v|Please stand up and read it.|立ってそれを読んでください。
sit|すわる|v|Please sit down on this chair.|このいすにすわってください。
wash|洗う|v|I wash my hands before lunch.|私は昼食の前に手を洗います。
clean|そうじする；きれいな|v|We clean our classroom every day.|私たちは毎日教室をそうじします。
draw|（絵を）かく|v|She draws pictures very well.|彼女は絵をとてもじょうずにかきます。
paint|ぬる；（絵の具で）かく|v|We painted the wall yesterday.|私たちは昨日、壁にペンキをぬりました。
wear|着ている|v|He is wearing a blue shirt today.|彼は今日、青いシャツを着ています。
put|置く|v|Put your bag on the desk.|かばんを机の上に置きなさい。
bring|持ってくる|v|Please bring your notebook.|ノートを持ってきてください。
carry|運ぶ|v|Can you carry this box?|この箱を運べますか。
teach|教える|v|Ms. Sato teaches us English.|サトウ先生は私たちに英語を教えています。
learn|学ぶ|v|We learn many things at school.|私たちは学校でたくさんのことを学びます。
practice|練習する|v|I practice the piano every day.|私は毎日ピアノを練習します。
try|試す；努力する|v|Let's try it again.|もう一度それをやってみましょう。
need|必要とする|v|I need some water.|私は水が必要です。
find|見つける|v|I can't find my key.|私はかぎが見つかりません。
show|見せる|v|Show me your picture.|あなたの絵を見せてください。
jump|跳ぶ|v|The dog jumped over the box.|犬は箱を跳びこえました。
cry|泣く；叫ぶ|v|The baby is crying.|赤ちゃんが泣いています。
laugh|笑う|v|We laughed a lot.|私たちはたくさん笑いました。
smile|ほほえむ|v|She smiled at me.|彼女は私にほほえみました。
stay|とどまる；滞在する|v|I will stay home today.|私は今日は家にいます。
turn|曲がる；回る|v|Turn right at the corner.|角を右に曲がってください。
stop|止まる；止める|v|The bus stopped in front of me.|バスは私の前で止まりました。
change|変える；変わる|v|Let's change the plan.|計画を変えましょう。
move|動く；引っ越す|v|They moved to Tokyo last year.|彼らは去年東京へ引っ越しました。
send|送る|v|I will send you a letter.|私はあなたに手紙を送ります。
catch|つかまえる|v|Can you catch the ball?|あなたはボールをつかまえられますか。
throw|投げる|v|Throw the ball to me.|私にボールを投げてください。
win|勝つ|v|Our team will win the game.|私たちのチームは試合に勝つでしょう。
lose|負ける；失う|v|We lost the game yesterday.|私たちは昨日試合に負けました。
big|大きい|adj|This is a big house.|これは大きな家です。
small|小さい|adj|I have a small dog.|私は小さな犬を飼っています。
large|大きい；広い|adj|They live in a large house.|彼らは広い家に住んでいます。
little|小さい；少しの|adj|The baby is very little.|その赤ちゃんはとても小さいです。
long|長い|adj|She has long hair.|彼女は長い髪をしています。
short|短い；背が低い|adj|This pencil is too short.|このえんぴつは短すぎます。
tall|背が高い|adj|My brother is very tall.|兄はとても背が高いです。
high|高い|adj|That mountain is very high.|あの山はとても高いです。
low|低い|adj|The table is low.|そのテーブルは低いです。
new|新しい|adj|I have a new bag.|私は新しいかばんを持っています。
old|古い；年をとった|adj|This is an old house.|これは古い家です。
young|若い|adj|My teacher is young.|私の先生は若いです。
good|よい|adj|Ken is a good tennis player.|ケンはじょうずなテニス選手です。
bad|悪い|adj|I have a bad cold.|私はひどいかぜをひいています。
nice|すてきな|adj|You have a nice bag.|あなたはすてきなかばんを持っていますね。
great|すばらしい|adj|That is a great idea.|それはすばらしい考えです。
happy|うれしい；幸せな|adj|I am very happy today.|私は今日とてもうれしいです。
sad|悲しい|adj|She looks sad today.|彼女は今日悲しそうです。
tired|疲れた|adj|I am tired after the game.|私は試合のあとで疲れています。
hungry|空腹の|adj|I am hungry now.|私は今おなかがすいています。
thirsty|のどがかわいた|adj|I am thirsty. Can I have water?|のどがかわきました。水をもらえますか。
busy|忙しい|adj|My father is busy today.|父は今日忙しいです。
kind|親切な；種類|adj|Our teacher is very kind.|私たちの先生はとても親切です。
beautiful|美しい|adj|The sea is beautiful.|その海は美しいです。
pretty|かわいい|adj|She has a pretty bag.|彼女はかわいいかばんを持っています。
cute|かわいらしい|adj|Your dog is so cute.|あなたの犬はとてもかわいいです。
famous|有名な|adj|This town is famous for its cake.|この町はケーキで有名です。
interesting|おもしろい|adj|This book is very interesting.|この本はとてもおもしろいです。
difficult|難しい|adj|English is difficult for me.|英語は私には難しいです。
easy|やさしい；簡単な|adj|This test is easy.|このテストは簡単です。
hot|暑い；熱い|adj|It is very hot today.|今日はとても暑いです。
cold|寒い；冷たい|adj|It is cold in winter.|冬は寒いです。
warm|暖かい|adj|It is warm in spring.|春は暖かいです。
cool|すずしい；かっこいい|adj|It is cool in the morning.|朝はすずしいです。
fast|速い|adj|He is a fast runner.|彼は走るのが速いです。
slow|遅い|adj|This train is slow.|この電車は遅いです。
early|早い|adj|It is too early for lunch.|昼食にはまだ早すぎます。
late|遅い；遅れた|adj|I was late for school.|私は学校に遅れました。
hard|かたい；難しい；熱心に|adj|This bed is too hard.|このベッドはかたすぎます。
soft|やわらかい|adj|The baby has soft hands.|赤ちゃんはやわらかい手をしています。
heavy|重い|adj|My bag is very heavy.|私のかばんはとても重いです。
light|軽い；明かり|adj|This box is light.|この箱は軽いです。
strong|強い|adj|He is a strong boy.|彼は力の強い男の子です。
weak|弱い|adj|I am weak in math.|私は数学が苦手です。
rich|金持ちの|adj|He is a rich man.|彼はお金持ちです。
poor|貧しい；かわいそうな|adj|The poor dog was hungry.|かわいそうな犬はおなかがすいていました。
dirty|汚い|adj|Your shoes are dirty.|あなたのくつは汚れています。
right|正しい；右の|adj|You are right about that.|それについてあなたの言うとおりです。
wrong|まちがった|adj|This answer is wrong.|この答えはまちがっています。
same|同じ|adj|We are in the same class.|私たちは同じクラスです。
different|ちがう|adj|My bag is different from yours.|私のかばんはあなたのとちがいます。
many|たくさんの（数）|adj|I have many books.|私はたくさんの本を持っています。
much|たくさんの（量）|adj|I don't have much money.|私はあまりお金を持っていません。
some|いくつかの|adj|I have some friends in America.|私にはアメリカに何人か友だちがいます。
any|いくらかの|adj|Do you have any pets?|あなたは何かペットを飼っていますか。
every|すべての；毎～|adj|I walk every day.|私は毎日歩きます。
other|ほかの|adj|Where are the other students?|ほかの生徒たちはどこにいますか。
another|もう1つの|adj|I want another cup of tea.|私はもう1杯お茶がほしいです。
first|最初の|adj|This is my first English class.|これは私の初めての英語の授業です。
second|2番目の；秒|adj|Tom is in the second grade.|トムは2年生です。
third|3番目の|adj|Today is the third day of the trip.|今日は旅行の3日目です。
favorite|大好きな|adj|Soccer is my favorite sport.|サッカーは私の大好きなスポーツです。
best|最もよい|adj|This is the best cake in town.|これは町で一番おいしいケーキです。
very|とても|adv|This soup is very good.|このスープはとてもおいしいです。
too|～もまた；あまりに|adv|I like music, too.|私も音楽が好きです。
also|～もまた|adv|He also likes tennis.|彼もテニスが好きです。
only|ただ～だけ|adv|I have only one pen.|私はペンを1本だけ持っています。
always|いつも|adv|I always eat breakfast.|私はいつも朝食を食べます。
usually|ふつうは|adv|I usually get up at six.|私はふつう6時に起きます。
often|よく|adv|We often play soccer.|私たちはよくサッカーをします。
sometimes|ときどき|adv|Sometimes I walk to school.|ときどき私は歩いて学校へ行きます。
never|一度も～ない|adv|He never said sorry to me.|彼は私に一度もあやまりませんでした。
now|今|adv|I am studying now.|私は今勉強しています。
then|そのとき；それから|adv|Then we went to the park.|それから私たちは公園へ行きました。
here|ここに|adv|Please come here, Ken.|ここに来て、ケン。
there|そこに|adv|My bag is over there.|私のかばんはあそこにあります。
well|じょうずに；よく|adv|Ken can swim very well.|ケンはとてもじょうずに泳げます。
again|もう一度|adv|Please say it again.|もう一度言ってください。
soon|すぐに|adv|The class will start soon.|授業はもうすぐ始まります。
together|いっしょに|adv|Let's study together after school.|放課後にいっしょに勉強しましょう。
away|離れて|adv|The station is far away from here.|駅はここから遠く離れています。
up|上へ|adv|Look up at the sky.|空を見上げてください。
down|下へ|adv|Don't look down.|下を見てはいけません。
out|外へ|adv|The dog ran out of the room.|犬は部屋から走り出ました。
in|～の中に|prep|My book is in my bag.|私の本はかばんの中にあります。
on|～の上に|prep|The cat is on the desk.|ねこは机の上にいます。
at|～に；～で|prep|I get up at six.|私は6時に起きます。
to|～へ；～に|prep|We walked to the station.|私たちは駅へ歩いて行きました。
from|～から|prep|I am from Osaka.|私は大阪の出身です。
with|～といっしょに|prep|I play tennis with Ken.|私はケンとテニスをします。
by|～によって；～のそばに|prep|I go to school by train.|私は電車で学校へ行きます。
for|～のために|prep|This present is for you.|このプレゼントはあなたのためのものです。
of|～の|prep|This is a picture of my family.|これは私の家族の写真です。
about|～について|prep|Let's talk about the test.|テストについて話しましょう。
after|～の後に|prep|I play soccer after school.|私は放課後にサッカーをします。
before|～の前に|prep|Wash your hands before lunch.|昼食の前に手を洗いなさい。
under|～の下に|prep|The cat is under the table.|ねこはテーブルの下にいます。
over|～の上に；～を越えて|prep|There is a bridge over the river.|川の上に橋がかかっています。
between|～の間に（2つ）|prep|The park is between the school and the station.|公園は学校と駅の間にあります。
near|～の近くに|prep|My house is near the station.|私の家は駅の近くにあります。
around|～のまわりに|prep|We walked around the lake.|私たちは湖のまわりを歩きました。
into|～の中へ|prep|The boy jumped into the water.|その男の子は水の中へ跳びこみました。
and|そして|conj|I like cats and dogs.|私はねこと犬が好きです。
but|しかし|conj|I like math, but it is difficult.|私は数学が好きですが、難しいです。
or|または|conj|Do you want tea or coffee?|お茶とコーヒー、どちらがいいですか。
so|だから|conj|I was tired, so I went to bed.|私は疲れていたので、ねました。
because|なぜなら|conj|I was late because I missed the bus.|バスに乗りそこねたので、私は遅れました。
when|～するとき|conj|When I got home, it was seven.|私が家に着いたとき、7時でした。
if|もし～なら|conj|If it rains, I will stay home.|もし雨なら、私は家にいます。
I|私は|pron|I am a junior high school student.|私は中学生です。
you|あなたは|pron|You are my good friend.|あなたは私のよい友だちです。
he|彼は|pron|He is a teacher.|彼は先生です。
she|彼女は|pron|She is my sister.|彼女は私の姉です。
it|それは|pron|This is my bag. It is new.|これは私のかばんです。それは新しいです。
we|私たちは|pron|We are good friends.|私たちは仲のよい友だちです。
they|彼らは|pron|They are my friends.|彼らは私の友だちです。
this|これ；この|pron|This is my bag.|これは私のかばんです。
that|あれ；あの；それ|pron|That is a big tree.|あれは大きな木です。
these|これら|pron|These are my books.|これらは私の本です。
those|あれら|pron|Those are his shoes.|あれらは彼のくつです。
what|何|pron|What is this in English?|これは英語で何といいますか。
who|だれ|pron|Who is that girl?|あの女の子はだれですか。
where|どこ|pron|Where is my bag?|私のかばんはどこですか。
why|なぜ|pron|Why are you late?|なぜあなたは遅れたのですか。
how|どのように|pron|How do you go to school?|あなたはどうやって学校へ行きますか。
which|どちら；どれ|pron|Which do you like, tea or coffee?|お茶とコーヒー、どちらが好きですか。
whose|だれの|pron|Whose bag is this?|これはだれのかばんですか。
one|1；ひとつ|num|I have one brother.|私には兄弟が1人います。
two|2|num|I have two cats.|私はねこを2ひき飼っています。
three|3|num|There are three books on the desk.|机の上に本が3冊あります。
four|4|num|We have four classes in the morning.|午前中に4つの授業があります。
five|5|num|I bought five apples.|私はりんごを5個買いました。
six|6|num|My brother is six years old.|弟は6歳です。
seven|7|num|I eat dinner at seven.|私は7時に夕食を食べます。
eight|8|num|School starts at eight.|学校は8時に始まります。
nine|9|num|I go to bed at nine.|私は9時にねます。
ten|10|num|I have ten pencils.|私はえんぴつを10本持っています。
twenty|20|num|There are twenty students in my class.|私のクラスには20人の生徒がいます。
hundred|100|num|This book has a hundred pages.|この本は100ページあります。
thousand|1000|num|This bag is one thousand yen.|このかばんは1000円です。
`;
