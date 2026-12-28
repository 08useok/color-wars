// 10.3 신규 동료 6명. 강림 보상 레어 5명(원작 1·2진 능력 그대로)과 울슈레 샌드(워터즈).
// 수치는 Lv.30·보물 완성 기준, 가격은 원작과 같은 3장 기준이다(1장에서는 ÷1.5). 근거: docs/기획-시험/강림-5종-원작-기획-2026-12-27.md, 샌드-기획-그림-요청-2026-12-27.md
// advents-103.js가 CYCLONE_ALLIES를 보고 30% 보상을 켜므로 반드시 그보다 먼저 불러온다.
const ALLIES103={
 sherbet:{name:'셔벗',evolved:'신메뉴 셔벗',grade:'rare',color:'#f7a8b8',hp:[1700,1700],atk:[1700,1700],range:140,cost:450,wait:24.53,speed:40,kb:1,interval:24.53,
  role:'메탈 · 무속성 확정 느리게 · 1회 공격',extra:{trait:'metal',attackClass:'개체',singleAttack:true,statusVs:['traitless'],slowChance:1,slowDuration:250/30,waveImmune:true,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true,warp:true},windup:1/30,attackDuration:.8},
  profile:'141번, 25세. 셔벗 메뉴 개발자. 빠르게 달려가 셔벗을 한 번 먹이고 돌아간다. 맞은 무속성 적은 반드시 8.33초 동안 느려진다. 몸이 메탈이라 크리티컬이 아닌 공격은 1씩만 받는다.',
  evo:'새 메뉴 세 덩이를 큰 국자에 얹었다. 능력은 1진과 같다.'},
 neonblue:{name:'네온 블루',evolved:'파형 방패 네온 블루',grade:'rare',color:'#1f51ff',hp:[30600,30600],atk:[3400,3400],range:140,cost:720,wait:21.2,speed:60,kb:10,interval:151/30,
  role:'파동 스토퍼 · 무속성 확정 공격력 다운',extra:{attackClass:'개체',waveBlock:true,statusVs:['traitless'],atkDownChance:1,atkDownDuration:200/30,atkDownPct:.5,windup:1/30,attackDuration:.9},
  profile:'139번, 32세. 병원 의료기기 엔지니어. 파형 측정기로 적의 파동을 멈춰 뒤쪽 동료를 지킨다. 맞은 무속성 적의 공격력을 반드시 6.67초 동안 절반으로 낮춘다.',
  evo:'몸만 한 파형 모니터를 방패처럼 든다. 능력은 1진과 같다.'},
 thistle:{name:'시슬',evolved:'염색 명인 시슬',grade:'rare',color:'#d8bfd8',hp:[9690,9690],atk:[2040,2040],range:350,cost:750,wait:7.87,speed:8,kb:3,interval:99/30,
  role:'고대종 정지 · 원거리 범위 · 저주 무효',extra:{area:true,attackClass:'원거리 범위',zoneMin:275*.034,zoneMax:450*.034,statusVs:['ancient'],freezeChance:.2,freezeDuration:1.5,immune:{curse:true},windup:24/30,attackDuration:1.4},
  profile:'140번, 37세. 천연 염료식물 재배사. 엉겅퀴 막대를 휘둘러 275~450 사이를 때리고, 20% 확률로 고대종을 1.5초 멈춘다. 고대의 저주에 걸리지 않지만 가까이 붙은 적은 때리지 못한다.',
  evo:'끝에 큰 엉겅퀴가 달린 긴 염색 막대를 든다. 능력은 1진과 같다.'},
 umber:{name:'엄버',evolved:'지반 조사단장 엄버',grade:'rare',color:'#7a5a45',hp:[11475,15300],atk:[1530,2040],range:130,cost:600,wait:4.53,speed:11,kb:2,interval:20/30,
  role:'고대종 초데미지 · 2연속 공격 · 저주 무효',extra:{attackClass:'개체',massiveVs:['ancient'],immune:{curse:true},hits:[{at:1/30,share:.5},{at:10/30,share:.5}],windup:1/30,attackDuration:20/30},
  profile:'146번, 40세. 폐허 지반 안정성 조사관. 발을 두 번 굴러 연달아 때리고, 고대종에게 초데미지를 준다. 싸고 빨리 나오며 고대의 저주에 걸리지 않는다.',
  evo:'금속판을 댄 큰 장화를 신어 체력과 공격력이 오른다.'},
 slime:{name:'슬라임',evolved:'테라리움 슬라임',grade:'rare',color:'#7ed957',hp:[1700,1700],atk:[25500,25500],range:140,cost:450,wait:12.53,speed:15,kb:1,interval:272/30,
  role:'확정 5레벨 파동',extra:{attackClass:'개체',wave:{chance:1,level:5,reach:1132.5*.034,mult:1},windup:9/30,attackDuration:1},
  profile:'135번, 24세. 테라리움 수분 젤 개발자이자 순수 슬라임족. 때릴 때마다 반드시 5레벨 파동을 보내 멀리까지 피해를 준다. 체력이 아주 적어 한 대만 맞아도 쓰러진다.',
  evo:'머리에 얹은 유리 돔에서 새싹이 자란다. 능력은 1진과 같다.'}
};
// 울슈레 샌드: 1진·2진 가격이 같다(4,000원).
const SAND103={
 ko:'샌드',ev:'대측량 샌드',color:'#c2b280',series:'워터즈',speed:7,kb:1,windup:3,duration:3.8,
 role:'악마·빨간 적 정지 · 실드 브레이커 · 파동 무효',
 profile:'134번, 35세. 해안 지형 조사원. 3초 동안 땅을 재고 신호를 보내면 적의 발밑에서 모래가 솟는다. 악마와 빨간 적을 50% 확률로 멈추고 악마 실드를 반드시 깬다.',
 extra:{area:true,attackClass:'범위',waveImmune:true,shieldBreak:1,statusVs:['aku','red'],freezeChance:.5},
 forms:[
  {hp:52200,atk:130400,cost:4000,range:450,interval:15,wait:45,abilities:{freezeDuration:3}},
  {hp:60000,atk:150000,cost:4000,range:450,interval:15,wait:45,abilities:{freezeDuration:4}}
 ],
 evolution:'체력·공격력 증가 · 정지 3초 → 4초'
};
Object.assign(SAND103,{hp:SAND103.forms[0].hp,atk:SAND103.forms[0].atk,cost:4000,range:450,interval:15,wait:45});
function registerAlly103(id,c,name){
 UNIT_NAMES[id]=EX_NAME[id]=name;COLORS[id]=c.color;ROLES[id]=c.role;PROFILE_TEXT[id]=c.profile;
 NEW_ATLASES[id]={...ALLIES103_ATLASES[id+'_1'],evolved:{...ALLIES103_ATLASES[id+'_2']}};EVO_BODY_H[id]=100;
 const lv=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(lv)?Math.max(1,Math.min(LEVEL_HARD_MAX,lv)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 if(typeof progression!=='undefined'&&SAVE_BOOT89.progression)for(const key of ['plus','used']){const n=SAVE_BOOT89.progression[key]?.[id];if(Number.isInteger(n)&&n>=0)progression[key][id]=Math.min(10,n);}
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+c.color+'"></i><strong>'+name+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
for(const [id,c]of Object.entries(ALLIES103)){
 ADVENT90_ALLIES[id]=c;
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,RARE_TYPES])if(!list.includes(id))list.push(id);
 const target={hp:c.hp[0]/3.5,atk:c.atk[0]/3.5};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:c.interval,range:c.range*.034,speed:c.speed*.5367,cost:c.cost,cooldown:c.wait+3,knockbacks:c.kb,flatCost:true,noRangeGrow:true,...c.extra};
 PROFILE_TEXT_EVOLVED[id]=c.evo+' '+c.profile;EVOLUTION_TEXT[id]=id==='umber'?'체력·공격력 증가':'모습만 바뀌고 능력은 1진과 같다(원작과 같음)';
 CYCLONE_ALLIES[id]={name:c.name,evolved:c.evolved,grade:c.grade};
 registerAlly103(id,c,c.name);
}
{
 const id='sand',c=SAND103;SKY_ALLIES93[id]=ALLIES90[id]=c;
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,EX_TYPES,EX_GRADE])if(!list.includes(id))list.push(id);
 const target={hp:c.hp/4.025,atk:c.atk/4.025};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),range:c.range*.034,cost:c.cost,cooldown:c.wait+3,speed:c.speed*.5367,knockbacks:c.kb,interval:c.interval,windup:c.windup,attackDuration:c.duration,flatCost:true,noRangeGrow:true,release90:true,...c.extra};
 PROFILE_TEXT_EVOLVED[id]=c.ev+'. '+c.profile;EVOLUTION_TEXT[id]=c.evolution;registerAlly103(id,c,c.ko);
 if(typeof UBER_SERIES!=='undefined')UBER_SERIES[id]=c.series;
 if(!GACHA_UBER.some(x=>x.id===id))GACHA_UBER.push({id,name:c.ko});
 if(typeof SERIES_MEMBERS!=='undefined')for(const series of [c.series,'울트라 고양이 축제','하이퍼 고양이 축제']){const list=SERIES_MEMBERS[series];if(!list.some(x=>x.id===id))list.push({id,name:c.ko});}
 ACQUIRE_TEXT[id]=c.series+' 전용 뽑기 · 울트라·하이퍼 고양이 축제';
}
{
 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const s=statsBefore(id,...args);
  if(!Object.hasOwn(ALLIES103,id))return s;
  s.interval=ALLIES103[id].interval;
  if(id==='thistle'){s.zoneMin=275*.034;s.zoneMax=450*.034;s.blindSpot=true;}
  return s;
 };
 // 시슬: 사거리 350 안의 맨 앞 적을 보고 휘두르고, 피해는 275~450에만 들어간다(원작 원방 공격, 야구 앰버와 같은 처리).
 const validBefore=targetValid;
 targetValid=function(u){return u.ally&&u.type==='thistle'?target(u):validBefore.apply(this,arguments);};
 const deadBefore=deadZone;
 deadZone=function(u){return u.ally&&u.type==='thistle'?275*.034:deadBefore.apply(this,arguments);};
 // 타격 효과(보이기만 하고 피해에는 영향이 없다). 샌드는 맞은 적마다 발밑에서 모래가 솟는다.
 const fxAt=(x,cls,time)=>{const el=document.createElement('span');el.className='third100-fx '+cls;el.style.left=x+'%';unitsEl.append(el);game.effects.push({el,time});};
 const resolveBefore=resolveAttack;
 resolveAttack=function(u,t){
  if(u.ally&&u.type==='sand'){
   const near=game.units.filter(v=>!v.ally&&v.hp>0&&v.kbTime<=0&&u.x-v.x>=-1&&u.x-v.x<=u.stats.range).slice(0,12);
   for(const v of near)fxAt(v.x,'ally103-sand',.6);
   if(!near.length)fxAt(data.bases.enemy.frontX,'ally103-sand',.6);
  }else if(u.ally&&Object.hasOwn(ALLIES103,u.type)){
   const foe=t&&t.hp>0?t:targetValid(u);fxAt(foe?foe.x:data.bases.enemy.frontX,'ally103-hit ally103-'+u.type,.3);
  }
  return resolveBefore.apply(this,arguments);
 };
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){const b=badgesBefore.apply(this,arguments);if(d.hits?.length===2&&!b.some(x=>x.includes('연속 공격')))b.push('2회 연속 공격');if(d.immune?.curse&&!b.some(x=>x.includes('저주')&&x.includes('무효')))b.push('고대의 저주 무효');return b;};
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment,notes={
   sherbet:{strength:'무속성 적을 반드시 8.33초 느리게 한다. 몸이 메탈이라 크리티컬이 아니면 한 대에 1씩만 받는다.',weakness:'한 번 공격하면 사라진다. 크리티컬, 독, 저주에는 약하다.',use:'치와와 백작 강림 클리어 때 30% 확률로 얻는다. 무속성 보스가 다가오기 전에 낸다.'},
   neonblue:{strength:'적의 파동을 자기 자리에서 멈춘다. 무속성 적의 공격력도 반드시 절반으로 낮춘다.',weakness:'히트백이 10번이라 자주 밀리고, 공격력이 낮다.',use:'블루 임팩트 클리어 때 30% 확률로 얻는다. 파동을 쏘는 적 앞에 세운다.'},
   thistle:{strength:'값이 싸고 빨리 나와 여러 마리를 쌓기 좋다. 저주를 막고 멀리서 고대종을 멈춘다.',weakness:'정지 확률이 20%로 낮고, 275보다 가까운 적은 때리지 못한다.',use:'나락문 클리어 때 30% 확률로 얻는다. 고방 뒤에 여러 마리를 둔다.'},
   umber:{strength:'싸고 빨리 나오는 고대종 딜러다. 두 번 연달아 때리고 저주를 막는다.',weakness:'사거리가 짧고 체력이 낮아 앞줄에서 자주 쓰러진다.',use:'성자 뚱땡이 강림 클리어 때 30% 확률로 얻는다. 고대종 전선에 계속 내보낸다.'},
   slime:{strength:'값이 싼데도 때릴 때마다 5레벨 파동을 멀리까지 보낸다.',weakness:'체력이 아주 적고 공격 간격이 9초로 길다. 파동 무효와 파동 스토퍼에 막힌다.',use:'왕비의 비행 클리어 때 30% 확률로 얻는다. 고방이 많을 때 뒤에서 한 번씩 쏘게 한다.'},
   sand:{strength:'한 번에 15만 피해를 넓게 준다. 악마 실드를 반드시 깨고 악마와 빨간 적을 오래 멈춘다.',weakness:'공격 준비가 3초, 간격이 15초로 아주 길다. 준비 중에 밀리면 공격이 끊긴다.',use:'워터즈 뽑기로 얻는다. 섀도와 함께 덱 첫 줄에 두면 생산이 빨라지는 콤보가 켜진다.'}};
  codexReviewAssessment=function(id){return notes[id]||before.apply(this,arguments);};
 }
}
ALLY_COMBOS.push({id:'sand-shadow-103',name:'그림자 해안 조사',members:['sand','shadow'],cooldownCut:2.63,effect:'연구력 대 (생산 대기시간 -2.63초)'});
renderNewButtons();renderDeckButtons();renderTraining();if(typeof renderDeckEditor==='function')renderDeckEditor();
