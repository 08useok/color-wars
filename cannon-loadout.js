// Cannon selection is independent of progression and existing upgrade save keys.
const CANNON_LOADOUT_KEY='red-battle-cannon-loadout-v1';
const CANNON_LOADOUTS={basic:{name:'냥코 대포'},thunder:{name:'천둥포'},slow:{name:'슬로우포'},breaker:{name:'캐논 브레이크포'},holy:{name:'천사포'},water:{name:'물 대포'}};
// 원작 오토토 개발대의 최대 레벨(30) 고정값(battlecats.miraheze.org Ototo Corps). 특수 대포에는 레벨이 없다.
// 피해 비율은 냥코 대포 위력 기준. 범위 500은 맨 앞 아군의 앞쪽, 400은 맨 앞 적의 뒤쪽 구간이다.
const CANNON_MAX={slow:{time:5},thunder:{time:3,power:.57,range:500*.034},water:{metal:.45,other:.001,range:500*.034},holy:{hp:.15,burrowedHp:.4,time:2.5},breaker:{power:1.5,range:400*.034}};
// 맞는 구간 [왼쪽,오른쪽]. 적은 왼쪽에서 오른쪽으로 온다. 구간이 없는 대포는 필드 전체.
function cannonSpan(kind=equippedCannon){
 const range=CANNON_MAX[kind]?.range;if(!range)return null;
 const ally=kind!=='breaker',xs=game.units.filter(u=>!!u.ally===ally&&u.hp>0&&!u.emerging&&!u.burrowing).map(u=>u.x);
 const edge=ally?Math.min(data.bases.ally.frontX,...xs):xs.length?Math.max(...xs):data.bases.enemy.x;
 return [edge-range,edge];
}
// 지금 쏘면 맞는 적. 땅속 좀비는 천사포만 때린다.
function cannonTargets(kind=equippedCannon){
 const span=cannonSpan(kind);
 return game.units.filter(v=>!v.ally&&v.hp>0&&!v.emerging&&(!v.burrowing||kind==='holy')&&(!span||v.x>=span[0]&&v.x<=span[1])&&(kind!=='holy'||hasTrait(v.stats||data.units[v.type],'zombie')));
}
const cannonShot=stats=>({type:'red',ally:true,x:data.bases.ally.frontX,hp:1,max:1,stats});
let equippedCannon='basic';
try{const saved=localStorage.getItem(CANNON_LOADOUT_KEY);if(CANNON_LOADOUTS[saved])equippedCannon=saved;}catch{}
function cannonSwapAllowed(){return !(game.running&&!game.ended)&&!game.assetsLoading;}
function equipCannon(id){
 if(!CANNON_LOADOUTS[id]||!cannonSwapAllowed())return false;
 if(id===equippedCannon)return true;
 equippedCannon=id;
 try{localStorage.setItem(CANNON_LOADOUT_KEY,id);}catch{}
 cannonState();game.cannonCharge=0;
 for(const wave of game.cannonWaves)wave.el?.remove();game.cannonWaves=[];
 if(typeof clearCannonEffects==='function')clearCannonEffects();
 renderBaseUpgrade();renderCannonButton();
 if(typeof prepareBattleImages==='function')prepareBattleImages();
 return true;
}
{const before=cannonChargeTime;cannonChargeTime=function(...args){const sec=before(...args);return equippedCannon==='basic'?sec:Math.max(10,sec+10);};}
{const before=fireCannon;fireCannon=function(){
 if(equippedCannon==='basic')return before.apply(this,arguments);
 if(!cannonUsable()||!cannonReady())return false;
 game.cannonCharge=0;
 const kind=equippedCannon,max=CANNON_MAX[kind];
 for(const v of cannonTargets(kind)){
  // 베리어·실드가 막은 대포는 상태 이상과 밀치기도 들어가지 않는다(원작). 브레이크포만 베리어를 깨고 그대로 때린다.
  const barrier=v.stats?.barrier&&!v.barrierBroken;
  if(kind==='breaker'&&barrier){v.barrierBroken=true;v.el.classList.remove('barrier-on');if(typeof barrierFx101==='function')barrierFx101(v,'pierce');}
  const guarded=kind!=='breaker'&&barrier||typeof shieldUp100==='function'&&shieldUp100(v);
  if(kind==='slow'){
   if(guarded){if(barrier&&typeof barrierFx101==='function')barrierFx101(v,'hit');}
   else if(!v.stats?.immune?.slow)v.slowUntil=Math.max(v.slowUntil||0,game.elapsed+max.time);
   continue;
  }
  if(kind==='thunder')damage(v,Math.round(cannonPower()*max.power));
  else if(kind==='breaker')damage(v,Math.round(cannonPower()*max.power));
  else if(kind==='water'){
   // 메탈은 기본 피해 1에 메탈 킬러 비율이 더해지므로, 합이 남은 체력의 45%(올림)가 되게 넘긴다.
   const metal=hasTrait(data.units[v.type],'metal');
   if(metal)damage(v,1,cannonShot({metalKiller:(Math.ceil(v.hp*max.metal)-1.5)/v.hp}));
   else damage(v,Math.ceil(v.hp*max.other));
  }else if(kind==='holy'){
   const under=v.burrowing;
   if(under){v.burrowing=false;v.burrowLeft=0;v.el.classList.remove('burrowing');}
   damage(v,Math.ceil(v.max*(under?max.burrowedHp:max.hp)),cannonShot({zombieKiller:true}));
  }
  if(game.ended)break;
  if(guarded||v.hp<=0)continue;
  if((kind==='thunder'||kind==='holy')&&!v.stats?.immune?.freeze)v.freezeUntil=Math.max(v.freezeUntil||0,game.elapsed+max.time);
  if((kind==='breaker'||kind==='holy')&&!(v.kbTime>0)&&!(v.stats?.knockbackImmune||data.units[v.type].knockbackImmune))startHitback(v,CANNON.push,'push');
 }
 // 천사포는 부활을 기다리는 좀비도 때린다. 부활할 체력을 다 깎으면 되살아나지 못한다(애시드의 영혼 공격과 같은 규칙).
 if(kind==='holy'&&!game.ended)for(const v of game.defeated||[]){
  if(v.ally||v.reviveAt===undefined)continue;
  v.corpseHp??=Math.max(1,Math.round(v.max*(v.stats?.reviveHp??.5)));v.corpseHp-=Math.ceil(v.max*max.hp);
  if(v.corpseHp>0)continue;
  delete v.reviveAt;
  if(typeof CYCLONE_EVENTS!=='undefined'&&CYCLONE_EVENTS.some(e=>e.index===selectedStage&&e.boss===v.type))game.cyBossDown=true;
  game.money=Math.min(walletMax(),game.money+Math.round(data.units[v.type].reward*enemyMagnification()*accMult()));
 }
 $('#battleNotice').textContent=CANNON_LOADOUTS[equippedCannon].name+' 발사!';game.noticeTime=1.2;
 renderCannonButton();return true;
};}
// 야옹컴은 특수 대포가 통하는 적이 있을 때만 쏜다.
{const before=cannonAuto;cannonAuto=function(){
 if(equippedCannon!=='basic'){
  if(!cannonUsable()||!cannonReady())return;
  const useful={breaker:v=>v.stats?.barrier&&!v.barrierBroken||v.x>=data.bases.ally.frontX-30,water:v=>hasTrait(data.units[v.type],'metal'),holy:()=>true}[equippedCannon];
  if(!cannonTargets().some(useful||(()=>true)))return;
  if(useful){fireCannon();return;}
 }
 return before.apply(this,arguments);
};}
function cannonLoadoutDescription(){
 const power=cannonPower().toLocaleString(),share=k=>Math.round(cannonPower()*k).toLocaleString(),descriptions={
  basic:'범위 안의 적에게 '+power+' 피해를 주고 밀어냅니다.',
  thunder:'맨 앞 아군 바로 앞의 적에게 '+share(CANNON_MAX.thunder.power)+' 피해를 주고 3초 정지시킵니다. 정지 무효에는 피해만 줍니다.',
  slow:'필드에 나온 적을 피해·밀치기 없이 5초 느리게 합니다. 느리게 무효 제외.',
  breaker:'맨 앞 적과 그 바로 뒤 적의 베리어를 확정 파괴하고 '+share(CANNON_MAX.breaker.power)+' 피해를 주며 밀어냅니다. 악마 실드는 못 깹니다.',
  holy:'필드에 나온 좀비에게 최대 체력 15% 피해를 주고 밀어내며 2.5초 정지시킵니다. 땅속 좀비는 끌어내 40% 피해를 줍니다. 처치하면 부활을 막고, 부활 대기 중인 좀비도 때립니다. 다른 속성에는 효과가 없습니다.',
  water:'맨 앞 아군 바로 앞의 메탈에게 남은 체력의 45% 피해를 줍니다. 다른 적에게는 0.1%만 줍니다.'
 };
 return descriptions[equippedCannon]+' 충전 '+cannonChargeTime()+'초.'+(['basic','holy'].includes(equippedCannon)?'':' 땅속·부활 대기 중인 적은 제외됩니다.')+(['slow','holy','water'].includes(equippedCannon)?' 대포 위력 강화의 영향을 받지 않습니다.':'');
}
{const before=renderBaseUpgrade;renderBaseUpgrade=function(){
 before.apply(this,arguments);
 const grid=$('#baseGrid');if(!grid)return;
 const card=document.createElement('article');card.className='training-card';card.id='cannonLoadoutCard';
 const title=document.createElement('h3');title.textContent='대포 갈아끼우기';card.append(title);
 const label=document.createElement('label');label.textContent='사용할 대포 ';
 const select=document.createElement('select');select.id='cannonLoadoutSelect';select.setAttribute('aria-label','사용할 대포');
 for(const [id,s]of Object.entries(CANNON_LOADOUTS)){const option=document.createElement('option');option.value=id;option.textContent=s.name;select.append(option);}
 select.value=equippedCannon;select.disabled=!cannonSwapAllowed();
 select.onchange=()=>{if(!equipCannon(select.value))select.value=equippedCannon;};label.append(select);card.append(label);
 const description=document.createElement('p');description.id='cannonLoadoutDescription';description.textContent=cannonLoadoutDescription();card.append(description);
 const note=document.createElement('small');note.id='cannonLoadoutNote';note.textContent='전투를 시작하기 전에 선택하세요. 교체하면 충전이 초기화됩니다.';card.append(note);
 grid.prepend(card);
};}
{const before=renderCannonButton;renderCannonButton=function(){
 before.apply(this,arguments);const b=$('#cannonBtn');
 if(b?.firstChild)b.firstChild.nodeValue=CANNON_LOADOUTS[equippedCannon].name;
 if(b)b.title=CANNON_LOADOUTS[equippedCannon].name+': '+cannonLoadoutDescription();
 if(b)b.dataset.cannon=equippedCannon;
 const select=document.querySelector('#cannonLoadoutSelect');if(select){select.disabled=!cannonSwapAllowed();select.value=equippedCannon;}
 const note=document.querySelector('#cannonLoadoutNote');if(note){const text=cannonSwapAllowed()?'전투를 시작하기 전에 선택하세요. 교체하면 충전이 초기화됩니다.':'전투 중에는 대포를 바꿀 수 없습니다. 일시정지 중에도 교체할 수 없습니다.';if(note.textContent!==text)note.textContent=text;}
};}
{const style=document.createElement('style');style.textContent='.cannon-btn[data-cannon="thunder"]{border-color:#87d8ff}.cannon-thunder-flash{position:absolute;left:50%;bottom:0;width:10px;height:150px;pointer-events:none;background:linear-gradient(90deg,transparent,#fff,#8cdeff,transparent);filter:drop-shadow(0 0 8px #67cfff);z-index:8}#cannonLoadoutSelect{font:inherit;padding:8px;max-width:100%;border-radius:8px}';document.head.append(style);}
renderBaseUpgrade();renderCannonButton();
