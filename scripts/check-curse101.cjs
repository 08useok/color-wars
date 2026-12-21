// 10.1 저주·정지 원작 규칙: 정지 중 대기 시간, 공격이 겹치지 않음, 적·아군 봉인 범위, 대상 한정, 보물 연장.
const assert=require('assert/strict'),e=require('./full-harness.cjs')({extraSetup:`globalThis.__t={u:unitStats,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,target:u=>target(u),fruit:fruitStatusMultiplier};`}),h=globalThis.__t;
const fresh=()=>{e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,spawnRules:[],units:[]});h.random(0);return g;};
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,atkCd:0,animTime:0,attackTime:0,hurtTime:0,flashTime:0,el:h.el()}),F=1/60;
// 정지: 대기 3초인 적을 2초 멈추면, 맞은 횟수 간격이 원작처럼 대기는 그대로·동작만 밀린다
{const run=(at,len)=>{const g=fresh(),foe=unit('dog',false,40,{...e.units.dog,atk:100,interval:3,windup:.5,attackDuration:1,range:20,speed:0}),a=unit('red',true,50,{...e.units.red,speed:0,range:0,atk:0});g.units=[foe,a];const hits=[];let hp=a.hp,t0=g.elapsed;for(let i=0;i<60*12;i++){if(at!==null&&i===Math.round(at*60))foe.freezeUntil=g.elapsed+len;e.update(F);if(a.hp<hp){hits.push(+(g.elapsed-t0).toFixed(2));hp=a.hp;}}return hits;};
 const n=run(null),wait=run(1.5,1),act=run(.2,1),long=run(.2,10);console.log('보통',n.join(),'\n대기 중 1초 정지',wait.join(),'\n동작 중 1초 정지',act.join(),'\n동작 중 10초 정지',long.join());
 const near=(x,y)=>assert(Math.abs(x-y)<=.05,x+' '+y);
 near(wait[1],n[1]);near(act[0],n[0]+1);near(act[1],n[1]);assert.equal(long.length,2,'멈춘 공격이 사라지지 않고 이어짐');near(long[0],n[0]+10);near(long[1]-long[0],1);}
// 적 봉인
{for(const [key,s,read]of [['정지',{freezeChance:1,freezeDuration:3},(v,g)=>v.freezeUntil>g.elapsed],['느리게',{slowChance:1,slowDuration:3},(v,g)=>v.slowUntil>g.elapsed],['공격력 다운',{atkDownPct:.5,atkDownChance:1,atkDownDuration:3},(v,g)=>v.atkDownUntil>g.elapsed],['날려버림',{blowChance:1,blowDistance:14},v=>v.kbTime>0],['워프',{warpChance:1,warpDistance:10,warpDuration:1},v=>v.warpLeft>0],['독',{poisonPct:.1,poisonChance:1},v=>1e9-v.hp>1e6],['저주',{curseChance:1,curseDuration:3},(v,g)=>v.cursedUntil>g.elapsed]])for(const c of [false,true]){
 const g=fresh(),foe=unit('dog',false,40,{...e.units.dog,...s}),a=unit('red',true,50,{...e.units.red,immune:{}});g.units=[foe,a];if(c)foe.cursedUntil=g.elapsed+5;e.damage(a,100,foe);assert.equal(!!read(a,g),!c,key+' 저주 '+c);assert(a.hp<1e9);assert.equal(foe.stats[Object.keys(s)[0]],Object.values(s)[0],'능력치 복구');}}
// 아군 봉인: 속성이 정해진 날려버림·공격 무효만
{for(const [vs,blocked]of [[['black'],true],[undefined,false]]){const g=fresh(),a=unit('red',true,50,{...e.units.red,blowChance:1,blowDistance:10,...(vs?{blowVs:vs}:{})}),v=unit('darkdog',false,45,e.units.darkdog);v.stats.knockbackImmune=false;g.units=[a,v];a.cursedUntil=g.elapsed+5;e.damage(v,100,a);assert.equal(v.kbTime>0,!blocked);}
 e.setProfile({level:30,trueForms:e.roster});for(const [id,sealed]of [['lava',true],['turquoise',false]]){const g=fresh(),a=unit(id,true,50,h.u(id)),v=unit('darkdog',false,45,e.units.darkdog);assert(a.stats.dodge,id);g.units=[a,v];e.damage(a,1000,v);assert.equal(a.hp,1e9,id+' 보통은 무효');a.dodgeUntil=0;a.cursedUntil=g.elapsed+5;e.damage(a,1000,v);assert.equal(a.hp<1e9,sealed,id);}}
// 대상 한정
{for(const p of [{level:1},{level:30,trueForms:e.roster}]){e.setProfile(p);const g=fresh(),b=unit('bronze',true,50,h.u('bronze')),v=unit('gory',false,48,e.units.gory);g.units=[b,v];e.update(F);assert.equal(h.target(b),v);b.cursedUntil=g.elapsed+5;assert.equal(h.target(b),undefined);const x=b.x;b.atkCd=0;b.attackTime=0;b.pendingAttack=null;for(let i=0;i<30;i++)e.update(F);assert(b.x<x,'적을 지나 성으로 걷는다');assert.equal(v.hp,1e9);b.cursedUntil=0;assert.equal(h.target(b),game(b,g));}
 function game(b,g){return g.units.find(v=>!v.ally&&b.x-v.x>=-1);}}
// 보물 연장
{e.setProfile({level:30,trueForms:e.roster});const g=fresh(),m=unit('moss',true,50,{...h.u('moss'),curseChance:1}),v=unit('nimoy',false,45,e.units.nimoy);g.units=[m,v];e.damage(v,100,m);const k=h.fruit(m,v),d=v.cursedUntil-g.elapsed;assert(Math.abs(d-m.stats.curseDuration*k)<1e-6);console.log('모스 저주',d.toFixed(2)+'초','보물 배율',k.toFixed(2));}
console.log('통과');process.exit(0);
