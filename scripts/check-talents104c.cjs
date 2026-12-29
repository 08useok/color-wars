// 10.4 레어 본능 3차 7명: 5개씩(콘 4개), 0단계·다른 캐릭터 불변, 구매·저장, 전투에서 내성·무효·살아남는다·열파·공격 무효·폭파·워프·특효.
const a=require('assert/strict'),make=require('./full-harness.cjs'),ids=['maple','lava','fusioncream','dandelion','magenta','clover','korn'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:f=>Math.random=f,names:UNIT_NAMES,badges:codexTraitBadges,resolve:resolveAttack,surge:launchSurge,surges:updateSurges,up:update,b:data.bases,colossus:isColossus};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-104c.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,readvents:true,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ids){a(!o.S[id]);a.equal(Object.keys(h.S[id]).length,id==='korn'?4:5,id);delete rest[id];}a.equal(JSON.stringify(rest),spec);}
e.setProfile({level:30});h.xp(1e8);for(const id of ids)for(const k in h.S[id])a(!h.buy(id,k));
e.setProfile({level:30,readvents:true,trueForms:ids});for(const id in base)a.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};for(const id of ids){A[id]=h.u(id);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)a(h.buy(id,k),id+k);a.equal(h.getXp(),1e8-max*1e5);a(!h.buy(id,k));a.equal(JSON.parse(h.read())[id][k],max);}B[id]=h.u(id);a.equal(B[id].hp,Math.round(A[id].hp*1.2));a.equal(B[id].atk,A[id].atk);console.log(h.names[id],A[id].hp,A[id].atk,'→',B[id].hp,B[id].atk,'|',h.badges(B[id]).join(' / '));}
a.equal(B.lava.speed,5);a(ids.every(id=>!B[id].waveBlock));
for(const id in base)if(!ids.includes(id))a.equal(JSON.stringify(h.u(id)),base[id]);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp,near=(p,q)=>a(Math.abs(p-q)<1e-6,p+' '+q);
const en=Object.keys(e.units).filter(k=>!e.roster.includes(k)),plain=k=>{const u=e.units[k];return !u.traits&&!u.shield&&!u.barrier&&!u.immune&&!u.dodge&&!u.behemoth;},find=t=>en.find(k=>e.units[k].trait===t&&plain(k)),T={red:find('red'),black:find('black'),aku:find('aku')};
const curser=en.find(k=>e.units[k].curseChance),freezer=en.find(k=>e.units[k].freezeChance&&!e.units[k].curseChance);
h.random(()=>0);const stat=(id,s,type,key)=>{const v=unit(type,false,50,e.units[type]),u=unit(id,true,52,{...s,dodge:undefined});g.units=[v,u];h.resolve(v,u);return(u[key]||0)-g.elapsed;};
for(const id of ids){if(h.S[id].curseResist)near(stat(id,B[id],curser,'cursedUntil')/stat(id,A[id],curser,'cursedUntil'),.5);if(h.S[id].freezeResist)near(stat(id,B[id],freezer,'freezeUntil')/stat(id,A[id],freezer,'freezeUntil'),.5);}
const hit=(id,s,type,flag)=>{h.random(()=>.99);const v=unit(type,false,50,e.units[type]),u=unit(id,true,55,{...s,dodge:undefined});g.units=[v,u];if(flag)g[flag]=true;e.damage(u,1000,v);if(flag)g[flag]=false;return lost(u);};
near(hit('maple',B.maple,T.red,'inSurge')/hit('maple',A.maple,T.red,'inSurge'),.5);near(hit('magenta',B.magenta,T.red,'inSurge')/hit('magenta',A.magenta,T.red,'inSurge'),.5);
for(const id of ['lava','dandelion']){a(hit(id,A[id],T.red,'inSurge')>0);a.equal(hit(id,B[id],T.red,'inSurge'),0);}
near(hit('fusioncream',B.fusioncream,T.red,'inWave')/hit('fusioncream',A.fusioncream,T.red,'inWave'),.5);near(hit('fusioncream',B.fusioncream,T.red),hit('fusioncream',A.fusioncream,T.red));
{const r=hit('maple',B.maple,T.aku)/hit('maple',A.maple,T.aku);a(r>0&&r<=.25+1e-9,'악마 맷집 '+r);near(hit('maple',B.maple,T.red),hit('maple',A.maple,T.red));}
// 살아남는다: 50%, 한 번
{const die=(s,r)=>{h.random(()=>r);const v=unit(T.red,false,50,e.units[T.red]),u=unit('maple',true,55,s);u.hp=10;g.units=[v,u];e.damage(u,1000,v);const one=u.hp>0;u.kbTime=0;if(one)e.damage(u,1000,v);return[one,u.hp>0];};a.deepEqual(die(B.maple,.49),[true,false]);a.deepEqual(die(B.maple,.51),[false,false]);a.deepEqual(die(A.maple,.49),[false,false]);}
// 공격 무효
const take=(id,r,sec)=>{g.elapsed=1;h.random(()=>r);const v=unit(T.red,false,50,e.units[T.red]),u=unit(id,true,55,B[id]);g.units=[v,u];e.damage(u,1000,v);const p=lost(u);h.random(()=>.99);g.elapsed=1+sec-.05;e.damage(u,1000,v);const q=lost(u);g.elapsed=1+sec+.05;e.damage(u,1000,v);return[p>0,q>p,lost(u)>q];};
a.deepEqual(take('magenta',.14,2),[false,false,true]);a.equal(take('magenta',.16,2)[0],true);a.deepEqual(take('clover',.06,7),[false,false,true]);a.equal(take('clover',.08,7)[0],true);g.elapsed=1;
// 열파
const surges=(id,s,r)=>{h.random(()=>r);g.surges=[];const u=unit(id,true,60,s),v=unit(T.red,false,55,e.units[T.red]);g.units=[u,v];h.resolve(u,v);const n=g.surges.filter(q=>q.ally).length;g.surges=[];return n;};a.deepEqual([surges('lava',B.lava,.09),surges('lava',B.lava,.11),surges('lava',A.lava,.09)],[1,0,0]);
// 폭파: 콘은 사각지대 안의 적에게서 터지지 않는다
const blast=xs=>{h.random(()=>.99);g.blasts101=[];const u=unit('korn',true,70,B.korn),vs=xs.map(x=>unit(T.red,false,x,e.units[T.red]));g.units=[u,...vs];h.resolve(u,vs[0]);return g.blasts101.map(q=>q.centre);};
a.deepEqual(blast([55]),[55]);a.deepEqual(blast([66,52]),[52]);a.deepEqual(blast([66]),[]);g.blasts101=[];
{const u=unit('flame',true,60,{...h.u('flame'),explosion:true}),v=unit(T.red,false,58,e.units[T.red]);g.units=[u,v];h.resolve(u,v);a.deepEqual(g.blasts101.map(q=>q.centre),[58],'플레임 폭파는 그대로');g.blasts101=[];}
// 워프·특효·돈·워프 무효
{const warp=(type,r,extra)=>{h.random(()=>r);g.warped=[];const u=unit('dandelion',true,60,B.dandelion),v=Object.assign(unit(type,false,55,e.units[type]),extra);g.units=[u,v];h.resolve(u,v);return g.warped.length;};a.equal(warp(T.black,.09),1);a.equal(warp(T.black,.11),0);a.equal(warp(T.red,.05),0);a.equal(warp(T.black,.05,{boss:true}),0);g.warped=[];}
{const c=en.find(k=>h.colossus(unit(k,false,58,e.units[k]))&&!e.units[k].barrier),deal=s=>{h.random(()=>.99);const u=unit('fusioncream',true,60,s),v=unit(c,false,58,e.units[c]);g.units=[u,v];e.damage(v,1000,u);return lost(v);};a(c);near(deal(B.fusioncream)/deal({...B.fusioncream,colossusSlayer:false}),1.6);}
{h.random(()=>.99);const kill=s=>{g.money=0;const u=unit('clover',true,60,s),v=unit(T.red,false,58,e.units[T.red]);v.hp=v.max=1;g.units=[u,v];e.damage(v,100,u);return g.money;};const p=kill(A.clover),q=kill(B.clover);a(p>0&&Math.abs(q-2*p)<=1);}
{const w=en.find(k=>e.units[k].warpChance&&!(e.units[k].warpDistance<0)),go=s=>{h.random(()=>0);g.warped=[];const u=unit('fusioncream',true,55,s),v=unit(w,false,50,e.units[w]);g.units=[v,u];e.damage(u,10,v);const n=g.warped.length;g.warped=[];return n;};a(w);a.equal(go(A.fusioncream),1);a.equal(go(B.fusioncream),0);}
a.equal(B.magenta.barrierBreak,.2);
make({savedStorage:{[h.key]:JSON.stringify({maple:{survive:9,health:4},clover:{dodge:'x',money:1}})},extraSetup:X});const t=globalThis.__t.t;a.deepEqual([t.maple.survive,t.maple.health,t.clover.dodge,t.clover.money],[1,4,0,1]);
console.log('통과');process.exit(0);
