// Append after the 9.1 events so that existing save indices stay stable.
{
 const types=['gory','kangaroo','kory'],mags=[12800,6400,800];
 const index=STAGES.length,name='무속성';
 const base=STAGES[TIER_ARENA_GROUPS.find(g=>g.id==='general').index];
 TIER_ARENA_GROUPS.push({id:'traitless',name,index,types,mags});
 STAGES.push({...base,name:'티어 시험 · '+name,tierArena:'traitless',sky:'#c5d3e3',land:'#948c87'});
 STAGE_SPAWNS[index]=types.map((type,k)=>({
  type,mag:mags[k],at:{t:[5,15,25][k]},count:[12,5,2][k],
  delay:[[5,5],[12,12],[40,40]][k]
 }));
 renderSpecialStages();
}

// Bypass post-arena story reward and save recovery wrappers as well.
{const before=finish;finish=function(win){return isTierArena()?finishTierArena(win):before.apply(this,arguments);};}
