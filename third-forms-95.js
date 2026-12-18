// 9.5 카키 3진 · 사냥꾼 카키. 2진의 사거리·공격 간격·가격은 그대로다.
const KHAKI95={name:'사냥꾼 카키',role:'원거리 · 떠있는 적·고대종 초데미지 · 초수 특효'};
{
 TRUE_NAME.khaki=KHAKI95.name;
 TRUE_FORM_HP_MULT.khaki=1.3;
 TRUE_FORM_ATK_MULT.khaki=1.3;
 TRUE_FORM_BONUS.khaki={interval:2.55,speed:6,massiveVs:['floating','ancient'],behemothSlayer:true};
 // 시트 배치는 assets/khaki-3-motion/motion.json: 칸 252×228, 간격 316×292, 발 위치 [128,220].
 const cell=(c,r)=>[64+316*c,64+292*r,252,228,128,-8],row=(r,n,from=0)=>Array.from({length:n},(_,i)=>cell(i+from,r));
 NEW_ATLASES.khaki.true={
  sheet:'assets/khaki-3-motion/khaki-3.png?v=1',sheetSize:[1960,1232],
  scale:.46,left:32,lift:0,bodyWidth:64,groundAnchor:true,flip:false,continuousAttack:true,strike:4,
  walk:row(0,6),idle:row(1,4),attack:[...row(2,5),...row(3,3)],hurt:row(3,2,3),walkStep:4/30,idleStep:8/30
 };
 try{
  const saved=SAVE_BOOT89.trueForms;
  if(Array.isArray(saved)&&saved.includes('khaki')&&!trueForms.includes('khaki')){trueForms.push('khaki');saveTrueForms();}
 }catch{}

 const animateBefore=animateAtlas;
 animateAtlas=function(u){
  if(u.type!=='khaki'||!u.stats?.trueForm)return animateBefore(u);
  const a=NEW_ATLASES.khaki.true,{walk,walkStep,hurt}=a,still=u.khaki95X===u.x;
  u.khaki95X=u.x;
  try{
   if(u.hurtTime>0){
    if(u.hurtTime>(u.khaki95Hurt||0))u.khaki95HurtDuration=u.hurtTime;
    const p=Math.max(0,1-u.hurtTime/u.khaki95HurtDuration);
    a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];
   }else if(still&&u.attackTime<=0){a.walk=a.idle;a.walkStep=a.idleStep;}
   const result=animateBefore(u);
   u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';
   return result;
  }finally{Object.assign(a,{walk,walkStep,hurt});u.khaki95Hurt=u.hurtTime;}
 };
 const profileBefore=profileMarkup;
 profileMarkup=function(id,evolved){return id==='khaki'&&evolved&&hasTrueForm(id)?release90Profile(NEW_ATLASES.khaki.true,KHAKI95.name):profileBefore.apply(this,arguments);};
 if(typeof renderCodexPreview==='function'){const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);if(codexTab==='ally'&&codexType==='khaki'&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=KHAKI95.role;};}
 const trainingBefore=renderTraining;
 renderTraining=function(){
  trainingBefore.apply(this,arguments);
  const card=[...$('#trainingGrid').children].find(c=>c.dataset.type==='khaki'),p=card?.querySelector('.profile-copy');
  if(p&&unitStats('khaki').trueForm)p.innerHTML='<strong>'+KHAKI95.role+'</strong><br>새총 대신 뼈 석궁을 든 사냥꾼. 떠있는 적과 고대종에게 초데미지를 주고 초수를 사냥한다.';
 };
 renderTraining();
}
