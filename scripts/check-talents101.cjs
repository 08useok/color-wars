// 10.1 본능 3명: 0단계 불변, 구매·상한·저장, 수치, 실드 브레이커 확률, 폭파·전방위 대상, 열파 내성·카운터, 라임 폭파 불변.
const assert=require('assert/strict'),make=require('./full-harness.cjs'),ids=['brick','explorermintcyan','marchyellow'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:f=>Math.random=f,names:UNIT_NAMES,badges:codexTraitBadges,surge:launchSurge,surges:updateSurges,fx:updateWaveFx,resolve:resolveAttack,rev:typeof codexReviewAbilities==='function'?codexReviewAbilities:null};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-101.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,readvents:true,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ids){assert(!o.S[id],'새 본능');delete rest[id];}assert.equal(JSON.stringify(rest),spec,'기존 본능 그대로');}
e.setProfile({level:30});h.xp(1e7);for(const id of ids)for(const k in h.S[id])assert(!h.buy(id,k),'3진 전 구매 불가');
e.setProfile({level:30,readvents:true,trueForms:ids});for(const id in base)assert.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};
for(const id of ids){A[id]=h.u(id);assert(A[id].trueForm,id);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)assert(h.buy(id,k),id+k);assert.equal(h.getXp(),1e8-max*1e5);assert(!h.buy(id,k));assert.equal(JSON.parse(h.read())[id][k],max);}B[id]=h.u(id);console.log(h.names[id],A[id].hp,A[id].atk,'→',B[id].hp,B[id].atk,'|',h.badges(B[id]).join(' / '));}
const near=(a,b,m)=>assert(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)),m+' '+a+' '+b);
assert.equal(B.brick.hp,Math.round(A.brick.hp*1.2));assert.equal(B.brick.shieldBreak,.5);assert(B.brick.surgeImmune&&B.brick.resistVs.includes('aku'));
assert.equal(B.marchyellow.hp,Math.round(A.marchyellow.hp*1.2));assert.equal(B.marchyellow.atk,Math.round(A.marchyellow.atk*1.2));near(B.marchyellow.atkDownChance,.8,'공따');assert(B.marchyellow.immune.freeze&&B.marchyellow.immune.slow);
assert.equal(B.explorermintcyan.surgeResist,.5);
old.setProfile({level:30});e.setProfile({level:30,readvents:true});for(const id of ids)assert.equal(JSON.stringify(h.u(id)),JSON.stringify(o.u(id)),'2진 그대로 '+id);e.setProfile({level:30,readvents:true,trueForms:ids});
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(()=>.99);
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp;
// 브릭: 악마 피해 감소, 실드 브레이커는 정확히 확률 50% 경계
{const take=s=>{const v=unit('akkuma',false,50,e.units.akkuma),u=unit('brick',true,55,s);g.units=[v,u];e.damage(u,100000,v);return lost(u);};assert(take(B.brick)/take(A.brick)<.3);
 for(const [r,open]of [[.49,true],[.51,false]]){h.random(()=>r);const v=unit('akkuma',false,50,e.units.akkuma);v.shieldHp=250000;const u=unit('brick',true,55,B.brick);g.units=[v,u];e.damage(v,1000,u);assert.equal(v.shieldHp===0,open);assert.equal(lost(v)>0,open);}h.random(()=>.99);}
// 탐사: 앞 둘·뒤 하나·폭파 범위 하나. 폭파는 맞은 자리(47)에서 가운데 100%·양옆 70%·바깥 40%로 퍼지고 직접 맞은 적도 다시 맞는다.
{const E=B.explorermintcyan,hit=s=>{const u=unit('explorermintcyan',true,50,s),front=unit('nimoy',false,47,e.units.nimoy),front2=unit('nimoy',false,46,e.units.nimoy),back=unit('nimoy',false,53,e.units.nimoy),blast=unit('nimoy',false,40,e.units.nimoy),far=unit('nimoy',false,30,e.units.nimoy);g.units=[u,front,front2,back,blast,far];h.resolve(u,front);for(let i=0;i<150;i++)h.fx(1/60);return [front,front2,back,blast,far].map(lost);};
 const plain=hit(A.explorermintcyan),one=plain[0];assert(one>0);assert.deepEqual(plain.slice(1),[0,0,0,0]);
 const only=hit({...A.explorermintcyan,explosion:E.explosion});near(only[0],one*2,'폭파만: 본 대상');near(only[1],one,'폭파만 가운데');near(only[2],one*.4,'폭파만 바깥');near(only[3],one*.4,'폭파만 먼');assert.equal(only[4],0);
 const full=hit(E);near(full[0],one*2,'전방위 앞');near(full[1],one*2,'전방위 앞2');near(full[2],one*1.4,'전방위 뒤');near(full[3],one*.4,'폭파');assert.equal(full[4],0);console.log('공격 전',plain.map(Math.round).join(),'폭파만',only.map(Math.round).join(),'전부',full.map(Math.round).join());}
// 열파: 틱 피해 절반, 열파 하나에 반격 한 번, 반격은 공격력 5배
{const run=s=>{g.surges=[];const u=unit('explorermintcyan',true,60,s),v=unit('foxy' in e.units?'foxy':'nimoy',false,50,{...e.units.nimoy,atk:10000});g.units=[u,v];h.surge(v,{...v.stats,surge:{start:5,end:15,dur:2,tick:2/3,mult:1}});let n=0;for(let i=0;i<300;i++){h.surges(1/60);n=Math.max(n,(g.surges||[]).filter(x=>x.ally).length);}return {u:lost(u),v:lost(v),n};};
 const a=run(A.explorermintcyan),b=run(B.explorermintcyan),c=run({...B.explorermintcyan,surgeCounter:false});near(b.u,a.u*.5,'내성');assert.equal(a.n,0);assert.equal(a.v,0);assert.equal(b.n,1,'한 번만 반격');assert.equal(c.v,0);const u=unit('explorermintcyan',true,60,B.explorermintcyan),v=unit('nimoy',false,50,e.units.nimoy);g.units=[u,v];e.damage(v,B.explorermintcyan.atk*5,u);near(b.v,lost(v)*3,'반격 3틱');console.log('열파 피해',a.u,'→',b.u,'반격',b.v);
 // 파동·일반 공격에는 내성·반격이 없다
 g.surges=[];const w=unit('explorermintcyan',true,60,B.explorermintcyan),w0=unit('explorermintcyan',true,60,A.explorermintcyan);g.units=[v,w,w0];e.damage(w,1000,v);e.damage(w0,1000,v);assert.equal(lost(w),lost(w0));assert.equal(g.surges.length,0);}
// 라임: 사거리 끝의 적은 직접 타격과 폭파를 맞고, 118 뒤의 적은 폭파 70%만 맞는다
{const s=h.u('lime'),u=unit('lime',true,60,s),a=unit('nimoy',false,60-s.range+1,e.units.nimoy),b=unit('nimoy',false,60-s.range-3,e.units.nimoy);g.units=[u,a,b];h.resolve(u,a);const one=lost(a);for(let i=0;i<150;i++)h.fx(1/60);near(lost(a),one*2,'라임 가운데');near(lost(b),one*.7,'라임 옆');}
make({savedStorage:{[h.key]:JSON.stringify({brick:{shieldBreak:99,aku:1},marchyellow:{weaken:'x',freeze:1}})},extraSetup:X});assert.deepEqual({...globalThis.__t.t.brick},{shieldBreak:10,aku:1,surge:0,health:0});assert.equal(globalThis.__t.t.marchyellow.weaken,0);
console.log('통과');process.exit(0);
