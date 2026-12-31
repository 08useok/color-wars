// 10.4 울슈레 3진 바닐라·에메랄드·앰버: 확정 수치, 대항·정지·혼신·크리·메탈 킬러·좀비 킬러·무효가 실제로 되는지, 저장·진화 재료, 그림, 기존 캐릭터 불변.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),T=['vanilla','emerald','amber'],files=['third-forms-104-atlases.js','third-forms-104.js','allies-105-atlases.js','third-forms-105.js','allies-105.js'];
const X=`globalThis.__t={u:unitStats,a:NEW_ATLASES,n:unitDisplayName,b:codexTraitBadges,ready:trueFormAssetReady,el:()=>document.createElement('div'),random:f=>Math.random=f,resolve:resolveAttack,ts:traitsOf,has:hasTrueForm,can:canTrueForm,lists:()=>trueForms,own:()=>{allyUnlocked=()=>true;},cat:catfruit,anc:ancientFruit,seed:ancientSeed,tr:training,max:LV_MAX,cost:trueFormCost,col:fruitColorOf,allies:ALLIES,wave:launchWave,fx:updateWaveFx};`;
const oe=make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X}),o=globalThis.__t;oe.setProfile({level:30});
const was=Object.fromEntries(Object.keys(oe.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))]));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});for(const id in was)assert.equal(JSON.stringify(h.u(id)),was[id],'그대로 '+id);
const two=Object.fromEntries(T.map(id=>[id,h.u(id)]));e.setProfile({level:30,trueForms:T});const s=Object.fromEntries(T.map(id=>[id,h.u(id)]));
const M={vanilla:[157000,78900],emerald:[193200,115900],amber:[251200,149700]};
for(const id of T){assert(Math.abs(s[id].hp-M[id][0])<=2&&Math.abs(s[id].atk-M[id][1])<=2,id+' '+s[id].hp+' '+s[id].atk);assert(s[id].trueForm&&!two[id].trueForm&&h.ready(id));for(const k of ['cost','cooldown','interval','knockbacks','windup','attackDuration','range','speed','area'])assert.equal(s[id][k],two[id][k],id+' '+k);}
assert.deepEqual([s.emerald.critChance,s.emerald.metalKiller,s.vanilla.barrierBreak,s.vanilla.freezeChance],[.45,.35,1,1]);
e.reset();const G=e.getGame();Object.assign(G,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,st,more={})=>({type,ally,x,stats:{...st,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el(),...more}),lost=u=>1e9-u.hp,left=(u,k)=>(u[k]||0)-G.elapsed;
const F={alien:'nimoy',aku:'akkuma'};for(const t of ['red','black','floating','angel','ancient','zombie','metal',''])F[t||'none']=Object.keys(e.units).find(i=>!h.allies.includes(i)&&!i.startsWith('bench')&&h.ts(e.units[i]).join()===t&&!e.units[i].shield&&!e.units[i].barrier&&!e.units[i].colossus&&!e.units[i].behemoth&&!e.units[i].knockbackImmune&&!e.units[i].immune);
const foe=(t,x)=>{const {shield,barrier,dodge,...f}=e.units[F[t]];return unit(F[t],false,x,f);};
const seq=(...r)=>{let i=0;h.random(()=>r[Math.min(i++,r.length-1)]);};
const hit=(id,t,r=.999,more={})=>{const v=foe(t,47),w=foe(t,46.5),u=unit(id,true,50,s[id],more);G.units=[v,w,u];G.surges=[];G.ended=false;G.running=true;G.elapsed+=60;h.random(()=>r);h.resolve(u,v);assert.equal(lost(w)>0,id!=='emerald','범위 '+id);return v;};
const TT=['none','red','black','floating','angel','alien','ancient','aku','zombie'];
const strong={vanilla:['alien','ancient'],emerald:['ancient'],amber:[]},massive={vanilla:[],emerald:[],amber:['black','floating','ancient','zombie']};
for(const id of T)for(const t of TT){const m=lost(hit(id,t))/s[id].atk;assert(strong[id].includes(t)?m>=1.49&&m<=1.81:massive[id].includes(t)?m>=2.99:Math.abs(m-1)<.01,id+' '+t+' '+m);}
const take=(id,t)=>{const v=foe(t,46),u=unit(id,true,50,s[id]);G.units=[v,u];G.ended=false;G.elapsed+=60;h.random(()=>.999);e.damage(u,1000,v);return lost(u);};
for(const id of T)for(const t of TT){const n=take(id,t);assert(strong[id].includes(t)?n<=500:n===1000,'받는 피해 '+id+' '+t+' '+n);}
for(const t of TT)assert.equal(left(hit('vanilla',t),'freezeUntil')>0,strong.vanilla.includes(t),'정지 '+t);
const fz=left(hit('vanilla','ancient'),'freezeUntil');assert(fz>=2.99&&fz<=3.61,'정지 시간 '+fz);
// 에메랄드: 크리티컬 45%·혼신 30%·메탈 킬러. 확률은 모든 굴림을 한 값으로 고정해 본다.
const base=s.emerald.atk;assert(Math.abs(lost(hit('emerald','none',.40))/base-2)<.01,'크리티컬만');assert(Math.abs(lost(hit('emerald','none',.29))/base-6)<.01,'크리티컬+혼신 '+lost(hit('emerald','none',.29))/base);
{const v=foe('metal',47),u=unit('emerald',true,50,s.emerald);v.hp=v.max=1000;G.units=[v,u];G.elapsed+=60;h.random(()=>.999);h.resolve(u,v);console.log('메탈 체력 1000 → 크리 없이',v.hp);assert(v.hp<=651&&v.hp>600,'메탈 킬러 '+v.hp);}
// 앰버 좀비 킬러, 바닐라 베리어 파괴
{const v=foe('zombie',47);v.stats.reviveCount=1;v.hp=v.max=1;const u=unit('amber',true,50,s.amber);G.units=[v,u];e.damage(v,1e6,u);assert(v.reviveAt===undefined,'좀비 킬러');const z=foe('zombie',47);z.stats.reviveCount=1;z.hp=z.max=1;const q=unit('vanilla',true,50,s.vanilla);G.units=[z,q];e.damage(z,1e6,q);assert(z.reviveAt!==undefined,'다른 캐릭터는 부활을 못 막음');}
// 저주: 막는 둘은 대항이 유지되고, 앰버는 저주에 걸리면 초데미지가 사라진다
const P={freeze:[{freezeChance:1,freezeDuration:3},'freezeUntil'],slow:[{slowChance:1,slowDuration:3},'slowUntil'],weaken:[{atkDownChance:1,atkDownDuration:3,atkDownPct:.5},'atkDownUntil'],curse:[{curseChance:1,curseDuration:3},'cursedUntil']},want={vanilla:['curse','freeze'],emerald:['curse'],amber:[]};
for(const id of T)for(const k in P){const v=foe('none',46);Object.assign(v.stats,P[k][0]);const u=unit(id,true,50,s[id]);G.elapsed+=60;G.units=[v,u];h.random(()=>0);e.damage(u,1000,v);assert.equal(left(u,P[k][1])>0,!want[id].includes(k),id+' '+k);
 if(k==='curse'){const w=foe('ancient',47);G.units=[w,u];h.random(()=>.999);h.resolve(u,w);const m=lost(w)/s[id].atk;assert(id==='amber'?m<1.01:m>1.49,'저주 뒤 '+id+' '+m);}}
for(const id of T){const v=foe('none',46),u=unit(id,true,50,s[id]);G.units=[v,u];G.elapsed+=60;h.random(()=>.5);h.wave(v,{...v.stats,wave:{chance:1,reach:20,mult:1}});for(let i=0;i<9;i++)h.fx(.1);assert(lost(u)>0,'파동은 맞는다 '+id);}
// 실제 흐름: 바닐라 3진은 고대종을 간격 안에서 얼마나 묶나
const run=(id,t,sec)=>{e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[],assetsLoading:false});const v=foe(t,47);Object.assign(v.stats,{speed:0,atk:0});const u=unit(id,true,50,s[id],{atkCd:0});g.units=[v,u];h.random(()=>.999);const at=[];let hp=v.hp,frozen=0;for(let i=1;i<=sec*30;i++){e.update(1/30);if(v.hp<hp){at.push(i/30);hp=v.hp;}if((v.freezeUntil||0)>g.elapsed)frozen++;}return{at,frozen:frozen/30/sec};};
for(const [id,iv]of [['vanilla',4],['emerald',4],['amber',4.4]]){const r=run(id,'ancient',13);assert(Math.abs(r.at[1]-r.at[0]-iv)<.1,id+' 간격 '+r.at);if(id==='vanilla')console.log('바닐라 고대종 정지 비율',Math.round(r.frozen*100)+'%');}
// 저장·재료: 하나라도 모자라면 진화하지 못한다
make({savedStorage:{'red-battle-trueform-v1':JSON.stringify(T),'red-battle-cleared-v1':JSON.stringify(Array.from({length:e.stageList.length},(_,i)=>i))},extraSetup:X});for(const id of T)assert(globalThis.__t.has(id),'저장 '+id);
{const t=globalThis.__t;t.lists().length=0;t.own();for(const id of T){const c=t.cost(id),col=t.col(id),full=()=>{t.tr.levels[id]=t.max;t.cat.fruit[col]=c.fruit;t.cat.seed[col]=c.seed;t.cat.epic=c.epic;t.tr.xp=c.xp;t.anc.n=3;t.seed.n=5;};full();assert(t.can(id),'진화 '+id);for(const f of [()=>t.tr.levels[id]--,()=>t.cat.fruit[col]--,()=>t.cat.seed[col]--,()=>t.cat.epic--,()=>t.tr.xp--,()=>t.anc.n--,()=>t.seed.n--]){full();f();assert(!t.can(id),id);}}}
for(const id of T){const a=h.a[id].true,f=a.sheet.split('?')[0];assert(fs.existsSync(f)&&fs.statSync(f).size<9e5);assert.deepEqual(['walk','idle','attack','hurt'].map(k=>a[k].length),[6,4,8,2]);console.log(h.n(id,true,true),'|',h.b(s[id]).join(' / '));}
console.log('통과: 3진 3명, 기존',Object.keys(was).length,'명 그대로');process.exit(0);
