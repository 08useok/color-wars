// 7.1.2 보스 스테이지의 성: 성이 받는 피해가 남은 체력보다 커도, 보스가 아직 소환되지 않았다면 체력 1만 남기고 보스를 바로 소환한다.
//   (보스가 나온 뒤에는 성이 평소처럼 무너진다.) 사이클론은 7.1.1부터 한 걸음 더 나아가, 보스를 쓰러뜨릴 때까지 성이 1에서 멈춘다.
// 모든 스테이지 규칙을 건드리지 않도록 적 성 체력(data.bases.enemy.hp)에 쓰기 보호만 건다. 보스 등장 조건(성 체력 비율·시간)은 그대로다.
{
 const base=data.bases.enemy;let hp=base.hp;
 const OUTBREAK_BOSS_WAIT=5;
 const bossWait=r=>r.triggered?r.clock||0:r.at?.hp!==undefined?r.firstDelay||0:Math.max(0,(r.at?.t||0)-game.elapsed)+(r.firstDelay||0);// 보스가 나올 때까지 남은 초
 const cycloneBoss=()=>typeof CYCLONE_EVENTS!=='undefined'?CYCLONE_EVENTS.find(e=>e.index===selectedStage)?.boss:undefined;
 Object.defineProperty(base,'hp',{configurable:true,enumerable:true,get(){return hp},set(v){
  hp=v;
  if(hp>=1||!game||game.ended)return;
  let waiting=(game.spawnRules||[]).filter(r=>r.boss&&(r.spawned||0)<1);// 아직 소환되지 않은 보스 규칙
  // 좀비 습격: 이미 나온 보스를 모두 쓰러뜨렸다면, 한참 뒤에 나올 다음 보스를 기다리지 않는다(세계편 3장 달).
  if(STAGES[selectedStage]?.outbreakSource&&(game.spawnRules||[]).some(r=>r.boss&&r.spawned>0)&&!game.units.some(u=>!u.ally&&u.boss&&u.hp>0))waiting=[];
  // 좀비 습격: 보스가 나올 때까지 OUTBREAK_BOSS_WAIT초 넘게 남았으면 기다리지 않고 성이 부서진다. 체력 1에서 멈춘 동안 땅굴 좀비에게 성을 뚫려 지던 문제(우주편 2장 넵튠 등).
  if(STAGES[selectedStage]?.outbreakSource&&waiting.length&&Math.min(...waiting.map(bossWait))>OUTBREAK_BOSS_WAIT)waiting=[];
  const cyclone=!!cycloneBoss()&&!game.cyBossDown;
  if(!waiting.length&&!cyclone)return;
  hp=1;
  // Original outbreaks retain castle protection, but their source HP/time
  // triggers and first-appearance delays must still run through the scheduler.
  if(STAGES[selectedStage]?.outbreakSource||STAGES[selectedStage]?.originalSchedule)return;
  for(const r of waiting){r.triggered=true;r.clock=0}// 다음 프레임에 바로 소환(등장 지연·간격 무시)
  if(!waiting.length&&!game.cyHint){game.cyHint=true;$('#battleNotice').textContent='사이클론 보스를 쓰러뜨려야 성이 무너져요!';game.noticeTime=3}
 }});
 // 부활하는 좀비 보스도 한 번 쓰러뜨리면 쓰러뜨린 것으로 센다. 무한 부활하는 언데드 사이클론은 좀비 킬러가 없으면 성이 영영 1에서 멈췄다.
 const guardHitbackBefore=startHitback;
 startHitback=function(u,...rest){if(u&&!u.ally&&u.hp<=0&&game&&u.type===cycloneBoss())game.cyBossDown=true;return guardHitbackBefore.call(this,u,...rest)};
}
