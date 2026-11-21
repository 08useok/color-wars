// 8.8 신규 EX 모노크롬 레인보우·선셋(ex-allies-88.js): 승인 수치(Lv.30·2진), 무속성 맷집 1/4·저주 중 봉인, 선셋 고대종 초데미지·느리게·범위·사각지대 없음,
// 그림 좌표(공격 시트 따로, 공격 8장 = 1.4초, 방출 3번째 장면 = 선딜 0.525초), 기존 형태 불변. 획득(신레전드 첫 클리어)은 check-ex-legend88.cjs가 본다.
const assert=require('node:assert/strict'),fs=require('fs'),make=require('./full-harness.cjs');
const SETUP='globalThis.__x={damage,fire,resolveAttack,setRand:f=>{Math.random=f},data,ALLIES,traitsOf,deadZone,gradeOf,atlases:NEW_ATLASES,badges:codexTraitBadges};';
function engine(env){const keep={...process.env};for(const k of Object.keys(env)){if(env[k]===undefined)delete process.env[k];else process.env[k]=env[k]}
 try{const e=make({extraSetup:SETUP});const h=globalThis.__x;delete globalThis.__x;return {e,h}}finally{for(const k of Object.keys(env)){if(keep[k]===undefined)delete process.env[k];else process.env[k]=keep[k]}}}
const base=engine({HARNESS_SKIP:'assets/ex88-motion/game-atlas.js,ex-allies-88.js'}),{e,h}=engine({HARNESS_SKIP:undefined});
// ---- 1) 기존 형태 불변, 두 명 추가
assert.equal(e.roster.length,base.e.roster.length+2);let same=0;
for(const id of base.e.roster)for(const f of [1,2]){e.setProfile({level:30,forms:{[id]:f}});base.e.setProfile({level:30,forms:{[id]:f}});assert.deepEqual(e.unitStats(id),base.e.unitStats(id),id+' '+f+'진');same++}
// ---- 2) 승인 수치(Lv.30·2진·보물 완성, 가격·생산은 세계편 1장 화면 표시값)
const SPEC={monochromerainbow:{hp:200000,dps:4000,range:180,cost:900,cd:30,kb:5},sunset:{hp:90000,dps:7000,range:400,cost:950,cd:40,kb:3}};const S={};
e.setProfile({level:30});
for(const [id,s]of Object.entries(SPEC)){const d=S[id]=e.unitStats(id);assert.equal(h.gradeOf(id),'ex');assert(Math.abs(d.hp-s.hp)<=3,id+' 체력 '+d.hp);assert(Math.abs(d.atk/d.interval-s.dps)<=3,id+' DPS');
 assert.equal(Math.round(d.range/.034),s.range,id+' 사거리');assert.equal(d.cost,s.cost,id+' 가격');assert.equal(d.cooldown,s.cd,id+' 생산');assert.equal(d.knockbacks,s.kb);assert(!d.blindSpot,id+' 사각지대 없음');
 assert.equal(d.attackDuration,1.4);assert.equal(d.windup,.525);assert(d.interval>=d.attackDuration)}
assert.equal(h.data.units.monochromerainbow.cost,1350);assert.equal(h.data.units.sunset.cost,1425);
// ---- 3) 그림: 1·2진 걷기 6·대기 4·넉백 2·공격 8, 공격은 따로 된 시트, 파일 존재
for(const id of Object.keys(SPEC))for(const a of [h.atlases[id],h.atlases[id].evolved]){
 assert.equal(a.walk.length,6);assert.equal(a.idle.length,4);assert.equal(a.hurt.length,2);assert.equal(a.attackAtlas.attack.length,8);assert.notEqual(a.attackAtlas.sheet,a.sheet);
 for(const f of [a.sheet,a.attackAtlas.sheet])assert(fs.existsSync(f.split('?')[0]),f)}
// ---- 4) 전투
const ids=Object.keys(h.data.units).filter(id=>!h.ALLIES.includes(id)&&!h.data.units[id].barrier);
const pick=f=>ids.filter(f).sort((a,b)=>h.data.units[a].hp-h.data.units[b].hp)[0];
const F={plain:pick(id=>!h.traitsOf(h.data.units[id]).length&&h.data.units[id].atk>0),red:pick(id=>h.traitsOf(h.data.units[id]).join()==='red'),ancient:pick(id=>h.traitsOf(h.data.units[id]).includes('ancient'))};
for(const [k,v]of Object.entries(F))assert(v,k);
function arena(id,foes){e.reset();const g=e.getGame();g.running=true;g.paused=false;g.tutorial=99;g.money=1e9;g.spawnRules=[];e.addUnit(id);const u=g.units.find(v=>v.ally&&v.type===id);u.x=70;u.emerging=false;u.hp=u.max=1e12;u.stats.knockbacks=1;
 const list=foes.map(([type,x])=>{e.addUnit(type);const v=g.units.at(-1);v.x=x;v.emerging=false;v.hp=v.max=1e12;v.stats={...v.stats,speed:0,knockbacks:1,wave:null};return v});return {g,u,foes:list}}
// 모노크롬: 무속성 적의 같은 공격은 1/4, 빨간 적은 그대로. 저주에 걸리면 맷집이 봉인된다. 대조로 레드는 무속성 맷집이 없다.
{h.setRand(()=>.999);const {g,u,foes:[plain,red]}=arena('monochromerainbow',[[F.plain,66],[F.red,65]]);
 const taken=from=>{u.hp=u.max=1e12;h.damage(u,10000,from);return 1e12-u.hp};
 const p=taken(plain),r=taken(red);assert(Math.abs(p/r-.25)<1e-9,'무속성 맷집 1/4 '+[p,r]);
 u.cursedUntil=g.elapsed+5;assert.equal(taken(plain),r,'저주 중에는 맷집 봉인');u.cursedUntil=0;
 e.addUnit('red');const rr=g.units.at(-1);rr.emerging=false;rr.hp=rr.max=1e12;h.damage(rr,10000,plain);const ctrl=1e12-rr.hp;rr.hp=rr.max=1e12;h.damage(rr,10000,red);assert.equal(ctrl,1e12-rr.hp,'대조: 레드는 차이 없음');
 assert(h.badges(h.data.units.monochromerainbow).some(t=>t==='무속성 적에게 맷집이 좋다'),'도감 배지 '+h.badges(h.data.units.monochromerainbow).join(','))}
// 선셋: 고대종 두 마리를 한 번에 초데미지·느리게(60%), 무속성 적은 보통 피해만. 가까이 붙은 적도 친다(사각지대 없음).
{h.setRand(()=>0);const {g,u,foes:[a1,a2,plain]}=arena('sunset',[[F.ancient,60],[F.ancient,58],[F.plain,61]]);h.fire(u,a1);
 const da=1e12-a1.hp,dp=1e12-plain.hp;assert(a2.hp<1e12,'범위');assert(dp>0&&Math.abs(da/dp-3)<.6,'고대종 초데미지 '+(da/dp).toFixed(2));
 for(const v of [a1,a2])assert(v.slowUntil>g.elapsed+2.9,'느리게 '+(v.slowUntil-g.elapsed));assert(!(plain.slowUntil>g.elapsed),'무속성은 느리게 안 됨');
 h.setRand(()=>.999);const t=arena('sunset',[[F.ancient,60]]);h.fire(t.u,t.foes[0]);assert(!(t.foes[0].slowUntil>t.g.elapsed),'느리게는 60% 확률(0.999는 실패)');
 assert.equal(h.deadZone({ally:true,type:'sunset',stats:S.sunset}),0,'사각지대 없음');
 const near=arena('sunset',[[F.ancient,69]]);near.u.stats.speed=0;for(let n=0;n<120;n++)e.update(1/30);assert(near.foes[0].hp<1e12,'바로 앞 적도 맞힘')}
console.log('PASS: 8.8 신규 EX 모노크롬 레인보우·선셋 — 기존 '+same+'개 형태 불변, 승인 수치·가격·생산·넉백, 그림 좌표(공격 시트 따로·8장·1.4초), 무속성 맷집 1/4·저주 봉인·도감 배지, 선셋 고대종 초데미지·느리게 60%·범위·사각지대 없음');
process.exit(0);
