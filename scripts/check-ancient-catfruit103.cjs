// 10.3 고대 개다래: 장마다 한 번 확정, 재클리어 10%, 소급, 저장·손상 저장, 진화 비용, 기존 진화 불변.
const assert=require('assert/strict'),make=require('./full-harness.cjs'),F='ancient-catfruit-103.js',KEY='red-battle-ancient-catfruit-v1',CF='red-battle-catfruit-v1';
const X=`globalThis.__t={A:typeof ancientFruit!=='undefined'?ancientFruit:null,S:typeof ANCIENT_FRUIT_STAGES!=='undefined'?ANCIENT_FRUIT_STAGES:null,clear:k=>ancientFruitClear(k),rec:()=>recoverAncientFruit(),P:legendProgress,cost:costText,sum:catfruitSummary,can:t=>canTrueForm(t),evo:t=>evolveTrueForm(t),cat:catfruit,tr:training,C:cleared,tf:trueForms,N:NEW_ATLASES,ALL:ALLIES,G:gradeOf,own:t=>allyUnlocked(t),subs:LEGEND_SUBS,LV:LV_MAX,read:k=>localStorage.getItem(k),rnd:f=>Math.random=f,desc:k=>STAGES[legendIdx(k)].desc};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!==F&&f!=='ancient-seed-104.js'&&f!=='legend-rewards-108.js'),extraSetup:X}),o=globalThis.__t,oldStages=JSON.stringify(old.stageList.map(({desc,...s})=>s)),oldCost=o.ALL.map(t=>o.cost(t));
const e=make({extraSetup:X}),h=globalThis.__t;
assert.equal(JSON.stringify(e.stageList.map(({desc,...s})=>s)),oldStages,'맵 불변(설명 제외)');h.ALL.forEach((t,i)=>['vanilla','emerald','amber','sapphire','rose'].includes(t)/* 10.4, check-ancient-seed104.cjs에서 확인 */||assert.equal(h.cost(t),oldCost[i]+(['cornflower','bittersweet','claret'].includes(t)?' · 🏺고대 2':''),'진화 비용 표시 '+t));
assert.equal(h.S.length,h.subs.filter(s=>s.start>=324).length);assert(h.S.every(k=>k>=324));assert(!/고대 개다래/.test(h.desc(323)));assert(/고대 개다래/.test(h.desc(h.S.at(-1))));
const start=h.A.n;h.rnd(()=>.5);const [a,b]=h.S;for(const c of [1,2,3,4])h.P[c]=(h.P[c]||[]).filter(k=>!h.S.includes(k));h.A.n=0;h.A.got.length=0;
assert.equal(h.clear(a-1>=324?a-1:325),0,'마지막 맵이 아니면 없음');
h.P[1].push(a);assert.equal(h.clear(a),1,'첫 클리어 확정');assert.equal(h.clear(a),0,'난수 .5면 없음');h.P[2].push(a);assert.equal(h.clear(a),0,'다른 왕관은 확정이 아님');
h.rnd(()=>.0999);assert.equal(h.clear(a),1);h.rnd(()=>.1);assert.equal(h.clear(a),0);assert.equal(h.A.n,2);
h.P[3].push(b);assert.equal(h.rec(),1,'왕관만 깬 장도 소급');assert.equal(h.rec(),0);assert.deepEqual(JSON.parse(h.read(KEY)),{n:3,got:[a,b]});assert(h.sum().includes('🏺3'));
// 진화: 그림이 있다고 치고 길리먼 블루로 비용을 확인한다
{const id='cornflower';h.N[id]={...h.N[id],true:h.N.burgundy.true};for(let i=0;i<e.stageList.length;i++)if(!h.C.includes(i))h.C.push(i);h.tr.levels[id]=30;h.tr.xp=1e7;for(const c in h.cat.fruit){h.cat.fruit[c]=9;h.cat.seed[c]=9;}
 assert(h.own(id),'보유');assert(h.cost(id).endsWith('🏺고대 2'),h.cost(id));h.A.n=1;assert(!h.can(id));assert(!h.evo(id));assert.equal(h.A.n,1);assert(!h.tf.includes(id));
 h.A.n=3;assert(h.can(id));assert(h.evo(id));assert.equal(h.A.n,1);assert.equal(h.cat.fruit.blue,6);assert.equal(h.cat.seed.blue,4);assert.equal(JSON.parse(h.read(KEY)).n,1);assert(!h.evo(id),'두 번 진화 없음');assert.equal(h.A.n,1);
 const other='burgundy';h.tr.levels[other]=30;if(h.own(other)&&!h.tf.includes(other)){h.A.n=0;assert(h.can(other),'기존 3진은 고대 개다래 불필요');assert(h.evo(other));assert.equal(h.A.n,0);console.log('버건디 진화 확인');}}
for(const [raw,want]of [['{"n":4,"got":[324]}',4],['{"n":-2,"got":"x"}',0],['망가짐',0],['null',0]]){make({savedStorage:{[KEY]:raw},extraSetup:X});assert.equal(globalThis.__t.A.n-globalThis.__t.A.got.filter(k=>k!==324).length-(want===4?0:globalThis.__t.A.got.includes(324)?1:0),want,raw);}
console.log('신레전드 장',h.S.length,'새 시작 보유',start,'통과');process.exit(0);
