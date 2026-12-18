// 초수 특효 본능: 초수 5종의 속성마다 맞는 3진 한 명씩. 기존 본능은 그대로 두고 한 칸만 더한다(효과는 enemies-95.js의 behemothSlayer).
const TALENTS95_IDS=['lightcream','hotpink','indigo','cobalt','cream'];
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const id of TALENTS95_IDS){
  TALENT81_SPEC[id].behemoth=[1,'초수 특효 (피해 2.5배 · 받는 피해 0.6배 · 5% 확률로 1초 공격 무효)'];
  talent81[id].behemoth=saved?.[id]?.behemoth===1?1:0;
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(s.trueForm&&TALENTS95_IDS.includes(id)&&talent81[id].behemoth)s.behemothSlayer=true;
  return s;
 };
}
// 블랙·포레스트·루비 본능. 블랙·포레스트 3진은 이미 저주 무효라 저주 내성은 루비만 갖는다.
const TALENTS95_NEW={
 black:{
  resist:[1,'검은 적 맷집'],
  knockback:[1,'밀치기 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)'],
  attack:[10,'공격력 +2%씩 (최대 +20%)'],
  speed:[10,'이동 속도 +2%씩 (최대 +20%)']
 },
 forest:{
  behemoth:[1,'초수 특효 (피해 2.5배 · 받는 피해 0.6배 · 5% 확률로 1초 공격 무효)'],
  surge:[1,'열파 무효'],
  weaken:[1,'공격력 다운 무효'],
  health:[10,'체력 +2%씩 (최대 +20%)']
 },
 ruby:{
  aku:[1,'정지 대상에 악마 추가'],
  curse:[10,'고대의 저주 시간 -7%씩 (최대 -70%)'],
  freezeTime:[10,'정지 지속시간 +0.1초씩 (최대 +1초)'],
  health:[10,'체력 +2%씩 (최대 +20%)']
 }
};
Object.assign(TALENT81_SPEC,TALENTS95_NEW);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS95_NEW)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS95_NEW,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.speed)s.speed*=1+.02*t.speed;
  if(t.knockback)s.knockbackImmune=true;
  if(t.resist)s.resistVs=[...new Set([...(s.resistVs||[]),'black'])];
  if(t.behemoth)s.behemothSlayer=true;
  if(t.surge)s.surgeImmune=true;
  if(t.weaken)s.immune={...s.immune,weaken:true};
  if(t.aku)s.statusVs=[...new Set([...(s.statusVs||[]),'aku'])];
  if(t.curse)s.curseDurationResist=.07*t.curse;
  if(t.freezeTime)s.freezeDuration=Math.round((s.freezeDuration+.1*t.freezeTime)*10)/10;
  return s;
 };
}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){const a=before.apply(this,arguments).map(t=>t.replace('악마을 ','악마를 '));if(s.behemothSlayer)a.push('초수 특효: 초수에게 피해 2.5배, 초수에게 받는 피해 0.6배, 초수의 공격을 5% 확률로 1초 동안 무효. 속성 특효와 곱해지고 고대의 저주로 막히지 않습니다.');return a;};}
renderTraining();
