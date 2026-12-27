// 10.3 본능: 아쿠아마린(첫 울슈레 본능, 악마 앞줄)·올리브(악마 공격력 다운). 올리브 3진은 이미 열파 무효라 열파 칸이 없다.
const TALENTS103={
 aquamarine:{
  aku:[1,'악마 맷집'],
  surge:[1,'열파 무효'],
  blow:[10,'날려버림 확률 +4%p씩 (최대 100%)'],
  health:[10,'체력 +2%씩 (최대 +20%)']
 },
 olive:{
  aku:[1,'공격력 다운 대상에 악마 추가'],
  curse:[1,'고대의 저주 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)'],
  attack:[10,'공격력 +2%씩 (최대 +20%)']
 }
};
Object.assign(TALENT81_SPEC,TALENTS103);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS103)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS103,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.surge)s.surgeImmune=true;
  if(t.blow)s.blowChance=Math.min(1,Math.round(s.blowChance*100+4*t.blow)/100);
  if(t.curse)s.immune={...s.immune,curse:true};
  if(t.aku){const key=id==='olive'?'statusVs':'resistVs';s[key]=[...new Set([...(s[key]||[]),'aku'])];}
  return s;
 };
}
renderTraining();
