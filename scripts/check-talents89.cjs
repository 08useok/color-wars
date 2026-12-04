const assert=require('assert/strict'),make=require('./full-harness.cjs');
const key='red-battle-talents81-v2';
function load(saved={}){const e=make({savedStorage:{[key]:JSON.stringify(saved)},extraSetup:`globalThis.__tal89={spec:TALENT81_SPEC,t:talent81,buy:buyTalent81,unlocked:talent89Unlocked,read:()=>localStorage.getItem(TALENT81_KEY),random:n=>{Math.random=()=>n;},el:()=>document.createElement('div')};`});return{e,h:globalThis.__tal89};}
let {e,h}=load({aqua:{attack:2},indigo:{curse:3},cream:{health:4},hotpink:{speed:5},legacyHealth:1,slate:{curse:99,freeze:-1,critical:1,slow:'1'}});
assert.equal(h.t.aqua.attack,2);assert.equal(h.t.indigo.curse,3);assert.equal(h.t.cream.health,4);assert.equal(h.t.hotpink.speed,5);assert.equal(h.t.legacyHealth,1);
assert.equal(h.t.slate.curse,10);assert.equal(h.t.slate.freeze,0);assert.equal(h.t.slate.critical,1);assert.equal(h.t.slate.slow,0);
const old=[e.unitStats('slate',30,1),e.unitStats('slate',30,2)];assert(!h.unlocked());e.training.xp=1e8;assert(!h.buy('slate','slow'),'third form ownership required');
e.setProfile({level:30,trueForms:['slate']});for(const k of Object.keys(h.t.slate))h.t.slate[k]=0;
const baseline=e.unitStats('slate',30,2),other=structuredClone(h.t.aqua);e.training.xp=99999;assert(!h.buy('slate','slow'),'insufficient XP');e.training.xp=3000000;
assert(!h.buy('slate','not-a-skill'));let purchases=0;
for(const [skill,[max]]of Object.entries(h.spec.slate)){for(let i=0;i<max;i++){assert(h.buy('slate',skill),skill+' level '+(i+1));purchases++;}assert(!h.buy('slate',skill),'cannot exceed cap');}
assert.equal(purchases,23);assert.equal(e.training.xp,700000);assert.deepEqual(h.t.aqua,other);
const s=e.unitStats('slate',30,2);for(const k of ['hp','atk','range','cooldown','interval','speed','cost','blowChance'])assert.equal(s[k],baseline[k],k+' unchanged');
assert.deepEqual(s.blowVs,['zombie']);assert(!s.zombieKiller);assert(s.immune.slow);assert.equal(s.critChance,.25);assert.equal(s.atkDownChance,.5);assert.equal(s.atkDownPct,.5);assert.equal(s.atkDownDuration,3);assert.deepEqual(s.statusVs,['zombie']);assert(Math.abs(s.curseDurationResist-.7)<1e-9);assert(Math.abs(s.freezeDurationResist-.7)<1e-9);assert(!s.immune.curse&&!s.immune.freeze);
for(const form of [1,2]){e.setProfile({level:30,trueForms:['slate'],forms:{slate:form}});assert.deepEqual(e.unitStats('slate',30,form),old[form-1],'talents must not change form '+form);}
e.setProfile({level:30,trueForms:['slate']});
const game=e.getGame();game.elapsed=10;game.ended=false;
function unit(type,ally,stats,x=50){return{type,ally,stats,x,hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,el:h.el()};}
const zombie=Object.keys(e.units).find(id=>(e.units[id].traits||[e.units[id].trait]).includes('zombie'));
const source=unit('slate',true,s),z=unit(zombie,false,{...e.units[zombie],knockbacks:1},49),dog=unit('dog',false,{...e.units.dog,knockbacks:1},49);
h.random(0);game.units=[source,z];e.damage(z,1,source);assert(z.atkDownUntil>10,'weaken zombie');assert.equal(z.atkDownMult,.5);game.units=[source,dog];e.damage(dog,1,source);assert(!dog.atkDownUntil,'do not weaken other traits');
const victim=unit('slate',true,s),enemy=unit('dog',false,{...e.units.dog,slowChance:1,slowDuration:10,freezeChance:1,freezeDuration:10,curseChance:1,curseDuration:10},49);game.units=[victim,enemy];e.damage(victim,1,enemy);assert(!victim.slowUntil||victim.slowUntil<=10);assert(Math.abs(victim.freezeUntil-13)<1e-8,'freeze retains 30% duration');assert(Math.abs(victim.cursedUntil-13)<1e-8,'curse retains 30% duration');
const metal=Object.keys(e.units).find(id=>(e.units[id].traits||[e.units[id].trait]).includes('metal'));
let target=unit(metal,false,{...e.units[metal],knockbacks:1},49);game.units=[source,target];h.random(.99);e.damage(target,s.atk,source);assert.equal(1e8-target.hp,1,'normal hit against metal');target=unit(metal,false,{...e.units[metal],knockbacks:1},49);game.units=[source,target];h.random(0);e.damage(target,s.atk,source);assert.equal(1e8-target.hp,s.atk*2,'critical against metal');
const saved=JSON.parse(h.read());({e,h}=load(saved));assert.equal(h.t.slate.freeze,10);assert.equal(h.t.slate.curse,10);assert.equal(h.t.slate.critical,1);assert.equal(h.t.aqua.attack,2);assert.equal(h.t.cream.health,4);
console.log('PASS: legacy saves, clamped levels, 23 purchases/caps/XP, 3rd-form-only effects, actual zombie weaken/slow immunity/70% curse+freeze resistance, metal critical and reload');
