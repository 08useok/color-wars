// 10.0 3진 3명: 2진 불변, 배율, 유지되는 수치, 새 대상·열파 무효·정지·실드 브레이커, 그림 20장, 저장.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),ids=['denim','mauve','navy'],files=['third-forms-100-atlases.js','third-forms-100.js','third-forms-101-atlases.js','third-forms-101.js','third-forms-102.js','allies-104-atlases.js','allies-104.js','allies-103-atlases.js','allies-103.js','third-forms-103.js'];
const X=`globalThis.__t={u:unitStats,b:codexTraitBadges,a:NEW_ATLASES,n:unitDisplayName,cost:costText,ready:trueFormAssetReady,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,lists:()=>trueForms,lands:statusLands,resolve:resolveAttack,surge:launchSurge,upd:updateSurges};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X}),o=globalThis.__t;old.setProfile({level:30});
const was=Object.fromEntries(Object.keys(old.units).filter(id=>{try{return o.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o.u(id))]));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});for(const id in was)assert.equal(JSON.stringify(h.u(id)),was[id],'3진 전 그대로 '+id);
const two=Object.fromEntries(ids.map(id=>[id,h.u(id)]));e.setProfile({level:30,trueForms:ids});const s=Object.fromEntries(ids.map(id=>[id,h.u(id)])),mult={denim:1.2,mauve:1.2,navy:1.3};
for(const id of ids){const a=two[id],b=s[id];assert(b.trueForm&&!a.trueForm&&h.ready(id));assert(Math.abs(b.hp-a.hp*mult[id])<=1&&Math.abs(b.atk-a.atk*mult[id])<=1);
 for(const k of ['range','interval','cost','cooldown','speed','windup','blindSpot','attackDuration','knockbacks','area','freezeDuration'])assert.equal(b[k],a[k],id+k);
 console.log(h.n(id,true,true),a.hp,'→',b.hp,a.atk,'→',b.atk,'|',h.b(b).join(' / '),'|',h.cost(id));}
assert.deepEqual([[...s.denim.strongVs],[...s.mauve.statusVs],[...s.navy.massiveVs]],[['black','aku'],['floating','aku'],['alien','aku']]);assert.equal(s.mauve.freezeChance,1);assert.equal(s.navy.shieldBreak,.5);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(.99);
const unit=(type,ally,x,st,more={})=>({type,ally,x,stats:{...st,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el(),...more});
const deal=(id,st,foe,give)=>{const {shield,...fs2}=e.units[foe],v=unit(foe,false,40,fs2),u=unit(id,true,45,st);g.units=[v,u];give?e.damage(v,1000,u):e.damage(u,1000,v);return 1e9-(give?v:u).hp;};
const r={'데님 피해':deal('denim',s.denim,'akkuma',true)/deal('denim',two.denim,'akkuma',true),'데님 받는 피해':deal('denim',s.denim,'akkuma',false)/deal('denim',two.denim,'akkuma',false),'네이비 피해':deal('navy',s.navy,'akkuma',true)/deal('navy',two.navy,'akkuma',true)};console.log('악마 상대 2진 대비 배율',r);
assert(r['데님 피해']>1.4&&r['데님 받는 피해']<=.55&&r['네이비 피해']>=3);for(const id of ids)for(const w of [true,false])assert.equal(deal(id,s[id],'nimoy',w),deal(id,two[id],'nimoy',w));
for(const f of ['akkuma','mamon'])assert(h.lands({stats:s.mauve},{type:f})&&!h.lands({stats:two.mauve},{type:f}));
{const go=foe=>{const v=unit(foe,false,40,e.units[foe]),u=unit('mauve',true,55,s.mauve);g.units=[v,u];h.random(.999);h.resolve(u,v);return (v.freezeUntil||g.elapsed)-g.elapsed;};for(const f of ['cerberose','hellgorilla'])assert(Math.abs(go(f)-2)<1e-9,'정지 100% '+f);assert.equal(go('akkuma'),0,'실드가 있으면 막힘');}
const brk=x=>{const v=unit('mamon',false,45,e.units.mamon);g.units=[v];const u=unit('navy',true,50,s.navy);g.units.push(u);h.random(x);const b=v.hp;e.damage(v,1000,u);return [v.shieldHp===0,v.hp<b];};assert.deepEqual(brk(.49),[true,true]);assert.deepEqual(brk(.51),[false,false]);
{const go=st=>{const v=unit('mamon',false,40,{...e.units.mamon,surge:{start:0,end:20,dur:.6,tick:.6,mult:1}}),u=unit('denim',true,50,st);g.units=[v,u];g.surges=[];h.surge(v,v.stats);h.upd(.1);const l=1e9-u.hp;g.surges=[];return l;};assert(go(two.denim)>0);assert.equal(go(s.denim),0,'열파 무효');}
for(const id of ids){const a=h.a[id].true,f=a.sheet.split('?')[0];assert(fs.existsSync(f)&&fs.statSync(f).size<9e5,f);assert.deepEqual(['walk','idle','attack','hurt'].map(k=>a[k].length),[6,4,8,2]);for(const k of ['walk','idle','attack','hurt'])for(const [x,y,w,hh]of a[k])assert(x+w<=a.sheetSize[0]&&y+hh<=a.sheetSize[1]);}
make({savedStorage:{'red-battle-trueform-v1':JSON.stringify(ids),'red-battle-cleared-v1':JSON.stringify(Array.from({length:e.stageList.length},(_,i)=>i))},extraSetup:X});for(const id of ids)assert(globalThis.__t.lists().includes(id),'저장 유지');
console.log('통과');process.exit(0);
