// 10.5 그래스(EX)와 3진 사파이어·로즈: 확정 수치, 타격 구역·디버프·무효·파괴·날려버리기, 보상 지급, 진화 재료·저장, 그림, 기존 캐릭터 불변.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),T=['sapphire','rose'],files=['third-forms-105.js','allies-105.js'];
const X=`globalThis.__t={u:unitStats,a:NEW_ATLASES,ready:trueFormAssetReady,el:()=>document.createElement('div'),random:f=>Math.random=f,resolve:resolveAttack,ts:traitsOf,can:canTrueForm,evolve:evolveTrueForm,lists:()=>trueForms,own:()=>{allyUnlocked=()=>true;},cat:catfruit,anc:ancientFruit,seed:ancientSeed,tr:training,max:LV_MAX,col:fruitColorOf,allies:ALLIES,rew:LEGEND_EX88_REWARDS,S:STAGES,L:legendIdx,grade:gradeOf,wave:launchWave,fx:updateWaveFx,anim:animateAtlas,attack};`;
const oe=make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X}),o=globalThis.__t;oe.setProfile({level:30});
const was=Object.fromEntries(Object.keys(oe.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))]));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});for(const id in was)assert.equal(JSON.stringify(h.u(id)),was[id],'그대로 '+id);
const two=Object.fromEntries(T.map(id=>[id,h.u(id)]));e.setProfile({level:30,trueForms:T});const s=Object.fromEntries([...T,'grass'].map(id=>[id,h.u(id)]));
const near=(a,b,m,d=.01)=>assert(Math.abs(a-b)<=d,m+' '+a+' ≠ '+b);
near(s.sapphire.hp,157000,'체력',2);near(s.sapphire.atk,106300,'공격력',2);near(s.rose.hp,235500,'체력',2);near(s.rose.atk,72450,'공격력',2);near(s.grass.hp,71400,'체력',2);near(s.grass.atk/3,28560,'공격력',2);
for(const id of T)for(const k of ['cost','cooldown','range','knockbacks'])assert.equal(s[id][k],two[id][k],id+' '+k);
assert.deepEqual([s.sapphire.interval,s.sapphire.speed,s.sapphire.blowChance,s.sapphire.savageChance,s.sapphire.savageMult],[2.4,8,1,.45,3.5]);
assert.deepEqual([s.rose.interval,s.rose.speed,s.rose.slowChance,s.rose.atkDownChance,s.rose.curseChance,s.rose.barrierBreak,s.rose.shieldBreak],[2.55,6,1,1,.5,.3,.3]);
near(s.grass.range,10.2,'사거리',1e-6);near(s.grass.interval,136/30,'간격',1e-6);assert.equal(s.grass.knockbacks,2);assert.equal(h.grade('grass'),'ex');assert.deepEqual([s.grass.atkDownChance,s.grass.atkDownDuration],[.5,4]);
e.reset();const G=e.getGame();Object.assign(G,{running:true,paused:false,assetsLoading:false,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,st,more={})=>({type,ally,x,stats:{...st,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el(),...more}),lost=u=>1e9-u.hp,left=(u,k)=>(u[k]||0)-G.elapsed;
const F={alien:'nimoy',aku:'akkuma'};for(const t of ['red','black','floating','angel','ancient','zombie',''])F[t||'none']=Object.keys(e.units).find(i=>!h.allies.includes(i)&&!i.startsWith('bench')&&h.ts(e.units[i]).join()===t&&!['shield','barrier','colossus','behemoth','knockbackImmune','immune','dodge','surgeImmune','waveImmune'].some(k=>e.units[i][k]));
const foe=(t,x)=>{const {shield,barrier,dodge,...f}=e.units[F[t]];return unit(F[t],false,x,f);},TT=['none','red','black','floating','angel','alien','ancient','aku','zombie'];
const put=(...u)=>{G.units=u;G.surges=[];G.ended=false;G.running=true;G.elapsed+=60;};
const strike=(id,n,foes,r=.999)=>{const st=s[id],u=unit(id,true,60,st);put(...foes,u);h.random(()=>r);u.currentHit=st.hits?.[n]||null;h.resolve(u,foes[0],u.currentHit?.share??1);u.currentHit=null;return u;};
// 사파이어: 전 속성 확정 날려버리기, 한 마리만
for(const t of TT){const v=foe(t,50),w=foe(t,49),x0=v.x;strike('sapphire',0,[v,w]);near(lost(v)/s.sapphire.atk,1,'사파이어 '+t);assert.equal(lost(w),0,'개체');assert(v.x<x0||v.kbTime>0||v.bossKbTime>0,'날려버리기 '+t);}
{const v=foe('none',50);strike('sapphire',0,[v],.44);near(lost(v)/s.sapphire.atk,3.5,'혼신');}
{const v=foe('red',50);v.stats.knockbackImmune=true;strike('sapphire',0,[v]);assert(!(v.kbTime>0)&&v.x===50,'날려버리기 무효 적은 그대로');}
// 로즈: 세 번에 나눠 범위, 전 속성 디버프, 저주·파괴는 타격마다 30~50%
for(const t of TT){const v=foe(t,55),w=foe(t,53);for(let i=0;i<3;i++){const b=lost(v);const u=unit('rose',true,60,s.rose);G.units=[v,w,u];h.random(()=>.999);u.currentHit=s.rose.hits[i];h.resolve(u,v,u.currentHit.share);near((lost(v)-b)/s.rose.atk,1/3,'로즈 타격 '+t);}
 near(lost(w)/s.rose.atk,1,'로즈 범위');assert(left(v,'slowUntil')>=2.9&&left(v,'atkDownUntil')>=4.9,'디버프 '+t+left(v,'slowUntil'));assert(!(left(v,'cursedUntil')>0));const q=foe(t,55);strike('rose',0,[q],.49);assert(left(q,'cursedUntil')>=2.9,'저주 '+t);}
for(const [k,f]of [['barrier','alien'],['shield','aku']])for(const [r,open]of [[.29,true],[.31,false]]){const v=Object.values(e.units).length&&foe(f,55);v.stats[k]=e.units[Object.keys(e.units).find(i=>e.units[i][k])][k];if(typeof v.stats[k]==='number')v.stats[k]=1e8;v[k]=v.barrierHp=v.shieldHp=1e8;strike('rose',0,[v],r);assert.equal(lost(v)>0,open,k+' 파괴 '+r);}
// 그래스: 구역마다 한 번, 고대종 강함·공격력 다운
const at=d=>60-d*.034;for(const [d,want]of [[50,[1,0,0]],[290,[1,0,0]],[400,[0,1,0]],[600,[0,0,1]],[720,[0,0,0]],[300.5,[1,1,0]]]){const got=[0,1,2].map(n=>{const v=foe('none',at(d));strike('grass',n,[v]);return +(lost(v)>0);});assert.deepEqual(got,want,'거리 '+d);}
for(const t of TT){const v=foe(t,at(100));strike('grass',0,[v]);const m=lost(v)*3/s.grass.atk;assert(t==='ancient'?m>=1.49&&m<=1.81:Math.abs(m-1)<.01,'그래스 '+t+' '+m);const w=foe(t,at(100));strike('grass',0,[w],.49);assert.equal(left(w,'atkDownUntil')>0,t==='ancient','공격력 다운 '+t);if(t==='ancient')assert(left(w,'atkDownUntil')>=3.99);}
// 실제 전투 흐름: 세 타격이 40·60·80프레임에 나간다
{const v=foe('ancient',at(280)),far=foe('none',at(600));v.stats.speed=far.stats.speed=0;v.stats.atk=far.stats.atk=0;v.atkCd=far.atkCd=99;const u=unit('grass',true,60,{...s.grass,speed:0},{atkCd:0});put(v,far,u);h.random(()=>.999);const t0=G.elapsed,log=[];let a=0,b=0;for(let i=0;i<120;i++){e.update(1/30);if(lost(v)!==a){log.push('앞'+Math.round((G.elapsed-t0)*30));a=lost(v);}if(lost(far)!==b){log.push('뒤'+Math.round((G.elapsed-t0)*30));b=lost(far);}}console.log('그래스 타격 프레임',log.join(' '));assert.equal(log.length,2);}
// 무효: 저주(그래스·로즈), 파동·열파(그래스)
const cur=(id)=>{const v=foe('ancient',55);Object.assign(v.stats,{curseChance:1,curseDuration:3});const u=unit(id,true,57,s[id]);put(v,u);h.random(()=>0);e.damage(u,10,v);return left(u,'cursedUntil')>0;};
assert.deepEqual(['grass','rose','sapphire'].map(cur),[false,false,true]);
// 보상: 42장 마지막 맵을 깬 기록이 있으면 한 번 받는다
const st571=h.S[h.L(571)];assert.equal(st571.exReward88,'grass');assert(st571.desc.includes('그래스 (확정)'));
assert.deepEqual(h.rew.filter(r=>r.id==='grass').map(r=>r.k),[571]);// 실제 지급은 하네스가 보유 판정을 흉내만 내서 브라우저로 확인한다
// 진화: 재료가 줄고 저장된다
{const e2=make({extraSetup:X}),z=globalThis.__t;e2.setProfile({level:30});z.own();for(const id of T){const c=z.col(id);z.tr.levels[id]=z.max;z.cat.fruit[c]=5;z.cat.seed[c]=8;z.cat.epic=2;z.anc.n=3;z.seed.n=4;z.tr.xp=250000;const l=z.lists(),i=l.indexOf(id);if(i>=0)l.splice(i,1);assert(!z.can(id),'씨앗 부족 '+id);z.seed.n=5;assert(z.can(id),'진화 가능 '+id);z.evolve(id);assert(z.lists().includes(id));assert.deepEqual([z.cat.fruit[c],z.cat.seed[c],z.cat.epic,z.anc.n,z.seed.n,z.tr.xp],[0,0,0,0,0,0],id);}}
// 그림과 배포 목록
const res=require('./deployment-resources.cjs').publishedResources('10.5.0'),html=fs.readFileSync('red-battle-doge.html','utf8'),order=f=>html.indexOf('"'+f+'?');
for(const [id,a]of [['sapphire',h.a.sapphire.true],['rose',h.a.rose.true],['grass',h.a.grass],['grass2',h.a.grass.evolved]]){const f=a.sheet.split('?')[0];assert(fs.existsSync(f)&&res.includes(f),id+f);assert.deepEqual([a.walk.length,a.idle.length,a.attack.length,a.hurt.length],[6,4,8,2]);}
assert(order('third-forms-104.js')<order('third-forms-105.js')&&order('third-forms-105.js')<order('ancient-catfruit-103.js')&&order('legend-rewards-108.js')<order('allies-105.js'));for(const f of [...files,'allies-105-atlases.js'])assert(res.includes(f)&&!require('./deployment-resources.cjs').publishedResources('10.4.0').includes(f));
console.log('통과: 그대로인 캐릭터',Object.keys(was).length);process.exit(0);
