// 티어 측정용 방해 시험 8개(열파·밀치기·느리게·정지·저주·공격력 다운·워프·독). 게임에는 넣지 않는다.
// '범용' 시험의 적(캥거류·곰선생·루팡루팡 계열)을 복제해 방해 효과만 하나씩 붙인다. 적·수·간격이 모두 같아서 효과를 버티는 힘만 비교된다.
// 저주는 속성 대항 능력을 끄는 효과라 무속성 적에게는 차이가 없다. 그래서 저주 시험의 적만 다섯 속성을 함께 갖는다.
const R=.034,EFFECTS={
 surge:{name:'열파',mag:.8,stats:{surge:{start:150*R,end:350*R,dur:4/3,tick:2/3,mult:1,randomPoint:true}}},
 knockback:{name:'밀치기',mag:1.6,stats:{blowChance:.5,blowDistance:14}},
 slow:{name:'느리게',mag:1.6,stats:{slowChance:.5,slowDuration:4}},
 freeze:{name:'정지',mag:1.6,stats:{freezeChance:.5,freezeDuration:2}},
 curse:{name:'저주',mag:1.8,stats:{curseChance:1,curseDuration:10,traits:['red','floating','black','angel','alien']}},
 weaken:{name:'공격력 다운',mag:1.4,stats:{atkDownChance:.5,atkDownPct:.5,atkDownDuration:5}},
 warp:{name:'워프',mag:1.6,stats:{warpChance:.35,warpDistance:17,warpDuration:1}},
 poison:{name:'독',mag:1.1,stats:{poisonChance:.5,poisonPct:.3}}
};
// engine: tier-attack-engine.cjs 결과. 새 시험을 hooks.maps에 더한다. mags로 시험별 배율을 바꿔 난이도를 맞춘다.
module.exports=function({engine,hooks},mags={}){
 const general=hooks.maps.find(m=>m.id==='general'),rules=JSON.parse(JSON.stringify(general.rules)),added=[];
 for(const [id,x]of Object.entries(EFFECTS)){
  const mine=rules.map(r=>{const type='test_'+id+'_'+r.type,u={...engine.units[r.type],...x.stats};if(u.traits)delete u.trait;engine.units[type]=u;return {...r,type,mag:Math.round(r.mag*(mags[id]??x.mag))};});
  const m={id,name:'티어 시험 · '+x.name,i:general.i,rules:mine,swap:true};hooks.maps.push(m);added.push(m);
 }
 // 같은 맵 번호를 쓰므로 전투 직전에 출현표만 바꿔 끼운다.
 const run=(map,fn)=>{if(!map.swap)return fn(map.i);const keep=[...general.rules];general.rules.splice(0,general.rules.length,...map.rules);try{return fn(map.i);}finally{general.rules.splice(0,general.rules.length,...keep);}};
 return {added,run};
};
module.exports.EFFECTS=EFFECTS;
