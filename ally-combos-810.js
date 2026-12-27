// Reuse the existing first-row combo system; no base unit stats are changed.
const ALLY_COMBOS810=[
 {id:'steady-relief-810',name:'끊임없는 교대',members:['mintcyan','slate'],trueFormsOnly:true,cooldownCut:1.73,effect:'연구력 중 (생산 대기시간 -1.73초)'},
 {id:'covering-fire-810',name:'포화 속의 동료',members:['magenta','obsidian','topaz'],trueFormsOnly:true,attackBonus:.1,effect:'공격력 업 소 (+10%)'},
 {id:'hold-the-line-810',name:'버티는 힘',members:['white','brown','peach'],hpBonus:.2,effect:'체력 업 중 (+20%)'},
 {id:'deep-sea-breath-810',name:'깊은 바다의 호흡',members:['indigo','aqua'],trueFormsOnly:true,freezeDurationBonus:.1,slowDurationBonus:.1,effect:'멈추는 시간 업 소 (+10%) · 느려지는 시간 업 소 (+10%)'},
 {id:'metal-reload-103',name:'메탈 사냥 준비',members:['darklilac','silver'],cannonChargeCut:15,effect:'대포 충전 속도 업 중 (-15초)'}
];
for(const combo of ALLY_COMBOS810)if(!ALLY_COMBOS.some(c=>c.id===combo.id))ALLY_COMBOS.push(combo);
if(typeof renderDeckEditor==='function')renderDeckEditor();
