// 10.5 신레전드 41~43장 마지막 맵에도 고대 개다래 열매·씨앗을 준다(다른 신레전드 장과 같은 규칙). true-legend-108.js 뒤에 불러온다.
for(const sc of TRUELEGEND108_SUBS){
 const k=sc.start+sc.len-1,stage=STAGES[legendIdx(k)];
 if(ANCIENT_FRUIT_STAGES.includes(k))continue;
 ANCIENT_FRUIT_STAGES.push(k);
 stage.desc+=` · ${ANCIENT_FRUIT_ICON}고대 개다래: 첫 클리어 1개, 이후 10% · ${ANCIENT_SEED_ICON}고대 씨앗: 첫 클리어 1개, 이후 30%`;
 LEGEND_STAGES[k].desc=stage.desc;
}
recoverAncientFruit();
recoverAncientSeed();
renderTraining();
renderStageMenu();
