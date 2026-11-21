// Four new third forms; the existing first and second forms remain unchanged.
const THIRD88={
 marchyellow:{name:'황금 의장대장 옐로',role:'범위 · 천사 맷집·공격력 다운',text:'체력·공격력 200% · 범위 공격 · 천사에게 50% 확률로 3초간 공격력 50% 감소'},
 slate:{name:'석판 시공대장 슬레이트',role:'범위 · 좀비 확정 밀치기',text:'체력·공격력 200% · 범위 공격 · 생산 시간 11초 → 8.8초 · 좀비 킬러 없음'},
 sea:{name:'심해 구조대장 씨',role:'범위 · 에이리언·떠 있는 적 맷집·느리게 · 워프 무효',text:'체력·공격력 200% · 느리게 60%·4초 · 워프 무효'},
 sky:{name:'폭풍 등대지기 스카이',role:'원거리 범위 · 검은 적 정지',text:'체력·공격력 200% · 범위 공격 · 검은 적 정지 75%·3초'}
};
for(const [id,s]of Object.entries(THIRD88)){
 TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=2;TRUE_FORM_ATK_MULT[id]=2;TRUE_FORM_BONUS[id]={};
 NEW_ATLASES[id].true=THIRD88_ATLASES[id];PROFILE_ART_TRUE[id]='assets/third-form-88-motion/'+id+'-profile.webp?v=1';
}
try{const saved=JSON.parse(localStorage.getItem('red-battle-trueform-v1')||'[]');if(Array.isArray(saved))for(const id of saved)if(THIRD88[id]&&!trueForms.includes(id))trueForms.push(id);}catch{}
{const before=hasTrueForm;hasTrueForm=function(id){if(!THIRD88[id])return before(id);return (typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id);};}
{const before=canTrueForm;canTrueForm=function(id){
 if(!THIRD88[id])return before(id);
 if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
 const c=trueFormCost(id),col=fruitColorOf(id);return (catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
};}
{const before=unitStats;unitStats=function(id,...args){const s=before(id,...args);if(!s.trueForm||!THIRD88[id])return s;s.third88=id;
 if(id==='marchyellow'){s.area=true;s.attackClass='범위';s.atkDownChance=.5;s.atkDownPct=.5;s.atkDownDuration=3;s.statusVs=['angel'];}
 if(id==='slate'){s.area=true;s.attackClass='범위';s.cooldown=Math.max(2,Math.round((s.cooldown-2.2)*100)/100);}
 if(id==='sea'){s.slowChance=.6;s.slowDuration=4;s.immune={...s.immune,warp:true};}
 if(id==='sky'){s.area=true;s.attackClass='원거리 범위';s.freezeChance=.75;s.freezeDuration=3;}
 return s;
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return THIRD88[id]&&tr?THIRD88[id].name:before(id,tr,ev);};}
{const before=animateAtlas;animateAtlas=function(u){
 if(!THIRD88[u.type]||!u.stats?.trueForm)return before(u);
 const base=NEW_ATLASES[u.type],a=base.true,walk=a.walk,step=a.walkStep,hurt=a.hurt,old=base.evolved,still=u.third88X===u.x;u.third88X=u.x;
 try{base.evolved=a;
  if(u.hurtTime>0){if(u.third88Mode!=='hurt')u.third88HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.third88HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.third88Mode='hurt';}
  else{u.third88Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.third88Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
  const result=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return result;
 }finally{base.evolved=old;a.walk=walk;a.walkStep=step;a.hurt=hurt;}
};}
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);for(const card of $('#trainingGrid').children){const id=card.dataset.type,spec=THIRD88[id];if(!spec)continue;
 if((!trueForms.includes(id)||!trueFormAssetReady(id))&&!card.querySelector('.true-btn')){const b=document.createElement('button');b.className='true-btn';b.disabled=!canTrueForm(id);b.title=costText(id);b.textContent=!trueFormAssetReady(id)?'3진 · 곧 출시 예정':!trueFormOpen(id)?'3진: 세계편 3장 달 클리어 필요':(training.levels[id]||1)<LV_MAX?'3진: Lv.'+LV_MAX+' 필요':'3진 진화 · '+costText(id);b.onclick=()=>evolveTrueForm(id);card.append(b);}
 if(!unitStats(id).trueForm)continue;const p=card.querySelector('.profile-copy');if(p)p.innerHTML='<strong>'+spec.role+'</strong><br>'+spec.text;
}};}
renderTraining();renderNewButtons();renderDeckButtons();
