const assert=require('node:assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:'globalThis.__cannon={equip:equipCannon,kind:()=>equippedCannon,fire:fireCannon,ready:cannonReady,charge:cannonChargeTime,power:cannonPower,tick:updateCannon,deck:d=>{deck=d;allyUnlocked=()=>true;allyStageAllowed=()=>true;},combos:()=>ALLY_COMBOS,cards:()=>{const g=$("#baseGrid"),o=document.createElement,keep=el=>{el.children=[];el.append=(...x)=>el.children.push(...x);return el;};keep(g);document.createElement=x=>keep(o(x));try{renderBaseUpgrade();}finally{document.createElement=o;}return [...g.children];},auto:cannonAuto,front:()=>data.bases.ally.frontX,saved:()=>localStorage.getItem(CANNON_LOADOUT_KEY)};'}),h=globalThis.__cannon;delete globalThis.__cannon;
e.reset();let g=e.getGame();assert.equal(h.kind(),'basic');
const basicCharge=h.charge();assert(h.equip('thunder'));assert.equal(h.kind(),'thunder');assert.equal(h.saved(),'thunder');assert.equal(h.charge(),basicCharge,'원작처럼 모든 대포의 충전 시간이 같다');assert(!h.equip('unknown'));
g.running=true;g.paused=false;g.tutorial=99;g.money=1e9;g.spawnRules=[];
assert(!h.equip('basic'));g.paused=true;assert(!h.equip('basic'));g.paused=false;
for(const type of ['dog','metaldoge','zoge','pigge','red'])e.addUnit(type);
const dog=g.units.find(v=>v.type==='dog'),metal=g.units.find(v=>v.type==='metaldoge'),zombie=g.units.find(v=>v.type==='zoge'),immune=g.units.find(v=>v.type==='pigge'),ally=g.units.find(v=>v.type==='red');
for(const v of [dog,metal,zombie,immune]){v.x=60;v.emerging=false;v.kbTime=0;v.hp=v.max=1e9;}
ally.x=70;ally.emerging=false;immune.stats.immune={freeze:true};
const buried={...zombie,type:'zoge',hp:100,emerging:true,freezeUntil:0};g.units.push(buried);
const corpse={...zombie,hp:0,reviveAt:10,freezeUntil:0};g.defeated.push(corpse);
assert(!h.fire());g.cannonCharge=h.charge();assert(h.ready());assert(h.fire());assert.equal(g.cannonCharge,0);assert(!h.fire());
const bolt=Math.round(h.power()*.57);for(const v of [dog,metal,zombie])assert.equal(v.freezeUntil,3);assert.equal(dog.hp,1e9-bolt);assert.equal(metal.hp,1e9-1,'메탈은 1 피해');assert.equal(zombie.hp,1e9-bolt);assert.equal(immune.hp,1e9-bolt,'정지 무효도 피해는 받는다');assert.equal(dog.x,60);assert(!(immune.freezeUntil>0));assert(!(ally.freezeUntil>0));assert.equal(buried.freezeUntil,0);assert.equal(corpse.freezeUntil,0);
g.ended=true;g.cannonCharge=10;assert(h.equip('basic'));assert.equal(h.charge(),basicCharge);assert.equal(g.cannonCharge,0);
e.reset();g=e.getGame();assert.equal(h.kind(),'basic');g.running=true;g.tutorial=99;g.spawnRules=[];h.ready();g.cannonCharge=h.charge();e.addUnit('dog');const target=g.units.find(v=>v.type==='dog');target.x=70;target.hp=target.max=1e9;target.stats.knockbacks=1;target.emerging=false;
assert(h.fire());for(let i=0;i<30;i++)h.tick(1/30);assert.equal(target.hp,1e9-h.power());assert(target.kbTime>0,'basic cannon still pushes');
function prepare(kind){e.reset();g=e.getGame();g.running=false;assert(h.equip(kind));g.running=true;g.tutorial=99;g.spawnRules=[];h.ready();g.cannonCharge=h.charge();}
function enemy(type,hp=1e9){e.addUnit(type);const v=g.units[g.units.length-1];v.hp=v.max=hp;v.kbTime=0;v.emerging=false;v.x=60;return v;}
prepare('slow');const slowed=enemy('dog'),slowImmune=enemy('pigge'),slowBuried=enemy('zoge');slowImmune.stats.immune={slow:true};slowBuried.emerging=true;slowed.slowUntil=10;assert(h.fire());assert.equal(slowed.slowUntil,10,'preserve longer slow');assert(!(slowImmune.slowUntil>0));assert(!(slowBuried.slowUntil>0));assert.equal(slowed.hp,1e9);
prepare('slow');const freshSlow=enemy('dog');assert(h.fire());assert.equal(freshSlow.slowUntil,5);
// 브레이크포: 맨 앞 적부터 뒤로 13.6까지, 베리어 파괴 + 위력 150% + 밀치기
prepare('breaker');const barrier=enemy('gregory'),plain=enemy('dog'),far=enemy('gregory'),hidden=enemy('gregory');far.x=60-13.7;hidden.emerging=true;assert(h.fire());
assert(barrier.barrierBroken);assert(!hidden.barrierBroken);assert(!far.barrierBroken,'범위 밖');for(const v of [barrier,plain]){assert.equal(v.hp,1e9-Math.round(h.power()*1.5));assert(v.kbTime>0);}assert.equal(far.hp,1e9);
// 천사포: 최대 체력 15%(땅속 40%)·정지 2.5초·밀치기·부활 막기
prepare('holy');const kill=enemy('zoge',1),hurt=enemy('zoge'),nonZombie=enemy('dog'),spawning=enemy('zoge',1),buriedZ=enemy('zoge');spawning.emerging=true;buriedZ.burrowing=true;buriedZ.burrowLeft=5;
const ghost={...kill,el:kill.el,hp:0,max:1000,reviveAt:99,stats:{...kill.stats,reviveHp:.1}},tough={...ghost,stats:{...ghost.stats,reviveHp:.5}};g.defeated.push(ghost,tough);assert(h.fire());
assert.equal(kill.hp,0);assert(!kill.reviveAt,'holy kill prevents revival');assert.equal(hurt.hp,1e9*.85);assert.equal(hurt.freezeUntil,2.5);assert(hurt.kbTime>0);assert.equal(nonZombie.hp,1e9);assert(!(nonZombie.freezeUntil>0));assert.equal(spawning.hp,1);
assert.equal(buriedZ.hp,1e9*.6);assert(!buriedZ.burrowing,'땅 위로 끌려 나온다');assert.equal(ghost.reviveAt,undefined,'부활 체력 10%는 한 번에 사라진다');assert.equal(tough.reviveAt,99);assert.equal(tough.corpseHp,350);assert.equal(h.saved(),'holy');assert(!h.fire());
// 물 대포: 맨 앞 아군 앞 17 구간, 메탈 남은 체력 45%, 나머지 0.1%(올림)
prepare('water');assert.equal(h.saved(),'water');g.money=1e9;e.addUnit('red');const front=g.units.find(u=>u.ally);front.emerging=false;front.x=70;
const m1=enemy('metaldoge',1000),m2=enemy('metaldoge',7),m3=enemy('metaldoge',1),soft=enemy('dog',1234),behind=enemy('metaldoge',1000),away=enemy('metaldoge',1000),under=enemy('metaldoge',1000),walled=enemy('gregory',1e6);
behind.x=71;away.x=52.9;under.burrowing=true;assert(h.fire());
assert.equal(m1.hp,550);assert.equal(m2.hp,3,'올림: 7의 45%=4');assert.equal(m3.hp,0,'체력 1은 마무리');assert.equal(soft.hp,1232);assert.equal(behind.hp,1000);assert.equal(away.hp,1000);assert.equal(under.hp,1000);assert(!walled.barrierBroken);assert.equal(walled.hp,1e6,'베리어가 막음');assert(!(m1.freezeUntil>0));
for(let i=0;i<10;i++){m1.kbTime=0;g.cannonCharge=h.charge();h.fire();}assert(m1.hp<=1,'되풀이해 쏘면 줄어든다');
// 야옹컴: 메탈이 없으면 물 대포를 아낀다
prepare('water');const lone=enemy('dog');lone.x=data_x();h.auto();assert(h.ready(),'메탈이 없으면 쏘지 않음');const mt=enemy('metaldoge',1000);mt.x=lone.x;h.auto();assert.equal(mt.hp,550);
function data_x(){return e.units&&h.front()-2;}
// 충전 시간: 보물을 다 모은 하네스에서 Lv.1 55.5초, Lv.10 50초(원작 최대 강화). 다크 라일락+실버 콤보 -15초, 아무리 줄여도 31.7초
e.reset();e.getGame().running=false;h.deck([]);assert.equal(h.charge(1),55.5);assert.equal(h.charge(10),50);h.deck(['darklilac','silver']);assert.equal(h.charge(10),35);assert.equal(h.charge(1),40.5);h.combos().find(c=>c.id==='metal-reload-103').cannonChargeCut=99;assert.equal(h.charge(10),31.7);h.combos().find(c=>c.id==='metal-reload-103').cannonChargeCut=15;h.deck(['red','red','red','red','red','darklilac','silver']);assert.equal(h.charge(10),50,'둘째 줄은 콤보가 안 된다');
// 강화 XP: 대포 위력은 그대로 242,000, 대포 충전은 절반 121,000. 실제 강화 버튼을 눌러 확인한다.
{const T=e.training,buy=(title,key)=>{T.xp=1e6;T[key]=1;for(let i=0;i<9;i++){const card=h.cards().find(c=>String(c.innerHTML).includes('<h3>'+title+' '));card.children.at(-1).onclick();}assert.equal(T[key],10);return 1e6-T.xp;};
 assert.equal(buy('대포 위력','cannonPower'),242000);assert.equal(buy('대포 충전','cannonCharge'),121000);}
// 충전 강화 반값 환급: 예전에 올린 만큼의 절반을 한 번만, 다른 저장값은 그대로.
{const KEY='red-battle-training-v1',load=s=>{const store=s===undefined?{}:{[KEY]:s};const e=require('./full-harness.cjs')({savedStorage:store,extraSetup:'globalThis.__r={T:training,refund:chargeRefund,save:()=>{saveTraining();return localStorage.getItem("red-battle-training-v1")}};'});const r=globalThis.__r;delete globalThis.__r;return r;};
 for(const [lv,want] of [[1,0],[2,500],[5,7500],[10,121000]]){const a=load(JSON.stringify({xp:1000,cannonCharge:lv,cannonPower:7}));assert.equal(a.refund,want);const kept=a.save();assert.equal(JSON.parse(kept).chargeRefunded,1);const b=load(kept);assert.equal(b.refund,0);assert.equal(b.T.cannonCharge,lv);assert.equal(b.T.cannonPower,7);}
 for(const bad of [undefined,'null','{}',JSON.stringify({xp:5,cannonCharge:'x'})])assert.equal(load(bad).refund,0);
 const full=load(JSON.stringify({xp:1000,cannonCharge:10})),done=load(JSON.stringify({xp:1000,cannonCharge:10,chargeRefunded:1}));assert.equal(full.T.xp-done.T.xp,121000);}
console.log('PASS six cannons at original max level: selection/save, battle lock, charge, ranges, immunity, barrier, zombies, corpses, metal percentage and auto-fire');process.exit(0);
