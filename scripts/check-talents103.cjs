// 10.3 본능 2명: 0단계·다른 캐릭터 불변, 구매·상한·저장, 수치, 실제 전투 피해·날려버림·공격력 다운·저주.
const assert=require('assert/strict'),make=require('./full-harness.cjs'),ids=['aquamarine','olive'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:f=>Math.random=f,names:UNIT_NAMES,badges:codexTraitBadges,resolve:resolveAttack,surge:launchSurge,surges:updateSurges};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-103.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,readvents:true,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ids){assert(!o.S[id],'새 본능');delete rest[id];}assert.equal(JSON.stringify(rest),spec,'기존 본능 그대로');}
e.setProfile({level:30});h.xp(1e7);for(const id of ids)for(const k in h.S[id])assert(!h.buy(id,k),'3진 전 구매 불가');
e.setProfile({level:30,readvents:true,trueForms:ids});for(const id in base)assert.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};
for(const id of ids){A[id]=h.u(id);assert(A[id].trueForm,id);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)assert(h.buy(id,k),id+k);assert.equal(h.getXp(),1e8-max*1e5);assert(!h.buy(id,k));assert.equal(JSON.parse(h.read())[id][k],max);}B[id]=h.u(id);console.log(h.names[id],A[id].hp,A[id].atk,'→',B[id].hp,B[id].atk,'|',h.badges(B[id]).join(' / '));}
const q=B.aquamarine,v0=B.olive;
assert.equal(q.hp,Math.round(A.aquamarine.hp*1.2));assert.equal(q.atk,A.aquamarine.atk);assert.equal(q.blowChance,1);assert(q.surgeImmune&&q.waveImmune&&q.resistVs.includes('aku'));
assert.equal(v0.hp,Math.round(A.olive.hp*1.2));assert.equal(v0.atk,Math.round(A.olive.atk*1.2));assert.deepEqual(v0.statusVs,['floating','aku']);assert(v0.immune.curse&&v0.immune.slow&&v0.surgeImmune);
for(const id in base)if(!ids.includes(id))assert.equal(JSON.stringify(h.u(id)),base[id],'다른 캐릭터 '+id);
old.setProfile({level:30});e.setProfile({level:30,readvents:true});for(const id of ids)assert.equal(JSON.stringify(h.u(id)),JSON.stringify(o.u(id)),'2진 그대로 '+id);e.setProfile({level:30,readvents:true,trueForms:ids});
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp;
const enemies=Object.keys(e.units).filter(k=>e.units[k].trait),find=t=>enemies.find(k=>e.units[k].trait===t||(Array.isArray(e.units[k].trait)&&e.units[k].trait.includes(t)));
const curser=Object.keys(e.units).find(k=>!e.roster.includes(k)&&e.units[k].curseChance);
h.random(()=>.7);
{// 아쿠아마린: 악마 피해만 줄고, 날려버림 60% → 100%
 const take=(s,type)=>{const v=unit(type,false,50,e.units[type]),u=unit('aquamarine',true,55,s);g.units=[v,u];e.damage(u,100000,v);return lost(u);};
 const r=take(q,'akkuma')/take(A.aquamarine,'akkuma');assert(r<.5,'악마 맷집 '+r);assert.equal(take(q,'nimoy'),take(A.aquamarine,'nimoy'),'다른 속성 그대로');
 const blow=s=>{const u=unit('aquamarine',true,55,s),v=unit('nimoy',false,52,e.units.nimoy);g.units=[u,v];h.resolve(u,v);return !!(v.kbTime||v.kb||v.blowTime||v.blow);};
 console.log('악마 피해 비율',r,'날려버림(난수 .7)',blow(A.aquamarine),blow(q));assert.equal(blow(A.aquamarine),false);assert.equal(blow(q),true);}
{// 열파: 아쿠아마린만 본능으로 막는다
 const run=s=>{g.surges=[];const u=unit('aquamarine',true,60,s),v=unit('nimoy',false,50,{...e.units.nimoy,atk:10000});g.units=[u,v];h.surge(v,{...v.stats,surge:{start:5,end:15,dur:2,tick:2/3,mult:1}});for(let i=0;i<300;i++)h.surges(1/60);return lost(u);};
 assert(run(A.aquamarine)>0);assert.equal(run(q),0);}
{// 올리브: 악마·떠 있는 적은 공격력 다운, 빨간 적은 아님. 저주 무효
 const weak=(s,type)=>{const u=unit('olive',true,55,s),v=unit(type,false,52,e.units[type]);v.shieldHp=0;g.units=[u,v];h.resolve(u,v);return Object.entries(v).filter(([k,x])=>/atkDown|weak/i.test(k)&&typeof x==='number'&&x>g.elapsed).length>0;};
 const fl=find('floating'),red=find('red');console.log('공따 악마',weak(A.olive,'akkuma'),weak(v0,'akkuma'),fl,weak(v0,fl),red,weak(v0,red));
 assert.equal(weak(A.olive,'akkuma'),false);assert.equal(weak(v0,'akkuma'),true);assert.equal(weak(v0,fl),true);assert.equal(weak(v0,red),false);
 h.random(()=>0);const curse=s=>{const v=unit(curser,false,50,e.units[curser]),u=unit('olive',true,52,s);g.units=[v,u];h.resolve(v,u);return (u.cursedUntil||0)>g.elapsed;};
 console.log('저주',curser,curse(A.olive),curse(v0));assert.equal(curse(A.olive),true);assert.equal(curse(v0),false);}
make({savedStorage:{[h.key]:JSON.stringify({aquamarine:{blow:99,aku:1},olive:{health:'x',curse:1}})},extraSetup:X});assert.deepEqual({...globalThis.__t.t.aquamarine},{aku:1,surge:0,blow:10,health:0});assert.deepEqual({...globalThis.__t.t.olive},{aku:0,curse:1,health:0,attack:0});
console.log('통과');process.exit(0);
