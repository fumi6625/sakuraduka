/* ===== 学校のテストの点数と、出題の調整（画面に触れない部分） =====
   S.sc＝[{d:'2026-09',label,s:{国,数,英,理,社},a:{…学年平均}}]。直近3回を、新しいほど重く（.5/.3/.2）平均して、教科ごとの「苦手度」を出す。
   苦手度 weak＝(72点−平均点)/25（−1〜1）。低い教科は、その教科の日を先に回し、新しい問題を多めに。高い教科は、計算のはじめのレベルを上げる。
   点数は「ようすをみる目安」。決めつけない（人とくらべない・責めない言い方で出す） */
const SC_SJ=['国','数','英','理','社'];
const scSorted=()=>(S.sc||[]).slice().sort((a,b)=>String(a.d).localeCompare(String(b.d)));
function scoreProfile(){
 const L=scSorted().slice(-3).reverse(),W=[.5,.3,.2],out={};
 SC_SJ.forEach(j=>{
  let w=0,m=0;
  L.forEach((x,i)=>{const v=x.s&&x.s[j];if(v===undefined||v===null||v==='')return;m+=(+v)*W[i];w+=W[i]});
  out[j]=w?{m:m/w,n:L.length}:null;
 });
 return out;
}
const scWeak=j=>{const p=scoreProfile()[j];return p?Math.max(-1,Math.min(1,(72-p.m)/25)):0};
/* 新しい問題の数にかける倍率（その教科が苦手なら多め、得意なら少しだけ少なめ）。.85〜1.3 */
const scFactor=j=>1+Math.max(-.15,Math.min(.3,scWeak(j)*.3));
/* 計算の「はじめのレベル」：その教科の点が85点以上なら、Lv.2から（Lv.1ばかりで飽きないように） */
const scStartLv=j=>{const p=scoreProfile()[j];return p&&p.m>=85?2:1};
