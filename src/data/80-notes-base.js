/* くわしい解説カード（NOTES）。書き方は docs/NOTES-SPEC.md。81〜89 のファイルが NOTES.push({...}) で足していく */
const NOTES=[];
/* 見本（このとおりの形で書く） */
NOTES.push({
 id:'m-lf-rate',s:'数',u:'一次関数',t:'変化の割合って何？',for:['MQ|一次関数','G|lf_rate'],kw:['変化の割合','傾き','増加量'],
 point:'xが1ふえたとき、yがどれだけふえるか。一次関数 y＝ax＋b では、いつも傾き a と同じ。',
 fig:[
  {k:'svg',svg:'<svg viewBox="0 0 340 220"><g stroke="var(--tx2)" stroke-width="1" opacity=".35"><line x1="60" y1="20" x2="60" y2="200"/><line x1="100" y1="20" x2="100" y2="200"/><line x1="140" y1="20" x2="140" y2="200"/><line x1="180" y1="20" x2="180" y2="200"/><line x1="220" y1="20" x2="220" y2="200"/><line x1="20" y1="60" x2="240" y2="60"/><line x1="20" y1="100" x2="240" y2="100"/><line x1="20" y1="140" x2="240" y2="140"/></g><g stroke="var(--ink)" stroke-width="2.5"><line x1="20" y1="180" x2="246" y2="180"/><line x1="60" y1="204" x2="60" y2="16"/></g><line x1="50" y1="160" x2="120" y2="20" stroke="var(--pink)" stroke-width="5"/><line x1="60" y1="140" x2="100" y2="140" stroke="var(--cyan)" stroke-width="5"/><line x1="100" y1="140" x2="100" y2="60" stroke="var(--orange)" stroke-width="5"/><circle cx="60" cy="140" r="5" fill="var(--ink)"/><circle cx="100" cy="60" r="5" fill="var(--ink)"/><text x="112" y="158" font-size="14" text-anchor="middle" fill="var(--ink)">xが1ふえる</text><text x="110" y="106" font-size="14" fill="var(--ink)">yが2ふえる</text><text x="190" y="46" font-size="16" fill="var(--ink)">y＝2x＋1</text><text x="190" y="70" font-size="14" fill="var(--ink)">変化の割合＝2</text><text x="48" y="196" font-size="13" text-anchor="middle" fill="var(--ink)">0</text></svg>',cap:'右に1進むと、上に2あがる。直線だから、どこで調べても同じ「2」になる。'},
  {k:'table',head:['x','1','2','3'],rows:[['y＝2x＋1','3','5','7'],['ふえた数','','＋2','＋2']],cap:'表で見ても、いつも2ずつふえている'}],
 body:['**変化の割合＝yの増加量÷xの増加量**。上の図なら 2÷1＝2。','だから「xの増加量が3のとき、yの増加量は？」ときかれたら、傾き×3 で出せるよ。y＝2x＋1 なら 2×3＝6。'],
 miss:'y＝ax² では、変化の割合は一定ではない。「いつも傾きと同じ」が使えるのは、一次関数（直線）だけ。',
 more:'水そうに同じ勢いで水を入れるときのように、「同じペースでふえる」ものは一次関数。変化の割合は、その「ペース」のこと。速さも「1時間に進む道のり」だから、変化の割合のなかまだよ。',
 link:[]
});
