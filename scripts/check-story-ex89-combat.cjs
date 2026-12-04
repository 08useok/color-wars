const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__storyCombat89={resolve:resolveAttack,recover:recoverStoryEx89,trueForms,forms:training.forms,makeEl:()=>document.createElement('div'),random:n=>{Math.random=()=>n;},data};`}),h=globalThis.__storyCombat89,game=e.getGame();
e.setProfile({level:30,trueForms:['onyx','selenite']});
game.elapsed=10;game.ended=false;h.random(.99);
function foe(type){return {type,ally:false,stats:{...e.units[type],knockbacks:1},x:48,hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,el:h.makeEl()};}
for(const id of ['onyx','selenite']){
 const stats=e.unitStats(id,30,2),u={type:id,ally:true,stats:{...stats,wave:null},x:50,hp:stats.hp,max:stats.hp,el:h.makeEl()};
 let target=foe('dog');game.units=[u,target];e.damage(target,stats.atk,u);const expected=1e8-target.hp;
 target=foe('dog');game.units=[u,target];
 for(const hit of stats.hits){u.currentHit=hit;h.resolve(u,target,hit.share);}
 assert(Math.abs((1e8-target.hp)-expected)<=3,id+' split direct damage');
 h.random(0);target=foe('dog');game.units=[u,target];e.damage(target,1,u);assert(target.freezeUntil>game.elapsed,id+' nonmetal freeze');
 const metal=Object.keys(e.units).find(t=>(e.units[t].traits||[e.units[t].trait]).includes('metal'));
 target=foe(metal);game.units=[u,target];e.damage(target,1,u);assert(!target.freezeUntil,id+' actual metal exclusion');h.random(.99);
 game.units=[u];const base=h.data.bases.enemy;base.frontX=u.x-stats.range/2;base.hp=1e8;
 u.currentHit={at:0,share:1};h.resolve(u,null,1);const expectedCastle=1e8-base.hp;base.hp=1e8;
 for(const hit of stats.hits){u.currentHit=hit;h.resolve(u,null,hit.share);}
 assert(Math.abs((1e8-base.hp)-expectedCastle)<=3,id+' castle damage must not triple');
 assert.equal(u.stats.multiHit,3,'restore shared stats after attack');
 if(id==='onyx')for(const [offset,hitExpected]of [[-249,true],[-251,false],[99,true],[101,false]]){
  target=foe('dog');target.x=u.x+offset*.034;game.units=[u,target];u.currentHit=stats.hits[0];h.resolve(u,target,1/3);
  assert.equal(target.hp<1e8,hitExpected,'Onyx omnistrike boundary '+offset);
 }
}
// A recovery is idempotent and must preserve a player's later first-form choice.
h.trueForms.length=0;h.recover();assert(h.trueForms.includes('onyx')&&h.trueForms.includes('selenite'));
const count=h.trueForms.length;h.forms.onyx=1;h.recover();assert.equal(h.trueForms.length,count);assert.equal(h.forms.onyx,1);
console.log('PASS: split enemy/castle damage, actual freeze and metal exclusion, stats restoration, third-form backfill and active-form preservation');
