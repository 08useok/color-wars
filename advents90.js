// 9.0 local content. Original DB stages s01119-01/s01128-01; allies 288/325, enemies 273/319.
// Add only; preserve existing stage indexes, original allies and all progression records.
const ADVENT90_ALLIES={
 strollerlime:{name:'유모차 라임',evolved:'음료 카트 라임',grade:'rare',color:'#bfff00',hp:[39128,45000],atk:[7389,8500],range:240,cost:810,wait:39.53,speed:15,kb:1,interval:3,
  role:'무속성 맷집 · 범위 밀치기와 정지',extra:{area:true,attackClass:'범위',resistVs:['traitless'],statusVs:['traitless'],blowVs:['traitless'],blowChance:1,freezeChance:1,freezeDuration:1,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true,warp:true},windup:23/30,attackDuration:1.35},
  profile:'여성. 라임의 아종. 공원에서 유모차를 밀며 산책한다. 무속성 적에게 맷집이 좋고 범위 안의 무속성 적을 밀쳐 1초간 멈춘다. 밀치기·정지·느리게·공격력 다운·워프 무효.',
  evo:'공원에서 라임 주스를 파는 이동식 음료 카트의 주인. 무속성 적을 밀쳐 아군이 전열을 정비할 시간을 번다.'},
 batamber:{name:'야구 앰버',evolved:'리그 타자 앰버',grade:'sr',color:'#FFBF00',hp:[11730,15130],atk:[4930,6630],range:275,cost:1200,wait:406/30,speed:10,kb:2,
  role:'에이리언 맷집 · 원거리 범위',extra:{area:true,attackClass:'원거리 범위',zoneMin:425*.034,zoneMax:550*.034,resistVs:['alien'],resistMult:.25,windup:1,attackDuration:1.7},interval:3.5,
  profile:'여성. 앰버의 독립 아종인 야구 선수. 호박빛 공을 쳐 인식 거리보다 먼 뒤쪽 적을 공격한다. 에이리언 공격에 강하지만 앞에 붙은 적은 때릴 수 없다.',evo:'배팅 장비를 갖춘 리그 타자. 2진에서는 35% 확률로 베리어를 파괴한다.'},
 stonebrown:{name:'스톤 브라운',evolved:'석벽 수호자 브라운',grade:'rare',color:'#8B5A2B',hp:[51000,68000],atk:[6800,8500],range:120,cost:720,wait:946/30,speed:25,kb:1,
  role:'일회 돌진 후 정지 · 6종 무효 고방',extra:{attackClass:'개체',waveImmune:true,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true,warp:true},windup:.1,attackDuration:.3},interval:8001/30,
  profile:'여성. 브라운의 독립 아종인 석벽 수호자. 빠르게 돌진한 뒤 제자리에 멈춰 방패로 버틴다. 파동·밀치기·정지·느리게·공격력 다운·워프를 무효화한다. 좀비 맷집이나 좀비 킬러는 없다.',evo:'두꺼운 석벽 방패로 몸을 보호한다. 돌진 후 움직이지 않는 약점은 유지한다.'}
};
for(const [id,c]of Object.entries(ADVENT90_ALLIES)){
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,c.grade==='sr'?SR_TYPES:RARE_TYPES])if(!list.includes(id))list.push(id);
 const target={hp:c.hp[0]/3.5,atk:c.atk[0]/3.5};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:c.interval,range:c.range*.034,speed:c.speed*.5367,cost:c.cost,cooldown:c.wait+3,knockbacks:c.kb,flatCost:true,noRangeGrow:true,...c.extra};
 UNIT_NAMES[id]=EX_NAME[id]=c.name;COLORS[id]=c.color;ROLES[id]=c.role;PROFILE_TEXT[id]=c.profile;PROFILE_TEXT_EVOLVED[id]=c.evo+' '+c.profile;EVOLUTION_TEXT[id]='체력·공격력 증가 · 원작 1·2진 능력 적용';
 NEW_ATLASES[id]={...ADVENT90_ALLY_ATLASES[id+'_1'],evolved:{...ADVENT90_ALLY_ATLASES[id+'_2']}};EVO_BODY_H[id]=102;
 CYCLONE_ALLIES[id]={name:c.name,evolved:c.evolved,grade:c.grade};
 const lv=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(lv)?Math.max(1,Math.min(LEVEL_HARD_MAX,lv)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+c.color+'"></i><strong>'+c.name+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
{const before=unitStats;unitStats=function(id,...args){const s=before(id,...args),c=ADVENT90_ALLIES[id];if(!c)return s;
 s.range=c.range*.034;s.blindSpot=id==='batamber';if(s.evolved){s.hp=Math.floor(s.hp*c.hp[1]/(c.hp[0]*1.15));s.atk=Math.floor(s.atk*c.atk[1]/(c.atk[0]*1.15));}
 if(id==='batamber'){s.zoneMin=425*.034;s.zoneMax=550*.034;s.barrierBreak=s.evolved?.35:0;}
 if(id==='stonebrown')s.interval=(s.evolved?8007:8001)/30;
 return s;};}
// Recognize the front target inside 275; resolveAttack still filters damage to 425–550.
{const before=targetValid;targetValid=function(u){return u.ally&&u.type==='batamber'?target(u):before.apply(this,arguments);};}
{const before=deadZone;deadZone=function(u){return u.ally&&u.type==='batamber'?(u.stats||data.units.batamber).zoneMin:before.apply(this,arguments);};}
{const before=gradeOf;gradeOf=function(id){return ADVENT90_ALLIES[id]?.grade||before(id);};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){const c=ADVENT90_ALLIES[id];return c?(ev?c.evolved:c.name):before(id,tr,ev);};}
// These rewards have no released true form. Keep 1/2 evolution available.
{const before=trueFormOpen;trueFormOpen=function(id){return ADVENT90_ALLIES[id]?false:before.apply(this,arguments);};}
{const before=trueFormAssetReady;trueFormAssetReady=function(id){return ADVENT90_ALLIES[id]?false:before.apply(this,arguments);};}
{const before=attack;attack=function(u){const r=before.apply(this,arguments);if(u.ally&&u.type==='stonebrown'){u.advent90Stopped=true;u.stats={...u.stats,speed:0};}return r;};}
{const before=animateAtlas;animateAtlas=function(u){if(!ADVENT90_ALLIES[u.type])return before(u);const b=NEW_ATLASES[u.type],a=u.stats?.evolved?b.evolved:b,walk=a.walk,step=a.walkStep,hurt=a.hurt,still=u.advent90X===u.x;u.advent90X=u.x;
 try{if(u.hurtTime>0){if(u.advent90Mode!=='hurt')u.advent90HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.advent90HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.advent90Mode='hurt';}
 else{u.advent90Mode=u.attackTime>0?'attack':still||u.advent90Stopped?'idle':'walk';if(u.advent90Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
 const result=before(u);const sprite=u.el.querySelector('.dog-sprite');if(sprite)sprite.style.backgroundImage='url('+a.sheet+')';return result;
 }finally{a.walk=walk;a.walkStep=step;a.hurt=hurt;}};}
{const before=profileMarkup;profileMarkup=function(id,ev){if(!ADVENT90_ALLIES[id])return before.apply(this,arguments);const b=NEW_ATLASES[id],a=ev?b.evolved:b,[x,y,w,h]=a.idle[0],scale=110/h;return '<div class="generated-profile" role="img" aria-label="'+ADVENT90_ALLIES[id].name+' 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;left:50%;bottom:0;width:'+w*scale+'px;height:'+h*scale+'px;transform:translateX(-50%);background-image:url('+a.sheet+');background-size:'+a.sheetSize[0]*scale+'px '+a.sheetSize[1]*scale+'px;background-position:-'+x*scale+'px -'+y*scale+'px"></span></div>';};}
const ADVENT90_BOSSES={
 queenbee:{name:'여왕벌',stats:{hp:1555555,atk:12222,interval:99/30,range:999*.034,zoneMin:888*.034,zoneMax:1332*.034,speed:3*.5367,knockbacks:5,traits:['alien','floating'],area:true,windup:36/30,attackDuration:80/30,slowChance:1,slowDuration:222/30,reward:4444},text:'에이리언·떠 있는 적 보스. 인식 999에서 888~1,332 구간을 때리며 확정 7.4초 느리게를 건다. 안쪽 사각지대로 파고드는 속공이 유효하다.'},
 daboo:{name:'죽은 뚱땡이',stats:{hp:3000000,atk:30000,interval:390/30,range:300*.034,zoneMin:0,zoneMax:800*.034,backRange:700*.034,speed:4*.5367,knockbacks:3,trait:'zombie',area:true,windup:91/30,attackDuration:136/30,slowChance:1,slowDuration:10,reviveCount:99,reviveDelay:20,reviveHp:.1,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true},reward:4444},text:'좀비 보스. 인식 300, 전방 800·후방 700을 공격하며 10초 느리게를 건다. 밀치기·정지·느리게·공격력 다운 무효. 쓰러진 뒤 20초 후 체력 10%로 반복 부활하며 좀비 킬러로 차단할 수 있다. 기존 게임 규칙과 같이 반복 부활 횟수는 99회 상한이다.'}
};
for(const[id,b]of Object.entries(ADVENT90_BOSSES)){data.units[id]={...b.stats};UNIT_NAMES[id]=b.name;ENEMY_TEXT[id]=b.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=ADVENT90_ENEMY_ATLASES[id];}
// The generic ally status reset does not cover enemy immunities.
{const before=damage;damage=function(v){const r=before.apply(this,arguments);if(v?.type==='daboo'){v.freezeUntil=0;v.slowUntil=0;v.atkDownUntil=0;v.atkDownMult=1;}return r;};}
const ADVENT90_EVENTS=ADVENT90_DATA.map(d=>({...d,boss:d.id,requires:FUTURE_END-1,requireText:'미래편 1장 클리어 필요',color:d.id==='queenbee'?'#c8a967':'#79738f'}));
for(const e of ADVENT90_EVENTS){CYCLONE_EVENTS.push(e);registerCycloneEvent(e);Object.assign(STAGES[e.index],{flag:e.id==='queenbee'?'🐝':'🪦',originalSchedule:true,originalWidth:e.width,noContinue:true,source:e.source});}
try{const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');if(Array.isArray(saved))for(const e of ADVENT90_EVENTS)if(saved.includes(e.id)&&!cycloneClears.includes(e.id))cycloneClears.push(e.id);}catch{}
// Restore new late-registered plus/catseye records from the pre-normalization snapshot.
if(typeof progression!=='undefined'&&SAVE_BOOT89.progression)for(const id of Object.keys(ADVENT90_ALLIES))for(const key of ['plus','used']){const n=SAVE_BOOT89.progression[key]?.[id];if(Number.isInteger(n)&&n>=0)progression[key][id]=Math.min(10,n);}
{const before=specialItemText;specialItemText=function(id,n){const c=ADVENT90_ALLIES[id];return c?(c.grade==='sr'?'슈퍼 레어 ':'레어 ')+c.name+' 획득!':before.apply(this,arguments);};}
{const before=renderSpecialStages;renderSpecialStages=function(){const r=before.apply(this,arguments);for(const e of ADVENT90_EVENTS){const row=document.querySelector('.cyclone-event[data-cyclone="'+e.id+'"]');if(!row)continue;const title=row.querySelector('.special-label strong'),label=row.querySelector('button small');if(title)title.textContent=(e.id==='queenbee'?'🐝 ':'🪦 ')+e.name;if(label&&!cycloneStageOpen(e))label.textContent=e.requireText;}return r;};}
renderNewButtons();renderDeckButtons();renderTraining();renderSpecialStages();
