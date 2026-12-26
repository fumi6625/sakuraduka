/* 英語のくらべる表（SIM.ePolite・SIM.eMulti：src/js/39-links.js）。書き方は docs/LINKS-SPEC.md */
const EPOL=[
{t:'注文するとき',re:"I'd like|What would you like",L:[[2,'I want pizza.','ピザがほしい。','はっきり言う。家族や友だちに'],[4,"I'd like pizza.",'ピザをお願いします。','お店でよく使う、ていねいな言い方']],n:"I'd like は I would like を短くした形。「〜がほしいのですが」と、やわらかく伝えられるよ。"}];
const EMUL=[
{w:'like',re:'^like$',u:[['I like 〜.','好き','I like soccer.','わたしはサッカーが好きです。'],["I'd like 〜.",'〜がほしいです','I\'d like curry.','カレーをください。']],n:"'d が付くと「ほしい」のていねいな言い方。付かなければ「好き」だよ。"}];
