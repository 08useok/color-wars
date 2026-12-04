// 8.9: three story-drop EX true forms. Garnet and the Uncanny Legend EX are excluded.
const LEGEND_THIRD89={
 obsidian:{name:'흑요석 늑대왕 옵시디언',role:'범위 · 메탈 제외 밀치기 50%'},
 topaz:{name:'황금 탐사대장 토파즈',role:'범위 · 사각지대 없음 · 처치 돈 보너스'},
 lapis:{name:'쌍월 검성 라피스',role:'개체 · 5회 연속 공격 · 크리티컬 60%'}
};
for(const [id,spec]of Object.entries(LEGEND_THIRD89)){
 TRUE_NAME[id]=spec.name;TRUE_FORM_HP_MULT[id]=1.5;TRUE_FORM_ATK_MULT[id]=1.5;TRUE_FORM_BONUS[id]={};
 if(typeof LEGEND_EX89_ATLASES!=='undefined')NEW_ATLASES[id].true=LEGEND_EX89_ATLASES[id];
}
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(!s.trueForm||!LEGEND_THIRD89[id])return s;
 if(id==='obsidian'){s.blowChance=.5;s.interval=1.1;}
 if(id==='topaz'){s.area=true;s.attackClass='범위';s.blindSpot=false;s.zoneMin=0;s.interval=2.4;}
 if(id==='lapis'){
  s.multiHit=5;s.critChance=.6;s.strikes=true;
  const first=s.windup||.3,gap=Math.max(.05,((s.attackDuration||.9)-first)/6);
  s.hits=Array.from({length:5},(_,i)=>({at:first+i*gap,share:1}));
  s.legendLapis89=true;
 }
 return s;
};}
// Each scheduled Lapis hit deals its full listed attack once, never 5x again.
{const before=resolveAttack;resolveAttack=function(u,...args){
 if(!u.stats?.legendLapis89)return before(u,...args);
 const count=u.stats.multiHit;try{u.stats.multiHit=1;return before(u,...args);}finally{u.stats.multiHit=count;}
};}
{const before=animateAtlas;animateAtlas=function(u){
 if(!LEGEND_THIRD89[u.type]||!u.stats?.trueForm)return before(u);
 const base=NEW_ATLASES[u.type],a=base.true;if(!a)return before(u);
 const walk=a.walk,step=a.walkStep,hurt=a.hurt,attack=a.attack,strike=a.strike,old=base.evolved,still=u.legend89X===u.x;u.legend89X=u.x;
 try{base.evolved=a;
  if(u.hurtTime>0){if(u.legend89Mode!=='hurt')u.legend89HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.legend89HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.legend89Mode='hurt';}
  else{u.legend89Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.legend89Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}
   if(u.legend89Mode==='attack'&&u.type==='lapis'){
    const s=u.stats,t=s.attackDuration-u.attackTime,end=s.hits[4].at,marks=[0,...s.hits.map(h=>h.at),end+(s.attackDuration-end)/3,end+(s.attackDuration-end)*2/3];
    a.attack=[attack[Math.max(0,marks.filter(x=>x<=t).length-1)]];a.strike=1;
   }
  }
  const result=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return result;
 }finally{base.evolved=old;a.walk=walk;a.walkStep=step;a.hurt=hurt;a.attack=attack;a.strike=strike;}
};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return LEGEND_THIRD89[id]&&tr?LEGEND_THIRD89[id].name:before(id,tr,ev);};}
{const before=profileMarkup;profileMarkup=function(id,evolved){
 if(!LEGEND_THIRD89[id]||!evolved||!hasTrueForm(id))return before.apply(this,arguments);
 const a=NEW_ATLASES[id].true,[x,y,w,h]=a.idle[0],scale=110/h;
 return `<div class="generated-profile" role="img" aria-label="${LEGEND_THIRD89[id].name} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;
};}
const LEGEND_THIRD89_REVIEW={
 obsidian:{strength:'8.9용 3진에서 체력과 공격력이 각각 150%가 되고 공격 간격이 1.4초에서 1.1초로 줄었다. 메탈을 제외한 기존 밀치기 대상에게 적용하는 확률이 30%에서 50%로 늘어, 범위 공격으로 적 무리의 접근을 늦추는 원거리 딜러·밀치기 지원이 되었다.',weakness:'밀치기는 확정이 아니고 밀치기 무효 적에게는 적용되지 않는다. 적을 밀어 다른 딜러의 공격이 빗나가게 할 수 있으며, 생산 시간과 가격도 그대로다. 파동·열파와 뒤쪽에서 접근하는 적을 막을 지원이 필요하다.'},
 topaz:{strength:'8.9용 3진에서 체력과 공격력이 각각 150%가 되고 개체 공격이 범위 공격으로 바뀌었다. 사각지대가 사라져 바로 앞의 적도 공격하며 공격 간격이 3초에서 2.4초로 줄었다. 기존 처치 돈 보너스를 유지하면서 여러 잡몹을 함께 처리하는 자금 보조 딜러가 되었다.',weakness:'처치 돈 보너스는 토파즈가 직접 마무리해야 받는다. 긴 사거리의 적이나 높은 체력의 보스를 상대로는 전용 속성 화력과 메즈가 없고, 생산 시간·가격도 그대로여서 고방과 주력 딜러를 함께 편성한다.'},
 lapis:{strength:'8.9용 3진에서 체력과 공격력이 각각 150%가 되고 3연공이 5연공으로 늘었다. 크리티컬 확률은 40%에서 60%로 올라 메탈과 앞의 적을 빠르게 베는 근접 크리티컬 딜러가 되었다. 각 타격은 표시 공격력을 한 번씩 적용하며 5타가 모두 맞으면 직접 공격 합계가 커진다.',weakness:'크리티컬은 여전히 확률이고 짧은 사거리·개체 공격은 그대로다. 연타 도중 넉백되거나 적이 사거리 밖으로 밀리면 남은 타격을 놓칠 수 있다. 높은 체력만으로 긴 사거리의 적을 돌파하기는 어려워 고방·메즈의 보호가 필요하다.'}
};
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){return s.trueForm&&LEGEND_THIRD89_REVIEW[id]?{...LEGEND_THIRD89_REVIEW[id],use:'세계편 3장 달 클리어 후 보유 캐릭터 Lv.'+LV_MAX+'·개다래·XP 조건을 충족하면 진화한다.'}:before(id,s);};}
// The shared display helper otherwise expands five scheduled hits by multiHit again.
if(typeof codexDirectPackets==='function'){const before=codexDirectPackets;codexDirectPackets=function(s){return s.legendLapis89?s.hits.map(h=>s.atk*(h.share??1)):before(s);};}
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);for(const card of $('#trainingGrid').children){const id=card.dataset.type,spec=LEGEND_THIRD89[id];if(!spec||!unitStats(id).trueForm)continue;const p=card.querySelector('.profile-copy');if(p)p.innerHTML='<strong>'+spec.role+'</strong><br>'+LEGEND_THIRD89_REVIEW[id].strength;}};}
{const before=renderCodexPreview;renderCodexPreview=function(){before.apply(this,arguments);const spec=LEGEND_THIRD89[codexType];if(codexTab==='ally'&&spec&&codexUnit?.stats?.trueForm)$('#codexRole').textContent=spec.role;};}
renderTraining();renderNewButtons();renderDeckButtons();
