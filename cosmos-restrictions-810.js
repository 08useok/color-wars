// Restore the original restrictions on the two remaining Cosmos 3 trouble spots.
const COSMOS_RESTRICTIONS810={
 andromeda:STAGES.findIndex(s=>s.chapter===10&&s.name==='안드로메다'),
 blackhole:STAGES.findIndex(s=>s.chapter===10&&s.name==='블랙홀')
};
if(COSMOS_RESTRICTIONS810.andromeda<0||COSMOS_RESTRICTIONS810.blackhole<0)throw Error('Missing Cosmos 3 stage');
STAGES[COSMOS_RESTRICTIONS810.andromeda].firstRowOnly=true;
STAGES[COSMOS_RESTRICTIONS810.andromeda].desc+=' · 출격 조건: 앞줄 1~5번 슬롯만';
STAGES[COSMOS_RESTRICTIONS810.blackhole].allowedAllyGrades=['ex','rare','uber'];
STAGES[COSMOS_RESTRICTIONS810.blackhole].allyLimit=10;
STAGES[COSMOS_RESTRICTIONS810.blackhole].desc+=' · 출격 조건: EX·레어·울슈레 · 동시 아군 10명';
{const before=allyStageAllowed;allyStageAllowed=function(id,i=selectedStage){
 if(!before.apply(this,arguments))return false;
 const stage=STAGES[i];if(stage?.allowedAllyGrades&&!stage.allowedAllyGrades.includes(gradeOf(id)))return false;
 // Keep editing available while paused; deployment uses the actual first five.
 if(stage?.firstRowOnly&&game?.running&&!game.ended&&!game.paused&&!deck.slice(0,5).includes(id))return false;
 return true;
};}
if(typeof renderDeckEditor==='function'){const before=renderDeckEditor;renderDeckEditor=function(){const r=before.apply(this,arguments);if(STAGES[selectedStage]?.allowedAllyGrades){for(const el of $('#deckEditor').querySelectorAll('em,button'))if(el.textContent==='★4 출전 불가')el.textContent='이 스테이지 출전 불가';}return r;};}
