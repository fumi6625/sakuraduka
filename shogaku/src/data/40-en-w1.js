/* 英単語（小学校） 書式：英語|日本語|品詞 */
let RAW_EW=`
#1
hello|こんにちは|int|Hello, I'm Ken.|こんにちは、ぼくはケンです。
goodbye|さようなら|int|Goodbye, Ms. Mori.|さようなら、森先生。
hi|やあ|int|Hi, Yuki. How are you?|やあ、ユキ。元気？
good morning|おはよう|int|Good morning, Tom.|おはよう、トム。
good afternoon|こんにちは（午後）|int|Good afternoon, everyone.|みなさん、こんにちは。
good evening|こんばんは|int|Good evening. Welcome to our restaurant.|こんばんは。わたしたちのレストランへようこそ。
good night|おやすみ|int|Good night, Mom.|おやすみ、お母さん。
thank you|ありがとう|int|Thank you for the present.|プレゼントをありがとう。
please|どうぞ；お願いします|int|Water, please.|お水をお願いします。
sorry|ごめんなさい|int|I'm sorry. Are you OK?|ごめんなさい。だいじょうぶ？
yes|はい|int|Yes, I can.|はい、できます。
no|いいえ|int|No, I can't.|いいえ、できません。
OK|いいよ|int|OK. Let's go.|いいよ。行こう。
I|わたしは|pron|I like music.|わたしは音楽が好きです。
you|あなたは|pron|You can sing well.|あなたはじょうずに歌えます。
he|彼は|pron|He is my brother.|彼はわたしの兄です。
she|彼女は|pron|She is a good singer.|彼女は歌がじょうずです。
we|わたしたちは|pron|We are good friends.|わたしたちはなかのよい友だちです。
they|彼らは|pron|They are my classmates.|彼らはわたしの同級生です。
it|それ|pron|It is a white bird.|それは白い鳥です。
this|これ|pron|This is my bag.|これはわたしのかばんです。
that|あれ|pron|That is a school.|あれは学校です。
name|名前|n|My name is Yuki.|わたしの名前はユキです。
one|1|num|I have one brother.|わたしには兄が1人います。
two|2|num|I have two cats.|わたしはねこを2ひき飼っています。
three|3|num|Three lemons, please.|レモンを3つください。
four|4|num|I have four pencils.|わたしはえんぴつを4本持っています。
five|5|num|It's five dollars.|それは5ドルです。
six|6|num|I get up at six.|わたしは6時に起きます。
seven|7|num|I eat breakfast at seven.|わたしは7時に朝ごはんを食べます。
eight|8|num|I go to school at eight.|わたしは8時に学校へ行きます。
nine|9|num|I go to bed at nine.|わたしは9時にねます。
ten|10|num|My sister is ten.|妹は10才です。
eleven|11|num|I am eleven years old.|わたしは11才です。
twelve|12|num|My brother is twelve.|兄は12才です。
thirteen|13|num|I see thirteen birds.|鳥が13羽見えます。
fourteen|14|num|I have fourteen cards.|わたしはカードを14まい持っています。
fifteen|15|num|My brother is fifteen.|兄は15才です。
sixteen|16|num|My sister is sixteen.|姉は16才です。
seventeen|17|num|Seventeen students like soccer.|17人の生徒がサッカーを好きです。
eighteen|18|num|I have eighteen crayons.|わたしはクレヨンを18本持っています。
nineteen|19|num|Ten and nine is nineteen.|10たす9は19です。
twenty|20|num|I can jump twenty times.|わたしは20回とべます。
thirty|30|num|It's seven thirty.|7時30分です。
forty|40|num|I have forty books.|わたしは本を40さつ持っています。
fifty|50|num|It's fifty yen.|それは50円です。
sixty|60|num|My grandfather is sixty.|祖父は60才です。
seventy|70|num|My grandmother is seventy.|祖母は70才です。
eighty|80|num|This pencil is eighty yen.|このえんぴつは80円です。
ninety|90|num|Ninety yen, please.|90円お願いします。
hundred|100|num|It's one hundred yen.|それは100円です。
zero|0|num|Five, four, three, two, one, zero!|5、4、3、2、1、0！
red|赤|adj|I like red apples.|わたしは赤いりんごが好きです。
blue|青|adj|The sky is blue.|空は青いです。
yellow|黄色|adj|I have a yellow umbrella.|わたしは黄色いかさを持っています。
green|緑|adj|This frog is green.|このかえるは緑色です。
pink|ピンク|adj|I want a pink skirt.|わたしはピンクのスカートがほしいです。
orange|オレンジ色|adj|The cat has an orange ball.|そのねこはオレンジ色のボールを持っています。
purple|むらさき|adj|These grapes are purple.|このぶどうはむらさき色です。
brown|茶色|adj|I see a brown bear.|茶色のくまが見えます。
black|黒|adj|My shoes are black.|わたしのくつは黒いです。
white|白|adj|Look at the white rabbit.|その白いうさぎを見て。
gray|灰色|adj|The elephant is gray.|そのぞうは灰色です。
gold|金色|adj|I want a gold star.|わたしは金色の星がほしいです。
silver|銀色|adj|This is a silver ring.|これは銀色の指輪です。
color|色|n|What color do you like?|あなたは何色が好きですか。
Sunday|日曜日|n|I play tennis on Sunday.|わたしは日曜日にテニスをします。
Monday|月曜日|n|I have music on Monday.|月曜日に音楽があります。
Tuesday|火曜日|n|It's Tuesday today.|今日は火曜日です。
Wednesday|水曜日|n|We have science on Wednesday.|水曜日に理科があります。
Thursday|木曜日|n|I go swimming on Thursday.|わたしは木曜日に泳ぎに行きます。
Friday|金曜日|n|See you on Friday.|また金曜日にね。
Saturday|土曜日|n|I clean my room on Saturday.|わたしは土曜日に部屋をそうじします。
January|1月|n|New Year's Day is in January.|元日は1月にあります。
February|2月|n|It is cold in February.|2月は寒いです。
March|3月|n|We have graduation in March.|3月に卒業式があります。
April|4月|n|School starts in April.|学校は4月に始まります。
May|5月|n|My birthday is May 5th.|わたしの誕生日は5月5日です。
June|6月|n|It is rainy in June.|6月は雨が多いです。
July|7月|n|We enjoy swimming in July.|わたしたちは7月に水泳を楽しみます。
August|8月|n|I went to Okinawa in August.|わたしは8月に沖縄へ行きました。
September|9月|n|We have a school trip in September.|9月に修学旅行があります。
October|10月|n|Sports day is in October.|運動会は10月にあります。
November|11月|n|My mother's birthday is in November.|母の誕生日は11月です。
December|12月|n|Christmas is in December.|クリスマスは12月にあります。
apple|りんご|n|I eat an apple every day.|わたしは毎日りんごを1こ食べます。
banana|バナナ|n|The monkey has a banana.|そのさるはバナナを持っています。
grape|ぶどう|n|I like grapes very much.|わたしはぶどうが大好きです。
peach|もも|n|This peach is sweet.|このももはあまいです。
melon|メロン|n|I want a big melon.|わたしは大きなメロンがほしいです。
lemon|レモン|n|Lemons are sour.|レモンはすっぱいです。
strawberry|いちご|n|I love strawberry cake.|わたしはいちごのケーキが大好きです。
cherry|さくらんぼ|n|I like cherry pie.|わたしはチェリーパイが好きです。
pineapple|パイナップル|n|Do you like pineapple?|あなたはパイナップルが好きですか。
watermelon|すいか|n|We eat watermelon in summer.|わたしたちは夏にすいかを食べます。
fruit|くだもの|n|What fruit do you like?|あなたはどんなくだものが好きですか。
rice|ごはん；米|n|I eat rice every day.|わたしは毎日ごはんを食べます。
bread|パン|n|I had bread for breakfast.|わたしは朝ごはんにパンを食べました。
egg|たまご|n|I want an egg sandwich.|わたしはたまごのサンドイッチがほしいです。
milk|牛乳|n|I drink milk at school.|わたしは学校で牛乳を飲みます。
water|水|n|Can I have some water?|お水をもらえますか。
tea|お茶|n|My grandmother likes green tea.|祖母は緑茶が好きです。
juice|ジュース|n|I'd like orange juice.|オレンジジュースをお願いします。
cake|ケーキ|n|We made a birthday cake.|わたしたちは誕生日ケーキを作りました。
cookie|クッキー|n|These cookies are delicious.|このクッキーはおいしいです。
ice cream|アイスクリーム|n|I ate ice cream yesterday.|わたしは昨日アイスクリームを食べました。
pizza|ピザ|n|I'd like a pizza.|ピザを1まいお願いします。
salad|サラダ|n|I made a salad today.|わたしは今日サラダを作りました。
soup|スープ|n|This soup is hot.|このスープは熱いです。
sandwich|サンドイッチ|n|I have a ham sandwich.|わたしはハムサンドを持っています。
hamburger|ハンバーガー|n|How much is this hamburger?|このハンバーガーはいくらですか。
spaghetti|スパゲッティ|n|I can cook spaghetti.|わたしはスパゲッティを作れます。
curry|カレー|n|My father's curry is spicy.|父のカレーはからいです。
noodles|めん|n|I like noodles and rice.|わたしはめんとごはんが好きです。
fish|魚|n|My cat likes fish.|わたしのねこは魚が好きです。
meat|肉|n|Lions eat meat.|ライオンは肉を食べます。
chicken|とり肉；にわとり|n|I'd like fried chicken.|フライドチキンをお願いします。
beef|牛肉|n|This is beef curry.|これはビーフカレーです。
pork|ぶた肉|n|I eat pork and vegetables.|わたしはぶた肉とやさいを食べます。
potato|じゃがいも|n|I like potato salad.|わたしはポテトサラダが好きです。
tomato|トマト|n|This tomato is red.|このトマトは赤いです。
carrot|にんじん|n|Rabbits like carrots.|うさぎはにんじんが好きです。
onion|たまねぎ|n|I don't like onions.|わたしはたまねぎが好きではありません。
cucumber|きゅうり|n|Cucumbers are green.|きゅうりは緑色です。
cabbage|キャベツ|n|I want a big cabbage.|わたしは大きなキャベツがほしいです。
vegetable|やさい|n|What vegetable do you like?|あなたはどんなやさいが好きですか。
dog|犬|n|My dog can run fast.|わたしの犬は速く走れます。
cat|ねこ|n|The cat is on the chair.|そのねこはいすの上にいます。
bird|鳥|n|Birds can fly.|鳥は飛べます。
rabbit|うさぎ|n|This rabbit is very small.|このうさぎはとても小さいです。
mouse|ねずみ|n|The mouse is in the box.|そのねずみは箱の中にいます。
horse|馬|n|I can ride a horse.|わたしは馬に乗れます。
cow|牛|n|Cows eat grass.|牛は草を食べます。
pig|ぶた|n|The pig is pink.|そのぶたはピンク色です。
sheep|ひつじ|n|I see three sheep.|ひつじが3びき見えます。
monkey|さる|n|Monkeys like bananas.|さるはバナナが好きです。
bear|くま|n|That bear is very big.|あのくまはとても大きいです。
lion|ライオン|n|The lion is strong.|そのライオンは強いです。
tiger|トラ|n|Tigers can swim.|トラは泳げます。
elephant|ぞう|n|An elephant is a big animal.|ぞうは大きな動物です。
giraffe|キリン|n|Giraffes are very tall.|キリンはとても背が高いです。
panda|パンダ|n|Pandas are black and white.|パンダは黒と白です。
fox|きつね|n|The fox is behind the tree.|そのきつねは木のうしろにいます。
frog|かえる|n|Frogs can jump.|かえるはとべます。
snake|へび|n|This snake is long.|このへびは長いです。
turtle|かめ|n|Turtles walk slowly.|かめはゆっくり歩きます。
penguin|ペンギン|n|Penguins can't fly.|ペンギンは飛べません。
dolphin|イルカ|n|Dolphins can jump high.|イルカは高くとべます。
whale|くじら|n|I saw a big whale.|わたしは大きなくじらを見ました。
shark|サメ|n|Sharks live in the sea.|サメは海にすんでいます。
duck|あひる|n|Ducks can swim well.|あひるはじょうずに泳げます。
animal|動物|n|What animal do you like?|あなたはどんな動物が好きですか。
father|父|n|My father is a cook.|父は料理人です。
mother|母|n|My mother can play the piano.|母はピアノをひけます。
brother|兄；弟|n|This is my brother, Tom.|こちらは兄のトムです。
sister|姉；妹|n|My sister likes books.|姉は本が好きです。
grandfather|祖父|n|My grandfather is kind.|祖父はやさしいです。
grandmother|祖母|n|I visited my grandmother.|わたしは祖母をたずねました。
family|家族|n|This is my family.|こちらはわたしの家族です。
friend|友だち|n|Yuki is my friend.|ユキはわたしの友だちです。
boy|男の子|n|That boy is Ken.|あの男の子はケンです。
girl|女の子|n|Who is that girl?|あの女の子はだれですか。
man|男の人|n|That tall man is my teacher.|あの背の高い男の人はわたしの先生です。
woman|女の人|n|The woman is a doctor.|その女の人は医者です。
baby|赤ちゃん|n|The baby is cute.|その赤ちゃんはかわいいです。
teacher|先生|n|Our teacher is funny.|わたしたちの先生はおもしろいです。
student|生徒|n|I'm a student at this school.|わたしはこの学校の生徒です。
head|頭|n|Touch your head.|頭をさわって。
face|顔|n|Wash your face.|顔を洗いなさい。
eye|目|n|Close your eyes.|目をとじて。
ear|耳|n|Rabbits have long ears.|うさぎの耳は長いです。
nose|鼻|n|My dog has a black nose.|わたしの犬の鼻は黒いです。
mouth|口|n|Open your mouth, please.|口を開けてください。
hand|手|n|Wash your hands.|手を洗いなさい。
arm|うで|n|He has strong arms.|彼のうでは強いです。
leg|あし（ももから下）|n|Giraffes have long legs.|キリンのあしは長いです。
foot|あし（足首から下）|n|This is my left foot.|これはわたしの左足です。
big|大きい|adj|I have a big dog.|わたしは大きな犬を飼っています。
small|小さい|adj|This cap is small.|このぼうしは小さいです。
`;
