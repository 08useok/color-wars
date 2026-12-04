// 8.9 Peach: preserve first/second forms and all existing save keys.
const PEACH89_NAME='앙코르 록스타 피치',PEACH89_ROLE='천사 맷집 · 파동·느리게 무효';
TRUE_NAME.peach=PEACH89_NAME;TRUE_FORM_HP_MULT.peach=2;TRUE_FORM_ATK_MULT.peach=1.5;TRUE_FORM_BONUS.peach={};
if(typeof PEACH89_ATLASES!=='undefined')NEW_ATLASES.peach.true=PEACH89_ATLASES.peach;
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(id!=='peach'||!s.trueForm)return s;
 s.cooldown=Math.max(2,Math.round(s.cooldown*.5*1e6)/1e6);
 s.waveImmune=true;s.immune={...s.immune,slow:true};return s;
};}
{const before=animateAtlas;animateAtlas=function(u){
 if(u.type!=='peach'||!u.stats?.trueForm)return before(u);
 const base=NEW_ATLASES.peach,a=base.true;if(!a)return before(u);
 const walk=a.walk,step=a.walkStep,hurt=a.hurt,old=base.evolved,still=u.peach89X===u.x;u.peach89X=u.x;
 try{base.evolved=a;
  if(u.hurtTime>0){if(u.peach89Mode!=='hurt')u.peach89HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.peach89HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.peach89Mode='hurt';}
  else{u.peach89Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.peach89Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
  const result=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return result;
 }finally{base.evolved=old;a.walk=walk;a.walkStep=step;a.hurt=hurt;}
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return id==='peach'&&tr?PEACH89_NAME:before(id,tr,ev);};}
{const before=profileMarkup;profileMarkup=function(id,evolved){
 if(id!=='peach'||!evolved||!hasTrueForm(id))return before.apply(this,arguments);
 const a=NEW_ATLASES.peach.true,[x,y,w,h]=a.idle[0],scale=110/h;
 return `<div class="generated-profile" role="img" aria-label="${PEACH89_NAME} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;
};}
const PEACH89_REVIEW={strength:'8.9용 3진에서 체력이 200%, 공격력이 150%가 되고 생산 시간이 절반으로 줄었다. 기존 천사 맷집과 빠른 개체 공격을 유지하면서 느리게 무효와 파동 무효를 얻었다. 천사 전선에서 더 자주 생산해 적을 붙들고, 파동을 쓰는 적 앞에서도 버티는 고방·탱커다.',weakness:'가격·이동속도·짧은 사거리·개체 공격은 그대로다. 파동 무효는 자신의 파동 피해만 막으며 다른 아군을 보호하는 파동 스토퍼가 아니다. 적의 직접 공격과 열파·독은 막지 못하고, 천사가 아닌 적에게는 맷집이 적용되지 않는다. 넉백·정지·공격력 다운도 별도 대응이 필요하다.',use:'세계편 3장 달 클리어 후 보유 캐릭터 Lv.'+LV_MAX+'·개다래·XP 조건으로 진화한다. 천사·파동이 섞인 맵에서 고방과 함께 쌓아 전선을 유지하고, 뒤쪽 범위 딜러가 적을 정리할 시간을 번다.'};
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){return id==='peach'&&s.trueForm?PEACH89_REVIEW:before(id,s);};}
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);const card=[...$('#trainingGrid').children].find(c=>c.dataset.type==='peach');if(card&&unitStats('peach').trueForm){const p=card.querySelector('.profile-copy');if(p)p.innerHTML='<strong>'+PEACH89_ROLE+'</strong><br>'+PEACH89_REVIEW.strength;}};}
{const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);if(codexTab==='ally'&&codexType==='peach'&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=PEACH89_ROLE;};}
renderTraining();renderNewButtons();renderDeckButtons();
