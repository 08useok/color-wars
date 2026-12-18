// Extend the existing talent save, XP purchases, training buttons and wiki.
const TALENTS93={
 ash:{
  health:[10,'체력 +4%씩 (최대 +40%)'],
  freeze:[10,'정지 시간 -7%씩 (최대 -70%)'],
  alien:[1,'에이리언 맷집']
 },
 lightcream:{
  crit:[10,'크리티컬 확률 +2%p씩 (최대 +20%p)'],
  speed:[10,'이동 속도 +3%씩 (최대 +30%)'],
  cooldown:[10,'생산 시간 -3%씩 (최대 -30%)']
 },
 verdigris:{
  attack:[10,'공격력 +2%씩 (최대 +20%)'],
  surge:[1,'열파 무효'],
  blow:[10,'3타 밀치기 확률 +3%p씩 (최대 +30%p)']
 }
};
Object.assign(TALENT81_SPEC,TALENTS93);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS93)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }

 const before=unitStats;
 unitStats=function(id,...args){
  const stats=before(id,...args);
  if(!stats.trueForm||!Object.hasOwn(TALENTS93,id))return stats;
  const levels=talent81[id];
  if(id==='ash'){
   stats.hp=Math.round(stats.hp*(100+4*levels.health)/100);
   stats.freezeDurationResist=7*levels.freeze/100;
   if(levels.alien)stats.resistVs=[...new Set([...(stats.resistVs||[]),'alien'])];
  }else if(id==='lightcream'){
   stats.critChance=Math.min(1,(stats.critChance||0)+2*levels.crit/100);
   stats.speed*=1+.03*levels.speed;
   stats.cooldown=Math.max(2,Math.round(stats.cooldown*(100-3*levels.cooldown))/100);
  }else{
   stats.atk=Math.round(stats.atk*(100+2*levels.attack)/100);
   stats.hits=stats.hits.map(hit=>({...hit}));
   const third=stats.hits[2];
   third.abilities={...third.abilities,blowChance:Math.min(1,third.abilities.blowChance+3*levels.blow/100)};
   stats.blowChance=third.abilities.blowChance;
   if(levels.surge)stats.surgeImmune=true;
  }
  return stats;
 };
}
renderTraining();
