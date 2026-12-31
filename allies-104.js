// 10.4 신규 울슈레 2명: 타이리언 퍼플(복싱즈, 악마 대항)과 오커(아이언즈, 초생명체 대항).
// 수치는 Lv.30·보물 완성 기준, 가격은 3장 기준이며 1진·2진이 같다. 근거: docs/기획-시험/10.4-울슈레-2명-기획-2026-12-28.md
// 초생명체 특효(colossus-103.js)와 registerAlly103(allies-103.js) 뒤에 불러온다.
const ALLIES104={
 tyrianpurple:{
  ko:'타이리언 퍼플',ev:'총수 타이리언 퍼플',color:'#66023c',series:'복싱즈',speed:10,kb:3,windup:.6,duration:1.1,
  role:'악마·빨간 적 날려버리기 · 악마·빨간 적 맷집',
  profile:'150번, 52세. 비밀 조직 수장. 악마 가면을 쓰고 두 주먹으로 땅을 내려친다. 악마와 빨간 적의 공격을 잘 버티고, 맞은 악마와 빨간 적을 날려버린다.',
  extra:{area:true,attackClass:'범위',resistVs:['aku','red'],blowVs:['aku','red'],blowChance:.5},
  forms:[
   {hp:156500,atk:47300,cost:4000,range:350,interval:3.2,wait:45,abilities:{blowChance:.5}},
   {hp:180000,atk:54400,cost:4000,range:350,interval:3.2,wait:45,abilities:{blowChance:.7}}
  ],
  evolution:'체력·공격력 증가 · 날려버리기 50% → 70%'
 },
 ochre:{
  ko:'오커',ev:'대발굴 오커',color:'#cc7722',series:'아이언즈',speed:10,kb:3,windup:.6,duration:1.1,
  role:'초생명체 특효 · 에이리언·빨간 적 느리게 · 방해 무효',
  profile:'145번, 43세. 유적 발굴 고고학자. 큰 곡괭이로 앞쪽을 넓게 내려친다. 초생명체에게 강하고, 에이리언과 빨간 적을 느리게 한다. 느리게, 공격력 다운, 날려버리기에 걸리지 않는다.',
  extra:{area:true,attackClass:'범위',colossusSlayer:true,statusVs:['alien','red'],slowChance:.7,slowDuration:3,immune:{slow:true,weaken:true},knockbackImmune:true},
  forms:[
   {hp:209000,atk:47000,cost:4000,range:320,interval:3,wait:45,abilities:{slowChance:.7,slowDuration:3}},
   {hp:240000,atk:54000,cost:4000,range:320,interval:3,wait:45,abilities:{slowChance:1,slowDuration:4}}
  ],
  evolution:'체력·공격력 증가 · 느리게 70% 3초 → 100% 4초'
 }
};
for(const [id,c]of Object.entries(ALLIES104)){
 Object.assign(c,{hp:c.forms[0].hp,atk:c.forms[0].atk,cost:c.forms[0].cost,range:c.forms[0].range,interval:c.forms[0].interval,wait:c.forms[0].wait});
 SKY_ALLIES93[id]=ALLIES90[id]=c;
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,EX_TYPES,EX_GRADE])if(!list.includes(id))list.push(id);
 const target={hp:c.hp/4.025,atk:c.atk/4.025};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),range:c.range*.034,cost:c.cost,cooldown:c.wait+3,speed:c.speed*.5367,knockbacks:c.kb,interval:c.interval,windup:c.windup,attackDuration:c.duration,flatCost:true,noRangeGrow:true,release90:true,...c.extra};
 for(const k of [1,2])ALLIES103_ATLASES[id+'_'+k]=ALLIES104_ATLASES[id+'_'+k];
 PROFILE_TEXT_EVOLVED[id]=c.ev+'. '+c.profile;EVOLUTION_TEXT[id]=c.evolution;registerAlly103(id,c,c.ko);
 if(typeof UBER_SERIES!=='undefined')UBER_SERIES[id]=c.series;
 if(!GACHA_UBER.some(x=>x.id===id))GACHA_UBER.push({id,name:c.ko});
 if(typeof SERIES_MEMBERS!=='undefined')for(const series of [c.series,'울트라 고양이 축제','하이퍼 고양이 축제']){const list=SERIES_MEMBERS[series]||(SERIES_MEMBERS[series]=[]);if(!list.some(x=>x.id===id))list.push({id,name:c.ko});}
 ACQUIRE_TEXT[id]=c.series+' 전용 뽑기 · 울트라·하이퍼 고양이 축제';
}
{
 // 타격 효과(보이기만 하고 피해에는 영향이 없다)
 const before=resolveAttack;
 resolveAttack=function(u,t){
  if(u.ally&&Object.hasOwn(ALLIES104,u.type)){
   const foe=t&&t.hp>0?t:targetValid(u),el=document.createElement('span');
   el.className='third100-fx ally104-'+u.type+(u.stats.evolved?' evolved':'');el.style.left=(foe?foe.x:data.bases.enemy.frontX)+'%';unitsEl.append(el);game.effects.push({el,time:.35});
  }
  return before.apply(this,arguments);
 };
 if(typeof codexReviewAssessment==='function'){
  const review=codexReviewAssessment,notes={
   tyrianpurple:{strength:'악마와 빨간 적의 공격을 잘 버티면서 넓게 때리고 자주 날려버린다. 다른 적에게도 무난한 범위 딜러로 쓸 수 있다.',weakness:'무효 능력이 하나도 없어서 정지, 느리게, 파동, 열파에 그대로 걸린다.',use:'복싱즈 뽑기로 얻는다. 악마나 빨간 적이 많은 스테이지에서 고방 바로 뒤에 둔다.'},
   ochre:{strength:'초생명체에게 1.6배 피해를 주고 0.7배만 받는다. 2진은 맞힌 에이리언과 빨간 적을 계속 느리게 묶는다.',weakness:'사거리가 320으로 길지 않고, 정지와 저주는 막지 못한다.',use:'아이언즈 뽑기로 얻는다. 초생명체 강습이나 에이리언·빨간 적이 많은 스테이지에 데려간다.'}};
  codexReviewAssessment=function(id){return notes[id]||review.apply(this,arguments);};
 }
}
renderNewButtons();renderDeckButtons();renderTraining();if(typeof renderDeckEditor==='function')renderDeckEditor();
