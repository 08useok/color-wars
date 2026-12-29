// 10.4 정규 레어 본능 2차 7명(한 명당 5개): 내성·공격 무효·열파와 특이한 능력. talents-104.js 뒤에 불러온다.
// 새로 만든 것: 열파 확률(surge.chance), 마룬의 빨간 적 전용 공격 무효, 아군이 적을 보내는 워프(보스 제외). 나머지는 기존 능력을 그대로 쓴다.
const TALENT104_CURSE_R=[10,'고대의 저주 시간 -5%씩 (최대 -50%)'],TALENT104_FREEZE_R=[10,'정지 시간 -5%씩 (최대 -50%)'],TALENT104_SURGE_R=[10,'열파 피해 -5%씩 (최대 -50%)'];
const TALENTS104B={
 flame:{freezeResist:TALENT104_FREEZE_R,surgeHit:[1,'15% 확률로 열파'],explosion:[1,'폭파 공격 (맞은 자리에서 세 번 퍼짐: 100%·70%·40%)'],health:TALENT104_HP,attack:TALENT104_ATK},
 lilac:{curseResist:TALENT104_CURSE_R,freezeResist:TALENT104_FREEZE_R,slow:[10,'느리게 확률 +1%p씩 (최대 65%)'],money:[1,'격파 머니 2배'],health:TALENT104_HP},
 silver:{freezeResist:TALENT104_FREEZE_R,dodge:[1,'공격 무효 (맞을 때 30% 확률, 3초)'],surgeHit:[1,'100% 확률로 열파'],savage:[1,'혼신의 일격 (50% 확률로 피해 3배)'],health:TALENT104_HP},
 maroon:{surgeResist:TALENT104_SURGE_R,dodge:[1,'빨간 적 공격 무효 (맞을 때 40% 확률, 3초)'],warp:[1,'20% 확률로 빨간 적을 워프시킴 (보스 제외)'],health:TALENT104_HP,attack:TALENT104_ATK},
 navy:{surgeResist:TALENT104_SURGE_R,surgeCounter:[1,'열파 카운터 (열파를 맞으면 공격력 5배 열파로 반격)'],behemoth:[1,'초수 특효'],shieldBreak:[10,'실드 브레이커 +5%p씩 (최대 100%)'],health:TALENT104_HP},
 babypink:{curseResist:TALENT104_CURSE_R,surgeHit:[1,'30% 확률로 열파'],curse:[1,'천사·에이리언에게 고대의 저주 (50% 확률, 3초)'],slow:[10,'느리게 확률 +3%p씩 (최대 75%)'],health:TALENT104_HP},
 white:{curseResist:TALENT104_CURSE_R,dodge:[1,'공격 무효 (맞을 때 20% 확률, 1.5초)'],surgeCounter:[1,'열파 카운터 (열파를 맞으면 공격력 5배 열파로 반격)'],castle:[1,'성 파괴자 (적 성에 피해 4배)'],health:TALENT104_HP}
};
const TALENT104_SURGE={flame:[.15,200,400],silver:[1,300,500],babypink:[.3,300,500]};// [확률, 시작, 끝]. 레벨 1(20프레임, 한 번)
const TALENT104_DODGE={silver:{chance:.3,duration:3},maroon:{chance:.4,duration:3,vs:['red']},white:{chance:.2,duration:1.5}};
const TALENT104_SLOW={lilac:1,babypink:3};
const TALENT104_WARP={chance:.2,distance:300*.034,duration:1,vs:'red'};
Object.assign(TALENT81_SPEC,TALENTS104B);
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const [id,skills] of Object.entries(TALENTS104B)){
  talent81[id]=Object.fromEntries(Object.entries(skills).map(([key,[max]])=>{
   const value=saved?.[id]?.[key];
   return [key,Number.isInteger(value)?Math.max(0,Math.min(max,value)):0];
  }));
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(!s.trueForm||!Object.hasOwn(TALENTS104B,id))return s;
  const t=talent81[id];
  if(t.health)s.hp=Math.round(s.hp*(100+2*t.health)/100);
  if(t.attack)s.atk=Math.round(s.atk*(100+2*t.attack)/100);
  if(t.curseResist)s.curseDurationResist=5*t.curseResist/100;
  if(t.freezeResist)s.freezeDurationResist=5*t.freezeResist/100;
  if(t.surgeResist)s.surgeResist=5*t.surgeResist/100;
  if(t.slow)s.slowChance=Math.min(1,Math.round(s.slowChance*100+TALENT104_SLOW[id]*t.slow)/100);
  if(t.shieldBreak)s.shieldBreak=Math.min(1,Math.round((s.shieldBreak||0)*100+5*t.shieldBreak)/100);
  if(t.dodge)s.dodge={...TALENT104_DODGE[id]};
  if(t.surgeHit){const [chance,a,b]=TALENT104_SURGE[id];s.surge={chance,start:a*.034,end:b*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true};}
  if(t.surgeCounter)s.surgeCounter=true;
  if(t.explosion)s.explosion=true;
  if(t.savage){s.savageChance=.5;s.savageMult=3;}
  if(t.money)s.killGold=1;
  if(t.behemoth)s.behemothSlayer=true;
  if(t.curse){s.curseChance=.5;s.curseDuration=3;}
  if(t.castle)s.castleMult=4;
  if(t.warp)s.warpFoe=TALENT104_WARP;
  return s;
 };
}
{const before=launchSurge;launchSurge=function(u,d){
 const c=d.surge?.chance;
 if(c!==undefined&&Math.random()>=c)return;
 return before.apply(this,arguments);
};}
// 마룬: 빨간 적의 공격만 무효로 한다. 저주에 걸리면 속성 능력이라 봉인된다.
{const before=damage;damage=function(v,amount,from){
 const dd=v?.ally&&v.type==='maroon'?v.stats?.dodge:null;
 if(!dd||(from&&!from.ally&&hasTrait(from.stats||data.units[from.type],'red')&&!(v.cursedUntil>game.elapsed)))return before.apply(this,arguments);
 const s=v.stats,until=v.dodgeUntil;
 try{delete s.dodge;v.dodgeUntil=0;return before.apply(this,arguments);}finally{s.dodge=dd;v.dodgeUntil=until;}
};}
// 적 워프: 보스와 워프 무효인 적은 안 걸린다. 밀려난 타격에는 걸리지 않는다. 되돌아오는 처리는 zombie-completion.js가 한다.
{const before=damage;damage=function(v,amount,from){
 const hp=v?.hp,w=from?.ally?from.stats?.warpFoe:null,result=before.apply(this,arguments);
 if(!w||!v||v.ally||v.boss||!(v.hp>0&&v.hp<hp)||v.stats?.immune?.warp||v.warpLeft>0||v.kbTime>0||v.emerging||v.burrowing||from.cursedUntil>game.elapsed)return result;
 if(!hasTrait(v.stats||data.units[v.type],w.vs)||!game.units.includes(v)||Math.random()>=w.chance)return result;
 const f=data.bases.enemy.frontX,floor=(Number.isFinite(f)?f:data.bases.enemy.x)+1;
 v.warpLeft=w.duration;v.warpEnd=Math.min(v.x,Math.max(floor,v.x-w.distance));v.attackTime=0;v.pendingAttack=null;v.atkCd=0;
 if(typeof warpFx101==='function')warpFx101(v.x,'blue');
 v.el.style.visibility='hidden';game.units=game.units.filter(u=>u!==v);(game.warped??=[]).push(v);
 return result;
};}
{const before=codexTraitBadges;codexTraitBadges=function(d){
 let b=before.apply(this,arguments);
 if(d.surge?.chance<1)b=b.map(t=>t==='열파'?`열파(${Math.round(d.surge.chance*100)}%)`:t);
 if(d.dodge?.vs?.length===1&&d.dodge.vs[0]==='red')b=b.map(t=>t.replace('초간 모든 피해 무효','초간 빨간 적 피해 무효'));
 if(d.warpFoe)b.push(`${d.warpFoe.vs==='red'?'빨간':'검은'} 적을 ${Math.round(d.warpFoe.chance*100)}% 확률로 워프`);
 return b;
};}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){
 const a=before.apply(this,arguments);
 if(s.warpFoe)a.push(`${s.warpFoe.vs==='red'?'빨간':'검은'} 적을 ${Math.round(s.warpFoe.chance*100)}% 확률로 1초 동안 사라지게 한 뒤 300 뒤로 보냅니다. 보스는 보내지 못합니다.`);
 return a;
};}
renderTraining();
