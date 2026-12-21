// 10.1 나머지 능력 원작 규칙: 느리게 속도, 살아남는다 1회+넉백, 피해 넉백 우선, 메탈 킬러+크리티컬, 영혼 공격 시체 체력, 회피 보물 연장
const assert=require('assert/strict'),e=require('./full-harness.cjs')({extraSetup:`globalThis.__t={u:unitStats,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,resolve:resolveAttack,power:fruitTreasurePower,badges:codexTraitBadges};`}),h=globalThis.__t;
const fresh=(r=0)=>{e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,spawnRules:[],units:[],defeated:[]});h.random(r);return g;};
const unit=(type,ally,x,s,m={})=>({type,ally,x,stats:{...s,...m},hp:1e6,max:1e6,kb:0,kbTime:0,atkCd:99,animTime:0,attackTime:0,hurtTime:0,flashTime:0,el:h.el()}),dog=e.units.dog,red=e.units.red,near=(a,b,m)=>assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)),`${m} ${a} ${b}`);
// 느리게: 원작 7.5/초(사거리 단위) → 필드 %로 .268/초
{const g=fresh(),v=unit('dog',false,40,dog,{speed:9});v.slowUntil=99;g.units=[v];for(let i=0;i<60;i++)e.update(1/60);near(v.x-40,.5*.5367,'느린 속도');}
// 살아남는다: 한 번만, 언제나 넉백
for(const [lv,id]of [[1,'mintcyan'],[30,'mintcyan'],[1,'garnet'],[1,'explorermintcyan']]){e.setProfile({level:lv});const g=fresh(),a=unit(id,true,50,h.u(id)),v=unit('dog',false,45,dog);a.kb=a.stats.knockbacks-1;g.units=[a,v];e.damage(a,1e9,v);assert.equal(a.hp,1,id);assert(a.kbTime>0&&a.kbKind==='hitback',id+' 넉백');a.kbTime=0;e.damage(a,1e9,v);assert.equal(a.hp,0,id+' 두 번째는 쓰러짐');assert(h.badges(a.stats).some(x=>x.startsWith('한 번 살아남는다')));}
// 피해 넉백이 날려버림보다 먼저
for(const [amt,kind]of [[100,'push'],[6e5,'hitback']]){const g=fresh(),v=unit('dog',false,40,dog,{knockbacks:2}),a=unit('red',true,50,red,{blowChance:1,blowDistance:14});g.units=[v,a];e.damage(v,amt,a);assert.equal(v.kbKind,kind);assert.equal(v.kb,kind==='push'?0:1);}
// 메탈 킬러
for(const [r,want]of [[.99,1+1e6*.25],[0,2000+1e6*.25]]){const g=fresh(r),v=unit('metaldog' in e.units?'metaldog':Object.keys(e.units).find(i=>e.units[i].trait==='metal'),false,40,{hp:1e6,knockbacks:1}),a=unit('red',true,50,red,{metalKiller:.25,critChance:.5,critMult:2});g.units=[v,a];e.damage(v,1000,a);near(1e6-v.hp,want,'메탈 킬러');}
// 영혼 공격
{const g=fresh(.99),z=Object.keys(e.units).find(i=>e.units[i].trait==='zombie'&&!e.units[i].deathSurge),v=unit(z,false,55,e.units[z],{reviveHp:.5}),a=unit('acid',true,60,h.u('acid'),{atk:3e5,critChance:0});v.hp=0;v.reviveAt=50;g.defeated=[v];g.units=[a];h.resolve(a,v);assert(v.reviveAt===50);near(v.corpseHp,2e5,'시체 체력');h.resolve(a,v);assert.equal(v.reviveAt,undefined,'두 번째에 사라짐');
 const w=unit(z,false,55,e.units[z],{reviveHp:.5});w.hp=0;w.reviveAt=g.elapsed+.01;w.corpseHp=1234;g.defeated=[w];g.units=[];e.update(1/60);e.update(1/60);assert(g.units.includes(w));assert.equal(w.hp,1234,'깎인 체력으로 부활');assert.equal(w.corpseHp,undefined);}
// 회피 시간
{e.setProfile({level:30,trueForms:e.roster});for(const id of ['lava','turquoise']){const g=fresh(),a=unit(id,true,50,h.u(id)),v=unit('darkdog',false,45,e.units.darkdog);g.units=[a,v];e.damage(a,100,v);const d=a.dodgeUntil-g.elapsed,b=a.stats.dodge;near(d,b.duration*(b.vs?1+.2*h.power(e.units.darkdog,b.vs):1),id);console.log(id,'회피',d.toFixed(2)+'초');}}
console.log('통과');process.exit(0);
