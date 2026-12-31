// 10.4 신규 울슈레 타이리언 퍼플·오커: 확정 수치, 날려버리기·맷집·느리게(무한)·초생명체 특효·무효가 실제로 되는지, 뽑기·그림, 기존 캐릭터 불변.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),N=['tyrianpurple','ochre'],files=['allies-104-atlases.js','allies-104.js'];
const X=`globalThis.__t={u:unitStats,a:NEW_ATLASES,g:gradeOf,el:()=>document.createElement('div'),random:f=>Math.random=f,resolve:resolveAttack,ts:traitsOf,has:t=>gacha.owned.includes(t),tr:training,allies:ALLIES,acq:ACQUIRE_TEXT,uber:GACHA_UBER,series:UBER_SERIES,surge:launchSurge,upd:updateSurges,wave:launchWave,fx:updateWaveFx};`;
const oe=make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X}),o=globalThis.__t;oe.setProfile({level:30});
const was=Object.fromEntries(Object.keys(oe.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))]));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});for(const id in was)assert.equal(JSON.stringify(h.u(id)),was[id],'그대로 '+id);
const s=Object.fromEntries(N.map(id=>[id,h.u(id)]));e.setProfile({level:30,forms:{tyrianpurple:1,ochre:1}});const one=Object.fromEntries(N.map(id=>[id,h.u(id)]));e.setProfile({level:30});
const near=(a,b,m)=>assert(Math.abs(a-b)<.006,m+' '+a+' '+b);
for(const [id,f,hp,atk,range,iv]of [['tyrianpurple',one,156500,47300,350,3.2],['tyrianpurple',s,180000,54400,350,3.2],['ochre',one,209000,47000,320,3],['ochre',s,240000,54000,320,3]]){const q=f[id];assert.equal(q.hp,hp);assert.equal(q.atk,atk);assert.equal(!!q.evolved,f===s);near(q.range,range*.034,id);near(q.interval,iv,id);near(q.cooldown,45,id);near(q.speed,5.367,id);assert(q.area);assert(!q.strongVs&&!q.massiveVs);assert.equal(e.units[id].cost,4000);}
assert.deepEqual([one.tyrianpurple.blowChance,s.tyrianpurple.blowChance,one.ochre.slowChance,one.ochre.slowDuration,s.ochre.slowChance,s.ochre.slowDuration],[.5,.7,.7,3,1,4]);
e.reset();const G=e.getGame();Object.assign(G,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,st,more={})=>({type,ally,x,stats:{...st,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el(),...more}),lost=u=>1e9-u.hp,left=(u,k)=>(u[k]||0)-G.elapsed;
const F={alien:'nimoy',aku:'akkuma'};for(const t of ['red','black','floating','angel','ancient','zombie','metal',''])F[t||'none']=Object.keys(e.units).find(i=>!h.allies.includes(i)&&!i.startsWith('bench')&&h.ts(e.units[i]).join()===t&&!e.units[i].shield&&!e.units[i].barrier&&!e.units[i].colossus&&!e.units[i].knockbackImmune&&!e.units[i].immune);
const foe=(t,x,id=F[t])=>{const {shield,barrier,dodge,...f}=e.units[id];return unit(id,false,x,f);};
const hit=(id,t,r,st=s,fid)=>{const v=foe(t,46,fid),w=foe(t,45,fid),u=unit(id,true,50,st[id]);G.units=[v,w,u];G.surges=[];G.ended=false;G.running=true;G.elapsed+=60;h.random(()=>r);h.resolve(u,v);assert(lost(w)>0||t==='metal','범위 '+id);return v;};
const T=['none','red','black','floating','angel','alien','ancient','aku','zombie'];
for(const t of T){const on=['aku','red'].includes(t);for(const [st,p]of [[one,.5],[s,.7]]){assert.equal(hit('tyrianpurple',t,p-.02,st).kbTime>0,on,'날려버리기 '+t);assert(!(hit('tyrianpurple',t,p+.02,st).kbTime>0),t);}assert.equal(lost(hit('tyrianpurple',t,.999)),54400,'추가 피해 없음 '+t);
 const sl=['alien','red'].includes(t);assert.equal(left(hit('ochre',t,.68,one),'slowUntil')>0,sl,'느리게 '+t);assert(!(left(hit('ochre',t,.72,one),'slowUntil')>0));assert.equal(left(hit('ochre',t,.999),'slowUntil')>0,sl);}
near(left(hit('ochre','red',.999),'slowUntil'),4.8,'느리게 4초(보물 1.2배)');near(left(hit('ochre','alien',.6,one),'slowUntil'),3.6,'느리게 3초(보물 1.2배)');
const take=(id,t,fid)=>{const v=foe(t,46,fid);const u=unit(id,true,50,s[id]);G.units=[v,u];G.ended=false;G.running=true;G.elapsed+=60;h.random(()=>.999);e.damage(u,1000,v);return lost(u);};
for(const t of T)assert(['aku','red'].includes(t)?take('tyrianpurple',t)<=250:take('tyrianpurple',t)===1000,'맷집 '+t+' '+take('tyrianpurple',t));
const col=Object.keys(e.units).filter(i=>e.units[i].colossus);assert(col.length>=2);
for(const c of col){assert.equal(Math.round(lost(hit('ochre','x',.999,s,c))),86400,'특효 '+c);assert.equal(Math.round(take('ochre','x',c))-(e.units[c].poisonPct?1e9*e.units[c].poisonPct:0),700,'특효 피해 감소(독은 따로) '+c);assert.equal(Math.round(lost(hit('tyrianpurple','x',.999,s,c))),54400);}
for(const t of T){assert.equal(lost(hit('ochre',t,.999)),54000);assert.equal(take('ochre',t),1000);}
const P={freeze:[{freezeChance:1,freezeDuration:3},u=>left(u,'freezeUntil')>0],slow:[{slowChance:1,slowDuration:3},u=>left(u,'slowUntil')>0],weaken:[{atkDownChance:1,atkDownDuration:3,atkDownPct:.5},u=>left(u,'atkDownUntil')>0],curse:[{curseChance:1,curseDuration:3},u=>left(u,'cursedUntil')>0],blow:[{blowChance:1},u=>u.kbTime>0]},want={tyrianpurple:[],ochre:['slow','weaken','blow']};
for(const id of N)for(const k in P){const v=foe('none',46);Object.assign(v.stats,P[k][0]);const u=unit(id,true,50,s[id]);G.elapsed+=60;G.units=[v,u];h.random(()=>0);e.damage(u,1000,v);assert.equal(P[k][1](u),!want[id].includes(k),id+' '+k);}
// 실제 흐름: 선딜 0.6초, 간격, 오커 2진은 빨간 적의 느리게가 한 번도 끊기지 않는다
const run=(id,t,sec)=>{e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[],assetsLoading:false});const v=foe(t,46);Object.assign(v.stats,{speed:0,atk:0});const u=unit(id,true,50,s[id],{atkCd:0});g.units=[v,u];h.random(()=>.999);const at=[];let hp=v.hp,gap=0;for(let i=1;i<=sec*30;i++){e.update(1/30);if(v.hp<hp){at.push(i/30);hp=v.hp;}else if(at.length&&!((v.slowUntil||0)>g.elapsed))gap++;}return{at,gap};};
{const a=run('tyrianpurple','none',11).at,b=run('ochre','red',16);assert(Math.abs(a[0]-.6)<.1&&Math.abs(a[1]-a[0]-3.2)<.1,'간격 '+a);assert(Math.abs(b.at[1]-b.at[0]-3)<.1,'간격 '+b.at);assert.equal(b.gap,0,'느리게 끊김 '+b.gap);assert(run('ochre','black',8).gap>0);}
for(const [id,se]of [['tyrianpurple','복싱즈'],['ochre','아이언즈']]){assert.equal(h.g(id),'uber');assert.equal(h.uber.filter(x=>x.id===id).length,1);assert.equal(h.series[id],se);assert(h.acq[id].startsWith(se));
 for(const a of [h.a[id],h.a[id].evolved]){const f=a.sheet.split('?')[0];assert(fs.existsSync(f)&&fs.statSync(f).size<6e5);assert.deepEqual(['walk','idle','attack','hurt'].map(k=>a[k].length),[6,4,8,2]);for(const k of ['walk','idle','attack','hurt'])for(const [x,y,w,hh]of a[k])assert(x+w<=a.sheetSize[0]&&y+hh<=a.sheetSize[1]);}}

console.log('통과: 타이리언 퍼플·오커 1·2진, 초생명체',col.length,'종, 기존',Object.keys(was).length,'명 그대로');process.exit(0);
