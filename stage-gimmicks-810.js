// Restore cap-based solutions only on the two original gimmick stages.
// Sources: battlecats-db.com/stage/s00041-03.html, s13009-03.html, enemy/023.html.
const STAGE_GIMMICKS810={
 monk:STAGES.findIndex(s=>s.jp==='和尚のスケベな水墨画'),
 carrots:STAGES.findIndex(s=>s.jp==='人民とにんじん')
};
if(STAGE_GIMMICKS810.monk<0||STAGE_GIMMICKS810.carrots<0)throw Error('Missing cap-gimmick stage');

data.units.signboardgirl={hp:10000,atk:1,knockbacks:10000,interval:607/30,speed:4*.5367,range:800*.034,windup:8/30,attackDuration:.6,reward:1};
UNIT_NAMES.signboardgirl='간판 아가씨';
ENEMY_TEXT.signboardgirl='공격력이 매우 낮고 사거리가 긴 무속성 적. 스님의 수상한 수묵화에서는 약 66.7초부터 나타난다. 적 출현 상한을 채워 강한 천사들이 나오지 못하게 할 수 있다.';
if(!ENEMY_ORDER.includes('signboardgirl'))ENEMY_ORDER.push('signboardgirl');
const monkRules810=STAGE_SPAWNS[STAGE_GIMMICKS810.monk];
if(!monkRules810.some(r=>r.type==='signboardgirl'))monkRules810.push(
 {type:'signboardgirl',mag:1000,at:{t:2000/30},delay:[30/30,50/30]},
 {type:'signboardgirl',mag:1000,at:{t:27000/30},delay:[27000/30,27000/30]}
);
STAGES[STAGE_GIMMICKS810.monk].desc+=' · 약 66.7초부터 간판 아가씨 등장 · 적 10마리를 모은 뒤 성 공략';
STAGES[STAGE_GIMMICKS810.monk].gimmickHint='성을 서둘러 치지 말고 간판 아가씨로 적 출현 상한 10마리를 채워 보세요.';

const carrotStage810=STAGES[STAGE_GIMMICKS810.carrots];
carrotStage810.gimmickEnemyCap=true;
carrotStage810.originalSchedule=true;
carrotStage810.desc+=' · 적 상한 7마리 이용 · 좀비를 살려 두고 성 공략';
carrotStage810.gimmickHint='좀비로 적 출현 상한 7마리를 유지하면 블랙쿠마도 기다립니다. 좀비 킬러·천사포로 빈자리를 만들지 않도록 주의하세요.';
// A held cap boss must not make the castle invulnerable until it appears.
// Keep its identity separately from the generic mandatory-boss castle guard.
for(const rule of STAGE_SPAWNS[STAGE_GIMMICKS810.carrots])if(rule.boss){rule.gimmickBoss=true;delete rule.boss;}

function gimmickEnemyCount810(){
 const present=new Set([...game.units,...game.defeated].filter(u=>!u.ally&&(u.hp>0||u.reviveAt!==undefined)));
 // Burrowing enemies are temporarily absent from game.units during spawning.
 return present.size+(game.burrowingCount||0);
}
{const before=updateStageSpawns;updateStageSpawns=function(dt){
 if(!STAGES[selectedStage]?.gimmickEnemyCap)return before.apply(this,arguments);
 const hpPct=data.bases.enemy.hp/data.bases.enemy.max*100,cap=maxEnemies(selectedStage),ready=[];
 let present=gimmickEnemyCount810();
 for(const rule of game.spawnRules){
  if(rule.count!==undefined&&rule.spawned>=rule.count)continue;
  if(!rule.triggered){
   if(!(rule.at.t!==undefined?game.elapsed>=rule.at.t:hpPct<=rule.at.hp))continue;
   rule.triggered=true;rule.clock=rule.firstDelay||0;
  }
  rule.clock-=dt;if(rule.clock<=1e-9)ready.push(rule);
 }
 ready.sort((a,b)=>a.clock-b.clock);
 for(const rule of ready){
  if(present>=cap)continue;
  const boss=!!(rule.boss||rule.gimmickBoss);
  addUnit(rule.type,boss,rule.mag?rule.mag/100:1);rule.spawned++;present++;
  if(boss){triggerBossShockwave();$('#battleNotice').textContent='보스 '+UNIT_NAMES[rule.type]+' 등장!';game.noticeTime=3;}
  rule.clock=Math.max(rule.clock,-dt)+(rule.delay?pickDelay(rule.delay):1e9);
 }
};}
{const before=reset;reset=function(){const r=before.apply(this,arguments),hint=STAGES[selectedStage]?.gimmickHint;if(hint){$('#battleNotice').textContent=hint;game.noticeTime=8;}return r;};}
// Signboards must be able to retreat behind their castle while retaining a slot.
// The ordinary enemy boundary cancels such hitbacks and would block this solution.
{const before=startHitback;startHitback=function(u,dist=HITBACK_DISTANCE,kind='hitback'){
 const r=before.apply(this,arguments);
 if(u&&!u.ally&&u.type==='signboardgirl'&&selectedStage===STAGE_GIMMICKS810.monk&&u.kbEnd===u.x&&u.x-dist<data.bases.enemy.x){u.kbEnd=Math.max(0,u.x-dist);u.kbNoHop=false;}
 return r;
};}
// Use the existing unit renderer and a readable sign until a dedicated sheet is supplied.
{const before=drawUnit;drawUnit=function(u){const r=before.apply(this,arguments);if(u.type==='signboardgirl'){const sign=document.createElement('b');sign.className='gimmick-signboard';sign.textContent='간판';Object.assign(sign.style,{position:'absolute',left:'-2px',top:'-30px',padding:'3px 5px',border:'2px solid #413722',borderRadius:'3px',background:'#fff6d7',color:'#413722',fontSize:'10px',whiteSpace:'nowrap'});u.el.append(sign);}return r;};}
