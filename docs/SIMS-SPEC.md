# 動かせる図（SIM）の書き方

くわしい解説の中で、つまみを指で動かすと図と説明が変わるもの。見本は src/js/37-sims.js の `SIM.lens`（凸レンズ）。使える部品（sT 文字・sL 線・sC 円・sR 四角・sA 矢印・sP 折れ線・sW 外わく・fx1 小数1桁・fx2 小数2桁）もそこにある。

```js
SIM.lf={t:'一次関数のグラフ',s:'数',          // 題と教科（国数英理社）
 for:['MQ|一次関数','G|lf_rate'],              // どの単元の問題に出すか（教材|タグ。前方一致）
 kw:['傾き','切片','グラフ'],                   // 問題・答え・解説・カードの題にこの言葉があるときだけ出る（あてはまる問題だけに出るように、具体的に）
 // q:1 を足すと、カードの題だけに言葉がある問題には出さない（問題・答え・解説に kw があるときだけ）
 c:[{k:'a',t:'傾き a',min:-3,max:3,step:1,v:2,u:''},{k:'m',t:'つなぎ方',opt:['直列','並列'],v:0}], // つまみは1〜3個
 draw(v){ … return{svg:sW(220,s),html:'説明（**太字**と改行 \n が使える）'} }};
```
- **「動かすと何がわかるか」が1つはっきりしている**こと。説明文は、いまの値に合わせて数字とことばが変わり、気づいてほしいきまり（例：「a が大きいほど急」）を太字で言う。4行まで。
- 計算・向き・比は正確に。つまみのはしからはしまで、どの組み合わせでも正しく、文字がはみ出さない・重ならない・NaNにならない。0でわるところに注意。
- svg は横340・縦140〜260（sW）。色は var(--ink --tx2 --pn --on --cyan --yellow --lime --orange --pink --purple --red --green …) だけ。文字は12以上。使えるタグは svg g path line polyline polygon rect circle ellipse text tspan。class・style・id・アニメーション・スクリプトは使わない（opacity・stroke-dasharray・transform は使ってよい）。
- 乱数・日付・画面（document）にさわらない。draw は同じ v なら同じ結果。名前がほかと重ならないように、関数の中で定義する（外に置くときは、教科の頭文字をつけた長めの名前）。
- 中学の範囲・用語で。身近な例を1つ入れるとよい。
- 検査：`node scripts/sims-check.mjs <idの頭>` が「だいじょうぶ」。`node scripts/sims-shots.mjs <出力フォルダ> <idの頭>` で画像にし、**全部 Read で見て**直す。`node scripts/build.mjs && node --test tests/build.test.mjs` も通す（同じ名前の二重宣言がないか）。
