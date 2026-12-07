// 8.10 rare true forms. Ownership, currency and first/second forms use existing rules.
const THIRD810={
 tan:{name:'황금 채찍 사령관 탄',role:'범위 · 천사 확정 느리게',text:'천사 느리게 100% · 지속시간 +1초 · 공격 판정 범위 약 30% 확대',weak:'천사가 아닌 적은 느리게 하지 못한다. 확대한 공격 범위와 별개로 공격을 시작하는 사거리는 그대로다.'},
 olive:{name:'올리브 오일 마스터',role:'범위 · 떠 있는 적 확정 공따 · 열파·느리게 무효',text:'떠 있는 적 공격력 다운 100% · 느리게 무효 · 열파 무효',weak:'열파는 자신만 막으며 아군을 보호하지 않는다. 파동·직접 공격은 그대로 받고 떠 있는 적 외에는 공따가 적용되지 않는다.'},
 maple:{name:'거목 목수 메이플',role:'범위 · 마지막 히트백 후 공격력 증가 · 공따 무효',text:'개체에서 범위 공격으로 변경 · 공격력 다운 무효',weak:'마지막 히트백 전에는 기존 공격력 증가가 발동하지 않는다. 짧은 사거리와 메즈에 대한 취약점은 남는다.'},
 flame:{name:'용염 기타리스트 플레임',role:'범위 · 빨간 적 초데미지',text:'개체에서 범위 공격으로 변경 · 빨간 적 초데미지 유지',weak:'빨간 적 외에는 초데미지가 적용되지 않고 체력·사거리만으로 적 전선을 돌파하기는 어렵다.'},
 scarlet:{name:'홍염 무대왕 스칼렛',role:'범위 · 빨간 적 엄강·느리게',text:'범위 공격 · 빨간 적 50% 확률로 2초 느리게 · 기존 엄강 유지',weak:'느리게는 확률이며 빨간 적에만 적용된다. 긴 사거리 적과 강한 범위 공격에는 고방 지원이 필요하다.'},
 cooper:{name:'기계 명장 쿠퍼',role:'범위 · 메탈 정지',text:'범위 공격 · 메탈 정지 확률 60% · 기존 정지 시간 유지',weak:'크리티컬이 없어 메탈 처치는 별도 딜러에게 맡긴다. 정지는 확정이 아니므로 혼자 전선을 유지하지는 못한다.'},
 mintcyan:{name:'불굴의 개척자 민트시안',role:'개체 · 확정 생존 · 빠른 재생산',text:'생존 확률 100% · 생존은 출격당 1회 · 생산 시간 5초 → 3초',weak:'생존 후에는 체력이 1만 남으며 다음 공격에 쓰러질 수 있다. 범위 공격과 파동·열파에 여러 마리가 함께 맞는 문제도 남는다.'},
 midnight:{name:'심야 관제관 미드나잇',role:'범위 · 에이리언 정지',text:'범위 공격 · 에이리언 정지 확률 70% · 기존 정지 시간 유지',weak:'베리어에 막힌 공격으로는 정지를 걸지 못한다. 정지 확률과 긴 생산 시간이 남아 다른 메즈·고방을 함께 쓴다.'},
 darklilac:{name:'황혼 무도왕 다크 라일락',role:'개체 · 확정 크리티컬 · 에이리언 확정 공따',text:'크리티컬 100% · 에이리언 공따 100% · 공격 간격 4.03초 → 1초',weak:'개체 공격이므로 적 무리 전체에 공따를 걸지는 못한다. 베리어 파괴 능력은 없어 에이리언 베리어에는 별도 대응이 필요하다.'},
 herbmint:{name:'녹음의 약초 현자 허브 민트',role:'범위 · 메탈 확정 느리게·크리티컬',text:'범위 공격 · 메탈 느리게 100% · 크리티컬 확률 10%',weak:'느리게는 메탈에만 적용되며 크리티컬은 확률이다. 가격과 공격 간격을 고려해 다른 메탈 딜러를 함께 편성한다.'},
 kendonavy:{name:'검도 사범 네이비',role:'개체 · 빠른 근접 크리티컬 딜러',text:'크리티컬 확률 45% · 공격 간격 1.105초 → 0.9초',weak:'짧은 사거리와 개체 공격은 그대로다. 적에게 접근하는 동안 버틸 고방·메즈 지원이 필요하고 크리티컬도 확정은 아니다.'},
 alchemypurple:{name:'현자의 연금 퍼플',role:'범위 · 크리티컬 딜러',text:'크리티컬 확률 20% · 공격 간격 5초 → 3.5초',weak:'크리티컬이 확률이고 사거리도 그대로다. 공격 전 적에게 밀리거나 넉백되면 화력을 내기 어렵다.'},
 smoke:{name:'현장 지휘관 스모크',role:'범위 · 좀비 정지 지원',text:'좀비 정지 확률 75% · 지속시간 3초',weak:'낮은 공격력과 좀비 킬러가 없는 점은 그대로다. 잠복·부활하는 적을 처리할 딜러와 전선을 지킬 고방이 필요하다.'},
 ash:{name:'방재 소각기사 애쉬',role:'개체 · 좀비 맷집 · 밀치기 무효',text:'좀비 맷집 유지 · 밀치기 무효 · 생산 시간 8초 → 4초',weak:'밀치기 효과를 막아도 체력 감소에 따른 히트백은 발생한다. 낮은 공격력과 좀비 킬러 부재로 직접 적을 정리하기는 어렵다.'}
};
for(const [id,spec]of Object.entries(THIRD810)){
 TRUE_NAME[id]=spec.name;TRUE_FORM_HP_MULT[id]=2;TRUE_FORM_ATK_MULT[id]=1.5;TRUE_FORM_BONUS[id]={};
 if(typeof THIRD810_ART!=='undefined'&&THIRD810_ART[id])NEW_ATLASES[id].true=THIRD810_ART[id];
}
// Some advent/gacha allies are registered after the original saved-form filter.
try{const saved=JSON.parse(localStorage.getItem('red-battle-trueform-v1')||'[]');if(Array.isArray(saved))for(const id of saved)if(THIRD810[id]&&!trueForms.includes(id))trueForms.push(id);}catch{}
{const before=hasTrueForm;hasTrueForm=function(id){return THIRD810[id]?(typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id):before(id);};}
{const before=canTrueForm;canTrueForm=function(id){
 if(!THIRD810[id])return before(id);
 if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
 const c=trueFormCost(id),col=fruitColorOf(id);return(catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
};}
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(!s.trueForm||!THIRD810[id])return s;
 // Preserve these units' previously approved second-form speed/cycle buffs.
 if(id==='cooper'||id==='kendonavy'){s.speed*=1.2;s.interval*=.85;}
 const area=()=>{s.area=true;s.attackClass='범위';};
 if(id==='tan'){s.slowChance=1;s.slowDuration+=1;s.zoneMax=Math.round((s.zoneMax??s.range)*1.3/.034/10)*10*.034;}
 if(id==='olive'){s.atkDownChance=1;s.surgeImmune=true;s.immune={...s.immune,slow:true};}
 if(id==='maple'){area();s.immune={...s.immune,weaken:true};}
 if(id==='flame')area();
 if(id==='scarlet'){area();s.slowChance=.5;s.slowDuration=2;s.statusVs=['red'];}
 if(id==='cooper'){area();s.freezeChance=.6;}
 if(id==='mintcyan'){s.survive=1;s.surviveOnce=true;s.cooldown=3;}
 if(id==='midnight'){area();s.freezeChance=.7;}
 if(id==='darklilac'){s.atkDownChance=1;s.interval=1;s.critChance=1;}
 if(id==='herbmint'){area();s.slowChance=1;s.critChance=.1;}
 if(id==='kendonavy'){s.critChance=.45;s.interval=.9;}
 if(id==='alchemypurple'){s.critChance=.2;s.interval=3.5;}
 if(id==='smoke'){s.freezeChance=.75;s.freezeDuration=3;}
 if(id==='ash'){s.knockbackImmune=true;s.cooldown=4;}
 return s;
};}
{const before=animateAtlas;animateAtlas=function(u){
 if(!THIRD810[u.type]||!u.stats?.trueForm)return before(u);
 const base=NEW_ATLASES[u.type],a=base.true;if(!a)return before(u);
 const walk=a.walk,step=a.walkStep,hurt=a.hurt,old=base.evolved,still=u.third810X===u.x;u.third810X=u.x;
 try{base.evolved=a;
  if(u.hurtTime>0){if(u.third810Mode!=='hurt')u.third810HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.third810HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.third810Mode='hurt';}
  else{u.third810Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.third810Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
  const result=before(u),sprite=u.el.querySelector('.dog-sprite');sprite.style.backgroundImage='url('+a.sheet+')';sprite.style.backgroundSize=a.sheetSize[0]+'px '+a.sheetSize[1]+'px';return result;
 }finally{base.evolved=old;a.walk=walk;a.walkStep=step;a.hurt=hurt;}
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return THIRD810[id]&&tr?THIRD810[id].name:before(id,tr,ev);};}
{const before=profileMarkup;profileMarkup=function(id,evolved){
 if(!THIRD810[id]||!evolved||!hasTrueForm(id))return before.apply(this,arguments);
 const a=NEW_ATLASES[id].true,[x,y,w,h]=a.idle[0],scale=110/h;
 return `<div class="generated-profile" role="img" aria-label="${THIRD810[id].name} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;
};}
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){const spec=s.trueForm&&THIRD810[id];return spec?{strength:'체력이 200%, 공격력이 150%로 늘었다. '+spec.text+'. '+spec.role+' 역할을 강화한 3진이다.',weakness:spec.weak,use:'세계편 3장 달 클리어 후 캐릭터 Lv.'+LV_MAX+'·개다래·XP 조건으로 진화한다. 전용 속성과 역할에 맞춰 고방·딜러·메즈를 함께 편성한다.'}:before(id,s);};}
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);for(const card of $('#trainingGrid').children){const id=card.dataset.type,spec=THIRD810[id];if(!spec)continue;
 if(!trueForms.includes(id)&&!card.querySelector('.true-btn')){const b=document.createElement('button');b.className='true-btn';b.disabled=!canTrueForm(id);b.title=costText(id);b.textContent=!trueFormAssetReady(id)?'3진 · 곧 출시 예정':!trueFormOpen(id)?'3진: 세계편 3장 달 클리어 필요':(training.levels[id]||1)<LV_MAX?'3진: Lv.'+LV_MAX+' 필요':'3진 진화 · '+costText(id);b.onclick=()=>evolveTrueForm(id);card.append(b);}
 if(unitStats(id).trueForm){const p=card.querySelector('.profile-copy');if(p)p.innerHTML='<strong>'+spec.role+'</strong><br>체력 200% · 공격력 150% · '+spec.text;}
}};}
{const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);const spec=THIRD810[codexType];if(codexTab==='ally'&&spec&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=spec.role;};}
renderTraining();renderNewButtons();renderDeckButtons();
