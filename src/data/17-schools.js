/* 近くの高校（服部天神駅から直線7km圏・全日制）。調査係が公式サイト・大阪府教育庁などから集め、確認係が出典と照合したもの。
   わからない項目は null（画面では「未確認」）。偏差値は民間サイトの目安。scratchpad の gen.py で作る（直すときは、出典を確かめてからデータを直す） */
const SCHOOLS=[
{
"name": "大商学園高等学校",
"short": "大商学園",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府豊中市利倉東1丁目2-1",
"km": 0.9,
"gender": "共学",
"url": "https://www.daisho.ac.jp/"
},
{
"name": "履正社高等学校",
"short": "履正社",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府豊中市長興寺南4丁目3-19",
"km": 1.4,
"gender": "共学",
"url": "https://riseisha.ed.jp/"
},
{
"name": "大阪府立桜塚高等学校",
"short": "桜塚",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府豊中市中桜塚4丁目1-1",
"km": 2.2,
"gender": "共学",
"url": "https://sakurazuka.ed.jp/"
},
{
"name": "梅花高等学校",
"short": "梅花",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府豊中市上野西1丁目5-30",
"km": 3.1,
"gender": "女子",
"url": "https://www.baika-jh.ed.jp/"
},
{
"name": "関西大学第一高等学校",
"short": "関西大学第一",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府吹田市山手町3丁目3-24",
"km": 3.3,
"gender": "共学",
"url": "https://www.kansai-u.ac.jp/dai-ichi/high/"
},
{
"name": "大阪府立豊中高等学校",
"short": "豊中",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府豊中市上野西2丁目5-12",
"km": 3.6,
"gender": "共学",
"url": "https://www2.osaka-c.ed.jp/toyonaka/"
},
{
"name": "大阪府立東淀川高等学校",
"short": "東淀川",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市淀川区宮原4-4-5",
"km": 3.7,
"gender": "共学",
"url": "https://www.osaka-c.ed.jp/higashiyodogawa/"
},
{
"name": "百合学院高等学校",
"short": "百合学院",
"kind": "私立",
"pref": "兵庫",
"addr": "兵庫県尼崎市若王寺2-18-2",
"km": 3.7,
"gender": "女子",
"url": "https://yuri-gakuin.ac.jp/"
},
{
"name": "大阪府立東淀工業高等学校",
"short": "東淀工業",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市淀川区加島1-52-81",
"km": 4.3,
"gender": "共学",
"url": "https://www3.osaka-c.ed.jp/higashiyodo-t"
},
{
"name": "大阪府立刀根山高等学校",
"short": "刀根山",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府豊中市刀根山6丁目9-1",
"km": 4.4,
"gender": "共学",
"url": "https://toneyama.ed.jp/"
},
{
"name": "英真学園高等学校",
"short": "英真学園",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市淀川区十三東5丁目4-38",
"km": 4.5,
"gender": "共学",
"url": "https://eishingakuen.ac.jp/"
},
{
"name": "大阪府立千里青雲高等学校",
"short": "千里青雲",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府豊中市新千里南町1丁目5-1",
"km": 4.8,
"gender": "共学",
"url": "https://www.osaka-c.ed.jp/senriseiun/"
},
{
"name": "大阪府立柴島高等学校",
"short": "柴島",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市東淀川区柴島1-7-106",
"km": 4.9,
"gender": "共学",
"url": "https://www.osaka-c.ed.jp/kunijima/"
},
{
"name": "大阪府立吹田高等学校",
"short": "吹田",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府吹田市原町4丁目24-14",
"km": 5.0,
"gender": "共学",
"url": "https://www.osaka-c.ed.jp/suita/"
},
{
"name": "関西大学北陽高等学校",
"short": "関西大学北陽",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市東淀川区上新庄1丁目3-26",
"km": 5.3,
"gender": "共学",
"url": "https://www.kansai-u.ac.jp/hokuyo/"
},
{
"name": "大阪府立北野高等学校",
"short": "北野",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市淀川区新北野2丁目5-13",
"km": 5.4,
"gender": "共学",
"url": "https://www2.osaka-c.ed.jp/kitano"
},
{
"name": "大阪府立千里高等学校",
"short": "千里",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府吹田市高野台2-17-1",
"km": 5.5,
"gender": "共学",
"url": "https://osaka-senri-hs.net/"
},
{
"name": "大阪高等学校",
"short": "大阪",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市東淀川区相川2丁目18-51",
"km": 5.5,
"gender": "共学",
"url": null
},
{
"name": "箕面自由学園高等学校",
"short": "箕面自由学園",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府豊中市宮山町4丁目21-1",
"km": 5.6,
"gender": "共学",
"url": null
},
{
"name": "大阪成蹊女子高等学校",
"short": "大阪成蹊女子",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市東淀川区相川3丁目10-62",
"km": 5.7,
"gender": "女子",
"url": "https://high.osaka-seikei.jp/"
},
{
"name": "園田学園高等学校",
"short": "園田学園",
"kind": "私立",
"pref": "兵庫",
"addr": "兵庫県尼崎市南塚口町1-24-16",
"km": 5.7,
"gender": "共学",
"url": "https://www.sonodagakuen.ed.jp/"
},
{
"name": "大阪府立桜宮高等学校",
"short": "桜宮",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市都島区毛馬町5-22-28",
"km": 5.9,
"gender": "共学",
"url": "https://www3.osaka-c.ed.jp/sakuranomiya"
},
{
"name": "大阪府立豊島高等学校",
"short": "豊島",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府豊中市北緑丘3丁目2-1",
"km": 6.0,
"gender": "共学",
"url": "https://teshima-hs.ed.jp/"
},
{
"name": "大阪府立淀商業高等学校",
"short": "淀商業",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市西淀川区野里3-3-15",
"km": 6.1,
"gender": "共学",
"url": "https://www3.osaka-c.ed.jp/yodo-b"
},
{
"name": "大阪府立淀川清流高等学校",
"short": "淀川清流",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府大阪市東淀川区豊里2丁目11-35",
"km": 6.2,
"gender": "共学",
"url": "https://www.osaka-c.ed.jp/yodogawaseiryu/"
},
{
"name": "宣真高等学校",
"short": "宣真",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府池田市荘園2丁目3-12",
"km": 6.2,
"gender": "女子",
"url": "https://senshin-gakuen.jp/"
},
{
"name": "大阪学院大学高等学校",
"short": "大阪学院大学",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府吹田市岸部南2丁目6-1",
"km": 6.2,
"gender": "共学",
"url": null
},
{
"name": "大阪府立園芸高等学校",
"short": "園芸",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府池田市八王寺2-5-1",
"km": 6.4,
"gender": "共学",
"url": "https://osaka-engei.ed.jp/"
},
{
"name": "好文学園女子高等学校",
"short": "好文学園女子",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市西淀川区千舟3丁目8-22",
"km": 6.4,
"gender": "女子",
"url": null
},
{
"name": "大阪府立箕面高等学校",
"short": "箕面",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府箕面市牧落4丁目8-66",
"km": 6.5,
"gender": "共学",
"url": "https://minoh-high-school.com/"
},
{
"name": "大阪府立山田高等学校",
"short": "山田",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府吹田市山田東3丁目28-1",
"km": 6.6,
"gender": "共学",
"url": "https://www2.osaka-c.ed.jp/yamada"
},
{
"name": "大阪府立池田高等学校",
"short": "池田",
"kind": "府立",
"pref": "大阪",
"addr": "大阪府池田市旭丘2丁目2-1",
"km": 6.8,
"gender": "共学",
"url": "https://ikeda-h.ed.jp/"
},
{
"name": "大阪薫英女学院高等学校",
"short": "大阪薫英女学院",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府摂津市正雀1丁目4-1",
"km": 6.9,
"gender": "女子",
"url": null
},
{
"name": "金蘭会高等学校",
"short": "金蘭会",
"kind": "私立",
"pref": "大阪",
"addr": "大阪府大阪市北区大淀南3丁目3-7",
"km": 7.0,
"gender": "女子",
"url": "https://www.kinran.ed.jp/"
}
];
const HS_HYOGO_PUB=[{"name": "尼崎市立尼崎双星高等学校", "km": 3.8}, {"name": "兵庫県立尼崎稲園高等学校", "km": 4.9}, {"name": "兵庫県立尼崎工業高等学校", "km": 5.5}, {"name": "兵庫県立尼崎小田高等学校", "km": 5.7}, {"name": "兵庫県立尼崎北高等学校", "km": 6.2}, {"name": "伊丹市立高等学校", "km": 6.2}, {"name": "兵庫県立尼崎高等学校", "km": 6.3}, {"name": "尼崎市立尼崎工業高等学校", "km": 6.6}, {"name": "尼崎市立尼崎高等学校", "km": 6.8}];
