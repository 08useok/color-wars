// Original PONOS cannon effects and cat castles (one per cannon); combat and charging are unchanged.
function cannonEffectImageUrls(kind=equippedCannon){
 const kinds=kind==='breaker'?['breaker','breakerExtra']:kind==='water'?['water','waterHit']:[kind];
 return [...kinds.map(id=>CANNON_EFFECT_ATLASES[id]?.sheet).filter(Boolean),allyCastleUrl(kind)];
}
function clearCannonEffects(){
 for(const fx of game.cannonVisuals||[])fx.el.remove();
 game.cannonVisuals=[];
}
function placeCannonEffect(fx){
 const a=CANNON_EFFECT_ATLASES[fx.kind],f=a.frames[Math.min(a.frames.length-1,Math.floor(fx.time*a.fps))],s=a.scale;
 fx.el.style.left=fx.x+'%';
 Object.assign(fx.sprite.style,{width:f[2]*s+'px',height:f[3]*s+'px',left:f[4]*s+'px',bottom:f[5]*s+'px',backgroundImage:`url("${a.sheet}")`,backgroundSize:a.size[0]*s+'px '+a.size[1]*s+'px',backgroundPosition:-f[0]*s+'px '+(-f[1]*s)+'px'});
}
// 원작처럼 장착한 대포에 따라 아군 성의 모습이 바뀐다(scripts/build-ally-castle.py).
function allyCastleUrl(kind=equippedCannon){return 'assets/ally-castle/'+kind+'.webp?v=1';}
function renderAllyCastle(){
 const el=$('#allyBase');if(!el||el.dataset.cannon===equippedCannon)return;
 el.dataset.cannon=equippedCannon;el.style.setProperty('--castle',`url("${allyCastleUrl()}")`);
}
{const before=renderCannonButton;renderCannonButton=function(){renderAllyCastle();return before.apply(this,arguments);};}
renderAllyCastle();
// 물 대포: 성 굴뚝에서 물이 솟고, 맞는 자리에 물기둥이 떨어진다.
function waterCannonEffect(x){
 const spout=spawnCannonEffect('water',46);spout.el.classList.add('from-castle');$('#allyBase').append(spout.el);
 spawnCannonEffect('waterHit',x);
}
function spawnCannonEffect(kind,x,wave=null){
 const el=document.createElement('span'),sprite=document.createElement('i');el.className='cannon-original-fx';el.dataset.effect=kind;el.append(sprite);unitsEl.append(el);
 const fx={kind,x,wave,el,sprite,time:0};(game.cannonVisuals??=[]).push(fx);placeCannonEffect(fx);return fx;
}
{const before=fireCannon;fireCannon=function(){
 const kind=equippedCannon,span=cannonSpan(kind),targets=span?[(span[0]+span[1])/2]:kind==='holy'?cannonTargets(kind).map(v=>v.x):[];
 const fired=before.apply(this,arguments);if(!fired)return fired;
 if(kind==='basic')spawnCannonEffect('basic',data.bases.ally.frontX,game.cannonWaves[game.cannonWaves.length-1]);
 else if(kind==='slow')spawnCannonEffect('slow',data.bases.ally.frontX);
 else{
  const positions=targets.length?targets:[data.bases.ally.frontX-20];
  if(kind==='water'){waterCannonEffect(positions[0]);return fired;}
  for(const x of positions){spawnCannonEffect(kind,x);if(kind==='breaker')spawnCannonEffect('breakerExtra',x);}
 }
 return fired;
};}
{const before=updateCannon;updateCannon=function(dt){
 before.apply(this,arguments);if(game.paused||!game.running||game.ended)return;
 for(const fx of [...(game.cannonVisuals||[])]){
  fx.time+=dt;
  const a=CANNON_EFFECT_ATLASES[fx.kind];
  if(fx.time>=a.frames.length/a.fps){fx.el.remove();game.cannonVisuals.splice(game.cannonVisuals.indexOf(fx),1);continue;}
  if(fx.wave)fx.x=fx.wave.x;placeCannonEffect(fx);
 }
};}
{
 const style=document.createElement('style');style.textContent='.base.ally{container-type:inline-size;border:0;padding:0;background:none;border-radius:0}.base.ally:before{border:0;top:auto;bottom:0;left:0;width:100cqw;height:202cqw;background:var(--castle) left bottom/100% 100% no-repeat}.base.ally b,.base.ally span:not(.cannon-original-fx){display:none}.base.ally .base-hp{top:auto;bottom:206cqw}.base.ally .from-castle{bottom:158cqw;width:0;height:0;border:0;background:none}@media(max-height:500px){.base.ally:before{width:72cqw;height:145cqw}.base.ally .base-hp{bottom:149cqw;left:36%}.base.ally .from-castle{bottom:114cqw;margin-left:-13cqw}}.cannon-beam{visibility:hidden}.cannon-original-fx{position:absolute;bottom:15%;width:0;height:0;z-index:9;pointer-events:none}.cannon-original-fx>i{position:absolute;display:block;background-repeat:no-repeat;pointer-events:none}';document.head.append(style);
}
