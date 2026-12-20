// 10.0 본능: 피치(악마 탱커)·다크 라일락·살몬. 저장·구매·훈련 화면은 기존 본능 칸을 그대로 쓴다.
const TALENTS100={
 peach:{
  aku:[1,'악마 맷집'],
  surge:[1,'열파 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)'],
  cooldown:[10,'생산 시간 -2%씩 (최대 -20%)']
 },
 darklilac:{
  wave:[1,'파동 무효'],
  attack:[10,'공격력 +2%씩 (최대 +20%)'],
  cooldown:[10,'생산 시간 -3%씩 (최대 -30%)'],
  cost:[10,'가격 -2%씩 (최대 -20%)']
 },
 salmon:{
  surge:[1,'열파 무효'],
  freeze:[10,'정지 확률 +2%p씩 (최대 +20%p)'],
  health:[10,'체력 +2%씩 (최대 +20%)'],
  attack:[10,'공격력 +2%씩 (최대 +20%)']
 }
};
Object.assign(TALENT81_SPEC,TALENTS100);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS100)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS100,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.cooldown)s.cooldown=Math.max(2,Math.round(s.cooldown*(100-(id==='peach'?2:3)*t.cooldown))/100);
  if(t.cost)s.cost=Math.round(s.cost*(100-2*t.cost)/100);
  if(t.freeze)s.freezeChance=Math.min(1,Math.round((s.freezeChance+.02*t.freeze)*100)/100);
  if(t.aku)s.resistVs=[...new Set([...(s.resistVs||[]),'aku'])];
  if(t.surge)s.surgeImmune=true;
  if(t.wave)s.waveImmune=true;
  return s;
 };
}
renderTraining();
