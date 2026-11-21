const assert=require('assert/strict'),fs=require('fs'),make=require('./full-harness.cjs');
const ids=['marchyellow','slate','sea','sky'],legacy=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='third-forms-88.js'&&!f.includes('third-form-88-motion'))}),old=Object.fromEntries(ids.map(id=>[id,[legacy.unitStats(id,30,1),legacy.unitStats(id,30,2)]]));
const e=make({extraSetup:`globalThis.__third88={animate:animateAtlas,atlases:NEW_ATLASES,trueForms,canTrueForm,hasTrueForm,trueFormAssetReady,setForm,catfruit,evolveTrueForm,makeEl:()=>document.createElement('div'),forceRandom:()=>{Math.random=()=>0;}};`}),h=globalThis.__third88;
for(const id of ids)for(const f of [1,2])assert.deepEqual(e.unitStats(id,30,f),old[id][f-1],id+' old form changed');
e.setProfile({level:30,trueForms:ids});const stats=Object.fromEntries(ids.map(id=>[id,e.unitStats(id,30,2)]));
for(const id of ids){const s=stats[id];assert(s.trueForm,id);assert.equal(s.hp,Math.round(old[id][1].hp*2));assert.equal(s.atk,Math.round(old[id][1].atk*2));assert.equal(s.range,old[id][1].range,'range unchanged');assert.equal(s.cost,old[id][1].cost,'price unchanged');assert.equal(s.interval,old[id][1].interval,'attack interval unchanged');assert(h.trueFormAssetReady(id));assert(s.cooldown>=2);}
assert(stats.marchyellow.area&&stats.marchyellow.immune.slow);assert.equal(stats.marchyellow.atkDownChance,.5);assert.equal(stats.marchyellow.atkDownDuration,3);assert.deepEqual(stats.marchyellow.statusVs,['angel']);
assert(stats.slate.area);assert.equal(stats.slate.blowChance,1);assert.deepEqual(stats.slate.blowVs,['zombie']);assert.equal(stats.slate.cooldown,Math.max(2,Math.round((old.slate[1].cooldown-2.2)*100)/100));assert(!stats.slate.zombieKiller);
assert.equal(stats.sea.slowChance,.6);assert.equal(stats.sea.slowDuration,4);assert(stats.sea.immune.warp);assert.deepEqual(stats.sea.resistVs,['alien','floating']);
assert(stats.sky.area);assert.equal(stats.sky.freezeChance,.75);assert.equal(stats.sky.freezeDuration,3);assert.equal(stats.sky.blindSpot,old.sky[1].blindSpot);
for(const id of ['marchyellow','slate']){const sprite={style:{}},u={type:id,ally:true,stats:stats[id],x:50,animTime:.8,attackTime:0,hurtTime:0,el:{querySelector:()=>sprite,dataset:{}}};h.animate(u);h.animate(u);const f=h.atlases[id].true.idle[2];assert.equal(sprite.style.backgroundPosition,'-'+f[0]+'px -'+f[1]+'px',id+' third-form idle timing');}
const game=e.getGame();game.elapsed=10;game.ended=false;h.forceRandom();
function effect(id,enemy){const s=stats[id],u={type:id,ally:true,stats:s,x:50,hp:s.hp,max:s.hp,el:h.makeEl()},v={type:enemy,ally:false,stats:{...e.units[enemy],knockbacks:1},x:45,hp:1e6,max:1e6,kb:0,kbTime:0,hurtTime:0,el:h.makeEl()};game.units=[u,v];e.damage(v,100,u);return v;}
assert(effect('marchyellow','heavenlyhippoe').atkDownUntil>10);assert(!effect('marchyellow','dog').atkDownUntil);assert(effect('sky','darkdog').freezeUntil>10);assert(!effect('sky','dog').freezeUntil);assert(effect('sea','shibalien').slowUntil>10);
for(const id of ids){h.setForm(id,1);assert(!e.unitStats(id).trueForm);h.setForm(id,2);assert(!e.unitStats(id).trueForm);h.setForm(id,3);assert(e.unitStats(id).trueForm);}
h.trueForms.length=0;for(const col of Object.keys(h.catfruit.fruit)){h.catfruit.fruit[col]=99;h.catfruit.seed[col]=99;}h.catfruit.epic=99;e.training.xp=1e8;
for(const id of ids){assert(h.canTrueForm(id),id+' evolvable');assert(h.evolveTrueForm(id));assert(h.trueForms.includes(id));assert(!h.canTrueForm(id),'no repeat purchase');}
for(const id of ids)assert(fs.existsSync('assets/third-form-88-motion/'+id+'-v1.png'));
console.log('PASS: unchanged old forms, 2x HP/ATK, fixed range, approved effects/target filters, production floor, blind spot, form switching and four evolution purchases');
console.log(JSON.stringify(ids.map(id=>({id,hp:stats[id].hp,atk:stats[id].atk,range:Math.round(stats[id].range/.034),cooldown:stats[id].cooldown})),null,2));
