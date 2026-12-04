const assert=require('assert/strict'),make=require('./full-harness.cjs'),ids=['obsidian','topaz','lapis'];
const legacy=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='legend-ex-third89.js'&&!f.includes('legend-ex89-motion'))}),old=Object.fromEntries(ids.map(id=>[id,[legacy.unitStats(id,30,1),legacy.unitStats(id,30,2)]]));
const e=make({extraSetup:`globalThis.__legend89={forms:trueForms,fruit:catfruit,can:canTrueForm,evolve:evolveTrueForm,atlas:NEW_ATLASES,resolve:resolveAttack,el:()=>document.createElement('div'),random:n=>{Math.random=()=>n;}};`}),h=globalThis.__legend89;
for(const id of ids)for(const f of [1,2])assert.deepEqual(e.unitStats(id,30,f),old[id][f-1],id+' old form');
e.setProfile({level:30,trueForms:ids});const stats=Object.fromEntries(ids.map(id=>[id,e.unitStats(id,30,2)]));
for(const id of ids){const s=stats[id],b=old[id][1];assert(s.trueForm,id);assert(Math.abs(s.hp-b.hp*1.5)<=1,id+' HP');assert(Math.abs(s.atk-b.atk*1.5)<=1,id+' attack');for(const k of ['range','cost','cooldown','speed'])assert.equal(s[k],b[k],id+' '+k);const a=h.atlas[id].true;assert.equal(a.walk.length,6);assert.equal(a.idle.length,4);assert.equal(a.attack.length,8);assert.equal(a.hurt.length,2);assert.notEqual(a.sheet,h.atlas[id].evolved.sheet);}
assert.equal(stats.obsidian.blowChance,.5);assert.equal(stats.obsidian.interval,1.1);assert.deepEqual(stats.obsidian.blowNot,old.obsidian[1].blowNot);
assert(stats.topaz.area);assert(!stats.topaz.blindSpot);assert.equal(stats.topaz.zoneMin,0);assert.equal(stats.topaz.interval,2.4);assert.equal(stats.topaz.killGold,old.topaz[1].killGold);
assert.equal(stats.lapis.multiHit,5);assert.equal(stats.lapis.critChance,.6);assert.equal(stats.lapis.hits.length,5);assert.equal(stats.lapis.hits.reduce((n,x)=>n+x.share,0),5);assert.equal(stats.lapis.interval,old.lapis[1].interval);
const game=e.getGame();game.elapsed=10;game.ended=false;h.random(.99);
function foe(x){return{type:'dog',ally:false,stats:{...e.units.dog,knockbacks:1},x,hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,el:h.el()};}
let s=stats.topaz,u={type:'topaz',ally:true,stats:s,x:50,hp:s.hp,max:s.hp,el:h.el()},v=foe(49.9),w=foe(49.8);game.units=[u,v,w];h.resolve(u,v);assert(v.hp<1e8&&w.hp<1e8,'Topaz hits nearby enemies as area');
s=stats.lapis;u={type:'lapis',ally:true,stats:s,x:50,hp:s.hp,max:s.hp,el:h.el()};v=foe(49);game.units=[u,v];e.damage(v,s.atk,u);const one=1e8-v.hp;v=foe(49);game.units=[u,v];for(const hit of s.hits){u.currentHit=hit;h.resolve(u,v,1);}assert(Math.abs(1e8-v.hp-one*5)<=5,'five hits must apply 5x not 25x attack');assert.equal(s.multiHit,5);
h.random(0);v=foe(49);game.units=[u,v];e.damage(v,s.atk,u);assert(Math.abs(1e8-v.hp-one*2)<=2,'critical damage');
h.forms.length=0;for(const color of Object.keys(h.fruit.fruit)){h.fruit.fruit[color]=99;h.fruit.seed[color]=99;}h.fruit.epic=99;e.training.xp=1e8;
for(const id of ids){assert(h.can(id),id+' evolution available');assert(h.evolve(id));assert(!h.can(id),'no duplicate evolution');}
console.log('PASS: old forms preserved, 1.5x HP/ATK, approved abilities, Topaz close area hits, five-hit/critical damage, distinct motion atlases, three paid evolutions');
console.log(JSON.stringify(stats,null,2));
