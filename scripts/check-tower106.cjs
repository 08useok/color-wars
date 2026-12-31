// 풍운 냥코탑 1~20층: 출현표, 신규 적 수치, 층 잠금, 첫 보상, 저장, 기존 스테이지가 그대로인지 확인한다.
const a=require('assert/strict'),make=require('./full-harness.cjs');
const b0=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[678]|allies-105\.js/.test(f)),extraSetup:'globalThis.__b=JSON.stringify([STAGES,STAGE_SPAWNS,data.units,ENEMY_ORDER]);'}),base=JSON.parse(globalThis.__b);
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[78]|allies-105\.js/.test(f)),extraSetup:`finish=win=>{if(game.ended)return;harnessRuntimeFinish(win);game.ended=true;game.running=false;game.won=win};globalThis.__r={S:TOWER106_STAGES,R:TOWER106_REWARDS,E:ENEMIES106,st:tower106,open:tower106Open,text:tower106RewardText,stages:STAGES,spawns:STAGE_SPAWNS,order:ENEMY_ORDER,names:UNIT_NAMES,cl:isStageCleared,clr:cleared,gates:TOWER106_GATES,ls:k=>localStorage.getItem(k),sel:i=>{selectedStage=i;const g=game;reset();const ok=game!==g;game.running=true;return ok},fin:w=>finish(w),snap:()=>({speed:speedTickets,nyancom,boosts:{...boosts},aids:{...aids},seed:{...catfruit.seed},fruit:{...catfruit.fruit}})};`}),q=globalThis.__r;
e.setProfile({level:30,trueFormsAll:true});
const now=JSON.parse(JSON.stringify([q.stages,q.spawns,e.units,q.order]));a.equal(q.stages.length,base[0].length+20);
a.deepEqual(now[0].slice(0,base[0].length),base[0],'기존 스테이지');for(const k in base[1])a.deepEqual(now[1][k],base[1][k]);for(const k in base[2])a.deepEqual(now[2][k],base[2][k],k);
a.equal(q.S.length,20);a.equal(q.R.length,20);a.equal(Object.keys(q.E).length,20);a.equal(new Set(q.order).size,q.order.length);
const names=Object.values(q.names);for(const [id,v]of Object.entries(q.E)){const u=e.units[id];a.equal(names.filter(n=>n===v.name).length,1,v.name);a(u.hp>0&&u.windup<=u.attackDuration+1e-9&&u.attackDuration<=u.interval+1e-9,id);a(q.S.some(s=>s.rules.some(r=>r.type===id)),id);}
for(const s of q.S){a.equal(q.stages[s.index].name,'풍운 냥코탑 '+s.n+'층');a.equal(q.spawns[s.index].length,s.rules.length);a(s.rules.some(r=>r.boss)||[7,16].includes(s.n),s.n+'층 보스');for(const r of s.rules)a(e.units[r.type]);a(q.text(s.n));}
// 잠금
q.clr.length=0;a(!q.open(0));q.clr.push(q.gates[2].need);a(q.open(0));a(!q.open(1));a(!q.sel(q.S[1].index));
a(q.sel(q.S[0].index));q.fin(false);a(!q.cl(q.S[0].index));
const s0=q.snap();
for(let k=0;k<20;k++){
 if(k===10){a(!q.open(10),'11층은 세계편 3장');q.clr.push(q.gates[1].need);}if(k===15){a(!q.open(15),'16층은 미래편 2장');q.clr.push(q.gates[0].need);}
 a(q.sel(q.S[k].index),(k+1)+'층');q.fin(true);a(q.cl(q.S[k].index));if(k<19&&k!==9&&k!==14)a(q.open(k+1));}
const s1=q.snap(),d=(x,y)=>Object.fromEntries(Object.keys(x).map(k=>[k,x[k]-y[k]]));
a.equal(s1.speed-s0.speed,1);a.equal(s1.nyancom-s0.nyancom,7);a.deepEqual(d(s1.boosts,s0.boosts),{doctor:1,rich:1,sniper:2});a.deepEqual(d(s1.aids,s0.aids),{A:5,B:5,C:3});
a.deepEqual(d(s1.seed,s0.seed),Object.fromEntries(Object.keys(s1.seed).map(k=>[k,5])));for(const k in s1.fruit)a.equal(s1.fruit[k]-s0.fruit[k],k==='green'||k==='purple'?3:0,k);
q.sel(q.S[0].index);q.fin(true);a.equal(q.snap().speed,s1.speed,'첫 보상은 한 번만');a.equal(JSON.parse(q.ls('red-battle-tower106-v1')).clears.length,20);
console.log('통과: 풍운 냥코탑 20층, 신규 적 20종, 잠금, 보상, 기존 스테이지 유지');process.exit(0);
