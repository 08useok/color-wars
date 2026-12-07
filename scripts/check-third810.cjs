const assert=require('assert/strict'),fs=require('fs'),make=require('./full-harness.cjs');
const ids=JSON.parse(fs.readFileSync('assets/third810-motion/prompts.json','utf8')).characters.map(d=>d.id);
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>!['third-forms-810.js','assets/third810-motion/atlas.js'].includes(f))});
const before=Object.fromEntries(ids.map(id=>[id,[old.unitStats(id,30,1),old.unitStats(id,30,2)]]));
const e=make({extraSetup:`globalThis.__third810={forms:trueForms,fruit:catfruit,can:canTrueForm,evolve:evolveTrueForm,open:trueFormOpen,ready:trueFormAssetReady,setForm,choice:ALLY_FORM_CHOICE,el:()=>document.createElement('div'),random:n=>{Math.random=()=>n;},animate:animateAtlas,atlas:NEW_ATLASES,resolve:resolveAttack,profile:profileMarkup,moon:CHAPTER1_LEN*3-1};`}),h=globalThis.__third810;
for(const id of ids)for(const form of [1,2])assert.deepEqual(e.unitStats(id,30,form),before[id][form-1],id+' old form '+form);
e.setProfile({level:30,trueForms:ids,readvents:true});const stats=Object.fromEntries(ids.map(id=>[id,e.unitStats(id,30,2)]));
for(const id of ids){const s=stats[id],b=before[id][1];assert(s.trueForm,id);assert.equal(s.hp,b.hp*2,id+' HP');assert.equal(s.atk,Math.round(b.atk*1.5),id+' ATK');for(const key of ['cost','speed','range','knockbacks'])assert.equal(s[key],b[key],id+' '+key);assert(s.cooldown>=2);assert(h.profile(id,true).includes(h.atlas[id].true.sheet));
 const a=h.atlas[id].true;for(const [mode,n]of Object.entries({walk:6,idle:4,attack:8,hurt:2}))assert.equal(a[mode].length,n,id+' '+mode);
 assert(fs.existsSync(a.sheet));assert.notEqual(a.sheet,h.atlas[id].evolved.sheet);
 const sprite={style:{}},u={type:id,ally:true,stats:s,x:50,animTime:0,attackTime:0,hurtTime:0,el:{dataset:{},querySelector:()=>sprite}};
 for(const mode of ['walk','idle','attack','hurt']){const positions=new Set();for(let i=0;i<60;i++){const p=i/60;u.hurtTime=mode==='hurt'?1.2*(1-p):0;u.attackTime=mode==='attack'?s.attackDuration*(1-p):0;u.animTime=i/30;if(mode==='walk')u.x-=.1;h.animate(u);positions.add(sprite.style.backgroundPosition);assert.equal(sprite.style.backgroundImage,'url('+a.sheet+')',id+' sheet '+mode);}assert(positions.size>1,id+' animated '+mode);}
}
assert.equal(stats.tan.slowChance,1);assert.equal(stats.tan.slowDuration,4);assert.equal(Math.round(stats.tan.zoneMax/.034),400);
assert(stats.olive.surgeImmune&&stats.olive.immune.slow);assert.equal(stats.olive.atkDownChance,1);
assert(stats.maple.area&&stats.maple.immune.weaken);assert(stats.flame.area);assert.deepEqual(stats.flame.massiveVs,['red']);
assert(stats.scarlet.area);assert.equal(stats.scarlet.slowChance,.5);assert.equal(stats.scarlet.slowDuration,2);
assert(stats.cooper.area);assert.equal(stats.cooper.freezeChance,.6);assert.equal(stats.cooper.freezeDuration,before.cooper[1].freezeDuration);
assert(stats.mintcyan.surviveOnce);assert.equal(stats.mintcyan.survive,1);assert.equal(stats.mintcyan.cooldown,3);
assert(stats.midnight.area);assert.equal(stats.midnight.freezeChance,.7);
assert.equal(stats.darklilac.atkDownChance,1);assert.equal(stats.darklilac.interval,1);assert.equal(stats.darklilac.critChance,1);
assert(stats.herbmint.area);assert.equal(stats.herbmint.slowChance,1);assert.equal(stats.herbmint.critChance,.1);
assert.equal(stats.kendonavy.critChance,.45);assert.equal(stats.kendonavy.interval,.9);
assert.equal(stats.alchemypurple.critChance,.2);assert.equal(stats.alchemypurple.interval,3.5);
assert.equal(stats.smoke.freezeChance,.75);assert.equal(stats.smoke.freezeDuration,3);
assert(stats.ash.knockbackImmune);assert.equal(stats.ash.cooldown,4);assert.deepEqual(stats.ash.resistVs,['zombie']);
const game=e.getGame();game.elapsed=10;game.ended=false;game.defeated=[];h.random(.1);
function unit(type,ally,s,x){return{type,ally,stats:{...s},x,hp:s.hp,max:s.hp,kb:0,kbTime:0,hurtTime:0,attackTime:0,el:h.el(),atkDownUntil:0,slowUntil:0,freezeUntil:0};}
function enemy(type,x){const s={...e.units[type],hp:1e9,knockbacks:1};return unit(type,false,s,x);}
// Actual range expansion hits a second angel behind the standing range.
let u=unit('tan',true,stats.tan,50),a=enemy('gabriel',40),b=enemy('gabriel',37),outside=enemy('gabriel',35);game.units=[u,a,b,outside];h.resolve(u,a);assert(a.slowUntil>10&&b.slowUntil>10);assert.equal(outside.hp,1e9);
// Actual surge damage is blocked, ordinary attacks still hurt, slow immunity holds.
u=unit('olive',true,stats.olive,50);let foe=enemy('dog',49);foe.stats.slowChance=1;foe.stats.slowDuration=10;game.units=[u,foe];const hp=u.hp;game.inSurge=true;e.damage(u,100,foe);assert.equal(u.hp,hp);game.inSurge=false;e.damage(u,100,foe);assert(u.hp<hp);assert(u.slowUntil<=10);
// Survive once must not make a 100%-survival unit immortal.
u=unit('mintcyan',true,stats.mintcyan,50);game.units=[u,foe];e.damage(u,1e9,foe);assert.equal(u.hp,1);u.kbTime=0;u.hurtTime=0;e.damage(u,1e9,foe);assert.equal(u.hp,0);
// Scarlet area slow reaches both red enemies, not a traitless one.
u=unit('scarlet',true,stats.scarlet,50);a=enemy('pigge',46);b=enemy('seal',45);outside=enemy('dog',46);game.units=[u,a,b,outside];h.resolve(u,a);assert(a.slowUntil>10&&b.slowUntil>10);assert.equal(outside.slowUntil,0);
// Ownership, moon gate, paid evolution and explicit form selection.
h.forms.length=0;for(const c of Object.keys(h.fruit.fruit)){h.fruit.fruit[c]=999;h.fruit.seed[c]=999;}h.fruit.epic=999;e.training.xp=1e8;
e.setCleared([]);for(const id of ids)assert(!h.can(id),id+' moon gate');e.setCleared([h.moon]);
for(const id of ids){assert(h.ready(id));assert(h.can(id),id+' evolve ready');const xp=e.training.xp;assert(h.evolve(id),id+' paid evolution');assert(e.training.xp<xp);assert(!h.can(id));assert(e.unitStats(id).trueForm);assert(h.setForm(id,1));assert(!e.unitStats(id).evolved);assert(h.setForm(id,2));assert(!e.unitStats(id).trueForm);assert(h.setForm(id,3));assert(e.unitStats(id).trueForm);}
const saved=make({savedStorage:{'red-battle-trueform-v1':JSON.stringify(ids)},extraSetup:'globalThis.__saved810=()=>[...trueForms];'});assert(ids.every(id=>globalThis.__saved810().includes(id)),'saved ownership');
const html=fs.readFileSync('red-battle-doge.html','utf8');assert(html.indexOf('third810-motion/atlas.js')<html.indexOf('third-forms-810.js'));assert(html.includes('third-forms-810.js'));
const result={characters:ids.length,poses:ids.length*20,checks:['unchanged first/second forms','HP and ATK','all approved bonuses','four animation states','profile sprite','actual expanded area and slow','actual surge immunity','one-time survival','paid moon-gated evolution','explicit 1/2/3 selection','saved ownership','HTML load order'],stats};fs.writeFileSync('work/third810/integration-check.json',JSON.stringify(result,null,2));console.log('PASS: 14 true forms, 280 poses, unchanged old forms, abilities, combat effects, evolution, save and active-form selection');
