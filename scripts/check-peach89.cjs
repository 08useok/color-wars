const assert=require('assert/strict'),make=require('./full-harness.cjs');
const legacy=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='peach-third89.js'&&!f.includes('peach-3-motion'))}),old=[legacy.unitStats('peach',30,1),legacy.unitStats('peach',30,2)];
const e=make({extraSetup:`globalThis.__peach89={forms:trueForms,fruit:catfruit,can:canTrueForm,evolve:evolveTrueForm,el:()=>document.createElement('div'),random:n=>{Math.random=()=>n;},animate:animateAtlas,atlas:NEW_ATLASES};`}),h=globalThis.__peach89;
for(const form of [1,2])assert.deepEqual(e.unitStats('peach',30,form),old[form-1],'old form '+form);
e.setProfile({level:30,trueForms:['peach']});const s=e.unitStats('peach',30,2),b=old[1];
assert(s.trueForm);assert.equal(s.hp,b.hp*2);assert(Math.abs(s.atk-b.atk*1.5)<=1);assert.equal(s.cooldown,Math.max(2,b.cooldown*.5));
for(const key of ['cost','range','interval','speed','knockbacks','area'])assert.equal(s[key],b[key],key);
assert.deepEqual(s.resistVs,b.resistVs);assert(s.waveImmune&&s.immune.slow);assert(!s.waveBlock,'not a wave stopper');
const game=e.getGame();game.elapsed=10;game.ended=false;
function ally(){return{type:'peach',ally:true,stats:s,x:50,hp:s.hp,max:s.hp,kb:0,kbTime:0,hurtTime:0,el:h.el()};}
let v=ally(),enemy={type:'dog',ally:false,stats:{...e.units.dog,slowChance:1,slowDuration:10},x:49,hp:1e8,max:1e8,el:h.el()};h.random(0);game.units=[v,enemy];
game.inWave=true;e.damage(v,100,enemy);assert.equal(v.hp,s.hp,'immune to actual wave damage');game.inWave=false;e.damage(v,100,enemy);assert(v.hp<s.hp,'direct attack still deals damage');assert(!v.slowUntil||v.slowUntil<=10,'immune to actual slow');
const a=h.atlas.peach.true;assert.equal(a.walk.length,6);assert.equal(a.idle.length,4);assert.equal(a.attack.length,8);assert.equal(a.hurt.length,2);assert.notEqual(a.sheet,h.atlas.peach.evolved.sheet);
const sprite={style:{}},u={type:'peach',ally:true,stats:s,x:50,animTime:0,attackTime:0,hurtTime:0,el:{dataset:{},querySelector:()=>sprite}};
for(const p of [0,.1,.3,.5,.8,.99]){u.attackTime=s.attackDuration*(1-p);assert.doesNotThrow(()=>h.animate(u));}
h.forms.length=0;for(const color of Object.keys(h.fruit.fruit)){h.fruit.fruit[color]=99;h.fruit.seed[color]=99;}e.training.xp=1e8;assert(h.can('peach'));assert(h.evolve('peach'));assert(!h.can('peach'));
console.log('PASS: unchanged old forms, approved HP/ATK/production, actual wave/slow immunity, direct damage retained, dedicated 20-frame animation, paid evolution');
console.log(JSON.stringify({hp:s.hp,atk:s.atk,range:Math.round(s.range/.034),cooldown:s.cooldown,interval:s.interval,cost:s.cost}));
