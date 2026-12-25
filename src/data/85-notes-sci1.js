/* 理科（物理・化学）のくわしい解説カード */
NOTES.push({
 "id": "s-lo-sum",
 "s": "理",
 "u": "光と音",
 "t": "光と音のまとめ",
 "for": [
  "SQ|物理/光と音"
 ],
 "kw": [],
 "point": "光は反射・屈折し、凸レンズで集まる。音は物体の振動が空気などを伝わる波。",
 "fig": [
  {
   "k": "table",
   "head": [
    "現象",
    "何が起こる",
    "身近な例"
   ],
   "rows": [
    [
     "反射",
     "はね返る",
     "鏡・水面"
    ],
    [
     "屈折",
     "曲がる",
     "水中のストローが折れて見える"
    ],
    [
     "全反射",
     "すべてはね返る",
     "光ファイバー"
    ],
    [
     "凸レンズ",
     "光が集まる",
     "虫めがね・カメラ"
    ]
   ],
   "cap": "光のおもな現象"
  },
  {
   "k": "vs",
   "a": [
    "光",
    [
     "真空中も進む",
     "速さは約30万km/s",
     "1秒で地球を約7周半する速さ"
    ]
   ],
   "b": [
    "音",
    [
     "空気などが必要",
     "速さは約340m/s",
     "物体の振動が伝わる波"
    ]
   ],
   "cap": "光と音のちがい"
  }
 ],
 "body": [
  "光は、鏡ではね返り（**反射**）、水やガラスに入るときに曲がる（**屈折**）。凸レンズは、この屈折で光を1点に集めるよ。",
  "音は、物体の**振動**が空気を伝わって耳にとどく。だから、音は真空中では伝わらない。光は真空中も進める。"
 ],
 "miss": "光の速さ（約30万km/s）と音の速さ（約340m/s）をまちがえやすい。光のほうが、ケタちがいに速い。",
 "more": "いなずまが光ってから音がとどくまで時間がかかるのは、光が音よりずっと速いから。数えた秒数×340（m）で、いなずままでのおよその距離がわかるよ。",
 "link": [
  "s-lo-refl",
  "s-lo-lens",
  "s-lo-sound"
 ]
});
NOTES.push({
 "id": "s-lo-refl",
 "s": "理",
 "u": "光と音",
 "t": "光の反射と入射角",
 "for": [
  "SQ|物理/光と音"
 ],
 "kw": [
  "反射",
  "入射角",
  "反射角",
  "乱反射",
  "鏡"
 ],
 "point": "鏡ではね返る光は、入射角＝反射角になる。角は鏡の面ではなく、垂線から測る。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 196\"><rect x=\"40\" y=\"150\" width=\"260\" height=\"10\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".5\"/><line x1=\"52\" y1=\"160\" x2=\"45\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"71.1\" y1=\"160\" x2=\"64.1\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"90.2\" y1=\"160\" x2=\"83.2\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"109.2\" y1=\"160\" x2=\"102.2\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"128.3\" y1=\"160\" x2=\"121.3\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"147.4\" y1=\"160\" x2=\"140.4\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"166.5\" y1=\"160\" x2=\"159.5\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"185.5\" y1=\"160\" x2=\"178.5\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"204.6\" y1=\"160\" x2=\"197.6\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"223.7\" y1=\"160\" x2=\"216.7\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"242.8\" y1=\"160\" x2=\"235.8\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"261.8\" y1=\"160\" x2=\"254.8\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"280.9\" y1=\"160\" x2=\"273.9\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"300\" y1=\"160\" x2=\"293\" y2=\"170\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"36\" x2=\"170\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><text x=\"170\" y=\"28\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">垂線（法線）</text><line x1=\"86.1\" y1=\"50\" x2=\"161\" y2=\"139.3\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"168.1,147.7 155.8,142.4 165,134.7\" fill=\"var(--orange)\"/><line x1=\"170\" y1=\"150\" x2=\"246.8\" y2=\"58.4\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"253.9,50 250.8,63 241.6,55.3\" fill=\"var(--pink)\"/><path d=\"M170 110 A40 40 0 0 0 144.3 119.4\" fill=\"none\" stroke=\"var(--orange)\" stroke-width=\"2\"/><path d=\"M170 110 A40 40 0 0 1 195.7 119.4\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"2\"/><text x=\"146\" y=\"90\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">入射角</text><text x=\"194\" y=\"90\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">反射角</text><text x=\"90.1\" y=\"40\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">入射光</text><text x=\"249.9\" y=\"40\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">反射光</text><text x=\"170\" y=\"188\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">鏡</text></svg>",
   "cap": "入射角＝反射角（どちらも垂線から測る）"
  },
  {
   "k": "table",
   "head": [
    "",
    "反射のしかた",
    "見え方"
   ],
   "rows": [
    [
     "鏡・水面",
     "決まった向きに反射",
     "像がうつる"
    ],
    [
     "紙・布・壁",
     "いろいろな向きに反射（乱反射）",
     "どこからでも見える"
    ]
   ],
   "cap": "ふつうの反射と乱反射"
  }
 ],
 "body": [
  "光は鏡にぶつかると、**入射角＝反射角**になるようにはね返る。入射角・反射角は、面に立てた垂線（法線）から測る。",
  "紙の表面は、細かく見るとでこぼこ。光がいろいろな向きにはね返る（**乱反射**）から、どの方向からも物が見える。1本1本の光は、反射の法則どおりだよ。",
  "鏡にうつる像は、鏡の面をはさんで、物体と対称の位置に見える。"
 ],
 "miss": "角を鏡の面から測ってしまう間違いが多い。かならず「垂線との角」。入射角が40°なら、反射角も40°（面との角は50°）。",
 "more": "ざらざらした紙に光が乱反射するから、教室のどこからでもノートが読める。つるつるの鏡は、決まった向きにしか光を返さないから、像がうつるんだ。",
 "link": [
  "s-lo-refr",
  "s-lo-sum"
 ]
});
NOTES.push({
 "id": "s-lo-refr",
 "s": "理",
 "u": "光と音",
 "t": "光の屈折と全反射",
 "for": [
  "SQ|物理/光と音"
 ],
 "kw": [
  "屈折",
  "全反射",
  "屈折角",
  "ガラス",
  "光ファイバー",
  "境界面"
 ],
 "point": "空気から水・ガラスへ入ると、光は垂線に近づくように曲がる。逆向きなら垂線から遠ざかる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 226\"><rect x=\"10\" y=\"115\" width=\"320\" height=\"100\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".28\"/><line x1=\"10\" y1=\"115\" x2=\"330\" y2=\"115\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"170\" y1=\"18\" x2=\"170\" y2=\"212\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"56.8\" y1=\"20\" x2=\"161.6\" y2=\"107.9\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"170,115 157,111.9 164.7,102.7\" fill=\"var(--orange)\"/><line x1=\"170\" y1=\"115\" x2=\"219.3\" y2=\"200.5\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"224.8,210 213.7,202.6 224,196.6\" fill=\"var(--pink)\"/><path d=\"M170 80 A35 35 0 0 0 143.2 92.5\" fill=\"none\" stroke=\"var(--orange)\" stroke-width=\"2\"/><path d=\"M170 150 A35 35 0 0 0 187.5 145.3\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"2\"/><text x=\"147\" y=\"73\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">入射角</text><text x=\"200\" y=\"152\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">屈折角</text><text x=\"14\" y=\"104\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">空気</text><text x=\"14\" y=\"134\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">水・ガラス</text><text x=\"178\" y=\"30\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">垂線</text></svg>",
   "cap": "空気→水・ガラス：屈折角＜入射角（垂線に近づく）"
  },
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 196\"><rect x=\"10\" y=\"105\" width=\"150\" height=\"70\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".28\"/><rect x=\"180\" y=\"105\" width=\"150\" height=\"70\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".28\"/><line x1=\"10\" y1=\"105\" x2=\"160\" y2=\"105\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"85\" y1=\"38\" x2=\"85\" y2=\"172\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"61.9\" y1=\"145\" x2=\"80\" y2=\"113.7\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"85,105 84.3,117.3 74.7,111.8\" fill=\"var(--orange)\"/><line x1=\"85\" y1=\"105\" x2=\"133.6\" y2=\"50.5\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"140.2,43 137,54.9 128.8,47.6\" fill=\"var(--pink)\"/><line x1=\"180\" y1=\"105\" x2=\"330\" y2=\"105\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"255\" y1=\"38\" x2=\"255\" y2=\"172\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"185.7\" y1=\"145\" x2=\"246.3\" y2=\"110\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"255,105 248.2,115.3 242.7,105.7\" fill=\"var(--orange)\"/><line x1=\"255\" y1=\"105\" x2=\"315.6\" y2=\"140\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"324.3,145 312,144.3 317.5,134.7\" fill=\"var(--pink)\"/><text x=\"85\" y=\"22\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">入射角が小さい</text><text x=\"255\" y=\"22\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">入射角が大きい</text><text x=\"16\" y=\"98\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">空気</text><text x=\"16\" y=\"166\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">水</text><text x=\"186\" y=\"98\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">空気</text><text x=\"186\" y=\"166\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">水</text><text x=\"255\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">すべてはね返る（全反射）</text><text x=\"85\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">空気中へ出る</text></svg>",
   "cap": "水・ガラス→空気：入射角が大きいと全反射が起こる"
  }
 ],
 "body": [
  "光は、物質によって進む速さがちがう。空気から水やガラスに入ると遅くなり、境界面で曲がる（**屈折**）。このとき入射角＞屈折角になる。",
  "水やガラスから空気へ出るときは逆で、屈折角が入射角より大きくなる。だから入射角を大きくしていくと、屈折した光は境界面にどんどん近づき、ついに空気中へ出られず、すべてはね返る。これが**全反射**。"
 ],
 "miss": "どちらが大きいか迷うときは、垂線との角で考える。空気→水は屈折角が小さい、水→空気は屈折角が大きい。",
 "more": "光ファイバーは、細いガラスの中で全反射をくり返して光を運ぶ。水に入れたストローが折れて見えるのも、屈折のせいだよ。",
 "link": [
  "s-lo-refl",
  "s-lo-lens"
 ]
});
NOTES.push({
 "id": "s-lo-lens",
 "s": "理",
 "u": "光と音",
 "t": "凸レンズと像のでき方",
 "for": [
  "SQ|物理/光と音"
 ],
 "kw": [
  "凸レンズ",
  "焦点",
  "実像",
  "虚像",
  "スクリーン",
  "焦点距離",
  "拡大",
  "縮小"
 ],
 "point": "焦点の外に物体があると実像、内側だと虚像。作図は「平行→焦点」「中心」「焦点→平行」の3本。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 216\"><line x1=\"10\" y1=\"115\" x2=\"330\" y2=\"115\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><path d=\"M170 55 Q192 115 170 175 Q148 115 170 55 Z\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".9\"/><circle cx=\"110\" cy=\"115\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"230\" cy=\"115\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"115\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"290\" cy=\"115\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"30\" y1=\"75\" x2=\"170\" y2=\"75\" stroke=\"var(--pink)\" stroke-width=\"2.5\"/><line x1=\"170\" y1=\"75\" x2=\"275\" y2=\"145\" stroke=\"var(--pink)\" stroke-width=\"2.5\"/><line x1=\"30\" y1=\"75\" x2=\"275\" y2=\"145\" stroke=\"var(--orange)\" stroke-width=\"2.5\"/><line x1=\"30\" y1=\"75\" x2=\"170\" y2=\"145\" stroke=\"var(--purple)\" stroke-width=\"2.5\"/><line x1=\"170\" y1=\"145\" x2=\"275\" y2=\"145\" stroke=\"var(--purple)\" stroke-width=\"2.5\"/><polygon points=\"105,75 95,79.5 95,70.5\" fill=\"var(--pink)\"/><polygon points=\"204.2,97.8 193.3,96 198.3,88.5\" fill=\"var(--pink)\"/><polygon points=\"129.8,103.5 119,105.1 121.4,96.4\" fill=\"var(--orange)\"/><polygon points=\"79.5,99.7 68.5,99.3 72.5,91.2\" fill=\"var(--purple)\"/><polygon points=\"220,145 210,149.5 210,140.5\" fill=\"var(--purple)\"/><line x1=\"30\" y1=\"115\" x2=\"30\" y2=\"86\" stroke=\"var(--ink)\" stroke-width=\"4\"/><polygon points=\"30,77 35,87 25,87\" fill=\"var(--ink)\"/><line x1=\"275\" y1=\"115\" x2=\"275\" y2=\"134\" stroke=\"var(--ink)\" stroke-width=\"4\"/><polygon points=\"275,143 270,133 280,133\" fill=\"var(--ink)\"/><text x=\"30\" y=\"65\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">物体</text><text x=\"275\" y=\"163\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">像</text><text x=\"104\" y=\"133\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">F</text><text x=\"241\" y=\"107\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">F</text><text x=\"50\" y=\"134\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2F</text><text x=\"294\" y=\"107\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2F</text><text x=\"170\" y=\"200\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">凸レンズ</text></svg>",
   "cap": "Fは焦点、2Fは焦点距離の2倍の位置。2Fより遠い物体 → 小さく逆向きの実像"
  },
  {
   "k": "table",
   "head": [
    "物体の位置",
    "像",
    "向き・大きさ"
   ],
   "rows": [
    [
     "2Fより遠い",
     "実像",
     "逆向き・小さい"
    ],
    [
     "2Fの位置",
     "実像",
     "逆向き・同じ"
    ],
    [
     "Fと2Fの間",
     "実像",
     "逆向き・大きい"
    ],
    [
     "Fの位置",
     "できない",
     "―"
    ],
    [
     "Fの内側",
     "虚像",
     "同じ向き・大きい"
    ]
   ],
   "cap": "Fは焦点。物体の位置で像が決まる"
  }
 ],
 "body": [
  "軸に平行な光は焦点に集まる。レンズの中心を通る光はまっすぐ進む。焦点を通る光は軸に平行に出る。この**3本の光**が交わる点に、像ができる。",
  "**実像**は光が本当に集まるので、スクリーンに映り、上下左右が逆になる。**虚像**は光が集まらず、レンズごしにのぞいたときだけ見える。",
  "焦点の外側では、物体を焦点に近づけるほど、実像は**大きく**なり、レンズから遠い所にできる。レンズの半分を紙でかくしても、残りの半分を通った光が集まるので、像は欠けずに全体が**暗く**なる。"
 ],
 "miss": "焦点距離の2倍の位置に物体を置くと、像も2倍の位置にできて、同じ大きさ。2倍より遠い→縮小、2倍と焦点の間→拡大、と順に覚えよう。",
 "more": "カメラは「2倍より遠い→縮んだ実像」、プロジェクターは「2倍と焦点の間→大きな実像」、虫めがねは「焦点の内側→大きな虚像」を使っているよ。",
 "link": [
  "s-lo-refr",
  "s-lo-sum"
 ]
});
NOTES.push({
 "id": "s-lo-sound",
 "s": "理",
 "u": "光と音",
 "t": "音の大きさ・高さ・速さ",
 "for": [
  "SQ|物理/光と音"
 ],
 "kw": [
  "音",
  "振動",
  "振幅",
  "弦",
  "超音波",
  "340",
  "Hz",
  "いなずま",
  "聞こえ"
 ],
 "point": "音の大きさは振幅、高さは振動数で決まる。音は空気中を約340m/sで伝わる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 230\"><text x=\"85\" y=\"20\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">大きい音</text><text x=\"255\" y=\"20\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">小さい音</text><line x1=\"10\" y1=\"58\" x2=\"160\" y2=\"58\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"58\" x2=\"330\" y2=\"58\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><polyline points=\"10,58 12,51.8 14,46 16,40.9 18,36.9 20,34.2 22,33 24,33.4 26,35.4 28,38.7 30,43.3 32,48.8 34,54.9 36,61.1 38,67.2 40,72.7 42,77.3 44,80.6 46,82.6 48,83 50,81.8 52,79.1 54,75.1 56,70 58,64.2 60,58 62,51.8 64,46 66,40.9 68,36.9 70,34.2 72,33 74,33.4 76,35.4 78,38.7 80,43.3 82,48.8 84,54.9 86,61.1 88,67.2 90,72.7 92,77.3 94,80.6 96,82.6 98,83 100,81.8 102,79.1 104,75.1 106,70 108,64.2 110,58 112,51.8 114,46 116,40.9 118,36.9 120,34.2 122,33 124,33.4 126,35.4 128,38.7 130,43.3 132,48.8 134,54.9 136,61.1 138,67.2 140,72.7 142,77.3 144,80.6 146,82.6 148,83 150,81.8 152,79.1 154,75.1 156,70 158,64.2 160,58\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polyline points=\"180,58 182,55.5 184,53.2 186,51.2 188,49.6 190,48.5 192,48 194,48.2 196,49 198,50.3 200,52.1 202,54.3 204,56.7 206,59.3 208,61.7 210,63.9 212,65.7 214,67 216,67.8 218,68 220,67.5 222,66.4 224,64.8 226,62.8 228,60.5 230,58 232,55.5 234,53.2 236,51.2 238,49.6 240,48.5 242,48 244,48.2 246,49 248,50.3 250,52.1 252,54.3 254,56.7 256,59.3 258,61.7 260,63.9 262,65.7 264,67 266,67.8 268,68 270,67.5 272,66.4 274,64.8 276,62.8 278,60.5 280,58 282,55.5 284,53.2 286,51.2 288,49.6 290,48.5 292,48 294,48.2 296,49 298,50.3 300,52.1 302,54.3 304,56.7 306,59.3 308,61.7 310,63.9 312,65.7 314,67 316,67.8 318,68 320,67.5 322,66.4 324,64.8 326,62.8 328,60.5 330,58\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3\"/><text x=\"85\" y=\"100\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">振幅が大きい</text><text x=\"255\" y=\"100\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">振幅が小さい</text><text x=\"85\" y=\"135\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">高い音</text><text x=\"255\" y=\"135\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">低い音</text><line x1=\"10\" y1=\"173\" x2=\"160\" y2=\"173\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"180\" y1=\"173\" x2=\"330\" y2=\"173\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><polyline points=\"10,173 12,164.3 14,157.8 16,155 18,156.7 20,162.4 22,170.7 24,179.6 26,186.9 28,190.7 30,190.1 32,185.3 34,177.5 36,168.5 38,160.7 40,155.9 42,155.3 44,159.1 46,166.4 48,175.3 50,183.6 52,189.3 54,191 56,188.2 58,181.7 60,173 62,164.3 64,157.8 66,155 68,156.7 70,162.4 72,170.7 74,179.6 76,186.9 78,190.7 80,190.1 82,185.3 84,177.5 86,168.5 88,160.7 90,155.9 92,155.3 94,159.1 96,166.4 98,175.3 100,183.6 102,189.3 104,191 106,188.2 108,181.7 110,173 112,164.3 114,157.8 116,155 118,156.7 120,162.4 122,170.7 124,179.6 126,186.9 128,190.7 130,190.1 132,185.3 134,177.5 136,168.5 138,160.7 140,155.9 142,155.3 144,159.1 146,166.4 148,175.3 150,183.6 152,189.3 154,191 156,188.2 158,181.7 160,173\" fill=\"none\" stroke=\"var(--cyan)\" stroke-width=\"3\"/><polyline points=\"180,173 182,170 184,167.1 186,164.3 188,161.8 190,159.6 192,157.8 194,156.4 196,155.5 198,155 200,155.1 202,155.7 204,156.7 206,158.2 208,160.1 210,162.4 212,165 214,167.8 216,170.7 218,173.8 220,176.7 222,179.6 224,182.3 226,184.8 228,186.9 230,188.6 232,189.9 234,190.7 236,191 238,190.8 240,190.1 242,189 244,187.3 246,185.3 248,183 250,180.3 252,177.5 254,174.5 256,171.5 258,168.5 260,165.7 262,163 264,160.7 266,158.7 268,157 270,155.9 272,155.2 274,155 276,155.3 278,156.1 280,157.4 282,159.1 284,161.2 286,163.7 288,166.4 290,169.3 292,172.2 294,175.3 296,178.2 298,181 300,183.6 302,185.9 304,187.8 306,189.3 308,190.3 310,190.9 312,191 314,190.5 316,189.6 318,188.2 320,186.4 322,184.2 324,181.7 326,178.9 328,176 330,173\" fill=\"none\" stroke=\"var(--cyan)\" stroke-width=\"3\"/><text x=\"85\" y=\"215\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">振動数が大きい</text><text x=\"255\" y=\"215\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">振動数が小さい</text></svg>",
   "cap": "上：振幅（波の高さ）が大きいほど大きい音／下：振動数が大きいほど高い音"
  },
  {
   "k": "table",
   "head": [
    "",
    "音",
    "光"
   ],
   "rows": [
    [
     "速さ",
     "約340m/s（空気中）",
     "約30万km/s（真空中）"
    ],
    [
     "真空中",
     "伝わらない",
     "伝わる"
    ]
   ],
   "cap": "音と光の速さ"
  }
 ],
 "body": [
  "音は、物体の**振動**が空気を次々と伝わる波。振幅が大きいほど大きい音、振動数（1秒間の振動の回数）が多いほど高い音になる。",
  "弦は、短く・細く・強く張るほど振動数が大きくなり、高い音が出る。太い弦は低い音。",
  "いなずまの光が見えてから音が聞こえるまで3秒なら、340×3＝1020m 先で光ったことになるよ。"
 ],
 "miss": "「大きい音＝高い音」ではない。弦を強くはじくと振幅が大きくなって大きい音になるけど、高さは変わらない。",
 "more": "人が聞こえるのは、およそ20Hzから20000Hzまで。それより高い音（超音波）は、コウモリや魚群探知機、医療の検査に使われているよ。",
 "link": [
  "s-lo-sum"
 ]
});
NOTES.push({
 "id": "s-fo-sum",
 "s": "理",
 "u": "力",
 "t": "力のまとめ",
 "for": [
  "SQ|物理/力"
 ],
 "kw": [
  "作用点",
  "摩擦力",
  "弾性力",
  "N（ニュートン）",
  "質量100g",
  "質量1kg"
 ],
 "point": "力には、大きさ・向き・作用点がある。重力・摩擦力・弾性力・浮力・圧力が、よく出る。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 140\"><rect x=\"30\" y=\"45\" width=\"60\" height=\"60\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><text x=\"60\" y=\"80\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--on)\">物体</text><line x1=\"90\" y1=\"75\" x2=\"238\" y2=\"75\" stroke=\"var(--pink)\" stroke-width=\"5\"/><polygon points=\"250,75 236,82 236,68\" fill=\"var(--pink)\"/><circle cx=\"90\" cy=\"75\" r=\"4.5\" fill=\"var(--ink)\"/><text x=\"98\" y=\"60\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">作用点＝矢印の始まり</text><polyline points=\"90,92 90,99 250,99 250,92\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"117\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">大きさ＝矢印の長さ</text><text x=\"258\" y=\"72\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">力の向き＝</text><text x=\"258\" y=\"89\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">矢印の向き</text></svg>",
   "cap": "力の3要素（大きさ・向き・作用点）"
  },
  {
   "k": "table",
   "head": [
    "力",
    "向き",
    "例"
   ],
   "rows": [
    [
     "重力",
     "地球の中心へ（下向き）",
     "物が落ちる"
    ],
    [
     "垂直抗力",
     "面から垂直に",
     "机が本を支える"
    ],
    [
     "摩擦力",
     "動きをさまたげる向き",
     "ブレーキ"
    ],
    [
     "弾性力",
     "もとにもどる向き",
     "ばね・ゴム"
    ],
    [
     "浮力",
     "上向き",
     "水に浮く"
    ]
   ],
   "cap": "おもな力"
  }
 ],
 "body": [
  "力は、物体の形を変えたり、動きを変えたり、支えたりする。矢印で表すと、**長さ＝大きさ**、**向き＝力の向き**、**始点＝作用点**。",
  "力の単位は**N**（ニュートン）。100gの物体にはたらく重力が、約1N。だから、10倍の1kg（1000g）なら約10N。"
 ],
 "miss": "「重さ」と「質量」はちがう。重さ（重力の大きさ）は場所で変わり、単位はN。質量は場所で変わらず、g・kgで表す。",
 "more": "月の重力は地球の約6分の1。ばねばかりでは重さが約6分の1になるけど、物質の量（質量）は変わらないよ。",
 "link": [
  "s-fo-arrow",
  "s-fo-comp",
  "s-fo-hooke"
 ]
});
NOTES.push({
 "id": "s-fo-arrow",
 "s": "理",
 "u": "力",
 "t": "力のつり合いと矢印",
 "for": [
  "SQ|物理/力"
 ],
 "kw": [
  "垂直抗力",
  "つり合",
  "重力",
  "質量",
  "重さ",
  "月"
 ],
 "point": "つり合う2力は、同じ物体にはたらき、一直線上で、向きが反対で、大きさが等しい。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 214\"><rect x=\"120\" y=\"94\" width=\"100\" height=\"56\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><text x=\"140\" y=\"128\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--on)\">本</text><line x1=\"40\" y1=\"150\" x2=\"300\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"52\" y1=\"150\" x2=\"43.6\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"71.1\" y1=\"150\" x2=\"62.7\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"90.2\" y1=\"150\" x2=\"81.8\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"109.2\" y1=\"150\" x2=\"100.8\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"128.3\" y1=\"150\" x2=\"119.9\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"147.4\" y1=\"150\" x2=\"139\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"166.5\" y1=\"150\" x2=\"158.1\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"185.5\" y1=\"150\" x2=\"177.1\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"204.6\" y1=\"150\" x2=\"196.2\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"223.7\" y1=\"150\" x2=\"215.3\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"242.8\" y1=\"150\" x2=\"234.4\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"261.8\" y1=\"150\" x2=\"253.4\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"280.9\" y1=\"150\" x2=\"272.5\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"300\" y1=\"150\" x2=\"291.6\" y2=\"162\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"178\" y1=\"150\" x2=\"178\" y2=\"92\" stroke=\"var(--cyan)\" stroke-width=\"4\"/><polygon points=\"178,80 184.5,93 171.5,93\" fill=\"var(--cyan)\"/><line x1=\"164\" y1=\"122\" x2=\"164\" y2=\"180\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"164,192 157.5,179 170.5,179\" fill=\"var(--pink)\"/><circle cx=\"164\" cy=\"122\" r=\"4.5\" fill=\"var(--on)\"/><circle cx=\"178\" cy=\"150\" r=\"4.5\" fill=\"var(--ink)\"/><text x=\"190\" y=\"82\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">垂直抗力（机が押す）</text><text x=\"178\" y=\"194\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">重力（地球が引く）</text></svg>",
   "cap": "●は作用点。2力は同じ長さ（大きさ）でつり合う。見やすいように、左右に少しずらしてかいてある"
  },
  {
   "k": "table",
   "head": [
    "",
    "質量",
    "重さ"
   ],
   "rows": [
    [
     "意味",
     "物そのものの量",
     "地球が引く力の大きさ"
    ],
    [
     "単位",
     "g・kg",
     "N"
    ],
    [
     "月では",
     "変わらない",
     "約6分の1"
    ],
    [
     "はかる道具",
     "上皿てんびん",
     "ばねばかり"
    ]
   ],
   "cap": "質量と重さのちがい"
  }
 ],
 "body": [
  "机の上の本には、下向きの**重力**と、上向きの**垂直抗力**がはたらく。2力は大きさが同じで一直線上だから、つり合って本は静止する。",
  "物体が動くかどうかは、力の合計（合力）で決まる。合力が0Nなら、静止したまま（または等速直線運動）になる。"
 ],
 "miss": "「つり合い」と「作用・反作用」をまぜない。つり合いは1つの物体にはたらく2力、作用・反作用は2つの物体の間の力。",
 "more": "重力は地球の中心に向かう力。地球は丸いので、世界中どこでも、「下向き」は、その場所から見て地球の中心の向きだよ。",
 "link": [
  "s-fo-comp",
  "s-mo-incl"
 ]
});
NOTES.push({
 "id": "s-fo-comp",
 "s": "理",
 "u": "力",
 "t": "力の合成と分解",
 "for": [
  "SQ|物理/力"
 ],
 "kw": [
  "合力",
  "分力",
  "平行四辺形"
 ],
 "point": "2力を2辺とする平行四辺形の対角線が合力。1つの力を2方向に分けたものが分力。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 204\"><line x1=\"170\" y1=\"140\" x2=\"210\" y2=\"60\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"110\" y1=\"90\" x2=\"210\" y2=\"60\" stroke=\"var(--ink)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><line x1=\"70\" y1=\"170\" x2=\"158.5\" y2=\"143.4\" stroke=\"var(--orange)\" stroke-width=\"4\"/><polygon points=\"170,140 159.4,150 155.7,137.5\" fill=\"var(--orange)\"/><line x1=\"70\" y1=\"170\" x2=\"104.6\" y2=\"100.7\" stroke=\"var(--cyan)\" stroke-width=\"4\"/><polygon points=\"110,90 110,104.5 98.4,98.7\" fill=\"var(--cyan)\"/><line x1=\"70\" y1=\"170\" x2=\"199.8\" y2=\"68\" stroke=\"var(--pink)\" stroke-width=\"5\"/><polygon points=\"210,60 203.3,74.2 194.7,63.1\" fill=\"var(--pink)\"/><circle cx=\"70\" cy=\"170\" r=\"4\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"180\" y=\"156\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">力1</text><text x=\"102\" y=\"94\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">力2</text><text x=\"220\" y=\"64\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">合力</text></svg>",
   "cap": "力1と力2を2辺にした平行四辺形の対角線が、合力"
  },
  {
   "k": "table",
   "head": [
    "2力の向き",
    "合力の大きさ",
    "合力の向き"
   ],
   "rows": [
    [
     "同じ向き",
     "和（5N＋3N＝8N）",
     "2力と同じ"
    ],
    [
     "反対向き",
     "差（5N−3N＝2N）",
     "大きい力の向き"
    ],
    [
     "つり合い",
     "0N",
     "―"
    ]
   ],
   "cap": "一直線上の2力"
  }
 ],
 "body": [
  "2つの力を1つにまとめた力が**合力**。2力を2辺にして平行四辺形をかき、始点から出る対角線が合力になる。",
  "逆に、1つの力を2つの力に分けるのが**分解**。分けてできた力を**分力**という。斜面の上の物体にはたらく重力は、斜面に平行な分力と垂直な分力に分けて考えるよ。"
 ],
 "miss": "同じ向きの2力は足し算、反対向きは引き算。それ以外の角度のときは、平行四辺形をかいて求める。",
 "more": "ひもを両手で引いて物をつるすとき、ひもの間の角度が大きいほど、1本のひもにかかる力は大きくなる。ひもはなるべく真上に近い向きで引くと楽なんだ。",
 "link": [
  "s-fo-arrow"
 ]
});
NOTES.push({
 "id": "s-fo-hooke",
 "s": "理",
 "u": "力",
 "t": "ばねののびと力",
 "for": [
  "SQ|物理/力",
  "G|hooke"
 ],
 "kw": [
  "フックの法則",
  "ばね",
  "のび"
 ],
 "point": "ばねののびは、加えた力に比例する（フックの法則）。2倍の力で、のびも2倍。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 238\"><line x1=\"50\" y1=\"190\" x2=\"320\" y2=\"190\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"50\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">0</text><line x1=\"100\" y1=\"190\" x2=\"100\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"100\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">1</text><line x1=\"150\" y1=\"190\" x2=\"150\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"150\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2</text><line x1=\"200\" y1=\"190\" x2=\"200\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"200\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">3</text><line x1=\"250\" y1=\"190\" x2=\"250\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"250\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4</text><line x1=\"300\" y1=\"190\" x2=\"300\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"300\" y=\"210\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">5</text><line x1=\"46\" y1=\"190\" x2=\"50\" y2=\"190\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"194\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">0</text><line x1=\"46\" y1=\"115\" x2=\"50\" y2=\"115\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"119\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">5</text><line x1=\"46\" y1=\"40\" x2=\"50\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"44\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">10</text><line x1=\"50\" y1=\"190\" x2=\"300\" y2=\"40\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><circle cx=\"100\" cy=\"160\" r=\"4\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"150\" cy=\"130\" r=\"4\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"200\" cy=\"100\" r=\"4\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"250\" cy=\"70\" r=\"4\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"40\" r=\"4\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"60\" y=\"24\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">のび（cm）</text><text x=\"320\" y=\"230\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">力（N）</text><line x1=\"150\" y1=\"130\" x2=\"150\" y2=\"190\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"50\" y1=\"130\" x2=\"150\" y2=\"130\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><text x=\"70\" y=\"70\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">力が2倍なら</text><text x=\"70\" y=\"90\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">のびも2倍</text></svg>",
   "cap": "1Nで2cmのびるばね：グラフは原点を通る直線"
  },
  {
   "k": "steps",
   "rows": [
    [
     "のび＝1Nあたりののび×力",
     "比例の式"
    ],
    [
     "2.5×4＝10cm",
     "1Nで2.5cmのびるばねに4N"
    ],
    [
     "ばねの長さ＝もとの長さ＋のび",
     "長さとのびはちがう"
    ]
   ],
   "cap": "のびの求め方"
  }
 ],
 "body": [
  "ばねを引く力を大きくすると、のびも同じ割合で大きくなる。グラフは、原点を通る直線になるよ。",
  "1Nでのびが2.5cmなら、4Nでは 2.5×4＝10cm。「1Nあたりののび」を先に出して、力をかけるのがコツ。"
 ],
 "miss": "比例するのは「のび」で、ばね全体の「長さ」ではない。長さ＝もとの長さ＋のび。のびを先に出してから足そう。",
 "more": "ばねばかりの目盛りが等間隔なのは、フックの法則のおかげ。ただし、引きすぎてもとにもどらなくなると、この法則は成り立たなくなるんだ。",
 "link": [
  "s-fo-arrow",
  "s-fo-buoy"
 ]
});
NOTES.push({
 "id": "s-fo-press",
 "s": "理",
 "u": "力",
 "t": "圧力・水圧・大気圧",
 "for": [
  "SQ|物理/力",
  "G|press"
 ],
 "kw": [
  "圧力",
  "Pa",
  "hPa",
  "気圧",
  "水圧",
  "大気圧",
  "標高",
  "スナック"
 ],
 "point": "圧力＝力÷面積。同じ力でも、面積がせまいほど圧力は大きい。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 214\"><line x1=\"20\" y1=\"150\" x2=\"320\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"30\" y1=\"150\" x2=\"23\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"49.3\" y1=\"150\" x2=\"42.3\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"68.7\" y1=\"150\" x2=\"61.7\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"88\" y1=\"150\" x2=\"81\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"107.3\" y1=\"150\" x2=\"100.3\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"126.7\" y1=\"150\" x2=\"119.7\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"146\" y1=\"150\" x2=\"139\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"165.3\" y1=\"150\" x2=\"158.3\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"184.7\" y1=\"150\" x2=\"177.7\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"204\" y1=\"150\" x2=\"197\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"223.3\" y1=\"150\" x2=\"216.3\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"242.7\" y1=\"150\" x2=\"235.7\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"262\" y1=\"150\" x2=\"255\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"281.3\" y1=\"150\" x2=\"274.3\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"300.7\" y1=\"150\" x2=\"293.7\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"150\" x2=\"313\" y2=\"160\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><rect x=\"30\" y=\"120\" width=\"100\" height=\"30\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><rect x=\"200\" y=\"70\" width=\"30\" height=\"80\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><line x1=\"80\" y1=\"66\" x2=\"80\" y2=\"105\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"80,116 74,104 86,104\" fill=\"var(--pink)\"/><text x=\"96\" y=\"92\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">6N</text><line x1=\"215\" y1=\"18\" x2=\"215\" y2=\"55\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"215,66 209,54 221,54\" fill=\"var(--pink)\"/><text x=\"231\" y=\"44\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">6N</text><text x=\"80\" y=\"176\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">面積 60cm²</text><text x=\"80\" y=\"198\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">圧力 0.1N/cm²</text><text x=\"215\" y=\"176\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">面積 20cm²</text><text x=\"215\" y=\"198\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">圧力 0.3N/cm²</text></svg>",
   "cap": "同じ6Nでも、面積がせまいほど圧力は大きい"
  },
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 196\"><rect x=\"40\" y=\"24\" width=\"130\" height=\"150\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\"/><rect x=\"41\" y=\"50\" width=\"128\" height=\"123\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><line x1=\"41\" y1=\"50\" x2=\"169\" y2=\"50\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><text x=\"105\" y=\"42\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水面</text><circle cx=\"170\" cy=\"80\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"115\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"150\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"172\" y1=\"80\" x2=\"193\" y2=\"80\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"202,80 192,85 192,75\" fill=\"var(--orange)\"/><line x1=\"172\" y1=\"115\" x2=\"222\" y2=\"115\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"232,115 221,120.5 221,109.5\" fill=\"var(--orange)\"/><line x1=\"172\" y1=\"150\" x2=\"251\" y2=\"150\" stroke=\"var(--orange)\" stroke-width=\"3\"/><polygon points=\"262,150 250,156 250,144\" fill=\"var(--orange)\"/><text x=\"210\" y=\"74\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">小さい</text><text x=\"240\" y=\"109\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">中くらい</text><text x=\"270\" y=\"144\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">大きい</text></svg>",
   "cap": "水圧は深いほど大きい（矢印の長さ＝水圧の大きさ）"
  }
 ],
 "body": [
  "**圧力（Pa）＝力（N）÷面積（m²）**。1m²に1Nの力で1Pa。質量で出たら、先に力に直す（100gで1N、15kgなら150N）。",
  "水の重さによる**水圧**は、深いほど大きく、あらゆる向きからはたらく。空気の重さによる**大気圧**は、高い所ほど小さい。",
  "1気圧は約1013hPa（約10N/cm²）。1hPa＝100Pa。高い山では、上にある空気が少ないので大気圧が小さく、菓子の袋がふくらむ。"
 ],
 "miss": "cm²とm²を混ぜない。1m²＝10000cm²。面積がcm²のときは、先にm²に直してからPaで答えよう。",
 "more": "スキー板は面積が広いから、雪にしずみにくい。ナイフの刃は面積がとてもせまいから、少しの力でも大きな圧力になって、よく切れるよ。",
 "link": [
  "s-fo-buoy",
  "s-fo-arrow"
 ]
});
NOTES.push({
 "id": "s-fo-buoy",
 "s": "理",
 "u": "力",
 "t": "浮力と、浮く・沈む",
 "for": [
  "SQ|物理/力",
  "G|buoy"
 ],
 "kw": [
  "浮力",
  "沈む",
  "浮き上がる",
  "ばねばかり",
  "水中"
 ],
 "point": "浮力＝空気中の重さ−水中でのばねばかりの値。浮力が重力より大きいと浮く。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 206\"><line x1=\"85\" y1=\"12\" x2=\"85\" y2=\"60\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"65\" y=\"60\" width=\"40\" height=\"40\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><text x=\"85\" y=\"86\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">おもり</text><line x1=\"255\" y1=\"12\" x2=\"255\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"205\" y=\"75\" width=\"100\" height=\"80\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\"/><rect x=\"206\" y=\"95\" width=\"98\" height=\"59\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><rect x=\"235\" y=\"100\" width=\"40\" height=\"40\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><text x=\"255\" y=\"125\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">おもり</text><text x=\"85\" y=\"178\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">ばねばかり 13N</text><text x=\"85\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">空気中</text><text x=\"255\" y=\"178\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">ばねばかり 10N</text><text x=\"255\" y=\"200\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">水中</text></svg>",
   "cap": "水に入れると、ばねばかりの値が13Nから10Nに減る"
  },
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 244\"><rect x=\"150\" y=\"100\" width=\"40\" height=\"40\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><line x1=\"158\" y1=\"100\" x2=\"158\" y2=\"65\" stroke=\"var(--cyan)\" stroke-width=\"4\"/><polygon points=\"158,54 164,66 152,66\" fill=\"var(--cyan)\"/><line x1=\"182\" y1=\"100\" x2=\"182\" y2=\"97\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"182,86 188,98 176,98\" fill=\"var(--pink)\"/><line x1=\"170\" y1=\"140\" x2=\"170\" y2=\"188\" stroke=\"var(--red)\" stroke-width=\"4\"/><polygon points=\"170,200 163.5,187 176.5,187\" fill=\"var(--red)\"/><text x=\"148\" y=\"60\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">ばねの力 10N</text><text x=\"194\" y=\"92\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">浮力 3N</text><text x=\"184\" y=\"182\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">重力 13N</text><text x=\"170\" y=\"232\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">上向き 10N＋3N ＝ 下向き 13N（つり合い）</text></svg>",
   "cap": "おもりにはたらく力（矢印の長さは力の大きさ）"
  }
 ],
 "body": [
  "水中の物体は、まわりの水に上向きに押される。これが**浮力**。下の面にかかる水圧のほうが上の面より大きいから、その差が上向きの力になる。",
  "ばねばかりが13Nから10Nに減ったなら、減った3Nが浮力。「浮力＝空気中の値−水中の値」だよ。",
  "**浮力＝おしのけた水の重さ**。水100cm³の重さは約1Nだから、浮力が3Nなら、水に入った体積は約300cm³。水に浮いて止まっているときは、浮力と重力がつり合う。"
 ],
 "miss": "水中の体積が大きいほど浮力は大きい。でも、完全に水中に入ったあとは、さらに深く沈めても浮力は変わらない。深さは関係ない。",
 "more": "鉄でできた船が浮くのは、中が空洞で、おしのける水の体積がとても大きいから。そのぶん浮力が大きくなるんだ。",
 "link": [
  "s-fo-press",
  "s-fo-arrow"
 ]
});
NOTES.push({
 "id": "s-el-sum",
 "s": "理",
 "u": "電流",
 "t": "電流のまとめ",
 "for": [
  "SQ|物理/電流"
 ],
 "kw": [],
 "point": "電流の正体は電子の流れ。電流の向き（＋→−）と電子の向き（−→＋）は逆。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 204\"><line x1=\"60\" y1=\"60\" x2=\"280\" y2=\"60\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"60\" y1=\"160\" x2=\"280\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"60\" y1=\"60\" x2=\"60\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"60\" y1=\"112\" x2=\"60\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"280\" y1=\"60\" x2=\"280\" y2=\"96\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"280\" y1=\"124\" x2=\"280\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"45\" y1=\"100\" x2=\"75\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"52\" y1=\"112\" x2=\"68\" y2=\"112\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><text x=\"92\" y=\"106\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">＋</text><text x=\"92\" y=\"121\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">−</text><text x=\"26\" y=\"110\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電池</text><circle cx=\"280\" cy=\"110\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"270\" y1=\"100\" x2=\"290\" y2=\"120\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"270\" y1=\"120\" x2=\"290\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"246\" y=\"115\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">豆電球</text><line x1=\"125\" y1=\"60\" x2=\"183\" y2=\"60\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"195,60 182,66.5 182,53.5\" fill=\"var(--pink)\"/><line x1=\"125\" y1=\"160\" x2=\"183\" y2=\"160\" stroke=\"var(--cyan)\" stroke-width=\"4\"/><polygon points=\"195,160 182,166.5 182,153.5\" fill=\"var(--cyan)\"/><text x=\"170\" y=\"42\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電流の向き（＋極→−極）</text><text x=\"170\" y=\"186\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電子の動く向き（−極→＋極）</text></svg>",
   "cap": "電流の向きと、電子の動く向きは逆"
  },
  {
   "k": "table",
   "head": [
    "量",
    "単位",
    "式"
   ],
   "rows": [
    [
     "電流 I",
     "A（アンペア）",
     "I＝V÷R"
    ],
    [
     "電圧 V",
     "V（ボルト）",
     "V＝R×I"
    ],
    [
     "抵抗 R",
     "Ω（オーム）",
     "R＝V÷I"
    ],
    [
     "電力 P",
     "W（ワット）",
     "P＝V×I"
    ],
    [
     "電力量",
     "J・Wh・kWh",
     "電力×時間"
    ]
   ],
   "cap": "電気の量と単位"
  },
  {
   "k": "vs",
   "a": [
    "直流",
    [
     "向きが変わらない",
     "乾電池の電流",
     "＋極と−極が決まっている"
    ]
   ],
   "b": [
    "交流",
    [
     "向きが周期的に変わる",
     "家庭のコンセント",
     "大阪は60Hz・東京は50Hz"
    ]
   ],
   "cap": "直流と交流"
  }
 ],
 "body": [
  "電流は、導線の中を**電子**が動くことで流れる。電子は−の電気をもつので、−極から＋極へ動く。でも電流の向きは、昔に「＋極から−極」と決めたまま使っているよ。",
  "**電圧**は電流を流そうとするはたらき、**抵抗**は電流の流れにくさ。この3つの関係が**オームの法則**。",
  "金属（**導体**）は自由に動ける電子が多く、ゴムやガラス（**不導体**）はほとんどない。物をこすると電子が移って**静電気**がたまる。真空放電管では、電子が−極から＋極へ飛ぶ（**陰極線**）。"
 ],
 "miss": "電子が動く向きと、電流の向きは逆。「電流は＋から−」と「電子は−から＋」を、セットで覚えよう。",
 "more": "家庭のコンセントは交流で、向きが周期的に入れかわる。大阪は西日本だから、周波数は60Hz（1秒間に60回くり返す）。",
 "link": [
  "s-el-sym",
  "s-el-ohm",
  "s-el-mag"
 ]
});
NOTES.push({
 "id": "s-el-sym",
 "s": "理",
 "u": "電流",
 "t": "回路図と電流計・電圧計",
 "for": [
  "SQ|物理/電流"
 ],
 "kw": [
  "電流計",
  "電圧計"
 ],
 "point": "電流計は回路に直列、電圧計ははかる部分に並列。記号を覚えて、回路図を読もう。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 204\"><line x1=\"27\" y1=\"40\" x2=\"52\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"62\" y1=\"40\" x2=\"87\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"52\" y1=\"24\" x2=\"52\" y2=\"56\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"62\" y1=\"32\" x2=\"62\" y2=\"48\" stroke=\"var(--ink)\" stroke-width=\"3\"/><text x=\"57\" y=\"82\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電池</text><text x=\"57\" y=\"100\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">長い線が＋極</text><line x1=\"140\" y1=\"40\" x2=\"158\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"188\" y1=\"40\" x2=\"200\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"158\" y1=\"40\" x2=\"184\" y2=\"25\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"158\" cy=\"40\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"188\" cy=\"40\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"82\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">スイッチ</text><line x1=\"253\" y1=\"40\" x2=\"263\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"303\" y1=\"40\" x2=\"313\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"263\" y=\"32\" width=\"40\" height=\"16\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"283\" y=\"82\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電熱線（抵抗）</text><line x1=\"27\" y1=\"140\" x2=\"43\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"71\" y1=\"140\" x2=\"87\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"57\" cy=\"140\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"47\" y1=\"130\" x2=\"67\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"47\" y1=\"150\" x2=\"67\" y2=\"130\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"57\" y=\"182\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電球</text><line x1=\"140\" y1=\"140\" x2=\"156\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"184\" y1=\"140\" x2=\"200\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"140\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"146\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">A</text><text x=\"170\" y=\"182\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電流計</text><line x1=\"253\" y1=\"140\" x2=\"269\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"297\" y1=\"140\" x2=\"313\" y2=\"140\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"283\" cy=\"140\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"283\" y=\"146\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">V</text><text x=\"283\" y=\"182\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">電圧計</text></svg>",
   "cap": "回路図の記号"
  },
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 208\"><line x1=\"30\" y1=\"50\" x2=\"50\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"50\" y1=\"50\" x2=\"68\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"98\" y1=\"50\" x2=\"110\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"68\" y1=\"50\" x2=\"94\" y2=\"35\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"68\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"98\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"110\" y1=\"50\" x2=\"130\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"130\" y1=\"50\" x2=\"146\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"174\" y1=\"50\" x2=\"190\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"160\" cy=\"50\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"160\" y=\"56\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">A</text><line x1=\"190\" y1=\"50\" x2=\"220\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"220\" y1=\"50\" x2=\"230\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"270\" y1=\"50\" x2=\"280\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"230\" y=\"42\" width=\"40\" height=\"16\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"280\" y1=\"50\" x2=\"310\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"310\" y1=\"50\" x2=\"310\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"310\" y1=\"160\" x2=\"200\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"140\" y1=\"160\" x2=\"165\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"175\" y1=\"160\" x2=\"200\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"165\" y1=\"144\" x2=\"165\" y2=\"176\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"175\" y1=\"152\" x2=\"175\" y2=\"168\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"140\" y1=\"160\" x2=\"30\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"30\" y1=\"160\" x2=\"30\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"220\" y1=\"50\" x2=\"220\" y2=\"22\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"280\" y1=\"50\" x2=\"280\" y2=\"22\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"220\" y1=\"22\" x2=\"236\" y2=\"22\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"264\" y1=\"22\" x2=\"280\" y2=\"22\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"22\" r=\"14\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"250\" y=\"28\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">V</text><circle cx=\"220\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"280\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"80\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">スイッチ</text><text x=\"160\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電流計</text><text x=\"250\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">抵抗R</text><text x=\"308\" y=\"27\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電圧計</text><text x=\"170\" y=\"194\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電池</text></svg>",
   "cap": "電流計は直列に、電圧計は抵抗Rをはさんで並列に"
  }
 ],
 "body": [
  "**電流計**は、電流の通り道の途中に入れる（直列）。**電圧計**は、はかりたい部分をはさむ（並列）。",
  "電流計は中の抵抗がとても小さい。電源に直接つなぐと、大きな電流が流れてこわれてしまうよ。"
 ],
 "miss": "電流は「流れを数える」から道の途中に、電圧は「差をくらべる」から2点をはさむ。電流計と電圧計を取りちがえないように。",
 "more": "電流計・電圧計の＋端子は、電源の＋極側につなぐ。大きさがわからないときは、いちばん大きい−端子からつなぐと、針がふり切れずに安全だよ。",
 "link": [
  "s-el-series",
  "s-el-sum"
 ]
});
NOTES.push({
 "id": "s-el-series",
 "s": "理",
 "u": "電流",
 "t": "直列回路と並列回路",
 "for": [
  "SQ|物理/電流",
  "G|ohm"
 ],
 "kw": [
  "直列",
  "並列",
  "枝分かれ",
  "和",
  "全体の抵抗",
  "直列回路",
  "並列回路"
 ],
 "point": "直列は電流がどこも同じで、電圧は分け合う。並列は電圧がどこも同じで、電流は分かれる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 244\"><text x=\"85\" y=\"18\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">直列</text><text x=\"255\" y=\"18\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">並列</text><line x1=\"20\" y1=\"50\" x2=\"46\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"46\" y=\"43\" width=\"28\" height=\"14\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"74\" y1=\"50\" x2=\"96\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"96\" y=\"43\" width=\"28\" height=\"14\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"124\" y1=\"50\" x2=\"150\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"150\" y1=\"50\" x2=\"150\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"150\" y1=\"160\" x2=\"90\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"80\" y1=\"160\" x2=\"20\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"20\" y1=\"160\" x2=\"20\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"80\" y1=\"146\" x2=\"80\" y2=\"174\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"90\" y1=\"152\" x2=\"90\" y2=\"168\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><text x=\"60\" y=\"38\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2Ω</text><text x=\"110\" y=\"38\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4Ω</text><text x=\"85\" y=\"192\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">6V</text><text x=\"85\" y=\"214\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電流はどこも1A</text><text x=\"85\" y=\"234\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電圧 2V＋4V＝6V</text><line x1=\"190\" y1=\"50\" x2=\"285\" y2=\"50\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"285\" y1=\"50\" x2=\"285\" y2=\"91\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"278\" y=\"91\" width=\"14\" height=\"28\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"285\" y1=\"119\" x2=\"285\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"285\" y1=\"160\" x2=\"190\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"190\" y1=\"50\" x2=\"190\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"190\" y1=\"112\" x2=\"190\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"178\" y1=\"100\" x2=\"202\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"184\" y1=\"112\" x2=\"196\" y2=\"112\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"240\" y1=\"50\" x2=\"240\" y2=\"91\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"233\" y=\"91\" width=\"14\" height=\"28\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"240\" y1=\"119\" x2=\"240\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"240\" cy=\"160\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"285\" cy=\"50\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"285\" cy=\"160\" r=\"3\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"254\" y=\"110\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">2Ω</text><text x=\"300\" y=\"110\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">3Ω</text><text x=\"170\" y=\"110\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">6V</text><text x=\"255\" y=\"214\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電圧はどこも6V</text><text x=\"255\" y=\"234\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電流 3A＋2A＝5A</text></svg>",
   "cap": "左：直列（2Ω＋4Ω）／右：並列（2Ωと3Ω）。電源はどちらも6V"
  },
  {
   "k": "steps",
   "rows": [
    [
     "直列 2Ω＋4Ω＝6Ω",
     "そのまま足す"
    ],
    [
     "並列 （2×3）÷（2＋3）＝1.2Ω",
     "2本のときは「積÷和」"
    ]
   ],
   "cap": "全体の抵抗の計算"
  },
  {
   "k": "table",
   "head": [
    "",
    "直列",
    "並列"
   ],
   "rows": [
    [
     "電流",
     "どこも同じ",
     "枝の電流の和＝全体"
    ],
    [
     "電圧",
     "各部分の和＝電源",
     "どの枝も電源と同じ"
    ],
    [
     "全体の抵抗",
     "和（R1＋R2）",
     "どの抵抗より小さい"
    ]
   ],
   "cap": "直列と並列"
  }
 ],
 "body": [
  "**直列**は通り道が1本。電流はどこでも同じで、電圧は各抵抗で分け合う（足すと電源の電圧）。全体の抵抗は R1＋R2。",
  "**並列**は通り道が枝分かれする。どの枝にも電源と同じ電圧がかかり、流れる電流は足すと全体の電流になる。図の並列なら、6V÷5A＝1.2Ω。2Ωよりも小さい。"
 ],
 "miss": "並列で枝がふえるほど、全体の抵抗は「小さく」なる。通り道がふえて、電流が流れやすくなるからだよ。",
 "more": "家のコンセントは並列つなぎ。どの器具にも同じ100Vがかかるし、1つのスイッチを切っても、ほかの器具は使い続けられるよ。",
 "link": [
  "s-el-ohm",
  "s-el-sym"
 ]
});
NOTES.push({
 "id": "s-el-ohm",
 "s": "理",
 "u": "電流",
 "t": "オームの法則",
 "for": [
  "SQ|物理/電流",
  "G|ohm"
 ],
 "kw": [
  "オームの法則",
  "電気抵抗",
  "反比例",
  "電熱線",
  "比例",
  "Ω",
  "抵抗"
 ],
 "point": "電圧V＝抵抗R×電流I。抵抗が同じなら、電流は電圧に比例する。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 238\"><line x1=\"50\" y1=\"190\" x2=\"326\" y2=\"190\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"36\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"50\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">0</text><line x1=\"95\" y1=\"190\" x2=\"95\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"95\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">1</text><line x1=\"140\" y1=\"190\" x2=\"140\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"140\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2</text><line x1=\"185\" y1=\"190\" x2=\"185\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"185\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">3</text><line x1=\"230\" y1=\"190\" x2=\"230\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"230\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4</text><line x1=\"275\" y1=\"190\" x2=\"275\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"275\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">5</text><line x1=\"320\" y1=\"190\" x2=\"320\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"320\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">6</text><line x1=\"46\" y1=\"145\" x2=\"50\" y2=\"145\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"149\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">1</text><line x1=\"46\" y1=\"100\" x2=\"50\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"104\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">2</text><line x1=\"46\" y1=\"55\" x2=\"50\" y2=\"55\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"59\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">3</text><line x1=\"50\" y1=\"190\" x2=\"320\" y2=\"55\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><line x1=\"50\" y1=\"190\" x2=\"320\" y2=\"145\" stroke=\"var(--cyan)\" stroke-width=\"3.5\"/><line x1=\"230\" y1=\"100\" x2=\"230\" y2=\"190\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><line x1=\"50\" y1=\"100\" x2=\"230\" y2=\"100\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"3 3\"/><circle cx=\"230\" cy=\"100\" r=\"4\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"298\" y=\"48\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">2Ω</text><text x=\"298\" y=\"168\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">6Ω</text><text x=\"60\" y=\"28\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">電流（A）</text><text x=\"326\" y=\"228\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">電圧（V）</text><text x=\"110\" y=\"76\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">4V÷2A＝2Ω</text></svg>",
   "cap": "抵抗が小さい（2Ω）ほど、同じ電圧で大きな電流が流れる"
  },
  {
   "k": "steps",
   "rows": [
    [
     "V＝R×I",
     "電圧を求める"
    ],
    [
     "R＝V÷I",
     "抵抗を求める"
    ],
    [
     "I＝V÷R",
     "電流を求める"
    ]
   ],
   "cap": "求めたいものを、左に置いた形"
  }
 ],
 "body": [
  "**V＝R×I**（R＝V÷I、I＝V÷R）。抵抗が一定なら、電流は電圧に比例して、グラフは原点を通る直線になる。",
  "同じ電圧なら、抵抗が大きいほど電流は小さい。上のグラフでは、抵抗が大きい6Ωの直線のほうが、ねている。",
  "mAが出てきたら、Aに直してから計算する。500mA＝0.5A。"
 ],
 "miss": "「抵抗を大きくすると電流がふえる」と逆にしがち。流れにくさが大きいのだから、電流は減る。式の形で確かめよう。",
 "more": "電熱線は、太いほど、短いほど、抵抗が小さい。水道管が太いと水がたくさん流れるのと似ているよ。",
 "link": [
  "s-el-power",
  "s-el-series"
 ]
});
NOTES.push({
 "id": "s-el-power",
 "s": "理",
 "u": "電流",
 "t": "電力と電力量",
 "for": [
  "SQ|物理/電流",
  "G|power"
 ],
 "kw": [
  "電力",
  "電力量",
  "W（ワット）",
  "kWh",
  "J（ジュール）",
  "発熱",
  "消費",
  "上昇温度"
 ],
 "point": "電力（W）＝電圧（V）×電流（A）。電力量（J）＝電力（W）×時間（秒）。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 232\"><line x1=\"50\" y1=\"190\" x2=\"326\" y2=\"190\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"50\" y=\"110\" width=\"180\" height=\"80\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".45\"/><text x=\"140\" y=\"146\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">面積＝電力量</text><text x=\"140\" y=\"168\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">2kW×3時間＝6kWh</text><line x1=\"50\" y1=\"190\" x2=\"50\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"50\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">0</text><line x1=\"110\" y1=\"190\" x2=\"110\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"110\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">1</text><line x1=\"170\" y1=\"190\" x2=\"170\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"170\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2</text><line x1=\"230\" y1=\"190\" x2=\"230\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"230\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">3</text><line x1=\"290\" y1=\"190\" x2=\"290\" y2=\"194\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"290\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4</text><line x1=\"46\" y1=\"150\" x2=\"50\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"154\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">1</text><line x1=\"46\" y1=\"110\" x2=\"50\" y2=\"110\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"114\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">2</text><line x1=\"46\" y1=\"70\" x2=\"50\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"42\" y=\"74\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">3</text><text x=\"60\" y=\"32\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">電力（kW）</text><text x=\"326\" y=\"226\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">時間（h）</text></svg>",
   "cap": "電力量は、電力と時間をかけた「面積」"
  },
  {
   "k": "steps",
   "rows": [
    [
     "100V×2A＝200W",
     "電力"
    ],
    [
     "200W×3600秒＝720000J",
     "1時間の電力量（J）"
    ],
    [
     "0.2kW×5時間＝1kWh",
     "電気料金に使う単位"
    ]
   ],
   "cap": "計算の例"
  }
 ],
 "body": [
  "電力は、1秒あたりに使う電気エネルギー。W＝V×Aで、100Vで2A流れる器具は200W。",
  "電力量は、電力に時間をかけたもの。Jで表すときは、時間を**秒**にする。電気料金は**kWh**（キロワット時）で計算するよ。",
  "電熱線の**発熱量（J）＝電力（W）×時間（秒）**。電力が大きいほど、同じ時間で水の温度が大きく上がるよ。"
 ],
 "miss": "1kW＝1000W。Jにするときは時間を秒に、kWhにするときは時間（h）にそろえてから、電力をかけよう。",
 "more": "ドライヤーは1000W以上、LEDの電球は数W〜十数W。消費電力が大きいものを長く使うほど、電力量がふえて、電気代が上がるんだ。",
 "link": [
  "s-el-ohm"
 ]
});
NOTES.push({
 "id": "s-el-mag",
 "s": "理",
 "u": "電流",
 "t": "磁界と電磁誘導",
 "for": [
  "SQ|物理/電流"
 ],
 "kw": [
  "磁界",
  "磁力線",
  "電磁誘導",
  "誘導電流",
  "コイル",
  "磁石"
 ],
 "point": "コイルの中の磁界が変化すると、電流が流れる（電磁誘導）。磁石を止めると流れない。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 214\"><rect x=\"20\" y=\"70\" width=\"45\" height=\"40\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><rect x=\"65\" y=\"70\" width=\"45\" height=\"40\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><text x=\"42\" y=\"96\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">S</text><text x=\"88\" y=\"96\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">N</text><line x1=\"30\" y1=\"52\" x2=\"89\" y2=\"52\" stroke=\"var(--ink)\" stroke-width=\"3\"/><polygon points=\"100,52 88,58 88,46\" fill=\"var(--ink)\"/><text x=\"65\" y=\"40\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">近づける</text><ellipse cx=\"170\" cy=\"90\" rx=\"8\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><ellipse cx=\"186\" cy=\"90\" rx=\"8\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><ellipse cx=\"202\" cy=\"90\" rx=\"8\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><ellipse cx=\"218\" cy=\"90\" rx=\"8\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><ellipse cx=\"234\" cy=\"90\" rx=\"8\" ry=\"28\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><polyline points=\"170,118 170,164 194,164\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><polyline points=\"234,118 234,164 226,164\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><circle cx=\"210\" cy=\"164\" r=\"16\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"210\" y=\"170\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">G</text><text x=\"210\" y=\"200\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">検流計</text><text x=\"202\" y=\"52\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">コイル</text></svg>",
   "cap": "磁石をコイルに近づけると、検流計の針がふれて電流が流れる"
  },
  {
   "k": "table",
   "head": [
    "磁石の動き",
    "誘導電流"
   ],
   "rows": [
    [
     "近づける",
     "流れる"
    ],
    [
     "止める",
     "流れない"
    ],
    [
     "遠ざける",
     "逆向きに流れる"
    ],
    [
     "速く動かす／強い磁石／巻数が多い",
     "大きくなる"
    ]
   ],
   "cap": "電磁誘導"
  },
  {
   "k": "vs",
   "a": [
    "モーターのしくみ",
    [
     "磁界の中で電流を流すと、力を受ける",
     "電流か磁界の、どちらかの向きを逆にすると力も逆",
     "電流が大きいと力も大きい"
    ]
   ],
   "b": [
    "発電のしくみ（電磁誘導）",
    [
     "コイルの中の磁界を変化させる",
     "変化の向きが逆なら電流も逆",
     "変化が速い・巻数が多いと大きい"
    ]
   ],
   "cap": "電流と磁界の2つの関係"
  }
 ],
 "body": [
  "コイルに磁石を近づけたり遠ざけたりすると、コイルの中の磁界が変わって、**誘導電流**が流れる。発電機は、この電磁誘導のしくみを使っているよ。",
  "磁石を動かすのをやめると、電流は止まる。動かす向きを逆にすると、電流の向きも逆になる。",
  "磁界のようすは**磁力線**で表す。N極から出てS極に入る向きで、間隔がせまい所ほど磁界が強い。"
 ],
 "miss": "磁石がコイルの中にあるだけでは、電流は流れない。大事なのは磁界の「変化」。止めたままのときは、電流は0だよ。",
 "more": "モーターは「電流が磁界から力を受ける」しくみ、発電機は「磁界の変化で電流を生む」しくみ。ちょうど逆のはたらきだよ。",
 "link": [
  "s-el-sum",
  "s-el-power"
 ]
});
NOTES.push({
 "id": "s-mo-sum",
 "s": "理",
 "u": "運動",
 "t": "運動と仕事のまとめ",
 "for": [
  "SQ|物理/運動"
 ],
 "kw": [],
 "point": "速さ＝道のり÷時間、仕事＝力×距離。力学的エネルギーは、位置と運動のエネルギーの和。",
 "fig": [
  {
   "k": "table",
   "head": [
    "量",
    "式",
    "単位"
   ],
   "rows": [
    [
     "速さ",
     "道のり÷時間",
     "m/s・km/h"
    ],
    [
     "仕事",
     "力×力の向きの距離",
     "J"
    ],
    [
     "仕事率",
     "仕事÷時間",
     "W"
    ],
    [
     "力学的エネルギー",
     "位置E＋運動E",
     "J"
    ]
   ],
   "cap": "運動の式と単位"
  },
  {
   "k": "table",
   "head": [
    "",
    "伝わり方",
    "例"
   ],
   "rows": [
    [
     "熱伝導",
     "物質の中を順に",
     "金属の棒のはし"
    ],
    [
     "対流",
     "液体・気体が動いて",
     "エアコン・お風呂"
    ],
    [
     "熱放射",
     "間に物質がなくても",
     "太陽・ストーブ"
    ]
   ],
   "cap": "熱の伝わり方"
  }
 ],
 "body": [
  "運動の問題は、「何を何で割る（かける）か」を式で整理しよう。速さ・仕事・仕事率は、どれもかけ算・割り算でつながっているよ。",
  "熱は、伝導・対流・放射の3つのしかたで伝わる。"
 ],
 "miss": "最後に単位を確かめる。速さはm/s、仕事はJ、仕事率はW。cmはmに、分は秒に直してから計算しよう。",
 "more": "1秒間に1Jの仕事をする仕事率が1W。電気の電力と同じ単位「W」が、力学と電気をつないでいるんだ。",
 "link": [
  "s-mo-speed",
  "s-mo-work",
  "s-mo-energy"
 ]
});
NOTES.push({
 "id": "s-mo-speed",
 "s": "理",
 "u": "運動",
 "t": "速さと記録タイマー",
 "for": [
  "SQ|物理/運動",
  "G|speed"
 ],
 "kw": [
  "速さ",
  "m/s",
  "記録タイマー",
  "打点",
  "平均の速さ",
  "瞬間の速さ",
  "km/h",
  "時速",
  "秒速"
 ],
 "point": "速さ＝道のり÷時間。記録タイマーは、打点の間隔が広いほど速い。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 196\"><text x=\"170\" y=\"22\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">一定の間隔（等速直線運動）</text><rect x=\"10\" y=\"44\" width=\"320\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".55\"/><circle cx=\"24\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"46\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"68\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"90\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"112\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"134\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"156\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"178\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"200\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"222\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"244\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"266\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"288\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"310\" cy=\"62\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"112\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">間隔がだんだん広がる（速くなる）</text><rect x=\"10\" y=\"124\" width=\"320\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".55\"/><circle cx=\"22\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"34\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"49\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"67\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"89\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"115\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"145\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"179\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"217\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"259\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"305\" cy=\"142\" r=\"3.5\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"188\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">間隔が広いほど、その間は速い</text></svg>",
   "cap": "記録タイマーの紙テープ"
  },
  {
   "k": "steps",
   "rows": [
    [
     "速さ＝道のり÷時間",
     "100m÷10秒＝10m/s"
    ],
    [
     "道のり＝速さ×時間",
     "10m/s×6秒＝60m"
    ],
    [
     "時間＝道のり÷速さ",
     "60m÷10m/s＝6秒"
    ]
   ],
   "cap": "3つの形"
  }
 ],
 "body": [
  "速さは、1秒あたりに進む道のり。道のり÷時間で求める。道のりや時間を求めるときは、式を変形しよう。",
  "記録タイマーは、西日本（60Hz）では1秒に60回打つ。6打点ごとに区切ると、その間は0.1秒。0.1秒で3cm進んだなら、速さは30cm/sだよ。"
 ],
 "miss": "m/sに3.6をかけるとkm/h。逆は÷3.6。10m/s＝36km/h。単位をそろえずに割ると、答えがズレるよ。",
 "more": "新幹線は時速約300km。秒速に直すと約83m/s。km/hとm/sを行き来できると、速さのイメージがつかめるよ。",
 "link": [
  "s-mo-incl",
  "s-mo-sum"
 ]
});
NOTES.push({
 "id": "s-mo-incl",
 "s": "理",
 "u": "運動",
 "t": "慣性と、斜面・水平面の運動",
 "for": [
  "SQ|物理/運動"
 ],
 "kw": [
  "慣性",
  "等速直線運動",
  "摩擦",
  "台車",
  "水平な面",
  "作用・反作用",
  "斜面を下る"
 ],
 "point": "力がはたらかないか、つり合うと、物体は静止か等速直線運動を続ける（慣性の法則）。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 218\"><line x1=\"14\" y1=\"40\" x2=\"14\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"14\" y1=\"150\" x2=\"109\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"20\" y=\"36\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">速さ</text><text x=\"109\" y=\"168\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">時間</text><polyline points=\"14,150 104,50\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><text x=\"61\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">斜面を下る</text><text x=\"61\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">速さが増える</text><line x1=\"128\" y1=\"40\" x2=\"128\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"128\" y1=\"150\" x2=\"223\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"134\" y=\"36\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">速さ</text><text x=\"223\" y=\"168\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">時間</text><polyline points=\"128,80 218,80\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><text x=\"175\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">摩擦なし水平面</text><text x=\"175\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">速さが一定</text><line x1=\"242\" y1=\"40\" x2=\"242\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"242\" y1=\"150\" x2=\"337\" y2=\"150\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"248\" y=\"36\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">速さ</text><text x=\"337\" y=\"168\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">時間</text><polyline points=\"242,60 322,150\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><text x=\"289\" y=\"190\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">摩擦あり水平面</text><text x=\"289\" y=\"208\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">だんだん遅く</text></svg>",
   "cap": "台車の速さと時間のグラフ"
  },
  {
   "k": "vs",
   "a": [
    "つり合う2力",
    [
     "1つの物体にはたらく",
     "向きが反対",
     "大きさが等しい"
    ]
   ],
   "b": [
    "作用・反作用",
    [
     "2つの物体が、たがいにおよぼし合う",
     "向きが反対",
     "大きさが等しい"
    ]
   ],
   "cap": "まちがえやすい2つ"
  }
 ],
 "body": [
  "斜面を下る台車には、斜面に平行な下向きの力がずっとはたらく。だから速さが一定の割合で大きくなる。",
  "摩擦のない水平な面では、進む向きに力がはたらかない。速さは変わらず、**等速直線運動**になる。摩擦があると、運動をさまたげる力で、だんだん遅くなって止まる。"
 ],
 "miss": "「動いている物体には、動く向きに力がはたらき続けている」は誤解。等速直線運動をしている物体では、はたらく力の合計は0だよ。",
 "more": "急に止まった電車で体が前にたおれるのは、体が「いまの運動を続けよう」とするから（慣性）。シートベルトは、この慣性から体を守っているんだ。",
 "link": [
  "s-fo-arrow",
  "s-mo-speed"
 ]
});
NOTES.push({
 "id": "s-mo-work",
 "s": "理",
 "u": "運動",
 "t": "仕事と仕事の原理",
 "for": [
  "SQ|物理/運動",
  "G|work"
 ],
 "kw": [
  "仕事",
  "仕事率",
  "滑車",
  "仕事の原理",
  "J（ジュール）",
  "W（ワット）"
 ],
 "point": "仕事＝力×力の向きに動かした距離。道具を使っても、仕事の大きさは変わらない。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 222\"><line x1=\"60\" y1=\"14\" x2=\"260\" y2=\"14\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"66\" y1=\"14\" x2=\"73\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"79.9\" y1=\"14\" x2=\"86.9\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"93.7\" y1=\"14\" x2=\"100.7\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"107.6\" y1=\"14\" x2=\"114.6\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"121.4\" y1=\"14\" x2=\"128.4\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"135.3\" y1=\"14\" x2=\"142.3\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"149.1\" y1=\"14\" x2=\"156.1\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"163\" y1=\"14\" x2=\"170\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"176.9\" y1=\"14\" x2=\"183.9\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"190.7\" y1=\"14\" x2=\"197.7\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"204.6\" y1=\"14\" x2=\"211.6\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"218.4\" y1=\"14\" x2=\"225.4\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"232.3\" y1=\"14\" x2=\"239.3\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"246.1\" y1=\"14\" x2=\"253.1\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"260\" y1=\"14\" x2=\"267\" y2=\"4\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><line x1=\"140\" y1=\"14\" x2=\"140\" y2=\"100\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><circle cx=\"170\" cy=\"100\" r=\"30\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".5\"/><circle cx=\"170\" cy=\"100\" r=\"4\" fill=\"var(--ink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"200\" y1=\"100\" x2=\"200\" y2=\"40\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"170\" y1=\"100\" x2=\"170\" y2=\"160\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"140\" y=\"160\" width=\"60\" height=\"40\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><text x=\"170\" y=\"186\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">10N</text><line x1=\"200\" y1=\"90\" x2=\"200\" y2=\"49\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"200,38 206,50 194,50\" fill=\"var(--pink)\"/><text x=\"214\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">引く力 5N</text><text x=\"128\" y=\"62\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">支える力 5N</text><text x=\"210\" y=\"150\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">動滑車</text></svg>",
   "cap": "動滑車：おもりを支えるひもが2本。力は半分、引く距離は2倍"
  },
  {
   "k": "table",
   "head": [
    "",
    "直接",
    "動滑車",
    "斜面"
   ],
   "rows": [
    [
     "力",
     "10N",
     "5N",
     "小さい"
    ],
    [
     "動かす距離",
     "1m",
     "2m",
     "長い"
    ],
    [
     "仕事",
     "10J",
     "10J",
     "10J（同じ）"
    ]
   ],
   "cap": "仕事の原理（滑車の重さや摩擦は無視）"
  }
 ],
 "body": [
  "**仕事（J）＝力（N）×力の向きに動かした距離（m）**。15Nで5m動かすなら 15×5＝75J。",
  "動滑車や斜面を使うと、力は小さくて済むけど、動かす距離が長くなる。かけ算の答え（仕事）は変わらない。これが**仕事の原理**。",
  "仕事率（W）＝仕事（J）÷時間（秒）。同じ仕事を速くするほど大きい。"
 ],
 "miss": "荷物を持って水平に歩いても、力の向き（上）と動く向き（横）がちがうから、仕事は0。「力の向きに」動かした距離だよ。",
 "more": "てこや自転車のギアのように、力を小さくできる道具は、どれも動かす距離が長くなる。仕事の原理どおりのしくみだよ。",
 "link": [
  "s-mo-energy",
  "s-mo-sum"
 ]
});
NOTES.push({
 "id": "s-mo-energy",
 "s": "理",
 "u": "運動",
 "t": "力学的エネルギーの保存",
 "for": [
  "SQ|物理/運動"
 ],
 "kw": [
  "エネルギー",
  "振り子",
  "落下",
  "木片",
  "小球",
  "位置",
  "運動エネルギー",
  "力学的",
  "保存"
 ],
 "point": "位置エネルギー＋運動エネルギー＝力学的エネルギー。摩擦がなければ、一定のまま。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 292\"><line x1=\"110\" y1=\"20\" x2=\"230\" y2=\"20\" stroke=\"var(--ink)\" stroke-width=\"3\"/><line x1=\"170\" y1=\"20\" x2=\"73.6\" y2=\"134.9\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".5\"/><line x1=\"170\" y1=\"20\" x2=\"170\" y2=\"170\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".5\"/><line x1=\"170\" y1=\"20\" x2=\"266.4\" y2=\"134.9\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".5\"/><path d=\"M73.6 134.9 A150 150 0 0 0 266.4 134.9\" fill=\"none\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"5 4\"/><circle cx=\"73.6\" cy=\"134.9\" r=\"9\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"170\" r=\"9\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"266.4\" cy=\"134.9\" r=\"9\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"57.6\" y=\"128.9\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">A</text><text x=\"282.4\" y=\"128.9\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">C</text><text x=\"170\" y=\"197\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">B</text><rect x=\"58.6\" y=\"205\" width=\"14\" height=\"45\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".9\"/><line x1=\"74.6\" y1=\"250\" x2=\"88.6\" y2=\"250\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"155\" y1=\"250\" x2=\"169\" y2=\"250\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"171\" y=\"205\" width=\"14\" height=\"45\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".9\"/><rect x=\"251.4\" y=\"205\" width=\"14\" height=\"45\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".9\"/><line x1=\"267.4\" y1=\"250\" x2=\"281.4\" y2=\"250\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"40\" y=\"268\" width=\"12\" height=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"58\" y=\"279\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">位置エネルギー</text><rect x=\"178\" y=\"268\" width=\"12\" height=\"12\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"196\" y=\"279\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">運動エネルギー</text></svg>",
   "cap": "振り子：AとCは位置E最大・運動E0、Bは運動E最大・位置E最小。合計は一定"
  }
 ],
 "body": [
  "高い所にある物体は**位置エネルギー**を、動いている物体は**運動エネルギー**をもつ。振り子は、高いほど位置E、低いほど運動Eが大きい。",
  "落ちるときは、位置Eが減って運動Eがふえる。摩擦や空気抵抗がなければ、ふえた分と減った分は同じなので、合計（力学的エネルギー）は変わらない。"
 ],
 "miss": "摩擦や空気抵抗があると、一部が熱になって、力学的エネルギーは減る。「保存」は、それがないときの話だよ。",
 "more": "ジェットコースターは、最初の高い所で位置エネルギーをためて、あとは落ちながら運動エネルギーに変えて走る。最初の坂がいちばん高いのは、そのためだよ。",
 "link": [
  "s-mo-work",
  "s-mo-incl"
 ]
});
NOTES.push({
 "id": "s-ma-sum",
 "s": "理",
 "u": "物質",
 "t": "物質のまとめ",
 "for": [
  "SQ|化学/物質"
 ],
 "kw": [
  "有機物",
  "無機物",
  "炭素をふくみ",
  "試験管の何分の1"
 ],
 "point": "純物質は1種類、混合物は2種類以上。有機物は炭素をふくみ、燃えると二酸化炭素が出る。",
 "fig": [
  {
   "k": "vs",
   "a": [
    "純物質",
    [
     "1種類の物質だけ",
     "融点・沸点が決まっている",
     "水・食塩・鉄・酸素"
    ]
   ],
   "b": [
    "混合物",
    [
     "2種類以上が混ざる",
     "融点・沸点が決まらない",
     "空気・海水・食塩水"
    ]
   ],
   "cap": "純物質と混合物"
  },
  {
   "k": "table",
   "head": [
    "",
    "有機物",
    "無機物"
   ],
   "rows": [
    [
     "例",
     "砂糖・エタノール・ろう",
     "食塩・鉄・水・ガラス"
    ],
    [
     "炭素",
     "ふくむ",
     "ふくまない"
    ],
    [
     "燃やすと",
     "二酸化炭素と水ができる",
     "二酸化炭素は出ない（炭素などは例外）"
    ]
   ],
   "cap": "炭素・二酸化炭素は、炭素をふくむけれど無機物とする"
  },
  {
   "k": "table",
   "head": [
    "分け方",
    "何のちがいを使う",
    "例"
   ],
   "rows": [
    [
     "ろ過",
     "固体と液体",
     "砂が混ざった水"
    ],
    [
     "蒸留",
     "沸点のちがい",
     "エタノールと水"
    ],
    [
     "再結晶",
     "溶解度のちがい",
     "硝酸カリウムの結晶"
    ]
   ],
   "cap": "混合物の分け方"
  }
 ],
 "body": [
  "物質は、**純物質**と**混合物**に分けられる。純物質は融点・沸点が物質ごとに決まっているけど、混合物は決まらない。",
  "**有機物**は炭素をふくむ物質（砂糖・ろうなど）。燃えると二酸化炭素と水ができる。炭素・二酸化炭素は例外で、無機物とする。",
  "金属に共通の性質は、光る・電気を通す・熱を伝える・たたくと広がる（展性）・引くとのびる（延性）。"
 ],
 "miss": "食塩水は混合物（食塩と水）。水・食塩・鉄・酸素のように、1種類だけでできたものが純物質だよ。",
 "more": "ガスバーナーは、ガス調節ねじで炎の大きさを、空気調節ねじで炎の色を調節する。オレンジ色の炎は空気が足りないサイン。青い炎にして使おう。試験管で液体を熱するときは、ふき出さないように量を3分の1以下にするよ。",
 "link": [
  "s-ma-dens",
  "s-ma-state",
  "s-ma-gas"
 ]
});
NOTES.push({
 "id": "s-ma-dens",
 "s": "理",
 "u": "物質",
 "t": "密度と、浮く・沈む",
 "for": [
  "SQ|化学/物質",
  "G|dens"
 ],
 "kw": [
  "密度",
  "g/cm³",
  "メスシリンダー"
 ],
 "point": "密度＝質量÷体積。物質1cm³あたりの質量で、水（約1g/cm³）より大きいと沈み、小さいと浮く。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 196\"><line x1=\"114\" y1=\"16\" x2=\"114\" y2=\"178\" stroke=\"var(--tx2)\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/><text x=\"114\" y=\"12\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水＝1</text><text x=\"92\" y=\"50\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">氷</text><rect x=\"100\" y=\"34\" width=\"12.9\" height=\"22\" fill=\"var(--lime)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"118.9\" y=\"50\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">0.92</text><text x=\"92\" y=\"76\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">水</text><rect x=\"100\" y=\"60\" width=\"14\" height=\"22\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"120\" y=\"76\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">1</text><text x=\"92\" y=\"102\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">アルミニウム</text><rect x=\"100\" y=\"86\" width=\"37.8\" height=\"22\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"143.8\" y=\"102\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">2.7</text><text x=\"92\" y=\"128\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">鉄</text><rect x=\"100\" y=\"112\" width=\"110.6\" height=\"22\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"216.6\" y=\"128\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">7.9</text><text x=\"92\" y=\"154\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">銅</text><rect x=\"100\" y=\"138\" width=\"126\" height=\"22\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"232\" y=\"154\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">9</text><text x=\"92\" y=\"180\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">鉛</text><rect x=\"100\" y=\"164\" width=\"158.2\" height=\"22\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".85\"/><text x=\"264.2\" y=\"180\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">11.3</text></svg>",
   "cap": "いろいろな物質の密度（g/cm³、約）。氷は水より小さいので浮く"
  },
  {
   "k": "steps",
   "rows": [
    [
     "密度＝質量÷体積",
     "g/cm³"
    ],
    [
     "質量＝密度×体積",
     "7.9×20＝158g"
    ],
    [
     "体積＝質量÷密度",
     "158÷7.9＝20cm³"
    ]
   ],
   "cap": "3つの形（鉄の例）"
  }
 ],
 "body": [
  "**密度（g/cm³）＝質量（g）÷体積（cm³）**。物質1cm³の質量で、物質の種類で決まるから、見分ける手がかりになる。",
  "水の密度は約1g/cm³。物質の密度が水より大きければ水に沈み、小さければ浮く。氷は水より密度が小さいので浮くよ。",
  "体積はメスシリンダーではかる。目の高さを液面に合わせ、真横から、最小目盛りの10分の1まで目分量で読む。"
 ],
 "miss": "「重いものが沈む」とは限らない。大きな氷山も浮く。決め手は、全体の重さではなく、1cm³あたりの質量（密度）だよ。",
 "more": "水は約4℃のときに密度がいちばん大きい。だから冬の池では、氷が上に浮いて、その下の水は凍りにくいんだ。",
 "link": [
  "s-ma-state",
  "s-fo-buoy"
 ]
});
NOTES.push({
 "id": "s-ma-state",
 "s": "理",
 "u": "物質",
 "t": "状態変化と粒子のようす",
 "for": [
  "SQ|化学/物質"
 ],
 "kw": [
  "融解",
  "凝固",
  "蒸発",
  "凝縮",
  "昇華",
  "融点",
  "沸点",
  "沸騰",
  "状態変化",
  "氷",
  "ろう",
  "蒸留",
  "エタノール",
  "体積",
  "100℃",
  "0℃",
  "ドライアイス"
 ],
 "point": "状態変化では、粒の数も種類も変わらず、粒の並び方と動き方が変わる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 176\"><text x=\"60\" y=\"26\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">固体</text><text x=\"170\" y=\"26\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">液体</text><text x=\"280\" y=\"26\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">気体</text><rect x=\"10\" y=\"36\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"30\" cy=\"56\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"50\" cy=\"56\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"56\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"56\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"50\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"50\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"30\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"50\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"90\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><rect x=\"120\" y=\"36\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"138\" cy=\"60\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"156\" cy=\"56\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"174\" cy=\"62\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"192\" cy=\"58\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"204\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"142\" cy=\"78\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"160\" cy=\"76\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"178\" cy=\"82\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"196\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"136\" cy=\"98\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"154\" cy=\"96\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"170\" cy=\"102\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"186\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"204\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"144\" cy=\"118\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"162\" cy=\"120\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><rect x=\"230\" y=\"36\" width=\"100\" height=\"100\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"250\" cy=\"60\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"300\" cy=\"66\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"274\" cy=\"92\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"314\" cy=\"106\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"252\" cy=\"116\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"290\" cy=\"126\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"60\" y=\"158\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">きちんと並ぶ</text><text x=\"170\" y=\"158\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">集まって動く</text><text x=\"280\" y=\"158\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">ばらばらに飛ぶ</text></svg>",
   "cap": "粒子のモデル。気体は粒と粒の間がとても広いので、同じ大きさの箱に入る数が少ない"
  },
  {
   "k": "table",
   "head": [
    "変わり方",
    "名前",
    "例"
   ],
   "rows": [
    [
     "固体→液体",
     "融解",
     "氷がとける"
    ],
    [
     "液体→固体",
     "凝固",
     "水がこおる"
    ],
    [
     "液体→気体",
     "蒸発",
     "洗たく物がかわく"
    ],
    [
     "気体→液体",
     "凝縮",
     "窓に水滴がつく"
    ],
    [
     "固体→気体",
     "昇華",
     "ドライアイス"
    ]
   ],
   "cap": "状態変化の名前"
  },
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 236\"><line x1=\"40\" y1=\"185\" x2=\"328\" y2=\"185\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"185\" x2=\"40\" y2=\"30\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"40\" y1=\"150\" x2=\"328\" y2=\"150\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><line x1=\"40\" y1=\"60\" x2=\"328\" y2=\"60\" stroke=\"var(--tx2)\" stroke-width=\"1\" stroke-dasharray=\"3 3\"/><text x=\"34\" y=\"154\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">0</text><text x=\"34\" y=\"64\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">100</text><text x=\"44\" y=\"24\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">温度（℃）</text><polyline points=\"50,168 100,150 160,150 225,60 285,60 315,42\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><text x=\"130\" y=\"140\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">融点0℃</text><text x=\"255\" y=\"50\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">沸点100℃</text><text x=\"60\" y=\"206\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">固体</text><text x=\"130\" y=\"206\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">固体＋液体</text><text x=\"190\" y=\"206\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">液体</text><text x=\"250\" y=\"206\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">液体＋気体</text><text x=\"320\" y=\"206\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">気体</text><text x=\"328\" y=\"228\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">加熱した時間</text></svg>",
   "cap": "氷を加熱したときの温度（とけている間・沸騰している間は温度が一定）"
  }
 ],
 "body": [
  "固体は粒がきちんと並んでその場で振動、液体は粒が集まったまま場所を変えて動き、気体は粒がばらばらに飛び回る。",
  "加熱すると温度は上がるが、とけている間（融点）と沸騰している間（沸点）は、温度が一定になる。熱が、状態を変えるのに使われるからだよ。",
  "ろうなど、ほとんどの物質は、液体から固体になると体積が**小さく**なる。水は例外で、氷になると約1.1倍に**大きく**なる。質量は変わらないので、氷の密度は水より小さい。"
 ],
 "miss": "状態変化で「体積」は変わるけど「質量」は変わらない。粒の間隔が変わるだけで、粒の数は同じだからだよ。",
 "more": "蒸留は、沸点のちがいを使って液体を分ける方法。エタノール（約78℃）は水（100℃）より低い温度で先に出てくるよ。",
 "link": [
  "s-ma-dens",
  "s-ma-sum"
 ]
});
NOTES.push({
 "id": "s-ma-conc",
 "s": "理",
 "u": "物質",
 "t": "濃度と溶解度",
 "for": [
  "SQ|化学/物質",
  "G|conc"
 ],
 "kw": [
  "濃度",
  "溶質",
  "溶媒",
  "溶液",
  "溶解度",
  "飽和",
  "結晶",
  "再結晶"
 ],
 "point": "質量パーセント濃度（%）＝溶質÷溶液×100。溶液の質量は、溶質＋溶媒（水）。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 206\"><rect x=\"50\" y=\"60\" width=\"192\" height=\"40\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".4\"/><rect x=\"242\" y=\"60\" width=\"48\" height=\"40\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".7\"/><text x=\"146\" y=\"46\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水（溶媒）160g</text><text x=\"266\" y=\"46\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">食塩（溶質）40g</text><polyline points=\"50,112 50,122 290,122 290,112\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"142\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\">溶液 200g</text><text x=\"170\" y=\"176\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">濃度＝40÷200×100＝20%</text></svg>",
   "cap": "食塩40gを水160gにとかす"
  },
  {
   "k": "table",
   "head": [
    "溶解度が",
    "物質の例",
    "結晶のとり出し方"
   ],
   "rows": [
    [
     "温度で大きく変わる",
     "硝酸カリウム・ミョウバン",
     "冷やす（再結晶）"
    ],
    [
     "あまり変わらない",
     "食塩",
     "水を蒸発させる"
    ]
   ],
   "cap": "結晶のとり出し方"
  }
 ],
 "body": [
  "**溶質**（とけている物質）を**溶媒**（とかしている液体）にとかしたものが**溶液**。食塩水なら、食塩が溶質、水が溶媒。",
  "濃度（%）＝溶質÷（溶質＋溶媒）×100。水160gに食塩40gなら、40÷200×100＝20%。",
  "温度で溶解度が大きく変わる物質は、高温の飽和水溶液を冷やすと、とけきれない分が結晶になって出てくる。"
 ],
 "miss": "水の質量だけで割ってはいけない。40÷160×100＝25%は誤り。分母は、溶質をふくめた溶液全体の質量（200g）。",
 "more": "食塩は温度が変わっても溶解度がほとんど変わらないので、冷やしても結晶はあまり出ない。食塩をとり出すなら、水を蒸発させるのが向いているよ。",
 "link": [
  "s-ma-state",
  "s-ma-sum"
 ]
});
NOTES.push({
 "id": "s-ma-gas",
 "s": "理",
 "u": "物質",
 "t": "気体の集め方と確かめ方",
 "for": [
  "SQ|化学/物質"
 ],
 "kw": [
  "気体",
  "窒素",
  "酸素",
  "水素",
  "アンモニア",
  "塩素",
  "置換法",
  "石灰水",
  "線香",
  "ヨウ素液",
  "リトマス紙",
  "塩化コバルト",
  "マッチ",
  "二酸化炭素",
  "デンプン"
 ],
 "point": "水にとけにくければ水上置換。とけやすいときは、空気より軽ければ上方、重ければ下方置換。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 224\"><rect x=\"15\" y=\"135\" width=\"88\" height=\"34\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><rect x=\"53\" y=\"98\" width=\"28\" height=\"37\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><polyline points=\"14,118 14,170 104,170 104,118\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><polyline points=\"52,153 52,58 82,58 82,153\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"53\" y1=\"98\" x2=\"81\" y2=\"98\" stroke=\"var(--tx2)\" stroke-width=\"1.5\"/><polyline points=\"28,88 28,162 67,162 67,146\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"28\" y1=\"58\" x2=\"28\" y2=\"73\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"28,82 23,72 33,72\" fill=\"var(--pink)\"/><circle cx=\"60\" cy=\"70\" r=\"3\" fill=\"var(--pink)\"/><circle cx=\"74\" cy=\"74\" r=\"3\" fill=\"var(--pink)\"/><circle cx=\"62\" cy=\"86\" r=\"3\" fill=\"var(--pink)\"/><circle cx=\"75\" cy=\"89\" r=\"3\" fill=\"var(--pink)\"/><circle cx=\"67\" cy=\"137\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"63\" cy=\"124\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"70\" cy=\"111\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"59\" y=\"194\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">水上置換法</text><text x=\"59\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水にとけにくい</text><polyline points=\"150,128 150,50 190,50 190,128\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"170\" y1=\"176\" x2=\"170\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"170\" y1=\"76\" x2=\"170\" y2=\"67\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"170,58 175,68 165,68\" fill=\"var(--pink)\"/><circle cx=\"160\" cy=\"60\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"180\" cy=\"60\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"160\" cy=\"76\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"180\" cy=\"76\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><line x1=\"158\" y1=\"100\" x2=\"158\" y2=\"133\" stroke=\"var(--tx2)\" stroke-width=\"2\"/><polygon points=\"158,140 154,132 162,132\" fill=\"var(--tx2)\"/><text x=\"170\" y=\"194\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">上方置換法</text><text x=\"170\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">空気より軽い</text><polyline points=\"250,50 250,130 290,130 290,50\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"270\" y1=\"36\" x2=\"270\" y2=\"118\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"270\" y1=\"12\" x2=\"270\" y2=\"25\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"270,34 265,24 275,24\" fill=\"var(--pink)\"/><circle cx=\"260\" cy=\"120\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"280\" cy=\"120\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"260\" cy=\"104\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><circle cx=\"280\" cy=\"104\" r=\"3\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"0\"/><line x1=\"256\" y1=\"46\" x2=\"256\" y2=\"29\" stroke=\"var(--tx2)\" stroke-width=\"2\"/><polygon points=\"256,22 260,30 252,30\" fill=\"var(--tx2)\"/><text x=\"270\" y=\"194\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">下方置換法</text><text x=\"270\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">空気より重い</text></svg>",
   "cap": "気体の集め方（ピンク＝集める気体、灰色の矢印＝追い出される空気）"
  },
  {
   "k": "table",
   "head": [
    "気体",
    "集め方",
    "確かめ方"
   ],
   "rows": [
    [
     "酸素",
     "水上置換法",
     "線香が激しく燃える"
    ],
    [
     "二酸化炭素",
     "下方置換（水上も可）",
     "石灰水が白くにごる"
    ],
    [
     "水素",
     "水上置換法",
     "火を近づけると音を立てて燃える"
    ],
    [
     "アンモニア",
     "上方置換法",
     "赤色リトマス紙が青くなる"
    ]
   ],
   "cap": "おもな気体"
  },
  {
   "k": "table",
   "head": [
    "使うもの",
    "何がわかる",
    "変化"
   ],
   "rows": [
    [
     "石灰水",
     "二酸化炭素",
     "白くにごる"
    ],
    [
     "塩化コバルト紙",
     "水",
     "青→赤（桃）色"
    ],
    [
     "ヨウ素液",
     "デンプン",
     "青紫色"
    ],
    [
     "水でぬらした赤色リトマス紙",
     "アンモニア（アルカリ性）",
     "赤→青"
    ]
   ],
   "cap": "確かめる薬品と色"
  }
 ],
 "body": [
  "気体を集めるときは、まず**水にとけるか**を考える。とけにくいなら水上置換法。とけやすいなら、空気より軽ければ上方置換、重ければ下方置換。",
  "空気は、体積で窒素が約78%、酸素が約21%。空気より軽い気体は上にたまり、重い気体は下にたまる。",
  "気体のつくり方：石灰石＋うすい塩酸→二酸化炭素、亜鉛＋うすい塩酸→水素、二酸化マンガン＋うすい過酸化水素水→酸素。加熱してつくるときは、先にガラス管を水から出してから火を消す（水の逆流を防ぐ）。"
 ],
 "miss": "アンモニアは水に非常にとけやすいので、水上置換法は使えない。二酸化炭素は水に少しとけるけど、空気より重いから、下方置換法で集められる。",
 "more": "空気の約5分の1が酸素。酸素の中で線香が激しく燃えるのは、酸素に燃えるのを助けるはたらきがあるから。酸素自身は燃えないよ。",
 "link": [
  "s-ma-conc",
  "s-ch-decomp"
 ]
});
NOTES.push({
 "id": "s-ch-sum",
 "s": "理",
 "u": "化学変化",
 "t": "化学変化のまとめ",
 "for": [
  "SQ|化学/化学変化"
 ],
 "kw": [
  "発熱反応",
  "吸熱反応",
  "触媒",
  "化合物",
  "単体"
 ],
 "point": "化学変化では、物質が別の物質に変わる。原子の組み合わせが変わるだけで、種類と数は変わらない。",
 "fig": [
  {
   "k": "table",
   "head": [
    "変化",
    "ようす",
    "例"
   ],
   "rows": [
    [
     "分解",
     "1つの物質が2つ以上に",
     "2H₂O→2H₂＋O₂"
    ],
    [
     "化合",
     "2つ以上が結びつく",
     "Fe＋S→FeS"
    ],
    [
     "酸化",
     "酸素と結びつく",
     "2Cu＋O₂→2CuO"
    ],
    [
     "還元",
     "酸化物が酸素を失う",
     "2CuO＋C→2Cu＋CO₂"
    ]
   ],
   "cap": "化学変化の種類"
  },
  {
   "k": "vs",
   "a": [
    "単体",
    [
     "1種類の元素だけ",
     "O₂・H₂・Cu・Fe"
    ]
   ],
   "b": [
    "化合物",
    [
     "2種類以上の元素",
     "H₂O・CO₂・NaCl"
    ]
   ],
   "cap": "単体と化合物"
  }
 ],
 "body": [
  "化学変化は、分解・化合・酸化・還元など。どれも**原子の組み合わせ**が変わって、別の物質になる。",
  "熱を出して温度が上がる**発熱反応**と、熱を吸収して温度が下がる**吸熱反応**がある。化学かいろは発熱反応。",
  "**触媒**は、それ自身は変化せず、反応を速める物質。過酸化水素水から酸素を出すときの、二酸化マンガンがその例。"
 ],
 "miss": "「分子」と「原子」を混ぜない。水H₂Oは分子、H・Oは原子。銅Cuのように、分子にならず原子が集まる物質もある。",
 "more": "ものが燃えるのも酸化の1つ。さびは、ゆっくり起こる酸化。どちらも、酸素と結びつく変化だよ。",
 "link": [
  "s-ch-formula",
  "s-ch-decomp",
  "s-ch-oxid"
 ]
});
NOTES.push({
 "id": "s-ch-formula",
 "s": "理",
 "u": "化学変化",
 "t": "化学式と化学反応式",
 "for": [
  "SQ|化学/化学変化"
 ],
 "kw": [
  "化学式",
  "反応式",
  "式は？",
  "化学式は？",
  "分子1個"
 ],
 "point": "反応式は、左右で原子の種類と数をそろえて書く。そろえるときは、係数（前の数字）をつける。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 212\"><circle cx=\"50\" cy=\"60\" r=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"36\" cy=\"78\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"64\" cy=\"78\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"110\" cy=\"60\" r=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"96\" cy=\"78\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"124\" cy=\"78\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"80\" y=\"116\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">2H₂O</text><line x1=\"146\" y1=\"70\" x2=\"181\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"3\"/><polygon points=\"192,70 180,76 180,64\" fill=\"var(--ink)\"/><circle cx=\"214\" cy=\"50\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"50\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"214\" cy=\"90\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"228\" cy=\"90\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"247\" y=\"76\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\">＋</text><circle cx=\"272\" cy=\"70\" r=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"296\" cy=\"70\" r=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"221\" y=\"116\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">2H₂</text><text x=\"284\" y=\"116\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">O₂</text><text x=\"170\" y=\"150\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水分子2個 → 水素分子2個＋酸素分子1個</text><text x=\"170\" y=\"172\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水素原子4個・酸素原子2個（左右で同じ）</text><circle cx=\"40\" cy=\"196\" r=\"7\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"52\" y=\"201\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">水素原子H</text><circle cx=\"170\" cy=\"196\" r=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"188\" y=\"201\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">酸素原子O</text></svg>",
   "cap": "水の分解 2H₂O→2H₂＋O₂：原子の組み合わせが変わるだけ"
  },
  {
   "k": "flow",
   "steps": [
    "①物質名で書く",
    "②化学式に直す",
    "③左右の原子の数をそろえる（係数）"
   ],
   "cap": "反応式の書き方"
  },
  {
   "k": "table",
   "head": [
    "物質",
    "化学式",
    "原子の数"
   ],
   "rows": [
    [
     "水",
     "H₂O",
     "H2・O1"
    ],
    [
     "二酸化炭素",
     "CO₂",
     "C1・O2"
    ],
    [
     "アンモニア",
     "NH₃",
     "N1・H3"
    ],
    [
     "炭酸水素ナトリウム",
     "NaHCO₃",
     "Na1・H1・C1・O3"
    ],
    [
     "炭酸ナトリウム",
     "Na₂CO₃",
     "Na2・C1・O3"
    ]
   ],
   "cap": "化学式の読み方"
  }
 ],
 "body": [
  "化学式の小さい数字は、その原子の数。H₂Oは、Hが2個とOが1個。大きい数字（係数）は、その分子の個数だよ。",
  "反応式は、①物質名で書く ②化学式に直す ③左右の原子の数をそろえる、の順。水の分解なら 2H₂O→2H₂＋O₂。左右とも H4個・O2個で、合っているね。"
 ],
 "miss": "数をそろえるときは、化学式の小さい数字は変えず、前に係数をつける。H₂OをH₂O₂にすると、別の物質（過酸化水素）になってしまう。",
 "more": "質量保存の法則が成り立つのは、反応の前後で原子の種類と数が変わらないから。反応式の左右で原子の数をそろえる理由も、同じだよ。",
 "link": [
  "s-ch-decomp",
  "s-ch-ratio"
 ]
});
NOTES.push({
 "id": "s-ch-decomp",
 "s": "理",
 "u": "化学変化",
 "t": "分解（熱分解・電気分解）",
 "for": [
  "SQ|化学/化学変化"
 ],
 "kw": [
  "分解",
  "炭酸水素ナトリウム",
  "酸化銀",
  "電気分解",
  "熱分解",
  "炭酸ナトリウム",
  "石灰水",
  "塩化コバルト"
 ],
 "point": "1つの物質が2つ以上の物質に分かれる変化。加熱なら熱分解、電流を流せば電気分解。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 222\"><polygon points=\"71.8,38.6 105.6,52.1 94.4,79.9 60.7,66.4\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".8\"/><polyline points=\"190.6,86.1 65.6,36.1 54.4,63.9 179.4,113.9\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><polygon points=\"191.1,84.7 204.1,89.9 191.9,120.5 178.9,115.3\" fill=\"var(--tx2)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"164.4\" cy=\"100.7\" r=\"2.5\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1\"/><circle cx=\"170.7\" cy=\"103.2\" r=\"2.5\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1\"/><circle cx=\"176.9\" cy=\"105.7\" r=\"2.5\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1\"/><rect x=\"68\" y=\"150\" width=\"24\" height=\"30\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><polygon points=\"72,150 79,90 86,150\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><polyline points=\"198,105.2 228,105.2 228,181 251,181 251,164\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\"/><polyline points=\"216,148 216,190 316,190 316,148\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"217\" y=\"160\" width=\"98\" height=\"29\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><rect x=\"239\" y=\"140\" width=\"24\" height=\"20\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".3\"/><polyline points=\"238,172 238,116 264,116 264,172\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><circle cx=\"251\" cy=\"156\" r=\"2.5\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"248\" cy=\"147\" r=\"2.5\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"14\" y=\"24\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">炭酸水素ナトリウム</text><text x=\"268\" y=\"134\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">二酸化炭素</text><text x=\"170\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">試験管の口を少し下げる</text><text x=\"158\" y=\"126\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水</text></svg>",
   "cap": "炭酸水素ナトリウムの熱分解"
  },
  {
   "k": "table",
   "head": [
    "物質",
    "方法",
    "できるもの"
   ],
   "rows": [
    [
     "炭酸水素ナトリウム",
     "加熱",
     "炭酸ナトリウム＋水＋二酸化炭素"
    ],
    [
     "酸化銀",
     "加熱",
     "銀（白色）＋酸素"
    ],
    [
     "水",
     "電気分解",
     "水素＋酸素（体積比2：1）"
    ]
   ],
   "cap": "分解の例"
  }
 ],
 "body": [
  "炭酸水素ナトリウムを加熱すると、炭酸ナトリウム（白い固体）・水・二酸化炭素に分解する。二酸化炭素は石灰水を白くにごらせる。",
  "口に水がつくので、試験管の口を少し下げる。水が加熱している部分に流れこむと、試験管が割れるからだよ。",
  "酸化銀は、加熱すると白い銀と酸素に分かれる。水は電気分解で、水素と酸素に分かれる。"
 ],
 "miss": "水の電気分解で、水素と酸素の「体積比」は2：1だけど、「質量比」は1：8。体積と質量を取りちがえないで。",
 "more": "炭酸水素ナトリウム（重曹）は、ふくらし粉に使われる。熱で分解して出る二酸化炭素が、生地をふくらませるんだ。",
 "link": [
  "s-ch-formula",
  "s-ch-conserve"
 ]
});
NOTES.push({
 "id": "s-ch-oxid",
 "s": "理",
 "u": "化学変化",
 "t": "酸化と還元",
 "for": [
  "SQ|化学/化学変化"
 ],
 "kw": [
  "酸化",
  "還元",
  "燃焼",
  "酸化物",
  "酸化銅"
 ],
 "point": "物質が酸素と結びつくのが酸化、酸化物から酸素がとれるのが還元。2つは同時に起こる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 206\"><rect x=\"10\" y=\"52\" width=\"60\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".7\"/><text x=\"40\" y=\"76\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">2CuO</text><text x=\"88\" y=\"76\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\">＋</text><rect x=\"106\" y=\"52\" width=\"40\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".7\"/><text x=\"126\" y=\"76\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">C</text><line x1=\"160\" y1=\"70\" x2=\"180\" y2=\"70\" stroke=\"var(--ink)\" stroke-width=\"3\"/><polygon points=\"190,70 179,75.5 179,64.5\" fill=\"var(--ink)\"/><rect x=\"200\" y=\"52\" width=\"50\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".7\"/><text x=\"225\" y=\"76\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">2Cu</text><text x=\"268\" y=\"76\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\">＋</text><rect x=\"282\" y=\"52\" width=\"50\" height=\"36\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".7\"/><text x=\"307\" y=\"76\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">CO₂</text><path d=\"M40 94 Q83 154 118.9 106.4\" fill=\"none\" stroke=\"var(--pink)\" stroke-width=\"3.5\"/><polygon points=\"126,98 123,109.9 114.7,102.8\" fill=\"var(--pink)\" stroke=\"var(--pink)\" stroke-width=\"1\"/><text x=\"83\" y=\"148\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">酸素</text><text x=\"170\" y=\"176\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">CuO：酸素を失う → 還元</text><text x=\"170\" y=\"198\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">C：酸素と結びつく → 酸化</text></svg>",
   "cap": "酸化銅と炭素を加熱：酸素が酸化銅から炭素へうつる"
  },
  {
   "k": "table",
   "head": [
    "変化",
    "ようす",
    "反応式の例"
   ],
   "rows": [
    [
     "酸化",
     "物質が酸素と結びつく",
     "2Cu＋O₂→2CuO"
    ],
    [
     "燃焼",
     "熱や光を出す激しい酸化",
     "2Mg＋O₂→2MgO"
    ],
    [
     "還元",
     "酸化物が酸素を失う",
     "2CuO＋C→2Cu＋CO₂"
    ]
   ],
   "cap": "酸化・燃焼・還元"
  }
 ],
 "body": [
  "物質が酸素と結びつく変化が**酸化**。熱や光を出して激しく酸化するのが**燃焼**。酸化でできた物質を**酸化物**という。",
  "酸化物から酸素をうばう変化が**還元**。酸化銅と炭素を加熱すると、酸化銅は還元されて銅になり、炭素は酸化されて二酸化炭素になる。"
 ],
 "miss": "酸化と還元は、かならず同時に起こる。酸素を失う側（酸化物）が還元、酸素を受け取る側が酸化。相手を見て判断しよう。",
 "more": "赤茶色の銅が黒くなるのは酸化、黒い酸化銅が赤色の銅にもどるのは還元。色の変化から、酸素が出入りしたことがわかるよ。",
 "link": [
  "s-ch-formula",
  "s-ch-ratio"
 ]
});
NOTES.push({
 "id": "s-ch-ratio",
 "s": "理",
 "u": "化学変化",
 "t": "結びつく質量の比",
 "for": [
  "SQ|化学/化学変化",
  "G|chem_ratio"
 ],
 "kw": [
  "質量の比",
  "結びつく",
  "過不足",
  "比（"
 ],
 "point": "物質が結びつく質量の比は決まっている。銅：酸素＝4：1、マグネシウム：酸素＝3：2。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 184\"><text x=\"170\" y=\"20\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">結びつく質量の比（1g＝1マス）</text><text x=\"142\" y=\"52\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">銅：酸素</text><rect x=\"150\" y=\"34\" width=\"44\" height=\"26\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><rect x=\"194\" y=\"34\" width=\"11\" height=\"26\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><text x=\"172\" y=\"52\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4</text><text x=\"199.5\" y=\"52\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">1</text><text x=\"213\" y=\"52\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">合計5g</text><text x=\"142\" y=\"88\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">マグネシウム：酸素</text><rect x=\"150\" y=\"70\" width=\"33\" height=\"26\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><rect x=\"183\" y=\"70\" width=\"22\" height=\"26\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><text x=\"166.5\" y=\"88\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">3</text><text x=\"194\" y=\"88\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">2</text><text x=\"213\" y=\"88\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">合計5g</text><text x=\"142\" y=\"124\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">水素：酸素</text><rect x=\"150\" y=\"106\" width=\"11\" height=\"26\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><rect x=\"161\" y=\"106\" width=\"88\" height=\"26\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><text x=\"155.5\" y=\"124\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">1</text><text x=\"205\" y=\"124\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">8</text><text x=\"257\" y=\"124\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">合計9g</text><text x=\"142\" y=\"160\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">鉄：硫黄</text><rect x=\"150\" y=\"142\" width=\"77\" height=\"26\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><rect x=\"227\" y=\"142\" width=\"44\" height=\"26\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".8\"/><text x=\"188.5\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">7</text><text x=\"249\" y=\"160\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">4</text><text x=\"279\" y=\"160\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">合計11g</text></svg>",
   "cap": "左の色（先の物質）：右の色（酸素や硫黄）の質量の比"
  },
  {
   "k": "steps",
   "rows": [
    [
     "Mg 12g → 酸素は？",
     "12÷3×2＝8g"
    ],
    [
     "できる酸化マグネシウム",
     "12＋8＝20g"
    ],
    [
     "銅 6g → 酸素は？",
     "6÷4×1＝1.5g"
    ]
   ],
   "cap": "比の計算の例"
  }
 ],
 "body": [
  "金属が酸素と結びつくとき、質量の比はいつも決まっている。銅：酸素＝4：1、マグネシウム：酸素＝3：2。",
  "**比の計算**：マグネシウム12gなら、12÷3×2＝8gの酸素と結びつく。できる酸化マグネシウムは 12＋8＝20g。",
  "水素：酸素＝1：8、炭素：酸素＝3：8、鉄：硫黄＝7：4。水素3gと酸素29gなら、使われる酸素は 3×8＝24g。残りの5gは、反応せずに余る。"
 ],
 "miss": "比の前後を取りちがえない。「銅：酸素＝4：1」なら、銅が4のとき酸素は1。まず「1あたり」を出してからかけると安全。",
 "more": "比がいつも一定なのは、原子1個の質量が決まっていて、結びつく原子の数の比も決まっているから。高校では「定比例の法則」と習うよ。",
 "link": [
  "s-ch-conserve",
  "s-ch-formula"
 ]
});
NOTES.push({
 "id": "s-ch-conserve",
 "s": "理",
 "u": "化学変化",
 "t": "質量保存の法則",
 "for": [
  "SQ|化学/化学変化"
 ],
 "kw": [
  "質量",
  "塩酸",
  "密閉",
  "ふた",
  "増える",
  "減る",
  "質量保存",
  "固体の質量"
 ],
 "point": "化学変化の前後で、物質全体の質量は変わらない。気体が出入りすると、はかった質量は変わる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 206\"><text x=\"85\" y=\"22\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">密閉容器</text><text x=\"255\" y=\"22\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">ふたなし（開放）</text><rect x=\"55\" y=\"76\" width=\"60\" height=\"60\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"50\" y1=\"73.5\" x2=\"120\" y2=\"73.5\" stroke=\"var(--ink)\" stroke-width=\"5\"/><circle cx=\"70\" cy=\"120\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"88\" cy=\"106\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"102\" cy=\"122\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><polyline points=\"225,76 225,136 285,136 285,76\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><line x1=\"240\" y1=\"70\" x2=\"240\" y2=\"47\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"240,38 245,48 235,48\" fill=\"var(--pink)\"/><line x1=\"255\" y1=\"70\" x2=\"255\" y2=\"47\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"255,38 260,48 250,48\" fill=\"var(--pink)\"/><line x1=\"270\" y1=\"70\" x2=\"270\" y2=\"47\" stroke=\"var(--pink)\" stroke-width=\"3\"/><polygon points=\"270,38 275,48 265,48\" fill=\"var(--pink)\"/><circle cx=\"240\" cy=\"122\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"258\" cy=\"108\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><circle cx=\"272\" cy=\"122\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"85\" y=\"164\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">前 100g → 後 100g</text><text x=\"85\" y=\"188\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">変わらない</text><text x=\"255\" y=\"164\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">前 100g → 後 98g</text><text x=\"255\" y=\"188\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">減る（気体が出た）</text></svg>",
   "cap": "炭酸水素ナトリウム＋塩酸：二酸化炭素が出るので、ふたなしでは軽くなる"
  },
  {
   "k": "table",
   "head": [
    "反応",
    "質量",
    "理由"
   ],
   "rows": [
    [
     "金属を燃やす",
     "増える",
     "酸素が結びつく"
    ],
    [
     "炭酸水素Na＋塩酸（ふたなし）",
     "減る",
     "気体が出る"
    ],
    [
     "同じ反応（密閉）",
     "変わらない",
     "気体が出ない"
    ],
    [
     "酸化銅＋炭素を加熱",
     "減る",
     "CO₂が出る"
    ],
    [
     "炭酸水素Naを加熱",
     "減る",
     "水とCO₂が出る"
    ]
   ],
   "cap": "残ったものの質量をくらべたとき"
  }
 ],
 "body": [
  "化学変化では、原子の組み合わせが変わるだけで、原子の種類と数は変わらない。だから全体の質量は、反応の前後で同じ。",
  "ふたをあけて反応させると、発生した二酸化炭素が空気中に出て、はかった質量は**減る**。密閉すれば**変わらない**。",
  "スチールウールや銅を燃やすと、酸素が結びついて、質量は**増える**。"
 ],
 "miss": "「質量が変わった＝法則がウソ」ではない。出ていった気体や、結びついた気体の質量を入れれば、全体は同じだよ。",
 "more": "ろうそくが燃えてなくなるように見えるのは、二酸化炭素と水蒸気になって空気中に出るから。出たものと使った酸素まで集めてはかれば、質量は変わらない。",
 "link": [
  "s-ch-ratio",
  "s-ch-oxid"
 ]
});
NOTES.push({
 "id": "s-io-sum",
 "s": "理",
 "u": "イオン",
 "t": "イオンとは？（原子のつくり）",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "電解質",
  "電離",
  "原子核",
  "陽子",
  "中性子",
  "電子",
  "陽イオン",
  "陰イオン"
 ],
 "point": "原子が電子を失うと陽イオン、受け取ると陰イオン。電解質は水にとけて電離し、電流が流れる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 240\"><rect x=\"20\" y=\"6\" width=\"12\" height=\"12\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"38\" y=\"17\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">陽子（＋）</text><rect x=\"130\" y=\"6\" width=\"12\" height=\"12\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"148\" y=\"17\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">電子（−）</text><text x=\"305\" y=\"17\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">全体</text><text x=\"84\" y=\"56\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">Na原子</text><rect x=\"92\" y=\"34\" width=\"88\" height=\"14\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"186\" y=\"46\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">11</text><rect x=\"92\" y=\"52\" width=\"88\" height=\"14\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"186\" y=\"64\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">11</text><text x=\"305\" y=\"56\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">0</text><text x=\"84\" y=\"106\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">Na⁺</text><rect x=\"92\" y=\"84\" width=\"88\" height=\"14\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"186\" y=\"96\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">11</text><rect x=\"92\" y=\"102\" width=\"80\" height=\"14\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"178\" y=\"114\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">10</text><text x=\"305\" y=\"106\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">＋1</text><text x=\"84\" y=\"156\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">Cl原子</text><rect x=\"92\" y=\"134\" width=\"136\" height=\"14\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"234\" y=\"146\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">17</text><rect x=\"92\" y=\"152\" width=\"136\" height=\"14\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"234\" y=\"164\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">17</text><text x=\"305\" y=\"156\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">0</text><text x=\"84\" y=\"206\" font-size=\"14\" text-anchor=\"end\" fill=\"var(--ink)\">Cl⁻</text><rect x=\"92\" y=\"184\" width=\"136\" height=\"14\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"234\" y=\"196\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">17</text><rect x=\"92\" y=\"202\" width=\"144\" height=\"14\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".85\"/><text x=\"242\" y=\"214\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">18</text><text x=\"305\" y=\"206\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">−1</text></svg>",
   "cap": "陽子と電子の数がずれると、電気を帯びる（イオンになる）"
  },
  {
   "k": "flow",
   "steps": [
    "電解質（食塩など）",
    "水にとける",
    "電離して、陽イオンと陰イオンに分かれる",
    "イオンが動くので、電流が流れる"
   ],
   "cap": "電離"
  },
  {
   "k": "vs",
   "a": [
    "電解質",
    [
     "水にとけると電離する",
     "水溶液に電流が流れる",
     "食塩・塩化水素・水酸化ナトリウム"
    ]
   ],
   "b": [
    "非電解質",
    [
     "電離しない",
     "水溶液に電流が流れない",
     "砂糖・エタノール"
    ]
   ],
   "cap": "電解質と非電解質"
  }
 ],
 "body": [
  "原子は、＋の**陽子**と電気をもたない**中性子**でできた**原子核**と、そのまわりの−の**電子**でできている。陽子の数＝電子の数だから、全体では電気を帯びない。",
  "電子を失うと＋が余って**陽イオン**、受け取ると−が余って**陰イオン**になる。動くのは電子で、陽子は動かない。"
 ],
 "miss": "陽イオンは「陽子がふえた」のではなく、電子が減ったもの。ナトリウム原子（陽子11個）が電子を1個失うと、Na⁺になる。",
 "more": "砂糖やエタノールは水にとけてもイオンにならない（非電解質）から、電流が流れない。食塩水が電気を通すのは、Na⁺とCl⁻が自由に動けるからだよ。",
 "link": [
  "s-io-formula",
  "s-io-elec"
 ]
});
NOTES.push({
 "id": "s-io-formula",
 "s": "理",
 "u": "イオン",
 "t": "イオン式と電離式",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "イオン式",
  "電離式",
  "表す式",
  "表すイオン式",
  "イオン式）",
  "電離するようす"
 ],
 "point": "イオンを表す化学式（イオン式）は、元素記号の右上に、出入りした電子の数と＋−をつける。電離式は、左右の電気の合計が等しい。",
 "fig": [
  {
   "k": "table",
   "head": [
    "陽イオン",
    "式",
    "陰イオン",
    "式"
   ],
   "rows": [
    [
     "水素イオン",
     "H⁺",
     "塩化物イオン",
     "Cl⁻"
    ],
    [
     "ナトリウムイオン",
     "Na⁺",
     "水酸化物イオン",
     "OH⁻"
    ],
    [
     "銅イオン",
     "Cu²⁺",
     "硫酸イオン",
     "SO₄²⁻"
    ],
    [
     "亜鉛イオン",
     "Zn²⁺",
     "硝酸イオン",
     "NO₃⁻"
    ],
    [
     "マグネシウムイオン",
     "Mg²⁺",
     "炭酸イオン",
     "CO₃²⁻"
    ]
   ],
   "cap": "おもなイオン"
  },
  {
   "k": "steps",
   "rows": [
    [
     "HCl → H⁺＋Cl⁻",
     "H⁺が出るから酸"
    ],
    [
     "NaOH → Na⁺＋OH⁻",
     "OH⁻が出るからアルカリ"
    ],
    [
     "NaCl → Na⁺＋Cl⁻",
     "＋1と−1で0"
    ],
    [
     "CuCl₂ → Cu²⁺＋2Cl⁻",
     "＋2と−2で0"
    ],
    [
     "H₂SO₄ → 2H⁺＋SO₄²⁻",
     "＋2と−2で0"
    ],
    [
     "Ba(OH)₂ → Ba²⁺＋2OH⁻",
     "＋2と−2で0"
    ]
   ],
   "cap": "電離式（左右とも電気の合計は0）"
  }
 ],
 "body": [
  "Na⁺は電子を1個失った形、Cu²⁺は2個失った形、Cl⁻は電子を1個受け取った形。右上の数字が、出入りした電子の数だよ。",
  "電離式は、左右で原子の数と、電気の合計をそろえる。CuCl₂→Cu²⁺＋2Cl⁻ は、右の電気が（＋2）＋（−1）×2＝0。"
 ],
 "miss": "Cl⁻が2個のときは、前に係数「2」をつけて 2Cl⁻ と書く。Cl⁻²のように、右上に数字をつけないよう注意。",
 "more": "SO₄²⁻や OH⁻ のように、いくつかの原子がまとまって電気を帯びるイオンもある。酸・アルカリ・塩の名前とセットで覚えると楽だよ。",
 "link": [
  "s-io-sum",
  "s-io-acid"
 ]
});
NOTES.push({
 "id": "s-io-elec",
 "s": "理",
 "u": "イオン",
 "t": "電気分解（塩化銅・水）",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "電気分解",
  "陽極",
  "陰極",
  "塩化銅",
  "塩素",
  "水酸化ナトリウムを加えた水",
  "赤色"
 ],
 "point": "電気分解では、陽イオンが陰極（−）に、陰イオンが陽極（＋）に引きよせられる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 236\"><rect x=\"90\" y=\"70\" width=\"160\" height=\"100\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\"/><rect x=\"91\" y=\"90\" width=\"158\" height=\"79\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".28\"/><rect x=\"125\" y=\"44\" width=\"14\" height=\"106\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"201\" y=\"44\" width=\"14\" height=\"106\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"122\" y=\"104\" width=\"20\" height=\"46\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"1.5\" opacity=\".9\"/><circle cx=\"228\" cy=\"128\" r=\"4\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"232\" cy=\"108\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"226\" cy=\"146\" r=\"3\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><circle cx=\"236\" cy=\"122\" r=\"2.5\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><polyline points=\"132,44 132,20 160,20\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><polyline points=\"172,20 208,20 208,44\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2\"/><line x1=\"160\" y1=\"12\" x2=\"160\" y2=\"28\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><line x1=\"172\" y1=\"6\" x2=\"172\" y2=\"34\" stroke=\"var(--ink)\" stroke-width=\"3.5\"/><text x=\"112\" y=\"62\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">陰極（−）</text><text x=\"224\" y=\"62\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">陽極（＋）</text><text x=\"82\" y=\"124\" font-size=\"13\" text-anchor=\"end\" fill=\"var(--ink)\">銅がつく</text><line x1=\"86\" y1=\"120\" x2=\"120\" y2=\"120\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"258\" y=\"134\" font-size=\"13\" text-anchor=\"start\" fill=\"var(--ink)\">塩素</text><text x=\"170\" y=\"106\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">Cu²⁺</text><line x1=\"190\" y1=\"114\" x2=\"157\" y2=\"114\" stroke=\"var(--pink)\" stroke-width=\"2.5\"/><polygon points=\"148,114 158,109 158,119\" fill=\"var(--pink)\"/><text x=\"170\" y=\"152\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">Cl⁻</text><line x1=\"148\" y1=\"160\" x2=\"183\" y2=\"160\" stroke=\"var(--cyan)\" stroke-width=\"2.5\"/><polygon points=\"192,160 182,165 182,155\" fill=\"var(--cyan)\"/><text x=\"170\" y=\"196\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">塩化銅水溶液</text><text x=\"170\" y=\"218\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">陽イオンは陰極へ、陰イオンは陽極へ</text></svg>",
   "cap": "塩化銅水溶液の電気分解：陰極に銅、陽極から塩素"
  },
  {
   "k": "table",
   "head": [
    "",
    "塩化銅水溶液",
    "水（NaOH入り）"
   ],
   "rows": [
    [
     "陰極（−）",
     "銅（赤色）",
     "水素（2倍の体積）"
    ],
    [
     "陽極（＋）",
     "塩素",
     "酸素"
    ]
   ],
   "cap": "できるもの"
  }
 ],
 "body": [
  "塩化銅水溶液には Cu²⁺ と Cl⁻ がある。陰極には Cu²⁺ が引かれ、電子を受け取って**銅**になる（赤色の固体）。陽極では Cl⁻ が電子を失って**塩素**になる。",
  "水は電気を通しにくいので、水酸化ナトリウムを少し加えて電気分解する。陰極から水素、陽極から酸素が出て、体積比は2：1。"
 ],
 "miss": "陽イオン（＋）は−極（陰極）へ、陰イオン（−）は＋極（陽極）へ引かれる。極の名前とイオンの組み合わせを逆にしないで。",
 "more": "塩素には殺菌作用があり、水道水やプールの消毒に使われる。ただし、塩素は有毒な気体だから、においをかぐときは、手であおいで少しだけ。",
 "link": [
  "s-io-sum",
  "s-io-cell"
 ]
});
NOTES.push({
 "id": "s-io-cell",
 "s": "理",
 "u": "イオン",
 "t": "電池（ダニエル電池）",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "電池",
  "ダニエル",
  "燃料電池",
  "二次電池",
  "セロハン",
  "亜鉛",
  "銅板"
 ],
 "point": "ダニエル電池では、亜鉛板が−極、銅板が＋極。電子は−極から導線を通って＋極へ動く。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 224\"><rect x=\"40\" y=\"90\" width=\"260\" height=\"100\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"3\"/><rect x=\"41\" y=\"91\" width=\"128\" height=\"98\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".25\"/><rect x=\"171\" y=\"91\" width=\"128\" height=\"98\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"0\" opacity=\".2\"/><line x1=\"170\" y1=\"90\" x2=\"170\" y2=\"190\" stroke=\"var(--ink)\" stroke-width=\"2\" stroke-dasharray=\"5 4\"/><text x=\"170\" y=\"82\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">セロハン</text><rect x=\"85\" y=\"60\" width=\"12\" height=\"100\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><rect x=\"243\" y=\"60\" width=\"12\" height=\"100\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2.5\" opacity=\".9\"/><polyline points=\"91,60 91,30 154,30\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><polyline points=\"186,30 249,30 249,60\" fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"2.5\"/><circle cx=\"170\" cy=\"30\" r=\"16\" fill=\"var(--pn)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"36\" font-size=\"16\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">M</text><line x1=\"104\" y1=\"30\" x2=\"128\" y2=\"30\" stroke=\"var(--cyan)\" stroke-width=\"4\"/><polygon points=\"138,30 127,35.5 127,24.5\" fill=\"var(--cyan)\"/><line x1=\"236\" y1=\"30\" x2=\"212\" y2=\"30\" stroke=\"var(--pink)\" stroke-width=\"4\"/><polygon points=\"202,30 213,24.5 213,35.5\" fill=\"var(--pink)\"/><text x=\"120\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電子</text><text x=\"220\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">電流</text><text x=\"105\" y=\"178\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">硫酸亜鉛水溶液</text><text x=\"235\" y=\"178\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">硫酸銅水溶液</text><text x=\"91\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">亜鉛板（−極）</text><text x=\"249\" y=\"212\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">銅板（＋極）</text></svg>",
   "cap": "ダニエル電池：電子と電流の向きは逆"
  },
  {
   "k": "steps",
   "rows": [
    [
     "−極 Zn → Zn²⁺＋2e⁻",
     "亜鉛が電子を出して、イオンになってとけ出す"
    ],
    [
     "＋極 Cu²⁺＋2e⁻ → Cu",
     "銅イオンが電子を受け取り、銅板に付く"
    ]
   ],
   "cap": "それぞれの極で起こること"
  },
  {
   "k": "table",
   "head": [
    "電池",
    "特徴"
   ],
   "rows": [
    [
     "一次電池（乾電池）",
     "使いきり"
    ],
    [
     "二次電池（充電池）",
     "充電してくり返し使える"
    ],
    [
     "燃料電池",
     "水素と酸素から電気と水をつくる"
    ]
   ],
   "cap": "電池の種類"
  }
 ],
 "body": [
  "亜鉛は銅よりイオンになりやすい。亜鉛板では、Zn→Zn²⁺＋2e⁻ と電子を出して、とけ出す。電子は導線を通って銅板へ動く。",
  "銅板では、水溶液中のCu²⁺が電子を受け取って、銅（Cu）になって付く。セロハンは、2つの水溶液が混ざるのを防ぎ、イオンは少しずつ通す。"
 ],
 "miss": "電流の向きは＋極→−極なので、導線の中では電子と逆向き。「電子は亜鉛から銅へ」「電流は銅から亜鉛へ」だよ。",
 "more": "充電できる二次電池（スマホの電池など）は、放電とは逆向きの化学変化を起こして電気をたくわえる。燃料電池は、水素と酸素から電気と水をつくる。",
 "link": [
  "s-io-elec",
  "s-io-formula"
 ]
});
NOTES.push({
 "id": "s-io-acid",
 "s": "理",
 "u": "イオン",
 "t": "酸・アルカリと指示薬",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "水素イオンを生じる",
  "水酸化物イオンを生じる",
  "アルカリ",
  "酸性",
  "指示薬",
  "BTB",
  "フェノールフタレイン",
  "リトマス",
  "pH"
 ],
 "point": "酸はH⁺、アルカリはOH⁻を出す。BTB溶液は、酸性で黄・中性で緑・アルカリ性で青になる。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 168\"><rect x=\"20\" y=\"60\" width=\"150\" height=\"24\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".6\"/><rect x=\"170\" y=\"60\" width=\"150\" height=\"24\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".6\"/><line x1=\"20\" y1=\"84\" x2=\"20\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"41.4\" y1=\"84\" x2=\"41.4\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"62.9\" y1=\"84\" x2=\"62.9\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"84.3\" y1=\"84\" x2=\"84.3\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"105.7\" y1=\"84\" x2=\"105.7\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"127.1\" y1=\"84\" x2=\"127.1\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"148.6\" y1=\"84\" x2=\"148.6\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"170\" y1=\"84\" x2=\"170\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"191.4\" y1=\"84\" x2=\"191.4\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"212.9\" y1=\"84\" x2=\"212.9\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"234.3\" y1=\"84\" x2=\"234.3\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"255.7\" y1=\"84\" x2=\"255.7\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"277.1\" y1=\"84\" x2=\"277.1\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"298.6\" y1=\"84\" x2=\"298.6\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><line x1=\"320\" y1=\"84\" x2=\"320\" y2=\"90\" stroke=\"var(--ink)\" stroke-width=\"1.5\"/><text x=\"95\" y=\"44\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">酸性</text><text x=\"170\" y=\"44\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">中性</text><text x=\"245\" y=\"44\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">アルカリ性</text><text x=\"20\" y=\"108\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">0</text><text x=\"170\" y=\"108\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">7</text><text x=\"320\" y=\"108\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">14</text><text x=\"170\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">BTB溶液の色</text><rect x=\"60\" y=\"138\" width=\"70\" height=\"24\" fill=\"var(--yellow)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"135\" y=\"138\" width=\"70\" height=\"24\" fill=\"var(--green)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><rect x=\"210\" y=\"138\" width=\"70\" height=\"24\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"95\" y=\"155\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--on)\">黄色</text><text x=\"170\" y=\"155\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--on)\">緑色</text><text x=\"245\" y=\"155\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--on)\">青色</text></svg>",
   "cap": "pHと、BTB溶液の色"
  },
  {
   "k": "table",
   "head": [
    "",
    "酸性",
    "中性",
    "アルカリ性"
   ],
   "rows": [
    [
     "BTB溶液",
     "黄色",
     "緑色",
     "青色"
    ],
    [
     "リトマス紙",
     "青→赤",
     "変化なし",
     "赤→青"
    ],
    [
     "フェノールフタレイン",
     "無色",
     "無色",
     "赤色"
    ],
    [
     "pH",
     "7より小",
     "7",
     "7より大"
    ]
   ],
   "cap": "指示薬の色"
  }
 ],
 "body": [
  "酸性の正体は**水素イオンH⁺**、アルカリ性の正体は**水酸化物イオンOH⁻**。H⁺が多いと酸性、OH⁻が多いとアルカリ性になる。",
  "**pH**が7で中性、7より小さいと酸性、大きいとアルカリ性。リトマス紙・BTB溶液・フェノールフタレイン溶液などの**指示薬**で見分ける。"
 ],
 "miss": "フェノールフタレイン溶液は、アルカリ性だけ赤くなる。酸性と中性は、どちらも無色で見分けられないよ。",
 "more": "レモンやお酢は酸性、せっけん水や重曹水はアルカリ性。理科室の薬品だけでなく、身のまわりの液体にも、酸性・アルカリ性があるんだ。",
 "link": [
  "s-io-neut",
  "s-io-formula"
 ]
});
NOTES.push({
 "id": "s-io-neut",
 "s": "理",
 "u": "イオン",
 "t": "中和と塩",
 "for": [
  "SQ|化学/イオン"
 ],
 "kw": [
  "中和",
  "塩",
  "硫酸バリウム",
  "塩化ナトリウム",
  "打ち消し合う",
  "中和のとき"
 ],
 "point": "酸のH⁺とアルカリのOH⁻が結びついて水になる。残ったイオンが結びついたものが塩。",
 "fig": [
  {
   "k": "svg",
   "svg": "<svg viewBox=\"0 0 340 214\"><text x=\"60\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">酸（塩酸）</text><text x=\"150\" y=\"22\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">アルカリ</text><circle cx=\"40\" cy=\"60\" r=\"16\" fill=\"var(--orange)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"40\" y=\"65\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">H⁺</text><circle cx=\"80\" cy=\"60\" r=\"16\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"80\" y=\"65\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">Cl⁻</text><circle cx=\"130\" cy=\"60\" r=\"16\" fill=\"var(--lime)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"130\" y=\"65\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">Na⁺</text><circle cx=\"170\" cy=\"60\" r=\"16\" fill=\"var(--pink)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"65\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">OH⁻</text><line x1=\"110\" y1=\"88\" x2=\"110\" y2=\"108\" stroke=\"var(--ink)\" stroke-width=\"3\"/><polygon points=\"110,118 104.5,107 115.5,107\" fill=\"var(--ink)\"/><text x=\"126\" y=\"108\" font-size=\"14\" text-anchor=\"start\" fill=\"var(--ink)\">中和</text><rect x=\"30\" y=\"128\" width=\"60\" height=\"28\" rx=\"14\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\" opacity=\".6\"/><text x=\"60\" y=\"147\" font-size=\"14\" text-anchor=\"middle\" fill=\"var(--ink)\">H₂O</text><circle cx=\"130\" cy=\"142\" r=\"16\" fill=\"var(--lime)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"130\" y=\"147\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">Na⁺</text><circle cx=\"170\" cy=\"142\" r=\"16\" fill=\"var(--cyan)\" stroke=\"var(--ink)\" stroke-width=\"2\"/><text x=\"170\" y=\"147\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--on)\" font-weight=\"bold\">Cl⁻</text><text x=\"60\" y=\"176\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">水</text><text x=\"205\" y=\"176\" font-size=\"13\" text-anchor=\"middle\" fill=\"var(--ink)\">塩（水にとけたまま）</text><text x=\"170\" y=\"204\" font-size=\"15\" text-anchor=\"middle\" fill=\"var(--ink)\" font-weight=\"bold\">H⁺＋OH⁻→H₂O</text></svg>",
   "cap": "塩酸と水酸化ナトリウム水溶液の中和"
  },
  {
   "k": "table",
   "head": [
    "混ぜた量",
    "液の性質",
    "BTB溶液"
   ],
   "rows": [
    [
     "酸が多い",
     "酸性",
     "黄色"
    ],
    [
     "ちょうど",
     "中性",
     "緑色"
    ],
    [
     "アルカリが多い",
     "アルカリ性",
     "青色"
    ]
   ],
   "cap": "中和のようす"
  }
 ],
 "body": [
  "塩酸（HCl）と水酸化ナトリウム（NaOH）を混ぜると、**H⁺＋OH⁻→H₂O**。残ったNa⁺とCl⁻は、水にとけたまま。水を蒸発させると、**塩**（塩化ナトリウム）の結晶が出る。",
  "酸が多ければ酸性、ちょうどなら中性、アルカリが多ければアルカリ性。BTB溶液を入れた塩酸に水酸化ナトリウム水溶液を加えていくと、黄→緑→青と変わるよ。"
 ],
 "miss": "「塩」は食塩だけの名前ではない。中和でできる、酸の陰イオンとアルカリの陽イオンが結びついた物質の、まとめた名前だよ。",
 "more": "硫酸と水酸化バリウム水溶液を混ぜると、水にとけにくい硫酸バリウムの白い沈殿ができる。イオンが減るので、電流が流れにくくなるんだ。",
 "link": [
  "s-io-acid",
  "s-io-sum"
 ]
});
