// 10.4 레어 본능 1차 7명: 5개씩, 0단계·다른 캐릭터 불변, 구매·상한·저장, 수치, 실제 전투의 정지·느리게·저주·파동·열파·피해.
const a=require('assert/strict'),make=require('./full-harness.cjs'),ids=['smoke','midnight','cooper','moss','tan','mintcyan','scarlet'];
const X=`globalThis.__t={u:unitStats,S:TALENT81_SPEC,t:talent81,key:TALENT81_KEY,buy:(id,k)=>buyTalent81(id,k),xp:v=>training.xp=v,getXp:()=>training.xp,read:()=>localStorage.getItem(TALENT81_KEY),el:()=>document.createElement('div'),random:f=>Math.random=f,names:UNIT_NAMES,resolve:resolveAttack,surge:launchSurge,surges:updateSurges};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='talents-104.js'&&f!=='talents-104b.js'&&f!=='talents-104c.js'),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30,readvents:true,trueForms:ids});
const base=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))])),spec=JSON.stringify(o.S);
const e=make({extraSetup:X}),h=globalThis.__t;
{const rest={...h.S};for(const id of ['flame','lilac','silver','maroon','navy','babypink','white','maple','lava','fusioncream','dandelion','magenta','clover','korn'])delete rest[id];for(const id of ids){a(!o.S[id],'새 본능');a.equal(Object.keys(h.S[id]).length,5,id);delete rest[id];}a.equal(JSON.stringify(rest),spec,'기존 본능 그대로');}
e.setProfile({level:30});h.xp(1e8);for(const id of ids)for(const k in h.S[id])a(!h.buy(id,k),'3진 전 구매 불가');
e.setProfile({level:30,readvents:true,trueForms:ids});for(const id in base)a.equal(JSON.stringify(h.u(id)),base[id],'0단계 '+id);
const A={},B={};for(const id of ids){A[id]=h.u(id);a(A[id].trueForm,id);for(const[k,[max]]of Object.entries(h.S[id])){h.xp(1e8);for(let i=0;i<max;i++)a(h.buy(id,k),id+k);a.equal(h.getXp(),1e8-max*1e5);a(!h.buy(id,k));a.equal(JSON.parse(h.read())[id][k],max);}B[id]=h.u(id);
 a.equal(B[id].hp,Math.round(A[id].hp*1.2));a.equal(B[id].atk,Math.round(A[id].atk*(h.S[id].attack?1.2:1)));console.log(h.names[id],A[id].hp,A[id].atk,'→',B[id].hp,B[id].atk,B[id].freezeChance??'',(B[id].statusVs||[]).join());}
a.deepEqual([B.smoke,B.midnight,B.cooper].map(s=>s.freezeChance),[1,.9,.8]);a.deepEqual(B.scarlet.strongVs,['red','aku']);
for(const id in base)if(!ids.includes(id))a.equal(JSON.stringify(h.u(id)),base[id],'다른 캐릭터 '+id);
old.setProfile({level:30});e.setProfile({level:30,readvents:true});for(const id of ids)a.equal(JSON.stringify(h.u(id)),JSON.stringify(o.u(id)),'2진 그대로 '+id);e.setProfile({level:30,readvents:true,trueForms:ids});
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp;
const en=Object.keys(e.units).filter(k=>!e.roster.includes(k)),find=t=>en.find(k=>{const u=e.units[k];return u.trait===t&&!u.traits&&!u.shield&&!u.barrier&&!u.immune&&!u.dodge;});
const T={aku:find('aku'),ancient:find('ancient'),red:find('red'),black:find('black')};console.log('대상',JSON.stringify(T));a(T.aku&&T.ancient&&T.red&&T.black);
h.random(()=>0);const hit=(id,s,type)=>{const u=unit(id,true,55,s),v=unit(type,false,54,e.units[type]);v.shieldHp=0;g.units=[u,v];h.resolve(u,v);return {v,f:(v.frozenUntil||v.freezeUntil||0)>g.elapsed,s:(v.slowUntil||v.slowedUntil||0)>g.elapsed,c:(v.cursedUntil||0)>g.elapsed,d:lost(v)};};
for(const [id,t,k]of [['smoke','aku','f'],['midnight','aku','f'],['cooper','ancient','f'],['moss','aku','s'],['tan','ancient','s'],['scarlet','aku','s']]){a.equal(hit(id,A[id],T[t])[k],false,id+' 본능 전');a.equal(hit(id,B[id],T[t])[k],true,id+' 본능 후');a.equal(hit(id,B[id],T.black)[k],false,id+' 다른 속성');}
a(hit('moss',B.moss,T.aku).c,'모스 악마 저주');a(hit('scarlet',B.scarlet,T.aku).d>hit('scarlet',B.scarlet,T.black).d*1.3,'스칼렛 악마에게 강함');
const curser=en.find(k=>e.units[k].curseChance);for(const id of ids){const c=s=>{const v=unit(curser,false,50,e.units[curser]),u=unit(id,true,52,s);g.units=[v,u];h.resolve(v,u);return(u.cursedUntil||0)>g.elapsed;};a.equal(c(A[id]),true);a.equal(c(B[id]),!h.S[id].curse,id+' 저주');
 const run=s=>{g.surges=[];const u=unit(id,true,60,s),v=unit('nimoy',false,50,{...e.units.nimoy,atk:10000});g.units=[u,v];h.surge(v,{...v.stats,surge:{start:5,end:15,dur:2,tick:2/3,mult:1}});for(let i=0;i<200;i++)h.surges(1/60);return lost(u);};a(run(A[id])>0);a.equal(run(B[id])===0,!!h.S[id].surge,id+' 열파');a.equal(!!B[id].waveImmune,!!h.S[id].wave,id+' 파동');}
{const w=en.find(k=>e.units[k].atkDownChance&&!e.units[k].curseChance),d=s=>{const v=unit(w,false,50,e.units[w]),u=unit('mintcyan',true,52,s);g.units=[v,u];h.resolve(v,u);return Object.entries(u).some(([k,x])=>/atkDown|weak/i.test(k)&&typeof x==='number'&&x>g.elapsed);};a.equal(d(A.mintcyan),true);a.equal(d(B.mintcyan),false);}
make({savedStorage:{[h.key]:JSON.stringify({smoke:{freeze:99,aku:1},tan:{health:'x',curse:1}})},extraSetup:X});a.deepEqual({...globalThis.__t.t.smoke},{aku:1,freeze:10,surge:0,curse:0,health:0});a.equal(globalThis.__t.t.tan.health,0);a.equal(globalThis.__t.t.tan.curse,1);
console.log('통과');process.exit(0);
