const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:'globalThis.__art89={animate:animateAtlas,atlases:NEW_ATLASES,enemyScale:enemyMagnification,acc:accMult,el:()=>document.createElement("div")};'}),h=globalThis.__art89;
for(const id of ['expressblue','henna'])for(const form of [1,2]){
 const s=e.unitStats(id,30,form),a=form===2?h.atlases[id].evolved:h.atlases[id],refs={walk:a.walk,hurt:a.hurt,attack:a.attack},sprite={style:{}},u={type:id,ally:true,stats:s,x:50,animTime:0,attackTime:0,hurtTime:0,el:{dataset:{},querySelector:()=>sprite}};
 for(const mode of ['walk','idle','attack','hurt'])for(const p of [0,.1,.3,.6,.9,.99]){u.animTime=p*2;u.x+=mode==='walk'?.1:0;u.attackTime=mode==='attack'?s.attackDuration*(1-p):0;u.hurtTime=mode==='hurt'?.8*(1-p):0;assert.doesNotThrow(()=>h.animate(u),id+form+mode+p);assert(sprite.style.backgroundPosition&&!sprite.style.backgroundPosition.includes('NaN'));for(const k of Object.keys(refs))assert.equal(a[k],refs[k],'shared frames restored');}
}
const game=e.getGame(),stats=e.unitStats('expressblue',30,2),victim={type:'dog',ally:false,x:50,stats:{...e.units.dog,knockbacks:1},hp:1,max:1,kb:0,kbTime:0,hurtTime:0,el:h.el()},from={type:'expressblue',ally:true,stats};game.money=0;game.units=[victim];e.damage(victim,stats.atk,from);assert.equal(game.money,Math.round(e.units.dog.reward*h.enemyScale()*h.acc()*2),'direct kill receives double money');
console.log('PASS: both forms/four animation states, shared frame arrays intact, Express Blue direct-kill double money');
