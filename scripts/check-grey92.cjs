const assert=require('node:assert/strict'),id='grey';
const e=require('./full-harness.cjs')({extraSetup:`
 globalThis.checkGrey=()=>{
 const id='grey';selectedStage=CHAPTER1_LEN;
 for(const kind of ['fruit','seed'])for(const c of Object.keys(catfruit[kind]))catfruit[kind][c]=99;
 catfruit.epic=99;training.xp=1e7;
 const before=unitStats(id),paid=evolveTrueForm(id),third=unitStats(id);
 const forms=[1,2,3].map(f=>{setForm(id,f);const s=unitStats(id);return s.trueForm?3:s.evolved?2:1});
 const checks=[];
 for(const enemy of ['dog','gory','mrangel','gorydark','bore','metalhippo','ancientdog','zomboe','bunbun','sael','cursecastle']){
  deck=[id];reset();game.running=true;game.tutorial=6;game.money=9000;game.assetsLoading=false;
  addUnit(id);addUnit(enemy,false,1000);addUnit(enemy,false,1000);
  const [u,a,b]=game.units;u.x=80;a.x=65;b.x=70;// 열파는 앞쪽 350 자리(100~475)에 생긴다
  for(const v of game.units){v.emerging=false;v.max=v.hp=1e8;}
  if(enemy==='dog')b.stats={...b.stats,knockbackImmune:true};
  fire(u,a);
  const direct=a.kbKind==='push';Object.assign(b,{hp:1e8,kbKind:null,kbTime:0,emerging:false});// 직접 타격은 빼고 열파만 본다
  const surges=game.surges.length,waves=game.waves?.length||0;
  updateSurges(1/30);
  if(enemy==='dog'){
   let ticks=1,hp=b.hp;
   for(let i=1;i<100;i++){
    updateSurges(1/30);
    if(b.hp<hp)ticks++;
    hp=b.hp;
   }
   if(ticks!==5||game.surges.length||b.max-b.hp!==u.stats.atk*.5*5)throw Error('Invalid surge: '+ticks+' ticks, damage '+(b.max-b.hp));
   console.log('Stationary target:',ticks,'hits, total surge damage',b.max-b.hp);
  }else checks.push({enemy,direct,surge:b.kbKind==='push',surges,waves});
 }
 return {paid,forms,before,third,checks,ready:trueFormAssetReady(id),xp:training.xp};
 };`});
e.setProfile({level:30});const r=checkGrey();console.log(r.checks);
assert(r.ready&&r.paid&&r.xp<1e7);assert.deepEqual(r.forms,[1,2,3]);
for(const k of ['cost','cooldown','zombieKiller','range','interval'])assert.equal(r.third[k],r.before[k],k);
for(const k of ['hp','atk'])assert.equal(r.third[k],2*r.before[k],k);
assert(r.before.wave&&!r.before.surge&&!r.third.wave&&r.third.surge);
assert.equal(r.third.surge.level,5);assert.equal(r.third.surge.dur,3);
for(const c of r.checks){
 assert.equal(c.waves,0);assert.equal(c.surges,1);
 assert.equal(c.direct,c.enemy!=='cursecastle',c.enemy);
 assert.equal(c.surge,c.enemy!=='cursecastle',c.enemy);
}
console.log('PASS');
