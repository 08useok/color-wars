// 10.4 콤보 7개: 구성·효과, 첫 줄에서만 켜짐, 실제 소환 능력치, 대포 충전, 회계력(처치 돈), 기존 콤보 불변.
const assert=require('assert/strict'),make=require('./full-harness.cjs'),F='ally-combos-104.js';
const X=`globalThis.__t={C:ALLY_COMBOS,N:typeof ALLY_COMBOS104==='undefined'?[]:ALLY_COMBOS104,active:activeAllyCombos,u:unitStats,charge:cannonChargeTime,acc:accMult,ts:traitsOf,al:ALLIES,cfg(i,d){selectedStage=i;legendCrown=1;deck=d;}};`;
make({addons:make.DEFAULT_ADDONS.filter(f=>f!==F),extraSetup:X});const old=JSON.stringify(globalThis.__t.C);
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30,readvents:true,trueFormsAll:true});
const add=h.C.filter(c=>h.N.includes(c));assert.equal(add.length,7);assert.equal(JSON.stringify(h.C.filter(c=>!h.N.includes(c))),old,'기존 콤보 그대로');
assert.equal(new Set(h.C.map(c=>c.name)).size,h.C.length,'이름 겹침 없음');
const stage=e.stageList.findIndex(s=>s.legend),fill=['red','green','blue','orange','yellow'];
const start=d=>{h.cfg(stage,d);e.reset();const g=e.getGame();Object.assign(g,{running:true,paused:false,ended:false,assetsLoading:false,tutorial:99,money:1e6,spawnRules:[]});return g;};
for(const c of add){
 for(const id of c.members)assert(e.names[id],id);
 const mine=[...c.members,...fill].slice(0,5);h.cfg(stage,mine);assert(h.active().includes(c),c.name);
 h.cfg(stage,[...fill,...c.members]);assert(!h.active().includes(c),c.name+' 둘째 줄');
 const g=start(mine);e.addUnit(mine[0]);const u=g.units.find(x=>x.ally&&x.type===mine[0]),b=h.u(mine[0]),near=(x,y,m)=>assert(Math.abs(x-y)<=.011*Math.max(1,y/100),c.name+' '+m+' '+x+' '+y);
 // 덱의 다른 콤보가 함께 켜질 수 있어 이 콤보 하나만 켠 상태와 비교한다
 near(u.stats.atk,b.atk*(1+h.active().reduce((s,x)=>s+(x.attackBonus||0),0)),'공격력');near(u.stats.hp,b.hp*(1+h.active().reduce((s,x)=>s+(x.hpBonus||0),0)),'체력');near(u.stats.cooldown,Math.max(2,b.cooldown-h.active().reduce((s,x)=>s+(x.cooldownCut||0),0)),'생산');
}
{const g=start(['sherbet','pistachio']);e.addUnit('sherbet');assert(Math.abs(g.units.at(-1).stats.slowDuration-h.u('sherbet').slowDuration*1.2)<.01);}
h.cfg(stage,['red']);e.reset();e.getGame().running=false;const c1=h.charge(1),c10=h.charge(10);h.cfg(stage,['pearl']);console.log('대포 충전 Lv.1',c1,'→',h.charge(1),'Lv.10',c10,'→',h.charge(10));assert.equal(h.charge(1),c1-20);
// 회계력: 같은 적을 쓰러뜨려 받는 돈이 정확히 1.2배, 전투 밖 표시는 그대로
const kill=d=>{const g=start(d);e.addUnit('red');const by=g.units.at(-1);const n=g.units.length;e.addUnit('dog');const v=g.units.at(-1);assert(g.units.length>n&&!v.ally);v.stats.knockbacks=1;g.money=0;e.damage(v,1e9,by);return g.money;};
const a=kill(['red']),b=kill(['candy','appleblossom','wheat','red']),part=kill(['candy','appleblossom','red']);console.log('처치 돈',a,'→',b,'두 명만',part);assert(a>0&&Math.abs(b/a-1.2)<.03);assert.equal(part,a);
e.getGame().running=false;const out=h.acc();h.cfg(stage,['red']);assert.equal(h.acc(),out);
for(const c of add)console.log(c.name,c.members.map(i=>e.names[i]).join('+'),c.effect);console.log('통과: 콤보',h.C.length);process.exit(0);
