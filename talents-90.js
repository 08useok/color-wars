// 9.0 approved talents; same saved wallet and 100,000 XP per purchase.
const TALENT90_IDS=['crystal','coral','babyblue'];
Object.assign(TALENT81_SPEC,{
 crystal:{black:[1,'검은 적 엄강 추가'],dodge:[1,'떠 있는 적·에이리언·검은 적 공격 무효 50% · 10초'],knockback:[1,'밀치기 무효'],health:[10,'체력 +2%씩 (최대 +20%)'],attack:[10,'공격력 +2%씩 (최대 +20%)']},
 coral:{health:[10,'체력 +10%씩 (최대 +100%)'],attack:[10,'공격력 +10%씩 (최대 +100%)'],wave:[1,'매 타격 100% · 3레벨 파동'],blow:[1,'떠 있는 적 밀치기 100%'],surge:[1,'열파 무효']},
 babyblue:{blow:[1,'밀치기 100%'],slow:[1,'모든 적 느리게 100% · 2초'],curse:[1,'모든 적 저주 50% · 3초'],health:[10,'체력 +10%씩 (최대 +100%)']}
});
for(const id of TALENT90_IDS)talent81[id]={};
try{const saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');for(const id of TALENT90_IDS)for(const[key,[max]]of Object.entries(TALENT81_SPEC[id])){const n=saved?.[id]?.[key];talent81[id][key]=Number.isInteger(n)&&n>=0?Math.min(max,n):0;}}catch{}
function talent90Unlocked(id){return TALENT90_IDS.includes(id)&&trueForms.includes(id)&&trueFormAssetReady(id)&&trueFormOpen(id)&&allyUnlocked(id);}
{const before=buyTalent81;buyTalent81=function(id,key){if(!TALENT90_IDS.includes(id))return before.apply(this,arguments);const spec=TALENT81_SPEC[id];if(!Object.hasOwn(spec,key)||!talent90Unlocked(id)||(talent81[id][key]||0)>=spec[key][0]||training.xp<100000)return false;training.xp-=100000;talent81[id][key]=(talent81[id][key]||0)+1;try{localStorage.setItem(TALENT81_KEY,JSON.stringify(talent81));}catch{}saveTraining();renderTraining();return true;};}
{const before=unitStats;unitStats=function(id,...args){const s=before(id,...args);if(!s.trueForm||!TALENT90_IDS.includes(id))return s;const t=talent81[id],step=id==='crystal'?.02:.1;
 s.hp=Math.round(s.hp*(1+step*(t.health||0)));s.atk=Math.round(s.atk*(1+step*(t.attack||0)));
 if(id==='crystal'){if(t.black)s.strongVs=[...new Set([...(s.strongVs||[]),'black'])];if(t.dodge)s.dodge={chance:.5,duration:10,vs:['floating','alien','black']};if(t.knockback)s.knockbackImmune=true;}
 if(id==='coral'){if(t.wave)s.wave={chance:1,level:3,reach:(267.5+200*3)*.034,mult:1};if(t.blow){s.blowChance=1;s.statusVs=['floating'];}if(t.surge)s.surgeImmune=true;}
 if(id==='babyblue'){if(t.blow)s.blowChance=1;if(t.slow){s.slowChance=1;s.slowDuration=2;delete s.statusVs;}if(t.curse){s.curseChance=.5;s.curseDuration=3;delete s.statusVs;}}
 return s;};}
// Generic dodge predates trait restrictions; keep Crystal's immunity target-specific,
// including attacks made while another trait has already triggered the timer.
{const before=damage;damage=function(v,amount,from){if(v?.type!=='crystal'||!v.ally||!v.stats?.dodge)return before.apply(this,arguments);const s=v.stats,dd=s.dodge,until=v.dodgeUntil,match=from&&!from.ally&&dd.vs.some(t=>hasTrait(from.stats||data.units[from.type],t));if(match&&!(v.cursedUntil>game.elapsed))return before.apply(this,arguments);try{delete s.dodge;v.dodgeUntil=0;return before.apply(this,arguments);}finally{s.dodge=dd;v.dodgeUntil=until;}};}
{const before=renderTraining;renderTraining=function(){const r=before.apply(this,arguments);for(const card of $('#trainingGrid').children){const id=card.dataset.type;if(!TALENT90_IDS.includes(id))continue;card.querySelectorAll('.talents81').forEach(x=>x.remove());if(!talent90Unlocked(id))continue;const box=document.createElement('div');box.className='talents81 talents90';const p=document.createElement('p');p.textContent='9.0 본능 · 단계당 100,000 XP · 3진에 적용';box.append(p);for(const[key,[max,label]]of Object.entries(TALENT81_SPEC[id])){const n=talent81[id][key]||0,b=document.createElement('button');b.textContent=label+' ('+n+'/'+max+')';b.disabled=n>=max||training.xp<100000;b.onclick=()=>buyTalent81(id,key);box.append(b);}card.append(box);}return r;};}
if(typeof allyReview==='function'){const before=allyReview;allyReview=function(id,ev){const r=before.apply(this,arguments);if(!TALENT90_IDS.includes(id)||!codexReviewStats(id,ev).trueForm)return r;return r.replace(/<section><h4>8\.1 본능<\/h4>[\s\S]*?<\/section>/,'')+'<section><h4>9.0 본능</h4><p>'+Object.entries(TALENT81_SPEC[id]).map(([key,[max,label]])=>label+' · '+(talent81[id][key]||0)+'/'+max+'단계').join('<br>')+'</p><p>효과는 3진에만 적용되며 적의 무효 능력은 유지된다. 밀치기 무효는 체력 감소 히트백과 보스 등장 충격파를 막지 않는다.</p></section>';};}
renderTraining();
