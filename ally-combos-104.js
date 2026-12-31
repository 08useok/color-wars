// 10.4 콤보 7개. 콤보가 없던 캐릭터끼리 묶었다. 앞의 5개는 사용자가 확정한 표 그대로, 뒤의 2개는 사용자가 더하라고 한 1칸 '대'와 3칸 회계력 중.
// 회계력 업은 원작 수치(소 +10% · 중 +20% · 대 +30%): 적을 쓰러뜨려 받는 돈이 는다. 같은 종류는 더해지고, 회계력 강화와는 곱해진다.
const ALLY_COMBOS104=[
 {id:'clay-hands-104',name:'흙을 빚는 사람들',members:['celadon','terracotta'],attackBonus:.2,effect:'공격력 업 중 (+20%)'},
 {id:'ruin-survey-104',name:'유적 조사단',members:['ochre','umber'],hpBonus:.2,effect:'체력 업 중 (+20%)'},
 {id:'purple-dye-104',name:'보랏빛 염료',members:['tyrianpurple','thistle'],cooldownCut:1.73,effect:'연구력 중 (생산 대기시간 -1.73초)'},
 {id:'cold-dessert-104',name:'차가운 디저트',members:['sherbet','pistachio'],slowDurationBonus:.2,effect:'느려지는 시간 업 중 (+20%)'},
 {id:'ink-scrap-104',name:'먹과 고철의 방어선',members:['indiaink','rust','neonblue'],hpBonus:.3,effect:'체력 업 대 (+30%)'},
 {id:'pearl-shell-104',name:'진주 포탄',members:['pearl'],cannonChargeCut:20,effect:'대포 충전 속도 업 대 (-20초)'},
 {id:'food-market-104',name:'푸드 러쉬 장날',members:['candy','appleblossom','wheat'],bountyBonus:.2,effect:'회계력 업 중 (적을 쓰러뜨려 받는 돈 +20%)'}
];
for(const combo of ALLY_COMBOS104)if(!ALLY_COMBOS.some(c=>c.id===combo.id))ALLY_COMBOS.push(combo);
{const before=accMult;accMult=function(){return before.apply(this,arguments)*(game?.running?1+comboSum(game.allyCombos||[],'bountyBonus'):1);};}
if(typeof renderDeckEditor==='function')renderDeckEditor();
