const {engine:e,hooks:h}=require('./tier-attack-engine.cjs')();
const map=h.maps.find(m=>m.id==='traitless');
for(const [id,form] of [['',0],['strollerlime',1],['strollerlime',2],['iridescent',1],['iridescent',2],['pistachio',2]]){
 e.setProfile({level:30,forms:{[id]:form},readvents:true,maxIncome:true});
 const runs=[1,2,3].map(seed=>['auto','smart2'].map(policy=>{
  const r=e.simulate(map.i,1,[...Object.keys(h.support),...(id?[id]:[])],seed,300,policy);
  return {policy,win:r.win,seconds:r.seconds,enemyHp:r.enemyHp};
 }));
 console.log(id||'baseline',form,JSON.stringify(runs));
}
