// 10.4 정규 레어 본능 1차 7명(한 명당 5개). 저장·구매·훈련 화면은 기존 본능 칸을 그대로 쓴다.
const TALENT104_HP=[10,'체력 +2%씩 (최대 +20%)'],TALENT104_ATK=[10,'공격력 +2%씩 (최대 +20%)'];
const TALENTS104={
 smoke:{aku:[1,'정지 대상에 악마 추가'],freeze:[10,'정지 확률 +2.5%p씩 (최대 100%)'],surge:[1,'열파 무효'],curse:[1,'고대의 저주 무효'],health:TALENT104_HP},
 midnight:{aku:[1,'정지 대상에 악마 추가'],freeze:[10,'정지 확률 +2%p씩 (최대 90%)'],surge:[1,'열파 무효'],health:TALENT104_HP,attack:TALENT104_ATK},
 cooper:{ancient:[1,'정지 대상에 고대종 추가'],freeze:[10,'정지 확률 +2%p씩 (최대 80%)'],curse:[1,'고대의 저주 무효'],wave:[1,'파동 무효'],health:TALENT104_HP},
 moss:{aku:[1,'느리게·저주 대상에 악마 추가'],curse:[1,'고대의 저주 무효'],wave:[1,'파동 무효'],health:TALENT104_HP,attack:TALENT104_ATK},
 tan:{ancient:[1,'느리게 대상에 고대종 추가'],curse:[1,'고대의 저주 무효'],wave:[1,'파동 무효'],health:TALENT104_HP,attack:TALENT104_ATK},
 mintcyan:{wave:[1,'파동 무효'],surge:[1,'열파 무효'],weaken:[1,'공격력 다운 무효'],health:TALENT104_HP,attack:TALENT104_ATK},
 scarlet:{aku:[1,'강함·느리게 대상에 악마 추가'],surge:[1,'열파 무효'],curse:[1,'고대의 저주 무효'],health:TALENT104_HP,attack:TALENT104_ATK}
};
const TALENT104_FREEZE={smoke:25,midnight:20,cooper:20};// 정지 확률 1단계당 0.1%p
Object.assign(TALENT81_SPEC,TALENTS104);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS104)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS104,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.freeze)s.freezeChance=Math.min(1,Math.round(s.freezeChance*1000+TALENT104_FREEZE[id]*t.freeze)/1000);
  if(t.surge)s.surgeImmune=true;
  if(t.wave)s.waveImmune=true;
  if(t.curse)s.immune={...s.immune,curse:true};
  if(t.weaken)s.immune={...s.immune,weaken:true};
  for(const trait of ['aku','ancient'])if(t[trait]){
   s.statusVs=[...new Set([...s.statusVs,trait])];
   if(s.strongVs)s.strongVs=[...new Set([...s.strongVs,trait])];
  }
  return s;
 };
}
renderTraining();
