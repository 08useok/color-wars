// 10.0 3진: 퇴마 탐정 데님 · 거미 왕 모브 · 실드 파괴자 네이비. 2진의 사거리·공격 간격·가격은 그대로다.
const THIRD100={
 denim:{name:'퇴마 탐정 데님',mult:1.2,role:'검은 적·악마 특화 탱커 · 열파 무효',text:'푸른 돋보기로 악마를 비추는 탐정. 검은 적과 악마에게 엄청 강하고, 악마가 쓰러지며 남기는 열파도 맞지 않는다.',
  bonus:{strongVs:['black','aku'],surgeImmune:true}},
 mauve:{name:'거미 왕 모브',mult:1.2,role:'원거리 · 떠있는 적·악마 정지',text:'거미줄로 떠있는 적과 악마를 반드시 멈춘다. 공격 간격이 정지 시간보다 길어 혼자서 계속 묶어 두지는 못한다.',
  bonus:{freezeChance:1,statusVs:['floating','aku']}},
 navy:{name:'실드 파괴자 네이비',mult:1.3,role:'범위 · 에이리언·악마 초데미지 · 실드 브레이커',text:'커다란 닻 망치로 내리친다. 에이리언과 악마에게 초데미지를 주고, 절반의 확률로 악마 실드를 바로 깬다.',
  bonus:{massiveVs:['alien','aku'],shieldBreak:.5}}
};
{
 for(const [id,s] of Object.entries(THIRD100)){
  TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.mult;TRUE_FORM_ATK_MULT[id]=s.mult;TRUE_FORM_BONUS[id]=s.bonus;
  NEW_ATLASES[id].true=THIRD100_ATLASES[id];
  try{
   const saved=SAVE_BOOT89.trueForms;
   if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}
  }catch{}
 }
 const third=u=>u.stats?.trueForm&&Object.hasOwn(THIRD100,u.type);
 const animateBefore=animateAtlas;
 animateAtlas=function(u){
  if(!third(u))return animateBefore(u);
  const a=NEW_ATLASES[u.type].true,{walk,walkStep,hurt}=a,still=u.third100X===u.x;
  u.third100X=u.x;
  try{
   if(u.hurtTime>0){
    if(u.hurtTime>(u.third100Hurt||0))u.third100HurtDuration=u.hurtTime;
    const p=Math.max(0,1-u.hurtTime/u.third100HurtDuration);
    a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];
   }else if(still&&u.attackTime<=0){a.walk=a.idle;a.walkStep=a.idleStep;}
   const result=animateBefore(u);
   u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';
   return result;
  }finally{Object.assign(a,{walk,walkStep,hurt});u.third100Hurt=u.hurtTime;}
 };
 // 공격 순간의 빛·거미줄·충격(보이기만 하고 피해에는 영향이 없다).
 const resolveBefore=resolveAttack;
 resolveAttack=function(u,t){
  if(third(u)&&u.ally){
   const foe=t&&t.hp>0?t:targetValid(u),x=foe?foe.x:data.bases.enemy.frontX,reach=Math.max(2,Math.min(u.stats.range,Math.abs(u.x-x))),el=document.createElement('span');
   el.className='third100-fx third100-'+u.type;el.style.left='calc('+(u.x-reach)+'% - '+(u.type==='navy'?30:0)+'px)';el.style.width='max(24px,calc('+reach+'% - '+(u.type==='navy'?30:44)+'px))';// 돋보기·지팡이·망치 끝에서 시작
   unitsEl.append(el);game.effects.push({el,time:.35});
  }
  return resolveBefore.apply(this,arguments);
 };
 const profileBefore=profileMarkup;
 profileMarkup=function(id,evolved){return Object.hasOwn(THIRD100,id)&&evolved&&hasTrueForm(id)?release90Profile(NEW_ATLASES[id].true,THIRD100[id].name):profileBefore.apply(this,arguments);};
 if(typeof renderCodexPreview==='function'){const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);if(codexTab==='ally'&&Object.hasOwn(THIRD100,codexType)&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=THIRD100[codexType].role;};}
 const trainingBefore=renderTraining;
 renderTraining=function(){
  trainingBefore.apply(this,arguments);
  for(const card of $('#trainingGrid').children){
   const s=Object.hasOwn(THIRD100,card.dataset.type)&&THIRD100[card.dataset.type],p=s&&card.querySelector('.profile-copy');
   if(p&&unitStats(card.dataset.type).trueForm)p.innerHTML='<strong>'+s.role+'</strong><br>'+s.text;
  }
 };
 renderTraining();
}
