// 10.4 레어 본능 2차 7명: 5개씩, 0단계·다른 캐릭터 불변, 구매·저장, 그리고 전투에서 내성·공격 무효·열파·카운터·폭파·워프·저주·초수·돈·성 피해.
const a=require('assert/strict'),make=require('./full-harness.cjs'),ids=['flame','lilac','silver','maroon','navy','babypink','white'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:f=>Math.random=f,names:UNIT_NAMES,badges:codexTraitBadges,resolve:resolveAttack,surge:launchSurge,surges:updateSurges,up:update,b:data.bases,trait:hasTrait};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-104b.js'&&f!=='talents-104c.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,readvents:true,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ['maple','lava','fusioncream','dandelion','magenta','clover','korn'])delete rest[id];for(const id of ids){a(!o.S[id]);a.equal(Object.keys(h.S[id]).length,5,id);delete rest[id];}a.equal(JSON.stringify(rest),spec);}
e.setProfile({level:30});h.xp(1e8);for(const id of ids)for(const k in h.S[id])a(!h.buy(id,k),'3진 전 구매 불가');
e.setProfile({level:30,readvents:true,trueForms:ids});for(const id in base)a.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};for(const id of ids){A[id]=h.u(id);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)a(h.buy(id,k),id+k);a.equal(h.getXp(),1e8-max*1e5);a(!h.buy(id,k));a.equal(JSON.parse(h.read())[id][k],max);}B[id]=h.u(id);a.equal(B[id].hp,Math.round(A[id].hp*1.2));a.equal(B[id].atk,Math.round(A[id].atk*(h.S[id].attack?1.2:1)));console.log(h.names[id],A[id].hp,A[id].atk,'→',B[id].hp,B[id].atk,'|',h.badges(B[id]).join(' / '));}
a.equal(B.lilac.slowChance,.65);a.equal(B.babypink.slowChance,.75);a.equal(B.navy.shieldBreak,1);a(!B.lilac.dodge&&!B.lilac.waveBlock);
for(const id in base)if(!ids.includes(id))a.equal(JSON.stringify(h.u(id)),base[id],'다른 캐릭터 '+id);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp;
const en=Object.keys(e.units).filter(k=>!e.roster.includes(k)),plain=k=>{const u=e.units[k];return !u.traits&&!u.shield&&!u.barrier&&!u.immune&&!u.dodge&&!u.behemoth;},find=t=>en.find(k=>e.units[k].trait===t&&plain(k)),T={red:find('red'),black:find('black'),angel:find('angel'),alien:find('alien')};
const curser=en.find(k=>e.units[k].curseChance),freezer=en.find(k=>e.units[k].freezeChance&&!e.units[k].curseChance);
// 내성
h.random(()=>0);const stat=(id,s,type,key)=>{const v=unit(type,false,50,e.units[type]),u=unit(id,true,52,{...s,dodge:undefined});g.units=[v,u];h.resolve(v,u);return(u[key]||0)-g.elapsed;};
for(const id of ids){if(h.S[id].curseResist){const p=stat(id,A[id],curser,'cursedUntil'),q=stat(id,B[id],curser,'cursedUntil');a(p>0&&Math.abs(q/p-.5)<1e-6,id+' 저주 내성');}if(h.S[id].freezeResist){const p=stat(id,A[id],freezer,'freezeUntil'),q=stat(id,B[id],freezer,'freezeUntil');a(p>0&&Math.abs(q/p-.5)<1e-6,id+' 정지 내성 '+p+' '+q);}}
const burn=(id,s)=>{g.surges=[];const u=unit(id,true,60,{...s,dodge:undefined}),v=unit(T.black,false,50,{...e.units[T.black],atk:10000});g.units=[v,u];h.surge(v,{...v.stats,surge:{start:5,end:15,dur:2/3,tick:2/3,mult:1}});let counter=0;for(let i=0;i<60;i++){h.surges(1/60);counter=Math.max(counter,g.surges.filter(q=>q.ally).length);}return[lost(u),counter];};
for(const id of ['maroon','navy','white']){const p=burn(id,A[id]),q=burn(id,B[id]);a(p[0]>0);a(Math.abs(q[0]/p[0]-(h.S[id].surgeResist?.5:1))<1e-6,id);a.equal(p[1],0);a.equal(q[1],h.S[id].surgeCounter?1:0,id+' 카운터');}
// 공격 무효
const take=(id,type,r)=>{h.random(()=>r);const v=unit(type,false,50,e.units[type]),u=unit(id,true,55,B[id]);g.units=[v,u];e.damage(u,1000,v);const first=lost(u);h.random(()=>.99);e.damage(u,1000,v);return[first,lost(u)-first];};
a.deepEqual(take('silver',T.black,.29),[0,0]);a(take('silver',T.black,.31)[0]>0);a.deepEqual(take('white',T.black,.19),[0,0]);a(take('white',T.black,.21)[0]>0);a.deepEqual(take('maroon',T.red,.39),[0,0]);a(take('maroon',T.red,.41)[0]>0);a(take('maroon',T.black,0)[0]>0,'마룬은 빨간 적만');
{const v=unit(T.red,false,50,e.units[T.red]),w=unit(T.black,false,50,e.units[T.black]),u=unit('maroon',true,55,B.maroon);g.units=[v,w,u];h.random(()=>0);e.damage(u,1000,v);e.damage(u,1000,w);a(lost(u)>0,'무효 중에도 검은 적 피해는 받음');}
// 열파 확률
const surges=(id,r)=>{h.random(()=>r);g.surges=[];const u=unit(id,true,60,B[id]),v=unit(T.black,false,55,e.units[T.black]);g.units=[u,v];h.resolve(u,v);return g.surges.filter(q=>q.ally).length;};
a.deepEqual([surges('flame',.14),surges('flame',.16),surges('silver',.99),surges('babypink',.29),surges('babypink',.31)],[1,0,1,1,0]);g.surges=[];
// 폭파·혼신·저주·돈·성·초수·워프
h.random(()=>.99);const deal=(id,s,type,extra)=>{g.surges=[];g.blasts101=[];g.elapsed=1;const u=unit(id,true,60,s),v=Object.assign(unit(type,false,58,e.units[type]),extra);g.units=[u,v];h.resolve(u,v);return{u,v,d:lost(v)};};
{deal('flame',B.flame,T.black);a.equal(g.blasts101.length,1);g.blasts101=[];}
{h.random(()=>.49);const x=deal('silver',B.silver,T.black).d,y=deal('silver',{...B.silver,savageChance:0},T.black).d;a(Math.abs(x/y-3)<.01,'혼신 '+x/y);}
h.random(()=>.49);a((deal('babypink',B.babypink,T.alien).v.cursedUntil||0)>g.elapsed);a(!((deal('babypink',B.babypink,T.red).v.cursedUntil||0)>g.elapsed));a(!((deal('babypink',A.babypink,T.alien).v.cursedUntil||0)>g.elapsed));
{h.random(()=>.99);const kill=s=>{g.money=0;const u=unit('lilac',true,60,s),v=unit(T.black,false,58,{...e.units[T.black]});v.hp=1;v.max=1;g.units=[u,v];e.damage(v,100,u);return g.money;};const p=kill(A.lilac),q=kill(B.lilac);console.log('돈',p,q);a(p>0&&Math.abs(q-2*p)<=1);}
{const castle=s=>{h.b.enemy.hp=1e7;const u=unit('white',true,h.b.enemy.frontX+3,s);g.units=[u];h.resolve(u,null);return 1e7-h.b.enemy.hp;};const p=castle(A.white),q=castle(B.white);a(p>0&&Math.abs(q/p-4)<.01,'성 '+p+' '+q);}
{const beh=en.find(k=>e.units[k].behemoth&&!e.units[k].barrier);const x=deal('navy',B.navy,beh).d,y=deal('navy',{...B.navy,behemothSlayer:false},beh).d;a(Math.abs(x/y-2.5)<.01);}
{const warp=(type,r,extra)=>{h.random(()=>r);g.warped=[];const q=deal('maroon',B.maroon,type,extra);return[g.warped.length,q.v];};const[n,v]=warp(T.red,.19);a.equal(n,1);a(v.warpEnd<58&&v.warpEnd>=h.b.enemy.frontX+1);a(!g.units.includes(v));
 for(let i=0;i<70;i++)h.up(1/60);a(g.units.includes(v),'돌아옴');a(v.x<58);a.equal(g.warped.length,0);
 a.equal(warp(T.red,.21)[0],0);a.equal(warp(T.black,.1)[0],0,'검은 적은 안 됨');a.equal(warp(T.red,.1,{boss:true})[0],0,'보스는 안 됨');}
make({savedStorage:{[h.key]:JSON.stringify({flame:{surgeHit:9,attack:3},white:{dodge:'x',castle:1}})},extraSetup:X});a.equal(globalThis.__t.t.flame.surgeHit,1);a.equal(globalThis.__t.t.flame.attack,3);a.equal(globalThis.__t.t.white.dodge,0);a.equal(globalThis.__t.t.white.castle,1);
console.log('통과');process.exit(0);
