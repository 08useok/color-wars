// 10.4 고대 개다래 씨앗: 고대종 대항을 넣는 울슈레 3진(바닐라·에메랄드·앰버)과 10.5 사파이어·로즈의 추가 진화 재료.
// 얻는 곳은 고대 개다래 열매와 같은 신레전드 각 장의 마지막 맵: 첫 클리어 1개 확정(왕관 무관, 장마다 한 번), 다시 클리어하면 30%.
// ancient-catfruit-103.js 뒤에 불러온다. 이미 나온 3진의 재료는 바꾸지 않는다.
const ANCIENT_SEED_KEY='red-battle-ancient-seed-v1',ANCIENT_SEED_REPEAT=.3,ANCIENT_SEED_ICON='🌰';
const ANCIENT_SEED_COST={vanilla:5,emerald:5,amber:5,sapphire:5,rose:5};
Object.assign(ANCIENT_FRUIT_COST,{vanilla:3,emerald:3,amber:3,sapphire:3,rose:3});
const ancientSeed={n:0,got:[]};
try{
 const v=JSON.parse(localStorage.getItem(ANCIENT_SEED_KEY)||'{}');
 if(Number.isSafeInteger(v?.n)&&v.n>0)ancientSeed.n=v.n;
 if(Array.isArray(v?.got))ancientSeed.got=[...new Set(v.got.filter(k=>Number.isInteger(k)))];
}catch{}
function saveAncientSeed(){try{localStorage.setItem(ANCIENT_SEED_KEY,JSON.stringify(ancientSeed));}catch{}}
// 이미 깬 장의 몫을 한 번씩만 준다. 접속할 때와 클리어 직후에 쓴다.
function recoverAncientSeed(){
 const added=ANCIENT_FRUIT_STAGES.filter(k=>ancientFruitCleared(k)&&!ancientSeed.got.includes(k));
 if(added.length){ancientSeed.got.push(...added);ancientSeed.n+=added.length;saveAncientSeed();}
 return added.length;
}
function ancientSeedClear(k){
 if(!ANCIENT_FRUIT_STAGES.includes(k))return 0;
 const first=recoverAncientSeed();
 if(first)return first;
 if(Math.random()>=ANCIENT_SEED_REPEAT)return 0;
 ancientSeed.n++;saveAncientSeed();return 1;
}
for(const k of ANCIENT_FRUIT_STAGES){
 const stage=STAGES[legendIdx(k)];
 stage.desc+=` · ${ANCIENT_SEED_ICON}고대 씨앗: 첫 클리어 1개, 이후 30%`;
 LEGEND_STAGES[k].desc=stage.desc;
}
{const before=finish;finish=function(win){
 const fresh=!game.ended,k=STAGES[selectedStage]?.legend?.k;
 const r=before.apply(this,arguments);
 if(fresh&&win&&k!==undefined){const n=ancientSeedClear(k);if(n){gachaAppendDetail(`${ANCIENT_SEED_ICON}고대 개다래 씨앗 ${n}개 획득!`);renderTraining();}}
 return r;
};}
{const before=canTrueForm;canTrueForm=function(t){return before.apply(this,arguments)&&ancientSeed.n>=(ANCIENT_SEED_COST[t]||0);};}
{const before=evolveTrueForm;evolveTrueForm=function(t){
 const done=before.apply(this,arguments);
 if(done&&ANCIENT_SEED_COST[t]){ancientSeed.n-=ANCIENT_SEED_COST[t];saveAncientSeed();renderTraining();}
 return done;
};}
{const before=costText;costText=function(t){const s=before.apply(this,arguments);return ANCIENT_SEED_COST[t]&&trueFormAssetReady(t)?s+` · ${ANCIENT_SEED_ICON}고대 씨앗 ${ANCIENT_SEED_COST[t]}`:s;};}
{const before=catfruitSummary;catfruitSummary=function(){return before.apply(this,arguments)+` ${ANCIENT_SEED_ICON}${ancientSeed.n}`;};}
{const before=renderLegend;renderLegend=function(){
 const r=before.apply(this,arguments);
 if(!legendSub)return r;
 const sub=LEGEND_SUBS[legendSub-1],last=sub.start+sub.len-1;
 if(!ANCIENT_FRUIT_STAGES.includes(last)||!legendStageUnlocked(last))return r;
 let at=-1;for(let k=sub.start;k<=last;k++)if(legendStageUnlocked(k))at++;
 const card=$('#stageGrid').children[at];if(!card)return r;
 const line=document.createElement('small');line.textContent=`${ANCIENT_SEED_ICON}고대 씨앗 · ${ancientSeed.got.includes(last)?'첫 보상 받음 · 다시 깨면 30%':'첫 클리어 1개 확정'}`;card.append(line);
 return r;
};}
recoverAncientSeed();
renderTraining();
