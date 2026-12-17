// 9.1 — keep the existing dreamkeeper save ID and stage index.
{
 const id='dreamkeeper';
 data.units[id]={trait:'black',hp:500000,atk:10000,knockbacks:10,reward:3200,
  speed:4.2,range:180*.034,zoneMin:50*.034,zoneMax:1850*.034,area:true,
  // Avoid a fractional remainder delaying the enemy's next swing to frame 86.
  interval:85/30-1e-12,windup:49/30,attackDuration:85/30,freezeChance:1,freezeDuration:5};
 UNIT_NAMES[id]='꿈꾸는 맥';
 ENEMY_TEXT[id]='검은 적. 인식 사거리 180에 들어온 아군이 있으면 50~1,850 범위에 5초 정지를 건다. 빨간 돌격대를 먼저 걷어내고 공격 전에 히트백시키자.';
 ENEMY_ORDER.push(id);
 // Transparent clips with foot outlines preserved. Anchors are in source pixels.
 const clips={
  walk:[542,330,160,304],idle:[540,324,160,304],
  attack:[1390,914,298,788],hurt:[564,328,160,304]
 };
 const scale=.455;
 const atlas={sheet:'assets/dream91/poster-round.png',sheetSize:[542,330],scale,left:23,
  groundAnchor:true,bodyWidth:118,walk:[[0,0,542,330,160,-26]]};
 NEW_ATLASES[id]=atlas;
 const fieldStyle=document.createElement('style');
 fieldStyle.textContent='#field:has(.dreamkeeper)::after{background:#8b7fa4;box-shadow:0 14px #84789c}';
 document.head.append(fieldStyle);
 const renderBefore=render;
 render=function(){
  if(game&&(game.paused||game.ended)&&STAGES[selectedStage]?.cyclone===id){
   for(const u of game.units)u.dreamVideos?.[u.dreamState]?.pause();
  }
  return renderBefore.apply(this,arguments);
 };
 const originalAnimate=animateAtlas;
 animateAtlas=function(u){
  if(u.type!==id)return originalAnimate.apply(this,arguments);
  const sprite=u.el.querySelector('.dog-sprite');
  const preview=u===codexUnit;
  if(!preview&&u.freezeUntil>game.elapsed&&u.dreamVideos){
   u.dreamVideos[u.dreamState].pause();
   return;
  }
  const state=u.hurtTime>0?'hurt':u.attackTime>0?'attack':
   !preview&&u.dreamX===u.x?'idle':'walk';
  u.dreamX=u.x;
  if(!u.dreamVideos){
   u.dreamVideos={};
   for(const name of Object.keys(clips)){
    const v=document.createElement('video');
    v.muted=true;v.playsInline=true;v.preload='auto';
    v.loop=name==='idle'||name==='walk';
    v.src='assets/dream91/'+(name==='hurt'?'knockback':name)+'-round.webm';
    v.style.cssText='display:none;width:100%;height:100%;pointer-events:none';
    sprite.append(v);
    u.dreamVideos[name]=v;
   }
   sprite.style.background='none';
   sprite.style.imageRendering='auto';
   u.el.style.zIndex='2';
  }
  const v=u.dreamVideos[state],changed=u.dreamState!==state;
  if(changed){
   const old=u.dreamVideos[u.dreamState];
   if(old){old.pause();old.style.display='none'}
   u.dreamState=state;u.el.dataset.animation=state;
   u.dreamStart=u.animTime;
   const [w,h,x,y]=clips[state];
   Object.assign(sprite.style,{width:w*scale+'px',height:h*scale+'px',left:(atlas.left-x*scale)+'px',
    bottom:(y-h)*scale+'px',transform:'none',overflow:'visible'});
   v.style.display='block';
  }
  const speed=preview?1:game.speedMultiplier||1;
  const stats=u.stats||data.units[id];
  let time=u.animTime-u.dreamStart,rate=1;
  if(state==='attack'){
   // Frame 96 is the first visible blast. Keep the existing combat timers.
   const t=stats.attackDuration-u.attackTime,impact=96/60;
   rate=t<stats.windup?impact/stats.windup:(169/60-impact)/(stats.attackDuration-stats.windup);
   time=t<stats.windup?t*rate:impact+(t-stats.windup)*rate;
  }
  if(v.duration)time=v.loop?time%v.duration:Math.min(time,v.duration-.001);
  if(changed||(!v.seeking&&Math.abs(v.currentTime-time)>.07))v.currentTime=Math.max(0,time);
  v.playbackRate=Math.min(16,speed*rate);
  if(v.paused&&!v.ended&&sprite.isConnected&&(preview||!game.paused))v.play().catch(()=>{});
 };

 // Untyped enemies have an empty trait list. Handle explicit traitless targets alongside normal traits.
 const beforeStatus=statusLands;
 statusLands=function(from,v){
  if(from?.stats?.statusVs?.includes('traitless')&&!traitsOf(data.units[v.type]).length)return true;
  return beforeStatus.apply(this,arguments);
 };
 const beforeTrait=hasTrait;
 hasTrait=function(d,t){return t==='traitless'?!traitsOf(d).length:beforeTrait.apply(this,arguments)};
 PROFILE_TEXT_EVOLVED.strollerlime=ADVENT90_ALLIES.strollerlime.evo+' 무속성 맷집 · 확정 밀치기와 1초 정지. 밀치기·정지·느리게·공격력 다운·워프 무효.';
 const event={id,boss:id,reward:'strollerlime',chance:.3,name:'한밤의 꿈시계',stage:'잠들지 않는 종소리',hp:800000,max:10,
  requires:FUTURE_END-1,requireText:'미래편 1장 클리어 필요',color:'#9689ac',rules:[
   {type:'redsnache',mag:250,count:4,at:{t:1},delay:[2,3]},
   {type:'bore',mag:240,count:1,at:{t:6}},
   {type:id,mag:100,count:1,at:{hp:99},boss:true},
   {type:'bore',mag:300,count:2,at:{hp:99},firstDelay:3,delay:[24,24]},
   {type:'darkdog',mag:350,count:12,at:{hp:99},firstDelay:3,delay:[4,6]},
   {type:'redsnache',mag:400,count:10,at:{hp:99},firstDelay:9,delay:[6,8]}
  ]};
 CYCLONE_EVENTS.push(event);
 registerCycloneEvent(event);
 Object.assign(STAGES[event.index],{flag:'🌙',sky:'#30264b',noContinue:true,
  desc:'한밤의 꿈시계 · 적 성 체력 99%에서 꿈꾸는 맥 출현 · 보스 처치 필수 · 레어 유모차 라임 30% · XP 3,800'});
 try{
  const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');
  if(Array.isArray(saved)&&saved.includes(id)&&!cycloneClears.includes(id))cycloneClears.push(id);
 }catch{}
 const before=renderSpecialStages;
 renderSpecialStages=function(){
  const result=before.apply(this,arguments);
  const row=document.querySelector('.cyclone-event[data-cyclone="dreamkeeper"]');
  const title=row?.querySelector('.special-label strong'),label=row?.querySelector('button small');
  if(title)title.textContent='🌙 '+event.name;
  if(label&&!cycloneStageOpen(event))label.textContent=event.requireText;
  return result;
 };
 renderSpecialStages();
}
