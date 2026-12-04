const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__anim89={animate:animateAtlas,atlases:NEW_ATLASES};`}),h=globalThis.__anim89,ids=['onyx','selenite','obsidian','topaz','lapis'];
e.setProfile({level:30,trueForms:ids});
for(const id of ids){const s=e.unitStats(id,30,2),a=h.atlases[id].true,attack=a.attack,strike=a.strike,sprite={style:{}},u={type:id,ally:true,stats:s,x:50,animTime:0,attackTime:s.attackDuration,hurtTime:0,el:{dataset:{},querySelector:()=>sprite}};
 for(const p of [0,.05,.15,.3,.49,.65,.8,.99]){u.attackTime=s.attackDuration*(1-p);assert.doesNotThrow(()=>h.animate(u),id+' attack progress '+p);assert.equal(a.attack,attack,'restore full attack array');assert.equal(a.strike,strike,'restore strike index');}
}
console.log('PASS: five EX third forms render safely before windup, on contact and during recovery; shared frame arrays and strike index restored');
