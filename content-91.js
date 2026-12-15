// Evolution requires the dedicated atlas for each form.
const THIRD91={
 maroon:{name:'마룬 3진',hp:1,atk:3,bonus:{
  slowChance:1,atkDownChance:.5,atkDownPct:.5,atkDownDuration:3,waveImmune:true
 }},
 silver:{name:'실버 3진',hp:1.5,atk:2,bonus:{}},
 plum:{name:'플럼 3진',hp:1,atk:1,bonus:{
  area:true,attackClass:'원거리 범위',atkDownChance:1
 }},
 charcoal:{name:'차콜 3진',hp:1.5,atk:1.5,bonus:{
  statusVs:['black','ancient'],blowVs:['black','ancient'],blowChance:.5
 }}
};
for(const [id,spec] of Object.entries(THIRD91)){
 TRUE_NAME[id]=spec.name;
 TRUE_FORM_HP_MULT[id]=spec.hp;
 TRUE_FORM_ATK_MULT[id]=spec.atk;
 TRUE_FORM_BONUS[id]=spec.bonus;
 if(typeof THIRD91_ART!=='undefined'&&THIRD91_ART[id+'_3']){
  NEW_ATLASES[id].true=THIRD91_ART[id+'_3'];
 }
}
{
 const before=animateAtlas;
 animateAtlas=function(unit){
  const atlas=THIRD91[unit.type]&&unit.stats?.trueForm&&NEW_ATLASES[unit.type]?.true;
  if(!atlas)return before(unit);
  const {walk,walkStep,hurt}=atlas;
  const stationary=unit.third91X===unit.x;
  unit.third91X=unit.x;
  try{
   if(unit.hurtTime>0){
    if(!unit.third91HurtTime||unit.hurtTime>unit.third91HurtTime)unit.third91HurtDuration=unit.hurtTime;
    const progress=Math.max(0,1-unit.hurtTime/unit.third91HurtDuration);
    atlas.hurt=[hurt[Math.min(hurt.length-1,Math.floor(progress*hurt.length))]];
   }else if(stationary&&unit.attackTime<=0){
    atlas.walk=atlas.idle;
    atlas.walkStep=atlas.idleStep;
   }
   const result=before(unit);
   const sprite=unit.el.querySelector('.dog-sprite');
   if(sprite)sprite.style.backgroundImage='url('+atlas.sheet+')';
   return result;
  }finally{
   Object.assign(atlas,{walk,walkStep,hurt});
   unit.third91HurtTime=unit.hurtTime;
  }
 };
}

const TALENTS91={
 violet:{
  ancient:[1,'느리게 대상에 고대종 추가'],
  interval:[10,'공격 간격 -2%씩 (최대 -20%)'],
  cost:[10,'출격 가격 -2%씩 (최대 -20%)'],
  attack:[10,'공격력 +10%씩 (최대 +100%)'],
  speed:[10,'이동 속도 +2%씩 (최대 +20%)']
 },
 hacienda:{
  curseImmune:[1,'고대의 저주 무효'],
  targets:[1,'천사·고대종 초데미지 대상에 떠 있는 적 추가'],
  attack:[10,'공격력 +2%씩 (최대 +20%)'],
  blow:[1,'초데미지 대상 밀치기 100%']
 }
};
Object.assign(TALENT81_SPEC,TALENTS91);
let savedTalents91={};
try{savedTalents91=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
for(const [id,skills] of Object.entries(TALENTS91)){
 talent81[id]={};
 for(const [key,[max]] of Object.entries(skills)){
  const level=savedTalents91?.[id]?.[key];
  talent81[id][key]=Number.isInteger(level)?Math.max(0,Math.min(max,level)):0;
 }
}

function talents91Unlocked(id){
 return trueForms.includes(id)&&trueFormAssetReady(id)&&trueFormOpen(id)&&allyUnlocked(id);
}
{
 const before=buyTalent81;
 buyTalent81=function(id,key){
  if(!Object.hasOwn(TALENTS91,id))return before.apply(this,arguments);
  const skills=TALENTS91[id];
  if(!Object.hasOwn(skills,key)||!talents91Unlocked(id)||training.xp<100000)return false;
  const level=talent81[id][key];
  if(level>=skills[key][0])return false;
  talent81[id][key]=level+1;
  training.xp-=100000;
  try{localStorage.setItem(TALENT81_KEY,JSON.stringify(talent81));}catch{}
  saveTraining();
  renderTraining();
  return true;
 };
}
{
 const before=unitStats;
 unitStats=function(id,...args){
  const stats=before(id,...args);
  if(!stats.trueForm)return stats;
  if(id==='silver')stats.zoneMax=(stats.zoneMax??stats.range)+30*.034;
  if(id==='plum'){
   // Retain the old blind zone even while moving the outer range forward.
   stats.zoneMin??=stats.range*DEAD_ZONE_RATIO;
   stats.zoneMax=(stats.zoneMax??stats.range)+50*.034;
   stats.range+=50*.034;
  }
  const levels=talent81[id];
  if(id==='violet'){
   if(levels.ancient)stats.statusVs=[...new Set([...stats.statusVs,'ancient'])];
   stats.interval=Math.round(stats.interval*(100-levels.interval*2))/100;
   stats.cost=Math.round(stats.cost*(100-levels.cost*2)/100);
   stats.atk=Math.round(stats.atk*(100+levels.attack*10)/100);
   stats.speed=stats.speed*(100+levels.speed*2)/100;
  }
  if(id==='hacienda'){
   if(levels.curseImmune)stats.immune={...stats.immune,curse:true};
   if(levels.targets)stats.massiveVs=[...new Set([...stats.massiveVs,'floating','ancient'])];
   stats.atk=Math.round(stats.atk*(1+levels.attack*2/100));
   if(levels.blow){
    stats.blowChance=1;
    stats.blowVs=[...stats.massiveVs];
   }
  }
  return stats;
 };
}
{
 const before=statusLands;
 statusLands=function(from,v){
  // Violet's listed targets are exact. Ancient is an explicit talent purchase.
  const targets=from?.stats?.statusVs;
  if(from?.type==='violet'&&from.stats.trueForm&&targets){
   return traitsOf(data.units[v.type]).some(trait=>targets.includes(trait));
  }
  return before.apply(this,arguments);
 };
}
{
 const before=renderTraining;
 renderTraining=function(){
  const result=before.apply(this,arguments);
  for(const card of $('#trainingGrid').children){
   const id=card.dataset.type;
   if(!Object.hasOwn(TALENTS91,id))continue;
   card.querySelectorAll('.talents81').forEach(box=>box.remove());
   if(!talents91Unlocked(id))continue;
   const box=document.createElement('div');
   box.className='talents81';
   const title=document.createElement('p');
   title.textContent='3진 본능 · 단계당 100,000 XP';
   box.append(title);
   for(const [key,[max,label]] of Object.entries(TALENTS91[id])){
    const level=talent81[id][key];
    const button=document.createElement('button');
    button.type='button';
    button.textContent=label+' ('+level+'/'+max+')';
    button.disabled=level>=max||training.xp<100000;
    button.onclick=()=>buyTalent81(id,key);
    box.append(button);
   }
   card.append(box);
  }
  return result;
 };
}
renderTraining();
