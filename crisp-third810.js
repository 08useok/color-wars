// Crisp's 8.10 true form: approved red massive damage, HP/ATK increase and wave immunity.
const CRISP3810_NAME='챔피언 크리스프',CRISP3810_ROLE='범위 2연타 · 빨간 적 맷집·초데미지 · 혼신의 일격 · 파동 무효';
TRUE_NAME.crisp=CRISP3810_NAME;TRUE_FORM_HP_MULT.crisp=2;TRUE_FORM_ATK_MULT.crisp=2;TRUE_FORM_BONUS.crisp={massiveVs:['red'],waveImmune:true};
if(typeof CRISP3810_ATLAS!=='undefined')NEW_ATLASES.crisp.true=CRISP3810_ATLAS;
try{const saved=JSON.parse(localStorage.getItem('red-battle-trueform-v1')||'[]');if(Array.isArray(saved)&&saved.includes('crisp')&&!trueForms.includes('crisp'))trueForms.push('crisp');}catch{}
{const before=hasTrueForm;hasTrueForm=function(id){return id==='crisp'?(typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id):before(id);};}
{const before=canTrueForm;canTrueForm=function(id){
 if(id!=='crisp')return before(id);
 if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
 const c=trueFormCost(id),col=fruitColorOf(id);return(catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return id==='crisp'&&tr?CRISP3810_NAME:before(id,tr,ev);};}
{const before=animateAtlas;animateAtlas=function(u){
 if(u.type!=='crisp'||!u.stats?.trueForm)return before(u);
 const a=NEW_ATLASES.crisp.true;if(!a)return before(u);const walk=a.walk,step=a.walkStep,hurt=a.hurt,still=u.crisp3810X===u.x;u.crisp3810X=u.x;
 try{
  if(u.hurtTime>0){if(u.crisp3810Mode!=='hurt')u.crisp3810HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.crisp3810HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.crisp3810Mode='hurt';}
  else{u.crisp3810Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.crisp3810Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
  const result=before(u),sprite=u.el.querySelector('.dog-sprite');sprite.style.backgroundImage='url('+a.sheet+')';sprite.style.backgroundSize=a.sheetSize[0]+'px '+a.sheetSize[1]+'px';return result;
 }finally{a.walk=walk;a.walkStep=step;a.hurt=hurt;}
};}
{const before=profileMarkup;profileMarkup=function(id,evolved){
 if(id!=='crisp'||!evolved||!hasTrueForm(id))return before.apply(this,arguments);
 const a=NEW_ATLASES.crisp.true,[x,y,w,h]=a.idle[0],scale=110/h;
 return `<div class="generated-profile" role="img" aria-label="${CRISP3810_NAME} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;
};}
const CRISP3810_REVIEW={strength:'체력과 공격력이 각각 200%가 되고 빨간 적 초데미지와 파동 무효가 추가되었다. 기존 빨간 적 맷집·범위 2연타·타격별 혼신의 일격 30%를 유지해, 빨간 적 전선에서 버티며 반격하는 근거리 딜탱이다. 파동 피해로 공격 전에 쓰러지던 상황을 줄이고 빨간 적에게 두 번의 범위 타격을 넣는다.',weakness:'사거리 210과 공격 간격 1.6초·가격·생산 시간은 그대로다. 파동 무효는 자신만 보호하며 파동 스토퍼가 아니다. 열파·독·직접 공격과 정지·느리게·밀치기·공격력 다운·고대의 저주는 막지 못한다. 빨간 적 외에는 맷집·초데미지가 적용되지 않고 혼신의 일격도 확률이므로 전속성 돌파용으로 쓰기는 어렵다.',use:'세계편 3장 달 클리어 후 보유 캐릭터 Lv.'+LV_MAX+'·울슈레 개다래·XP 조건으로 진화한다. 빨간 적과 파동 적이 섞인 전선에서 고방 뒤에 배치하고, 긴 사거리 적에게 접근할 메즈 지원을 붙인다.'};
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){return id==='crisp'&&s.trueForm?CRISP3810_REVIEW:before(id,s);};}
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);const card=[...$('#trainingGrid').children].find(c=>c.dataset.type==='crisp');if(!card)return;
 if(!trueForms.includes('crisp')&&!card.querySelector('.true-btn')){const b=document.createElement('button');b.className='true-btn';b.disabled=!canTrueForm('crisp');b.title=costText('crisp');b.textContent=!trueFormAssetReady('crisp')?'3진 · 곧 출시 예정':!trueFormOpen('crisp')?'3진: 세계편 3장 달 클리어 필요':(training.levels.crisp||1)<LV_MAX?'3진: Lv.'+LV_MAX+' 필요':'3진 진화 · '+costText('crisp');b.onclick=()=>evolveTrueForm('crisp');card.append(b);}
 if(unitStats('crisp').trueForm){const p=card.querySelector('.profile-copy');if(p)p.innerHTML='<strong>'+CRISP3810_ROLE+'</strong><br>'+CRISP3810_REVIEW.strength;}
};}
{const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);if(codexTab==='ally'&&codexType==='crisp'&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=CRISP3810_ROLE;};}
renderTraining();renderNewButtons();renderDeckButtons();
