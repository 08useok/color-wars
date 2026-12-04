// Slate true-form talents share the existing wallet and save. Never replace older entries.
const TALENT89_ID='slate';
TALENT81_SPEC.slate={
 slow:[1,'느리게 무효'],
 weaken:[1,'좀비에게 공격력 다운 50% · 3초간 공격력 50% 감소'],
 critical:[1,'크리티컬 25%'],
 curse:[10,'고대의 저주 시간 -7%씩 (최대 -70%)'],
 freeze:[10,'정지 시간 -7%씩 (최대 -70%)']
};
talent81.slate={};
try{const saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');for(const [key,[max]]of Object.entries(TALENT81_SPEC.slate)){const n=saved?.slate?.[key];talent81.slate[key]=Number.isInteger(n)&&n>=0?Math.min(n,max):0;}}catch{}
function talent89Unlocked(){return trueForms.includes(TALENT89_ID)&&trueFormAssetReady(TALENT89_ID)&&trueFormOpen(TALENT89_ID)&&allyUnlocked(TALENT89_ID);}
{const before=buyTalent81;buyTalent81=function(id,key){
 if(id!==TALENT89_ID)return before.apply(this,arguments);
 if(!Object.hasOwn(TALENT81_SPEC.slate,key)||!talent89Unlocked())return false;
 const max=TALENT81_SPEC.slate[key][0],n=talent81.slate[key]||0;
 if(n>=max||training.xp<100000)return false;
 training.xp-=100000;talent81.slate[key]=n+1;
 try{localStorage.setItem(TALENT81_KEY,JSON.stringify(talent81));}catch{}
 saveTraining();renderTraining();return true;
};}
{const before=unitStats;unitStats=function(id,...args){
 const s=before(id,...args);if(id!==TALENT89_ID||!s.trueForm)return s;
 const t=talent81.slate;s.slateTalent89=true;
 if(t.slow)s.immune={...s.immune,slow:true};
 if(t.weaken){s.atkDownChance=.5;s.atkDownDuration=3;s.atkDownPct=.5;s.statusVs=['zombie'];}
 if(t.critical)s.critChance=Math.max(s.critChance||0,.25);
 s.curseDurationResist=Math.max(s.curseDurationResist||0,.07*(t.curse||0));
 s.freezeDurationResist=Math.max(s.freezeDurationResist||0,.07*(t.freeze||0));
 return s;
};}
{const before=renderTraining;renderTraining=function(){const result=before.apply(this,arguments);
 const card=[...$('#trainingGrid').children].find(c=>c.dataset.type===TALENT89_ID);if(!card)return result;
 card.querySelectorAll('.talents81').forEach(box=>box.remove());if(!talent89Unlocked())return result;
 const box=document.createElement('div');box.className='talents81 talents89';const title=document.createElement('p');title.textContent='8.9 본능 · 단계당 100,000 XP · 효과는 3진에 적용';box.append(title);
 for(const [key,[max,label]]of Object.entries(TALENT81_SPEC.slate)){
  const n=talent81.slate[key]||0,b=document.createElement('button');b.type='button';b.dataset.talent=key;b.textContent=label+' ('+n+'/'+max+')';b.disabled=n>=max||training.xp<100000;b.onclick=()=>buyTalent81(TALENT89_ID,key);box.append(b);
 }card.append(box);return result;
};}
if(typeof allyReview==='function'){const before=allyReview;allyReview=function(id,evolved){let text=before.apply(this,arguments);if(id!==TALENT89_ID||!codexReviewStats(id,evolved).trueForm)return text;
 const skills=Object.entries(TALENT81_SPEC.slate).map(([key,[max,label]])=>label+' · '+(talent81.slate[key]||0)+'/'+max+'단계').join('<br>');
 const section='<section class="talent89-review"><h4>8.9 본능</h4><p>'+skills+'</p><p>단계당 100,000 XP · 구매 효과는 3진에만 적용됩니다. 공격력 다운은 좀비에게만 적용되고 크리티컬은 속성 제한이 없습니다. 저주·정지 내성을 모두 구매해도 지속시간의 30%는 남으며 완전 무효가 아닙니다. 기존 좀비 밀치기는 유지하고 좀비 킬러는 추가하지 않습니다.</p></section>';
 return text.replace(/<section><h4>8\.1 본능<\/h4>[\s\S]*?<\/section>/,'')+section;
};}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){const a=before.apply(this,arguments);if(s.slateTalent89&&s.freezeDurationResist)a.push('정지 지속시간 '+Math.round(s.freezeDurationResist*100)+'% 감소. 정지 무효가 아닙니다.');return a;};}
renderTraining();
