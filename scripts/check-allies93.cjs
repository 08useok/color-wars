// 9.3 울슈레 6명(하늘 탐사대·푸드 러쉬): 수치·능력·전투 판정(뽑기 시리즈는 브라우저에서 확인) 검사.
const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__a={u:unitStats,g:t=>gradeOf(t),badges:codexTraitBadges,N:unitDisplayName,acq:ACQUIRE_TEXT,notes:typeof allyReview==='function'?allyReview:null,cfg:SKY_ALLIES93,K:ALLY_RANGE80_UNIT,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,resolve:resolveAttack,wave:launchWave,surges:updateSurges};`}),h=globalThis.__a,ids=Object.keys(h.cfg);
assert.deepEqual(ids,['cerulean','periwinkle','moonstone','candy','appleblossom','wheat']);const st={};
for(const f of [1,2]){e.setProfile({level:30,forms:Object.fromEntries(ids.map(i=>[i,f])),maxIncome:true});for(const id of ids){const s=h.u(id),c=h.cfg[id].forms[f-1];st[id+f]=s;assert.equal(!!s.evolved,f===2,id+f);assert(Math.abs(s.hp-c.hp)<=1&&Math.abs(s.atk-c.atk)<=1,id+f+' '+s.hp+' '+s.atk);assert(Math.abs(s.range-c.range*h.K)<1e-9);assert.equal(s.interval,c.interval);assert.equal(s.cooldown,c.wait);for(const[k,v]of Object.entries(c.abilities))assert.deepEqual(JSON.parse(JSON.stringify(s[k])),v,id+f+k);console.log(id+f,h.N(id,false,f===2),s.hp,s.atk,s.cost,h.badges(s).join(' / '));}}
for(const id of ids){assert.equal(h.g(id),'uber');assert.equal(h.cfg[id].forms[1].cost,h.cfg[id].forms[0].cost*4);}
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,o)=>({type,ally,x,stats:ally?o:{...e.units[type],knockbacks:1,...o},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()});
const hit=(id,type,r=0,x=60,ex=50)=>{const a=unit(id.slice(0,-1),true,x,st[id]),v=unit(type,false,ex);g.units=[a,v];g.surges=[];h.random(r);h.resolve(a,v);return{a,v,d:1e9-v.hp};};
h.random(.99);
assert.equal(hit('periwinkle1','metalseal',.05).d,2*11500);assert.equal(hit('periwinkle2','metalseal',.2).d,2*34000);assert(2*11500>=e.units.metalseal.hp&&2*34000>=e.units.metalseal.hp*3);assert.equal(hit('periwinkle2','metalseal',.5).d,1,'크리 없으면 1');assert(hit('periwinkle2','metalseal',.5).v.slowUntil>=5.5);
const taken=(id,type,amount)=>{const a=unit(id.slice(0,-1),true,60,{...st[id],knockbacks:1}),v=unit(type,false,50);g.units=[a,v];h.random(.99);e.damage(a,amount,v);return 1e9-a.hp;};
assert(taken('periwinkle2','metalseal',1000)<=250);for(const id of ['candy2','appleblossom2','wheat2']){assert(taken(id,'nimoy',1000)<=250,id);assert.equal(taken(id,'gory',1000),1000,id);}
const m=hit('moonstone2','ancientdog',.1);assert.equal(m.v.freezeUntil,4,'문스 3초');assert.equal(m.d,56000*3);assert(!hit('moonstone2','ancientdog',.6).v.freezeUntil);assert(!hit('moonstone2','nimoy',.1).v.freezeUntil);
const c=hit('candy2','nimoy',.1);assert(c.v.kbTime>0&&c.v.slowUntil>=4.5,'캔디 밀치기·느리게');assert(!hit('candy2','gory',.1).v.slowUntil);
for(const t of ['nimoy','ancientdog']){const w=hit('wheat2',t,.1,60,55).v;assert(w.freezeUntil>=3&&w.cursedUntil===11,'위트 '+t);}assert(!hit('wheat2','gory',.1,60,55).v.cursedUntil);
{const a=unit('appleblossom',true,60,st.appleblossom2),v=unit('nimoy',false,52),far=unit('nimoy',false,35),out=unit('nimoy',false,25);g.units=[a,v,far,out];h.random(.99);h.resolve(a,v);assert(Math.abs(1e9-far.hp-38000*4*.2)<1,'소파동(에이리언 초데미지 3배+보물 1)');assert.equal(out.hp,1e9);assert(1e9-v.hp>=38000*3);}
{const a=unit('cerulean',true,60,{...st.cerulean1,knockbacks:1});g.inSurge=true;g.units=[a];e.damage(a,500,null);g.inSurge=false;assert.equal(a.hp,1e9,'열파 무효');assert(st.cerulean1.immune.warp&&st.cerulean2.immune.warp);assert(!st.cerulean1.critChance&&st.cerulean2.critChance===.2);}
{const a=unit('appleblossom',true,60,st.appleblossom2),v=unit('nimoy',false,52,{barrier:1e6});v.stats.barrier=1e6;g.units=[a,v];h.random(.5);e.damage(v,10,a);assert(v.barrierBroken,'배리어');}
console.log('통과: 6명 12형태');process.exit(0);
