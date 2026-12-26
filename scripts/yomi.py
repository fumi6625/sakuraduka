# 解説をさがす用の、読みの表 src/data/18-yomi.js を作る（pip install pykakasi が要る。読みは画面に出さない）
#   node で言葉を出したもの（1行1語）を標準入力に： python3 scripts/yomi.py < words.txt
import sys, pykakasi, re
K = pykakasi.kakasi(); D = {}
FIX = {'関ヶ原':'せきがはら','大化の改新':'たいかのかいしん','墾田永年私財法':'こんでんえいねんしざいほう','日米修好通商条約':'にちべいしゅうこうつうしょうじょうやく','班田収授':'はんでんしゅうじゅ','御成敗式目':'ごせいばいしきもく','冠位十二階':'かんいじゅうにかい','楽市・楽座':'らくいちらくざ','公事方御定書':'くじかたおさだめがき','係り結び':'かかりむすび','三平方の定理':'さんへいほうのていり','壬申の乱':'じんしんのらん','承久の乱':'じょうきゅうのらん','遣唐使':'けんとうし','凸レンズ':'とつれんず','二酸化炭素':'にさんかたんそ'}
for w in [x.strip() for x in sys.stdin if x.strip()]:
    r = FIX.get(w) or ''.join(t['hira'] for t in K.convert(w))
    if re.fullmatch('[ぁ-んー]+', r) and r != w: D[w] = r
for w, r in FIX.items(): D[w] = r
print('/* 解説をさがす用の読み（scripts/yomi.py で作る。画面には出さない）。漢字|よみ */\nconst YOMI_W=`' + '\n'.join(f'{w}|{r}' for w, r in sorted(D.items())) + '`;')
