// 10.2 신규 동료 3명. 능력 확정: 2026-12-26(docs/기획-시험/10.2-기획-2026-12-26.md). 수치는 Lv.30·보물 완성 기준, 가격·생산은 화면 표시값의 원가다.
//   테라코타(EX): 원작 613 고대 가면신 드론. 한 번 공격하고 사라진다. 신레전드 35장 "신의 가면을 하사받은 자" 첫 클리어 확정.
//   러스트(레어)·인디아 잉크(슈퍼 레어): advents-102.js의 강림 보상 30%.
// 이름·등급·2진 배율·대기 동작·도감 그림은 advents90.js의 ADVENT90_ALLIES 처리를 함께 쓴다. 반드시 advents-102.js 앞에 불러온다.
const ALLIES102={
 terracotta:{name:'테라코타',evolved:'큰가면 테라코타',grade:'ex',color:'#c8643c',hp:[378000,378000],atk:[13200,18900],range:400,cost:2700,wait:52.5,speed:20,kb:1,interval:52.5,
  role:'고대종 확정 정지 · 열파 · 1회 공격',extra:{area:true,attackClass:'전방위 범위',zoneMin:0,zoneMax:600*.034,backRange:1000*.034,singleAttack:true,statusVs:['ancient'],freezeChance:1,freezeDuration:5,surge:{chance:1,start:400*.034,end:1000*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true},
   waveImmune:true,surgeImmune:true,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true,warp:true,curse:true},windup:76/30,attackDuration:3.1},
  profile:'토기 가면 장인. 흙북을 한 번 크게 치고 돌아간다. 앞뒤의 고대종을 반드시 멈추고, 400~1,000 사이에 열파를 일으킨다. 파동·열파·밀치기·정지·느리게·공격력 다운·워프·저주를 막지만 독은 막지 못한다.',
  evo:'가마에서 구운 큰 가면을 둘렀다. 정지가 6.67초로 길어지고 열파가 3레벨이 된다.'},
 rust:{name:'러스트',evolved:'겹철판 러스트',grade:'rare',color:'#b7410e',hp:[78261,90001],atk:[5217,6000],range:4.5/.034,cost:450,wait:8,speed:5/.5367,kb:3,interval:2,
  role:'값싼 고방 · 악마 맷집',extra:{attackClass:'개체',resistVs:['aku'],windup:.4,attackDuration:.9},
  profile:'고철 방패공. 주워 모은 철판으로 방패를 만든다. 값이 싸고 빨리 나오며 악마의 공격을 잘 버틴다. 공격력은 거의 없다.',
  evo:'철판 여러 장을 이어 붙인 방패와 겹겹의 철 투구를 갖췄다.'},
 indiaink:{name:'인디아 잉크',evolved:'명필 인디아 잉크',grade:'sr',color:'#2b2f3a',hp:[65217,75000],atk:[13043,15000],range:14/.034,cost:1125,wait:25,speed:5/.5367,kb:3,interval:3.5,
  role:'검은 적·악마 공격력 다운',extra:{area:true,attackClass:'범위',statusVs:['black','aku'],atkDownChance:.6,atkDownDuration:4,atkDownPct:.5,windup:.6,attackDuration:1.1},
  profile:'먹물 서예가. 큰 붓으로 먹물을 뿌려 검은 적과 악마의 공격력을 60% 확률로 4초 동안 절반으로 낮춘다. 다른 속성에게는 공격력 다운이 통하지 않는다.',
  evo:'키만 한 붓과 벼루를 갖췄다. 40% 확률로 악마 실드를 바로 깬다.'}
};
for(const [id,c]of Object.entries(ALLIES102)){
 ADVENT90_ALLIES[id]=c;
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,...(c.grade==='ex'?[EX_TYPES,EX_GRADE]:[c.grade==='sr'?SR_TYPES:RARE_TYPES])])if(!list.includes(id))list.push(id);
 const target={hp:c.hp[0]/3.5,atk:c.atk[0]/3.5};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:c.interval,range:c.range*.034,speed:c.speed*.5367,cost:c.cost,cooldown:c.wait+3,knockbacks:c.kb,flatCost:true,noRangeGrow:true,...c.extra};
 UNIT_NAMES[id]=EX_NAME[id]=c.name;COLORS[id]=c.color;ROLES[id]=c.role;PROFILE_TEXT[id]=c.profile;PROFILE_TEXT_EVOLVED[id]=c.evo+' '+c.profile;
 EVOLUTION_TEXT[id]=id==='terracotta'?'공격력 증가 · 정지 6.67초 · 열파 3레벨':id==='indiaink'?'체력·공격력 증가 · 실드 브레이커 40%':'체력·공격력 증가';
 NEW_ATLASES[id]={...ALLIES102_ATLASES[id+'_1'],evolved:{...ALLIES102_ATLASES[id+'_2']}};EVO_BODY_H[id]=100;
 if(c.grade!=='ex')CYCLONE_ALLIES[id]={name:c.name,evolved:c.evolved,grade:c.grade};
 const lv=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(lv)?Math.max(1,Math.min(LEVEL_HARD_MAX,lv)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 if(typeof progression!=='undefined'&&SAVE_BOOT89.progression)for(const key of ['plus','used']){const n=SAVE_BOOT89.progression[key]?.[id];if(Number.isInteger(n)&&n>=0)progression[key][id]=Math.min(10,n);}
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+c.color+'"></i><strong>'+c.name+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
{
 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const s=statsBefore(id,...args);
  if(!s.evolved)return s;
  if(id==='terracotta'){s.freezeDuration=20/3;s.surge={...s.surge,dur:2,level:3};}
  if(id==='indiaink')s.shieldBreak=Math.max(s.shieldBreak||0,.4);
  return s;
 };
 // 1회 공격: 공격이 나간 뒤 남은 모션을 마치면 사라진다(enemies-93.js의 update가 vanishAt을 처리한다).
 const fireBefore=fire;
 fire=function(u,...args){
  const r=fireBefore.call(this,u,...args),s=u.ally&&u.stats;
  if(s?.singleAttack&&u.vanishAt===undefined)u.vanishAt=game.elapsed+s.attackDuration-s.windup;
  return r;
 };
 // 북소리·철판 충격·먹물(보이기만 하고 피해에는 영향이 없다).
 const resolveBefore=resolveAttack;
 resolveAttack=function(u,t){
  if(u.ally&&Object.hasOwn(ALLIES102,u.type)){
   const foe=t&&t.hp>0?t:targetValid(u),x=foe?foe.x:data.bases.enemy.frontX,reach=Math.max(2,Math.min(u.stats.range,Math.abs(u.x-x))),el=document.createElement('span'),near=u.type==='rust';
   el.className='third100-fx ally102-'+u.type;
   if(u.type==='terracotta'){el.style.left=u.x+'%';}
   else{el.style.left='calc('+(u.x-reach)+'% - '+(near?20:0)+'px)';el.style.width=near?'44px':'max(24px,calc('+reach+'% - 40px))';}
   unitsEl.append(el);game.effects.push({el,time:.35});
  }
  return resolveBefore.apply(this,arguments);
 };
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){const b=badgesBefore.apply(this,arguments);if(d.singleAttack&&!b.some(x=>x.includes('한 번 공격')))b.push('한 번 공격하고 사라진다');return b;};
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment,notes={
   terracotta:{strength:'등장하면 고대종을 반드시 6.67초 멈추고 3레벨 열파를 남긴다. 독 말고는 거의 모든 방해를 막아 공격이 끊기지 않는다.',weakness:'한 번 공격하면 사라지고, 다시 나오기까지 오래 걸린다. 독은 막지 못한다.',use:'신레전드 35장 "신의 가면을 하사받은 자" 첫 클리어로 얻는다. 고대종 보스가 앞줄에 닿기 직전에 맞춰 낸다.'},
   rust:{strength:'값이 싸고 빨리 나와 앞줄을 끊임없이 채운다. 악마에게 받는 피해가 크게 준다.',weakness:'화력이 거의 없다. 악마가 아닌 적 앞에서는 평범한 고방이다.',use:'메가 사탄 "악마소용돌이" 클리어 때 30% 확률로 얻는다. 악마 전선의 앞줄로 쓴다.'},
   indiaink:{strength:'검은 적과 악마 무리의 공격력을 한꺼번에 절반으로 낮춘다. 2진은 악마 실드도 깬다.',weakness:'두 속성 밖에서는 평범한 범위 딜러다. 악마 실드가 켜져 있으면 공격력 다운이 막힌다.',use:'유혹의 교향곡 "악마의 선율" 클리어 때 30% 확률로 얻는다. 고방 뒤에 여러 마리를 쌓는다.'}};
  codexReviewAssessment=function(id){return notes[id]||before.apply(this,arguments);};
 }
}
// 신레전드 35장 마지막 맵 첫 클리어 확정 보상. 이미 깬 사람은 불러올 때 바로 받는다(legend-ex-rewards-88.js와 같은 규칙).
{
 const r={id:'terracotta',k:534,original:'고대 가면신 드론'},stage=STAGES[legendIdx(r.k)];
 if(stage?.name!=='신의 가면을 하사받은 자')throw Error('Missing EX reward stage '+r.k);
 LEGEND_EX88_REWARDS.push(r);ACQUIRE_TEXT.terracotta=LEGEND_SUBS[legendSubOf(r.k)].name+' · '+stage.name+' 첫 클리어 확정 보상';
 stage.exReward88=r.id;stage.desc+=' · 첫 클리어 보상: '+EX_NAME.terracotta+' (확정)';LEGEND_STAGES[r.k].desc=stage.desc;
}
recoverLegendEx88();
renderNewButtons();renderDeckButtons();renderTraining();
