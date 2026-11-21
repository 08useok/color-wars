// 8.8: existing EX units move to original Mythic Cat reward stages.
// Keep ownership and levels; award missing units once from any cleared crown.
const LEGEND_EX88_REWARDS=[
 {id:'obsidian',k:133,original:'Ururun Wolf'},
 {id:'selenite',k:165,original:"Li'l Nyandam"},
 {id:'topaz',k:201,original:'Red Riding Mina'},
 {id:'lapis',k:254,original:'Miyamoku Musashi'},
 {id:'garnet',k:323,original:'Mecha-Bun'},
 // 8.8 신규 EX(ex-allies-88.js): 신레전드 보상 자리
 {id:'monochromerainbow',k:390,original:'원시에 깃든 혼'},
 {id:'sunset',k:444,original:'삽 하나에 건 목숨'}
];
function legendEx88Claimed(r){return [1,2,3,4].some(c=>legendProgress[c]?.includes(r.k));}
function recoverLegendEx88(){
 const added=[];
 for(const r of LEGEND_EX88_REWARDS)if(legendEx88Claimed(r)&&!gachaOwns(r.id)){
  if(grantEx(r.id))added.push(r.id);
 }
 return added;
}
for(const r of LEGEND_EX88_REWARDS){
 const i=legendIdx(r.k),stage=STAGES[i],sub=LEGEND_SUBS[legendSubOf(r.k)];
 if(!stage?.legend||stage.legend.k!==r.k)throw Error('Missing EX reward stage '+r.k);
 ACQUIRE_TEXT[r.id]=`${sub.name} · ${stage.name} 첫 클리어 확정 보상`;
 stage.exReward88=r.id;
 stage.desc=(stage.desc||'')+` · 첫 클리어 보상: ${EX_NAME[r.id]} (확정)`;
 LEGEND_STAGES[r.k].desc=stage.desc;
}
{const before=legendFinish;legendFinish=function(win){
 const fresh=!game.ended;before.apply(this,arguments);
 if(fresh&&win)recoverLegendEx88();
};}
// Stage descriptions and codex acquisition text share the same reward table.
{const before=renderLegend;renderLegend=function(){
 before.apply(this,arguments);
 if(!legendSub)return;
 const sub=LEGEND_SUBS[legendSub-1],keys=[];
 for(let k=sub.start;k<sub.start+sub.len;k++)if(legendStageUnlocked(k))keys.push(k);
 const cards=[...$('#stageGrid').children];
 for(const r of LEGEND_EX88_REWARDS)if(r.k>=sub.start&&r.k<sub.start+sub.len){
  const card=cards[keys.indexOf(r.k)];if(!card)continue;
  const text=`EX ${EX_NAME[r.id]} · ${gachaOwns(r.id)?'획득 완료':'첫 클리어 확정 보상'}`;
  const line=document.createElement('small');line.textContent=text;card.append(line);
 }
};}
recoverLegendEx88();
renderTraining();renderNewButtons();renderDeckButtons();
