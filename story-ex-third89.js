// 8.9 story rewards. Dedicated third-form atlases are required; never reuse second-form art.
const STORY_EX89={onyx:{chapter:2,name:'흑요석 수호자 오닉스'},selenite:{chapter:3,name:'월광 지휘자 셀레나이트'}};
if(typeof STORY_EX89_ATLASES!=='undefined')for(const id of Object.keys(STORY_EX89))NEW_ATLASES[id].true=STORY_EX89_ATLASES[id];
for(const [id,rule]of Object.entries(STORY_EX89)){
 TRUE_NAME[id]=rule.name;
 // No extra HP/ATK bonus was requested for these forms.
 TRUE_FORM_HP_MULT[id]=1;TRUE_FORM_ATK_MULT[id]=1;TRUE_FORM_BONUS[id]={};
}
ACQUIRE_TEXT.onyx='세계편 2장 달 클리어 보상';
ACQUIRE_TEXT.selenite='세계편 3장 달 첫 클리어 확정 보상';
function recoverStoryEx89(){
 if(cleared.includes(CHAPTER1_LEN*3-1)&&!gachaOwns('selenite'))grantEx('selenite');
 // Backfill future clears only when the dedicated third-form asset has arrived.
 for(const id of Object.keys(STORY_EX89))if(trueFormAssetReady(id)&&trueFormOpen(id)&&allyUnlocked(id)&&!trueForms.includes(id)){
  trueForms.push(id);delete training.forms[id];saveTrueForms();saveTraining();
 }
}
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(!STORY_EX89[id]||!s.trueForm)return s;
 s.speed*=1.2;
 s.range=Math.max(10,Math.round(s.range/.034*.8/10)*10)*.034;
 for(const key of ['zoneMin','zoneMax','engageRange','backRange'])if(Number.isFinite(s[key]))s[key]=Math.round(s[key]/.034*.8/10)*10*.034;
 if(id==='onyx'){
  s.range=250*.034;s.engageRange=s.range;s.zoneMin=0;s.zoneMax=s.range;
  s.backRange=100*.034;s.blindSpot=false;s.area=true;s.attackClass='전방위';
 }
 s.freezeChance=.3;s.freezeDuration=2;
 // statusLands below excludes metal even on mixed-trait metal enemies.
 s.storyEx89=true;delete s.statusVs;
 s.multiHit=3;s.strikes=true;
 const first=s.windup||.3,gap=Math.max(.1,((s.attackDuration||first+.6)-first)/2);
 s.hits=[0,1,2].map(n=>({at:first+gap*n,share:1/3}));
 // Leave a short visual recovery after the last scheduled hit; attack interval is unchanged.
 s.attackDuration=s.hits[2].at+gap/2;
 return s;
};}
{const before=statusLands;statusLands=function(from,target){
 if(from?.stats?.storyEx89&&traitsOf(data.units[target.type]).includes('metal'))return false;
 return before.apply(this,arguments);
};}
// Scheduled hits already split the damage; do not multiply castle damage by multiHit again.
{const before=resolveAttack;resolveAttack=function(u,...args){
 if(!u.stats?.storyEx89)return before(u,...args);
 const count=u.stats.multiHit;try{u.stats.multiHit=1;return before(u,...args);}finally{u.stats.multiHit=count;}
};}
{const before=animateAtlas;animateAtlas=function(u){
 if(!STORY_EX89[u.type]||!u.stats?.trueForm)return before(u);
 const base=NEW_ATLASES[u.type],a=base.true;if(!a)return before(u);
 const walk=a.walk,step=a.walkStep,hurt=a.hurt,attack=a.attack,strike=a.strike,old=base.evolved,still=u.story89X===u.x;u.story89X=u.x;
 try{base.evolved=a;
  if(u.hurtTime>0){if(u.story89Mode!=='hurt')u.story89HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.story89HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.story89Mode='hurt';}
  else{u.story89Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.story89Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}
   if(u.story89Mode==='attack'){const hits=u.stats.hits,t=u.stats.attackDuration-u.attackTime,marks=[0,hits[0].at/2,hits[0].at,(hits[0].at+hits[1].at)/2,hits[1].at,(hits[1].at+hits[2].at)/2,hits[2].at,(hits[2].at+u.stats.attackDuration)/2];a.attack=[attack[Math.max(0,marks.filter(x=>x<=t).length-1)]];a.strike=1;}
  }
  const result=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return result;
 }finally{base.evolved=old;a.walk=walk;a.walkStep=step;a.hurt=hurt;a.attack=attack;a.strike=strike;}
};}
{const before=profileMarkup;profileMarkup=function(id,evolved){
 if(!STORY_EX89[id]||!evolved||!hasTrueForm(id))return before.apply(this,arguments);
 const a=NEW_ATLASES[id].true,[x,y,w,h]=a.idle[0],scale=110/h;
 return `<div class="generated-profile" role="img" aria-label="${STORY_EX89[id].name} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return STORY_EX89[id]&&tr?STORY_EX89[id].name:before(id,tr,ev);};}
{const before=finish;finish=function(win){const fresh=!game.ended;before.apply(this,arguments);if(fresh&&win)recoverStoryEx89();};}
recoverStoryEx89();
renderTraining();renderNewButtons();renderDeckButtons();
