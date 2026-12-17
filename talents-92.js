{
 const talents92={
  cobalt:{
   warp:[1,'워프 무효'],
   barrier:[1,'배리어 브레이커 100%'],
   health:[10,'체력 +2%씩 (최대 +20%)'],
   speed:[10,'이동 속도 +2%씩 (최대 +20%)'],
   cooldown:[10,'생산 시간 -3%씩 (최대 -30%)']
  },
  brown:{
   knockback:[1,'밀치기 무효'],
   wave:[1,'파동 무효'],
   freeze:[10,'정지 시간 -7%씩 (최대 -70%)'],
   speed:[10,'이동 속도 +3%씩 (최대 +30%)'],
   cooldown:[10,'생산 시간 -1.5%씩 (최대 -15%)'],
   interval:[10,'공격 간격 -9%씩 (최대 -90%)']
  }
 };
 Object.assign(TALENT81_SPEC,talents92);
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(talents92)){
  talent81[id]={};
  for(const [key,[max]] of Object.entries(skills)){
   const level=saved?.[id]?.[key];
   talent81[id][key]=Number.isInteger(level)?Math.min(max,Math.max(0,level)):0;
  }
 }
 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const stats=statsBefore(id,...args);
  if(!stats.trueForm||!Object.hasOwn(talents92,id))return stats;
  const levels=talent81[id];
  if(id==='cobalt'){
   if(levels.warp)stats.immune={...stats.immune,warp:true};
   if(levels.barrier)stats.barrierBreak=1;
   stats.hp=Math.round(stats.hp*(1+.02*levels.health));
   stats.speed*=1+.02*levels.speed;
   stats.cooldown=Math.max(2,Math.round(stats.cooldown*(100-3*levels.cooldown))/100);
  }else{
   if(levels.knockback)stats.knockbackImmune=true;
   if(levels.wave)stats.waveImmune=true;
   stats.freezeDurationResist=.07*levels.freeze;
   stats.speed*=1+.03*levels.speed;
   stats.cooldown=Math.max(2,Math.round(stats.cooldown*(100-1.5*levels.cooldown))/100);
   stats.interval=stats.interval*(100-9*levels.interval)/100;
   // A new attack replaces the pending hit. Fit the swing inside the shortened cycle.
   if(levels.interval&&stats.attackDuration>stats.interval){
    stats.windup*=stats.interval/stats.attackDuration;
    stats.attackDuration=stats.interval;
   }
  }
  return stats;
 };
 renderTraining();
}
