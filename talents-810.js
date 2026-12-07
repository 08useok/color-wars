// Approved 8.10 talents. Reuse the existing XP wallet and talent save.
const TALENT810_IDS=['beige','gold'];
TALENT81_SPEC.beige={
 freezeImmune:[1,'정지 무효'],
 miniWave:[1,'20% 확률로 1레벨 소파동'],
 freezeTime:[10,'정지 지속시간 +0.1초씩 (최대 +1초)'],
 health:[10,'체력 +2%씩 (최대 +20%)'],
 attack:[10,'공격력 +2%씩 (최대 +20%)']
};
TALENT81_SPEC.gold={
 weakenImmune:[1,'공격력 다운 무효'],
 freezeImmune:[1,'정지 무효'],
 slowImmune:[1,'느리게 무효'],
 knockbackImmune:[1,'밀치기 무효'],
 warpImmune:[1,'워프 무효']
};
for(const id of TALENT810_IDS)talent81[id]={};
try{const saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');for(const id of TALENT810_IDS)for(const [key,[max]]of Object.entries(TALENT81_SPEC[id])){const n=saved?.[id]?.[key];talent81[id][key]=Number.isInteger(n)&&n>=0?Math.min(n,max):0;}}catch{}
function talent810Unlocked(id){return TALENT810_IDS.includes(id)&&trueForms.includes(id)&&trueFormAssetReady(id)&&trueFormOpen(id)&&allyUnlocked(id);}
{const before=buyTalent81;buyTalent81=function(id,key){
 if(!TALENT810_IDS.includes(id))return before.apply(this,arguments);
 const skills=TALENT81_SPEC[id];if(!Object.hasOwn(skills,key)||!talent810Unlocked(id))return false;
 const max=skills[key][0],n=talent81[id][key]||0;if(n>=max||training.xp<100000)return false;
 training.xp-=100000;talent81[id][key]=n+1;try{localStorage.setItem(TALENT81_KEY,JSON.stringify(talent81));}catch{}
 saveTraining();renderTraining();return true;
};}
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(!TALENT810_IDS.includes(id)||!s.trueForm)return s;
 if(id==='gold'){
  const t=talent81.gold;s.goldTalent810=true;
  for(const [key,immune]of Object.entries({weakenImmune:'weaken',freezeImmune:'freeze',slowImmune:'slow',warpImmune:'warp'}))if(t[key])s.immune={...s.immune,[immune]:true};
  if(t.knockbackImmune)s.knockbackImmune=true;
  return s;
 }
 const t=talent81.beige;s.beigeTalent810=true;
 s.hp=Math.round(s.hp*(1+.02*(t.health||0)));s.atk=Math.round(s.atk*(1+.02*(t.attack||0)));
 s.freezeDuration=Math.round((s.freezeDuration+.1*(t.freezeTime||0))*1e6)/1e6;
 if(t.freezeImmune)s.immune={...s.immune,freeze:true};
 if(t.miniWave)s.wave={chance:.2,level:1,reach:467.5*.034,mult:.2,mini:true};
 return s;
};}
// Same wave damage/status/blocker rules, smaller presentation and faster visual propagation.
{const before=launchWave;launchWave=function(u,d){
 if(!d.wave?.mini)return before.apply(this,arguments);
 const start=(game.waveFx||[]).length,result=before.apply(this,arguments);
 for(const fx of (game.waveFx||[]).slice(start)){fx.el.classList.add('mini-wave');fx.el.style.transform='scale(.72)';if(fx.t<0)fx.t*=.5;}
 return result;
};}
{const before=renderTraining;renderTraining=function(){const result=before.apply(this,arguments);
 for(const card of $('#trainingGrid').children){const id=card.dataset.type;if(!TALENT810_IDS.includes(id))continue;
  card.querySelectorAll('.talents81').forEach(box=>box.remove());if(!talent810Unlocked(id))continue;
  const box=document.createElement('div');box.className='talents81 talents810';const title=document.createElement('p');title.textContent='8.10 본능 · 단계당 100,000 XP · 효과는 3진에 적용';box.append(title);
  for(const [key,[max,label]]of Object.entries(TALENT81_SPEC[id])){const n=talent81[id][key]||0,b=document.createElement('button');b.type='button';b.dataset.talent=key;b.textContent=label+' ('+n+'/'+max+')';b.disabled=n>=max||training.xp<100000;b.onclick=()=>buyTalent81(id,key);box.append(b);}card.append(box);
 }return result;
};}
if(typeof allyReview==='function'){const before=allyReview;allyReview=function(id,evolved){let text=before.apply(this,arguments);if(!TALENT810_IDS.includes(id)||!codexReviewStats(id,evolved).trueForm)return text;
 if(id==='gold'){
  const skills=Object.entries(TALENT81_SPEC.gold).map(([key,[max,label]])=>label+' · '+(talent81.gold[key]||0)+'/'+max+'단계').join('<br>');
  return text.replace(/<section><h4>8\.1 본능<\/h4>[\s\S]*?<\/section>/,'')+'<section class="talent810-review"><h4>8.10 본능</h4><p>'+skills+'</p><p>공체·공격 간격을 바꾸는 대신 공격력 다운·정지·느리게·밀치기·워프를 막아 직접 처치와 자금 수급을 안정시킨다. 각각 1회 구매·100,000 XP로 총 500,000 XP다. 효과는 3진에만 적용된다.</p><p>체력 감소 히트백과 보스 등장 충격파는 유지된다. 직접 피해·파동·열파·독·고대의 저주는 막지 못하며, 다른 아군이 먼저 적을 처치하면 골드의 처치 돈 보너스를 받지 못한다. 기존 개체 타격·사각지대·긴 공격 간격도 남는다.</p></section>';
 }
 const skills=Object.entries(TALENT81_SPEC.beige).map(([key,[max,label]])=>label+' · '+(talent81.beige[key]||0)+'/'+max+'단계').join('<br>');
 const section='<section class="talent810-review"><h4>8.10 본능</h4><p>'+skills+'</p><p>정지 무효로 적의 정지에 끊기지 않고 검은 적 정지를 이어 간다. 정지 시간 본능을 모두 구매하면 기본 3초에서 4초가 된다. 소파동은 20% 확률로 발생하며 공격력의 20% 피해와 기존 검은 적 정지 판정을 전달한다. 정지 확률 60%는 그대로이므로 소파동이 나와도 반드시 정지하는 것은 아니다. 소파동은 파동 무효·파동 스토퍼에 막히며 다른 속성을 정지시키지는 못한다.</p><p>공격력과 체력은 각각 최대 +20%. 본능 효과는 3진에만 적용되며 기존 가격·사거리·공격 간격·생산 시간은 유지한다.</p></section>';
 return text.replace(/<section><h4>8\.1 본능<\/h4>[\s\S]*?<\/section>/,'')+section;
};}
{const before=codexTraitBadges;codexTraitBadges=function(s){let b=before(s);if(s.wave?.mini)b=b.filter(x=>!x.startsWith('파동 공격')).concat('1레벨 소파동 · '+Math.round(s.wave.chance*100)+'% · 피해 '+Math.round(s.wave.mult*100)+'%');return b;};}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){let a=before.apply(this,arguments);if(s.beigeTalent810&&s.wave?.mini){a=a.filter(x=>!(x.startsWith('공격 시 ')&&x.includes('확률의 파동')));a.push('20% 확률로 1레벨 소파동: 공격력의 20% 피해. 도달 거리 467.5. 검은 적 정지 판정도 전달한다.');}return a;};}
renderTraining();
