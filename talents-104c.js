// 10.4 정규 레어 본능 3차 7명(한 명당 5개, 콘은 4개). talents-104b.js 뒤에 불러온다.
// 이미 강한 캐릭터들이라 공격력은 올리지 않는다. 콘은 공격력까지 넣으면 9위(본능 전 153위)라 뺐다. 능력 이름은 사용자 요청대로 원래 이름만 쓴다.
// 새로 만든 것: 파동 피해 감소(waveResist), 원거리 캐릭터의 폭파 자리(사각지대 안에서는 터지지 않음). 나머지는 기존 능력.
const TALENTS104C={
 maple:{freezeResist:TALENT104_FREEZE_R,surgeResist:TALENT104_SURGE_R,survive:[1,'살아남는다 (50% 확률, 한 번)'],aku:[1,'악마 맷집'],health:TALENT104_HP},
 lava:{freezeResist:TALENT104_FREEZE_R,surge:[1,'열파 무효'],surgeHit:[1,'10% 확률로 열파'],speed:[10,'이동 속도 +0.2씩 (최대 +2)'],health:TALENT104_HP},
 fusioncream:{curseResist:TALENT104_CURSE_R,waveResist:[10,'파동 피해 -5%씩 (최대 -50%)'],warpImmune:[1,'워프 무효'],colossus:[1,'초생명체 특효'],health:TALENT104_HP},
 dandelion:{curseResist:TALENT104_CURSE_R,freezeResist:TALENT104_FREEZE_R,surge:[1,'열파 무효'],warp:[1,'10% 확률로 검은 적을 워프시킴 (보스 제외)'],health:TALENT104_HP},
 magenta:{freezeResist:TALENT104_FREEZE_R,surgeResist:TALENT104_SURGE_R,dodge:[1,'공격 무효 (맞을 때 15% 확률, 2초)'],barrier:[1,'베리어 브레이커 (20% 확률)'],health:TALENT104_HP},
 clover:{curseResist:TALENT104_CURSE_R,freezeResist:TALENT104_FREEZE_R,dodge:[1,'공격 무효 (맞을 때 7% 확률, 7초)'],money:[1,'격파 머니 2배'],health:TALENT104_HP},
 korn:{curseResist:TALENT104_CURSE_R,freezeResist:TALENT104_FREEZE_R,explosion:[1,'폭파 공격 (맞은 자리에서 세 번 퍼짐: 100%·70%·40%)'],health:TALENT104_HP}
};
Object.assign(TALENT81_SPEC,TALENTS104C);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS104C)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS104C,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.speed)s.speed=Math.round((s.speed+.2*t.speed)*10)/10;
  if(t.curseResist)s.curseDurationResist=5*t.curseResist/100;
  if(t.freezeResist)s.freezeDurationResist=5*t.freezeResist/100;
  if(t.surgeResist)s.surgeResist=5*t.surgeResist/100;
  if(t.waveResist)s.waveResist=5*t.waveResist/100;
  if(t.surge)s.surgeImmune=true;
  if(t.warpImmune)s.immune={...s.immune,warp:true};
  if(t.survive){s.survive=.5;s.surviveOnce=true;}
  if(t.aku)s.resistVs=[...new Set([...(s.resistVs||[]),'aku'])];
  if(t.surgeHit)s.surge={chance:.1,start:200*.034,end:400*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true};
  if(t.colossus)s.colossusSlayer=true;
  if(t.warp)s.warpFoe={chance:.1,distance:300*.034,duration:1,vs:'black'};
  if(t.dodge)s.dodge=id==='clover'?{chance:.07,duration:7}:{chance:.15,duration:2};
  if(t.barrier)s.barrierBreak=.2;
  if(t.money)s.killGold=1;
  if(t.explosion)s.explosion=true;
  return s;
 };
}
{const before=damage;damage=function(v,amount,from){
 const r=v?.ally&&from&&!from.ally&&game.inWave&&v.stats?.waveResist;
 return before.call(this,v,r?amount*(1-r):amount,from);
};}
// 원거리(사각지대) 캐릭터의 폭파는 실제로 때릴 수 있는 거리의 가장 가까운 적에게서 터진다.
{let spot;
 const resolve=resolveAttack;resolveAttack=function(u,...args){
  const d=u.stats,was=spot;spot=undefined;
  if(u.ally&&d?.explosion&&d.zoneMin){
   const dist=v=>u.x-v.x,near=game.units.filter(v=>!v.ally&&v.hp>0&&!(v.kbTime>0)&&!v.emerging&&dist(v)>=d.zoneMin&&dist(v)<=(d.zoneMax??d.range)).sort((a,b)=>dist(a)-dist(b))[0];
   spot=near?near.x:null;
  }
  try{return resolve.call(this,u,...args);}finally{spot=was;}
 };
 const blast=globalThis.launchBlast101;globalThis.launchBlast101=function(u,d,centre){
  if(spot===null)return;
  return blast.call(this,u,d,spot??centre);
 };
}
{const before=codexTraitBadges;codexTraitBadges=function(d){const b=before.apply(this,arguments);if(d.waveResist)b.push(`파동 피해 ${Math.round(d.waveResist*100)}% 감소`);return b;};}
renderTraining();
