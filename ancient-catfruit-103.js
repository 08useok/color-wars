// 10.3 고대 개다래: 앞으로 만드는 고대종 대항 슈퍼 레어 3진의 추가 진화 재료.
// 얻는 곳은 신레전드 각 장의 마지막 맵: 첫 클리어 1개 확정(왕관 무관, 장마다 한 번), 다시 클리어하면 10%.
// 다른 개다래와 저장 칸을 나눠, 기존 개다래 저장을 읽고 쓰는 코드는 건드리지 않는다.
const ANCIENT_FRUIT_KEY='red-battle-ancient-catfruit-v1',ANCIENT_FRUIT_REPEAT=.1,ANCIENT_FRUIT_ICON='🏺';
const ANCIENT_FRUIT_COST={cornflower:2,bittersweet:2,claret:2};
const TRUE_LEGEND_FIRST_K=LEGEND_SUBS.find(s=>s.name==='진·전설의 시작').start;
const ANCIENT_FRUIT_STAGES=LEGEND_SUBS.filter(s=>s.start>=TRUE_LEGEND_FIRST_K).map(s=>s.start+s.len-1);
const ancientFruit={n:0,got:[]};
try{
 const v=JSON.parse(localStorage.getItem(ANCIENT_FRUIT_KEY)||'{}');
 if(Number.isSafeInteger(v?.n)&&v.n>0)ancientFruit.n=v.n;
 if(Array.isArray(v?.got))ancientFruit.got=[...new Set(v.got.filter(k=>Number.isInteger(k)))];
}catch{}
function saveAncientFruit(){try{localStorage.setItem(ANCIENT_FRUIT_KEY,JSON.stringify(ancientFruit));}catch{}}
function ancientFruitCleared(k){return [1,2,3,4].some(c=>legendProgress[c]?.includes(k));}
// 이미 깬 장의 몫을 한 번씩만 준다. 접속할 때와 클리어 직후에 쓴다.
function recoverAncientFruit(){
 const added=ANCIENT_FRUIT_STAGES.filter(k=>ancientFruitCleared(k)&&!ancientFruit.got.includes(k));
 if(added.length){ancientFruit.got.push(...added);ancientFruit.n+=added.length;saveAncientFruit();}
 return added.length;
}
function ancientFruitClear(k){
 if(!ANCIENT_FRUIT_STAGES.includes(k))return 0;
 const first=recoverAncientFruit();
 if(first)return first;
 if(Math.random()>=ANCIENT_FRUIT_REPEAT)return 0;
 ancientFruit.n++;saveAncientFruit();return 1;
}
for(const k of ANCIENT_FRUIT_STAGES){
 const stage=STAGES[legendIdx(k)];
 if(stage?.legend?.k!==k)throw Error('Missing ancient catfruit stage '+k);
 stage.desc=(stage.desc||'')+` · ${ANCIENT_FRUIT_ICON}고대 개다래: 첫 클리어 1개, 이후 10%`;
 LEGEND_STAGES[k].desc=stage.desc;
}
{const before=finish;finish=function(win){
 const fresh=!game.ended,k=STAGES[selectedStage]?.legend?.k;
 const r=before.apply(this,arguments);
 if(fresh&&win&&k!==undefined){const n=ancientFruitClear(k);if(n){gachaAppendDetail(`${ANCIENT_FRUIT_ICON}고대 개다래 ${n}개 획득!`);renderTraining();}}
 return r;
};}
{const before=canTrueForm;canTrueForm=function(t){return before.apply(this,arguments)&&ancientFruit.n>=(ANCIENT_FRUIT_COST[t]||0);};}
{const before=evolveTrueForm;evolveTrueForm=function(t){
 const done=before.apply(this,arguments);
 if(done&&ANCIENT_FRUIT_COST[t]){ancientFruit.n-=ANCIENT_FRUIT_COST[t];saveAncientFruit();renderTraining();}
 return done;
};}
{const before=costText;costText=function(t){const s=before.apply(this,arguments);return ANCIENT_FRUIT_COST[t]&&trueFormAssetReady(t)?s+` · ${ANCIENT_FRUIT_ICON}고대 ${ANCIENT_FRUIT_COST[t]}`:s;};}
{const before=catfruitSummary;catfruitSummary=function(){return before.apply(this,arguments)+` ${ANCIENT_FRUIT_ICON}${ancientFruit.n}`;};}
{const before=renderLegend;renderLegend=function(){
 const r=before.apply(this,arguments);
 if(!legendSub)return r;
 const sub=LEGEND_SUBS[legendSub-1],last=sub.start+sub.len-1;
 if(!ANCIENT_FRUIT_STAGES.includes(last)||!legendStageUnlocked(last))return r;
 let at=-1;for(let k=sub.start;k<=last;k++)if(legendStageUnlocked(k))at++;
 const card=$('#stageGrid').children[at];if(!card)return r;
 const line=document.createElement('small');line.textContent=`${ANCIENT_FRUIT_ICON}고대 개다래 · ${ancientFruit.got.includes(last)?'첫 보상 받음 · 다시 깨면 10%':'첫 클리어 1개 확정'}`;card.append(line);
 return r;
};}
recoverAncientFruit();
renderTraining();
