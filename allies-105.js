// 10.5 신규 동료 그래스(EX): 원작 653 고대수 나라. 신레전드 42장 "천수를 누리는 정상" 첫 클리어 확정 보상.
// 확정 능력: 2026-12-30(docs/3진-아종/10.4-10.5-그림-요청-모음-2026-12-30.md). 수치는 Lv.30·보물 완성 기준, 가격은 3장 기준.
// 공격력은 세 번을 더한 값이고 한 번에 1/3씩 들어간다. 타격마다 때리는 구역이 달라 가만히 있는 적은 보통 한 번만 맞는다.
// true-legend-108.js와 legend-rewards-108.js 뒤에 불러온다.
const GRASS105_HIT=(at,min,max)=>({at:at/30,share:1/3,abilities:{zoneMin:min*.034,zoneMax:max*.034}});
const GRASS105={
 name:'그래스',evolved:'숲지기 그래스',grade:'ex',color:'#5a9e3a',hp:[71400,71400],atk:[85680,85680],range:300,cost:4500,wait:121,speed:16,kb:2,interval:136/30,
 role:'고대종에게 강함 · 고대종 공격력 다운 · 저주·파동·열파 무효',
 extra:{area:true,attackClass:'범위',strongVs:['ancient'],statusVs:['ancient'],atkDownChance:.3,atkDownDuration:3,atkDownPct:.5,waveImmune:true,surgeImmune:true,immune:{curse:true},
  hits:[GRASS105_HIT(40,0,301),GRASS105_HIT(60,300,500),GRASS105_HIT(80,500,700)],windup:40/30,attackDuration:98/30},
 profile:'136번, 27세. 테라리움 식생 관리사. 땅을 찌르면 덩굴이 바로 앞부터 700까지 세 번에 걸쳐 솟는다. 고대종에게 엄청 강하고 고대종의 공격력을 낮춘다. 저주·파동·열파에 걸리지 않는다.',
 evo:'이끼 망토를 두르고 사슴뿔 모양 나무 지팡이를 든다. 공격력 다운이 50% 확률, 4초로 는다.'
};
{
 const id='grass',c=GRASS105;ADVENT90_ALLIES[id]=c;
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,EX_TYPES,EX_GRADE])if(!list.includes(id))list.push(id);
 const target={hp:c.hp[0]/3.5,atk:c.atk[0]/3.5};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:c.interval,range:c.range*.034,speed:c.speed*.5367,cost:c.cost,cooldown:c.wait+3,knockbacks:c.kb,flatCost:true,noRangeGrow:true,...c.extra};
 // 5번째 그림에서 땅을 찌르고 세 번째 덩굴이 솟을 때까지 그대로 있는다.
 const keys=[[0,0],[10,1],[20,2],[32,3],[40,4],[83,5],[89,6],[94,7]];
 for(const k of [1,2])ALLIES103_ATLASES[id+'_'+k]={...ALLIES105_ATLASES[id+'_'+k],attackKeys:keys};
 PROFILE_TEXT_EVOLVED[id]=c.evo+' '+c.profile;EVOLUTION_TEXT[id]='고대종 공격력 다운 30% 3초 → 50% 4초';
 registerAlly103(id,c,c.name);
 const r={id,k:571,original:'고대수 나라'},stage=STAGES[legendIdx(r.k)];
 if(stage?.name!=='천수를 누리는 정상')throw Error('Missing EX reward stage '+r.k);
 LEGEND_EX88_REWARDS.push(r);ACQUIRE_TEXT[id]=LEGEND_SUBS[legendSubOf(r.k)].name+' · '+stage.name+' 첫 클리어 확정 보상';
 stage.exReward88=id;stage.desc+=' · 첫 클리어 보상: '+EX_NAME[id]+' (확정)';LEGEND_STAGES[r.k].desc=stage.desc;
}
{
 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const s=statsBefore(id,...args);
  if(id==='grass'){s.interval=GRASS105.interval;s.hits=GRASS105.extra.hits.map(h=>({...h,abilities:{...h.abilities}}));// 구역은 사거리 보정을 받지 않는다
   if(s.evolved){s.atkDownChance=.5;s.atkDownDuration=4;}}
  return s;
 };
 // 타격 구역의 시작점. 때리는 순간에만 쓰고, 다가가서 멈추는 거리는 사거리 300 그대로다.
 const deadBefore=deadZone;
 deadZone=function(u){return u.ally&&u.type==='grass'?(u.currentHit?.abilities?.zoneMin||0):deadBefore.apply(this,arguments);};
 // 덩굴(보이기만 하고 피해에는 영향이 없다): 구역 안의 적마다, 적이 없으면 구역 가운데에 솟는다.
 const resolveBefore=resolveAttack;
 resolveAttack=function(u){
  const z=u.ally&&u.type==='grass'&&u.currentHit?.abilities;
  if(z){
   const foes=game.units.filter(v=>!v.ally&&v.hp>0&&u.x-v.x>=(z.zoneMin<1?-1:z.zoneMin)&&u.x-v.x<=z.zoneMax).slice(0,10).map(v=>v.x);
   for(const x of foes.length?foes:[Math.max(data.bases.enemy.frontX,u.x-(z.zoneMin+z.zoneMax)/2)]){
    const el=document.createElement('span');el.className='third100-fx ally105-vine'+(u.stats.evolved?' evolved':'');el.style.left=x+'%';unitsEl.append(el);game.effects.push({el,time:.6});
   }
  }
  return resolveBefore.apply(this,arguments);
 };
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){const b=badgesBefore.apply(this,arguments);if(d.hits?.length===3&&d.hits.every(h=>h.abilities?.zoneMax)&&d.waveImmune&&d.surgeImmune&&d.statusVs?.[0]==='ancient')b.push('3연속 공격 (1~301 · 300~500 · 500~700)');return b;};
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment,note={strength:'덩굴이 700까지 뻗어 뒤쪽 고대종까지 때린다. 고대종에게 엄청 강하고 공격력도 절반으로 낮춘다. 저주·파동·열파를 모두 막는다.',weakness:'사거리가 300으로 짧고 비싸며, 다시 나오는 데 오래 걸린다. 적 한 마리는 보통 한 번만 맞는다.',use:'신레전드 42장 "천수를 누리는 정상" 첫 클리어로 얻는다. 고방 바로 뒤에 두고 고대종 전선을 맡긴다.'};
  codexReviewAssessment=function(id){return id==='grass'?note:before.apply(this,arguments);};
 }
}
recoverLegendEx88();
renderNewButtons();renderDeckButtons();renderTraining();if(typeof renderDeckEditor==='function')renderDeckEditor();
