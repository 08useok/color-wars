// 10.1 본능: 브릭(실드 브레이커)·탐사 민트시안(폭파·열파 내성·열파 카운터·전방위)·행진 옐로. 저장·구매·훈련 화면은 기존 본능 칸을 그대로 쓴다.
const TALENTS101={
 brick:{
  shieldBreak:[10,'실드 브레이커 +5%p씩 (최대 50%)'],
  aku:[1,'악마 맷집'],
  surge:[1,'열파 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)']
 },
 explorermintcyan:{
  explosion:[1,'폭파 공격 (맞은 자리 주변 적에게 피해 70%)'],
  surgeResist:[10,'열파 피해 -5%씩 (최대 -50%)'],
  surgeCounter:[1,'열파 카운터 (열파를 맞으면 공격력 5배 열파로 반격)'],
  omni:[1,'전방위 공격 (앞뒤 적을 모두 공격)']
 },
 marchyellow:{
  weaken:[10,'공격력 다운 확률 +3%p씩 (최대 +30%p)'],
  freeze:[1,'정지 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)'],
  attack:[10,'공격력 +2%씩 (최대 +20%)']
 }
};
const SURGE_COUNTER101={at:250*.034,mult:5};
Object.assign(TALENT81_SPEC,TALENTS101);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS101)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS101,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.shieldBreak)s.shieldBreak=Math.round(5*t.shieldBreak)/100;
  if(t.aku)s.resistVs=[...new Set([...(s.resistVs||[]),'aku'])];
  if(t.surge)s.surgeImmune=true;
  if(t.weaken)s.atkDownChance=Math.min(1,Math.round(s.atkDownChance*100+3*t.weaken)/100);
  if(t.freeze)s.immune={...s.immune,freeze:true};
  if(t.explosion)s.explosion={radius:9,mult:.7,fx:true};
  if(t.surgeResist)s.surgeResist=Math.round(5*t.surgeResist)/100;
  if(t.surgeCounter)s.surgeCounter=true;
  if(t.omni){s.area=true;s.attackClass='전방위';s.backRange=s.range;}
  return s;
 };
}
// 열파 카운터는 적 열파 하나에 한 번만 반격한다. 여러 틱을 맞아도 늘지 않고, 지속시간은 맞은 열파와 같다.
{const before=damage;damage=function(v,amount,from){
 const s=v?.ally&&v.hp>0&&game.inSurge?v.stats:null;
 if(!s||!(s.surgeResist||s.surgeCounter))return before.apply(this,arguments);
 if(s.surgeCounter)for(const sg of [...(game.surges||[])]){
  if(sg.ally||sg.from!==from||v.x<sg.lo||v.x>sg.hi)continue;
  const hit=sg.countered??=new Set();
  if(hit.has(v))continue;
  hit.add(v);
  launchSurge(v,{...s,surge:{start:SURGE_COUNTER101.at,end:SURGE_COUNTER101.at,randomPoint:true,dur:sg.dur,tick:sg.tick,mult:SURGE_COUNTER101.mult,counter:true}});
 }
 return before.call(this,v,amount*(1-(s.surgeResist||0)),from);
};}
{const before=codexTraitBadges;codexTraitBadges=function(d){
 const b=before.apply(this,arguments);
 if(d.surgeResist)b.push(`열파 피해 ${Math.round(d.surgeResist*100)}% 감소`);
 if(d.surgeCounter)b.push('열파 카운터');
 return b;
};}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){
 const a=before.apply(this,arguments);
 if(s.surgeResist)a.push('적 열파에게 받는 피해가 '+Math.round(s.surgeResist*100)+'% 줄어듭니다.');
 if(s.surgeCounter)a.push('열파 카운터: 적 열파를 맞으면 앞쪽 250 자리에 공격력 5배 열파를 일으킵니다. 적 열파 하나에 한 번만 반격합니다.');
 return a;
};}
renderTraining();
