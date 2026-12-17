{
 const name='한밤의 꿈시계 재강림';
 const boss='dreamkeeper';
 const firstBonusXP=100000;
 const first={
  id:'re-dreamkeeper-1',after:boss,readvent:1,name,stage:'다시 울리는 종소리',
  boss,hp:920000,max:10,color:'#66547f',rules:[
   {type:'rhino',mag:240,count:1,at:{t:5}},
   {type:'redsnache',mag:530,count:5,at:{t:9},delay:[3,5]},
   {type:boss,mag:120,count:1,at:{hp:92},boss:true},
   {type:'stpigge',mag:380,count:3,at:{hp:92},firstDelay:8,delay:[17,17]},
   {type:'kory',mag:190,count:2,at:{hp:92},firstDelay:21,delay:[24,24]}
  ]
 };
 const second={
  id:'re-dreamkeeper-2',after:first.id,readvent:2,name,stage:'다섯 분만 더',
  boss,hp:1100000,max:11,color:'#463655',rules:[
   {type:boss,mag:125,count:1,at:{t:6},boss:true},
   {type:'darkdog',mag:480,count:4,at:{t:12},delay:[5,6]},
   {type:'kory',mag:350,count:2,at:{t:21},delay:[24,24]},
   {type:boss,mag:180,count:1,at:{t:42},boss:true},
   {type:'ursamajor',mag:160,count:2,at:{t:30},delay:[24,24]},
   {type:'shadowboxer',mag:140,count:3,at:{t:47},delay:[7,9]}
  ]
 };
 for(const event of [first,second]){
  CYCLONE_EVENTS.push(event);
  registerCycloneEvent(event);
  READVENT_EVENTS.push(event);
  Object.assign(STAGES[event.index],{
   flag:'🌙',sky:'#30264b',noContinue:true,originalSchedule:true,
   desc:event===first
    ?'기본·레어·울슈레 출격 가능 · 초반 빨간 적 돌격 · 적 성 체력 92%에서 꿈꾸는 맥 출현 · 첫 클리어 100,000 XP'
    :'출격 제한 없음 · 꿈꾸는 맥 2마리와 시간차 증원 · 미보유 시 유모차 라임 확정 획득'
  });
 }
 STAGES[second.index].special={item:'strollerlime',itemName:'유모차 라임',count:1,chance:1,xp:3800};
 ACQUIRE_TEXT.strollerlime='잠들지 않는 종소리 30% · 다섯 분만 더 클리어 시 미보유자 확정';
 try{
  const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');
  if(Array.isArray(saved))for(const event of [first,second]){
   if(saved.includes(event.id)&&!cycloneClears.includes(event.id))cycloneClears.push(event.id);
  }
 }catch{}
 const allowedBefore=allyStageAllowed;
 allyStageAllowed=function(id,i=selectedStage){
  return allowedBefore(id,i)&&(i!==first.index||['basic','rare','uber'].includes(gradeOf(id)));
 };
 const hitbackBefore=startHitback;
 startHitback=function(unit,...args){
  const countBoss=selectedStage===second.index&&unit&&!unit.ally&&unit.type===boss&&unit.hp<=0&&!unit.dreamClearCounted;
  const result=hitbackBefore.call(this,unit,...args);
  if(countBoss){
   unit.dreamClearCounted=true;
   game.dreamBossKills=(game.dreamBossKills||0)+1;
  }
  if(selectedStage===second.index)game.cyBossDown=(game.dreamBossKills||0)>=2;
  return result;
 };
 const finishBefore=finish;
 finish=function(win){
  const firstClear=win&&!game.ended&&selectedStage===first.index&&!cycloneClears.includes(first.id);
  const result=finishBefore.apply(this,arguments);
  if(firstClear&&cycloneClears.includes(first.id)){
   training.xp+=firstBonusXP;
   saveTraining();
   $('#resultDetail').textContent+=' · 첫 클리어 보너스 +'+firstBonusXP.toLocaleString()+' XP';
  }
  return result;
 };
 const stagePreviewBefore=renderCodexStagePreview;
 renderCodexStagePreview=function(){
  const result=stagePreviewBefore.apply(this,arguments);
  if(codexType===second.index){
   const reward=[...$('#codexStats').querySelectorAll('dt')].find(term=>term.textContent==='특별 보상');
   if(reward?.nextElementSibling)reward.nextElementSibling.textContent='유모차 라임 확정 · 미보유 시';
  }
  return result;
 };
 const renderBefore=renderSpecialStages;
 renderSpecialStages=function(){
  const result=renderBefore.apply(this,arguments);
  for(const [event,previous] of [[first,'잠들지 않는 종소리'],[second,first.stage]]){
   const row=document.querySelector('.cyclone-event[data-cyclone="'+event.id+'"]');
   const title=row?.querySelector('.special-label strong');
   const label=row?.querySelector('button small');
   if(title)title.textContent='🌙 '+name;
   if(!label)continue;
   if(!cycloneStageOpen(event))label.textContent=previous+' 클리어 필요';
   else if(event===first)label.textContent='기본·레어·울슈레 · '+(cycloneClears.includes(event.id)?'클리어 ✓':'첫 클리어 100,000 XP');
   else label.textContent='출격 제한 없음 · '+(gachaOwns('strollerlime')?'라임 획득 완료':'유모차 라임 확정');
  }
  return result;
 };
 renderSpecialStages();
}
