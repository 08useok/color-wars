// 9.3 third forms. Standing range is expressed in Battle Cats units.
const THIRD93={
 cherry:{name:'벚꽃 검성 체리',hp:1.25,atk:1.2,range:230},
 celadon:{name:'비취 가마 명장 셀라',hp:1.5,atk:1,range:230}
};
{
 const row=(y,count)=>Array.from({length:count},(_,i)=>[i*240,y*200,240,200,143,0]);
 for(const [id,form] of Object.entries(THIRD93)){
  TRUE_NAME[id]=form.name;
  TRUE_FORM_HP_MULT[id]=form.hp;
  TRUE_FORM_ATK_MULT[id]=form.atk;
  NEW_ATLASES[id].true={
   sheet:'assets/third-forms93/'+id+'-3.svg?v=2',sheetSize:[2880,800],
   scale:.54,left:32,bodyWidth:64,groundAnchor:true,flip:false,continuousAttack:true,strike:5,
   idle:row(0,6),walk:row(1,8),attack:row(2,12),hurt:row(3,4),walkStep:.1,idleStep:.2
  };
 }
 TRUE_FORM_BONUS.cherry={area:true,attackClass:'범위'};
 NEW_ATLASES.celadon.true.attackKeys=[[0,0],[4,1],[8,2],[12,3],[15,4],[18,5],[20,6],[22,7],[24,8],[27,9],[30,10],[32,11]];

 // Celadon joins the roster after the generic evolution and active-form saves load.
 try{
  // 시작 중 3진을 자동 지급하는 코드가 저장을 먼저 덮어쓰면, 그보다 늦게 등록된
  // 동료(셀라·카민 등)가 목록에서 빠진다. 덮어쓰기 전 저장(SAVE_BOOT89)으로 복구한다.
  const saved=SAVE_BOOT89.trueForms;
  if(Array.isArray(saved)){
   let restored=false;
   for(const id of saved)if(ALLIES.includes(id)&&NEW_ATLASES[id]?.true&&!trueForms.includes(id)){trueForms.push(id);restored=true;}
   if(restored)saveTrueForms();
  }
  const choices=JSON.parse(localStorage.getItem(ALLY_FORM_CHOICE_KEY)||'{}');
  if(choices?.celadon===2)ALLY_FORM_CHOICE.celadon=2;
 }catch{}

 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const stats=statsBefore(id,...args);
  if(!stats.trueForm||!Object.hasOwn(THIRD93,id))return stats;
  stats.range=THIRD93[id].range*ALLY_RANGE80_UNIT;
  stats.knockbackImmune=true;
  stats.immune={...stats.immune,weaken:true};
  if(id==='cherry'){stats.critChance=.2;stats.critMult=2;}
  if(id==='celadon'){
   stats.strikes=true;
   stats.hits=[
    {at:.6,share:.6},
    {at:.9,share:.4,abilities:{range:340*ALLY_RANGE80_UNIT}}
   ];
  }
  return stats;
 };

 const animateBefore=animateAtlas;
 animateAtlas=function(unit){
  if(!unit.stats?.trueForm||unit.type!=='cherry')return animateBefore(unit);
  const atlas=NEW_ATLASES[unit.type].true;
  const {walk,walkStep,hurt}=atlas;
  const stationary=unit.third93X===unit.x;
  unit.third93X=unit.x;
  try{
   if(unit.hurtTime>0){
    if(unit.hurtTime>(unit.third93HurtTime||0))unit.third93HurtDuration=unit.hurtTime;
    const progress=Math.max(0,1-unit.hurtTime/unit.third93HurtDuration);
    atlas.hurt=[hurt[Math.min(hurt.length-1,Math.floor(progress*hurt.length))]];
   }else if(stationary&&unit.attackTime<=0){
    atlas.walk=atlas.idle;
    atlas.walkStep=atlas.idleStep;
   }
   const result=animateBefore(unit);
   unit.el.querySelector('.dog-sprite').style.backgroundImage='url('+atlas.sheet+')';
   return result;
  }finally{
   Object.assign(atlas,{walk,walkStep,hurt});
   unit.third93HurtTime=unit.hurtTime;
  }
 };

 const profileBefore=profileMarkup;
 profileMarkup=function(id,evolved){
  if(evolved&&Object.hasOwn(THIRD93,id)&&hasTrueForm(id)){
   return release90Profile(NEW_ATLASES[id].true,THIRD93[id].name);
  }
  return profileBefore.apply(this,arguments);
 };
}
