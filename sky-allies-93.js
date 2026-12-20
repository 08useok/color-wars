// 9.3 ubers: Sky Exploration Team (하늘 탐사대) and Food Rush (푸드 러쉬). Form targets are Lv.30 with all world treasures.
const SKY_ALLIES93={
 cerulean:{
  ko:'세룰',ev:'비행대장 세룰',color:'#159cc8',speed:12,kb:3,windup:.5,duration:1.2,
  role:'에이리언 원거리 범위 딜러 · 배리어 브레이커 · 워프·열파 무효',
  profile:'101번, 남성. 항공기 조종사. 글라이더로 에이리언 전선을 타격한다. 하늘을 날아 워프와 열파의 영향을 받지 않는다.',
  extra:{area:true,attackClass:'원거리 범위',surgeImmune:true,immune:{warp:true}},
  forms:[
   {hp:38000,atk:12000,cost:1050,range:350,zone:[220,500],interval:3.8,wait:22,abilities:{barrierBreak:.4}},
   {hp:105000,atk:42000,cost:4200,range:440,zone:[250,640],interval:4.8,wait:82,abilities:{barrierBreak:1,massiveVs:['alien'],critChance:.2,critMult:2}}
  ],
  evolution:'배리어 브레이커 100% · 에이리언 초데미지 · 크리티컬 20% · 원거리 타격 범위 확대'
 },
 periwinkle:{
  ko:'페리',ev:'별자리 해설사 페리',color:'#a8aef6',speed:8,kb:3,windup:.6,duration:1.2,
  role:'메탈 맷집 · 범위 느리게 · 크리티컬',
  profile:'102번, 여성. 천문관 해설사. 별자리 투영기로 메탈의 전진을 늦추고 크리티컬로 마무리한다.',
  extra:{area:true,attackClass:'범위',statusVs:['metal'],resistVs:['metal'],critMult:2},
  forms:[
   {hp:28000,atk:11500,cost:900,range:340,interval:3,wait:18,abilities:{slowChance:.6,slowDuration:2,critChance:.1}},
   {hp:86000,atk:34000,cost:3600,range:460,interval:4,wait:68,abilities:{slowChance:1,slowDuration:4.5,critChance:.3}}
  ],
  evolution:'메탈 범위 느리게 100% · 기본 지속 4.5초 · 크리티컬 30% · 사거리 증가'
 },
 moonstone:{
  ko:'문스',ev:'별빛 촬영가 문스',color:'#ccede8',speed:7,kb:3,windup:.7,duration:1.3,
  role:'고대종 장거리 개체 딜러 · 정지 · 고대의 저주 무효',
  profile:'103번, 여성. 천체사진가. 카메라의 섬광으로 한 대상을 저격하고 고대종을 멈춰 세운다.',
  extra:{attackClass:'개체',immune:{curse:true},statusVs:['ancient'],freezeDuration:3},
  forms:[
   {hp:32000,atk:15000,cost:1200,range:460,interval:3.5,wait:25,abilities:{strongVs:['ancient'],freezeChance:.2}},
   {hp:94000,atk:56000,cost:4800,range:590,interval:5,wait:90,abilities:{massiveVs:['ancient'],freezeChance:.4}}
  ],
  evolution:'고대종 엄청 강하다가 초데미지로 변경 · 정지 확률 40% · 사거리 증가'
 },
 candy:{
  ko:'캔디',ev:'사탕 장인 캔디',color:'#e862a3',speed:11,kb:3,windup:.5,duration:1.2,series:'푸드 러쉬',art:'orchard-allies93',
  role:'에이리언 맷집 · 범위 밀치기·느리게 · 베리어 브레이커',
  profile:'131번, 여성. 수제 사탕 장인. 끈적한 사탕으로 에이리언을 밀어내고 발을 묶는다.',
  extra:{area:true,attackClass:'범위',resistVs:['alien'],statusVs:['alien'],blowVs:['alien']},
  forms:[
   {hp:30000,atk:5000,cost:950,range:330,interval:3.2,wait:20,abilities:{barrierBreak:.4,blowChance:.2,slowChance:.6,slowDuration:2}},
   {hp:88000,atk:18000,cost:3800,range:450,interval:4,wait:72,abilities:{barrierBreak:1,blowChance:.4,slowChance:1,slowDuration:3.5}}
  ],
  evolution:'배리어 브레이커 100% · 밀치기 40% · 느리게 100%, 기본 3.5초 · 사거리 증가'
 },
 appleblossom:{
  ko:'애플 블로섬',ev:'과수원지기 애플 블로섬',color:'#f59d90',speed:10,kb:3,windup:.5,duration:1.2,series:'푸드 러쉬',art:'orchard-allies93',
  role:'에이리언 초데미지·맷집 · 소파동 · 베리어 브레이커',
  profile:'132번, 남성. 사과 과수원지기. 굴러가는 사과로 에이리언 전선을 뚫는다.',
  extra:{area:true,attackClass:'범위',resistVs:['alien'],massiveVs:['alien']},
  forms:[
   {hp:28000,atk:11000,cost:1100,range:300,interval:3.6,wait:24,abilities:{barrierBreak:.4,wave:{chance:.3,level:3,reach:867.5*.034,mult:.2,mini:true}}},
   {hp:80000,atk:38000,cost:4400,range:380,interval:4.4,wait:85,abilities:{barrierBreak:1,wave:{chance:1,level:3,reach:867.5*.034,mult:.2,mini:true}}}
  ],
  evolution:'배리어 브레이커 100% · 소파동 100% · 사거리 증가'
 },
 wheat:{
  ko:'위트',ev:'제분 장인 위트',color:'#d5a85a',speed:14,kb:4,windup:.5,duration:1.2,series:'푸드 러쉬',art:'orchard-allies93',
  role:'에이리언 맷집 고방 · 에이리언·고대종 정지·고대의 저주 · 베리어 브레이커',
  profile:'133번, 남성. 제분사. 밀가루 연막으로 에이리언과 고대종을 멈추고 저주를 건다.',
  extra:{area:true,attackClass:'범위',resistVs:['alien'],statusVs:['alien','ancient']},
  forms:[
   {hp:50000,atk:6000,cost:1050,range:200,interval:2.6,wait:20,abilities:{barrierBreak:.4,freezeChance:.3,freezeDuration:1.5,curseChance:.5,curseDuration:5}},
   {hp:180000,atk:20000,cost:4200,range:240,interval:2.8,wait:75,abilities:{barrierBreak:1,freezeChance:.5,freezeDuration:2,curseChance:1,curseDuration:10}}
  ],
  evolution:'배리어 브레이커 100% · 정지 50%, 기본 2초 · 고대의 저주 100%, 10초'
 },
 shadow:{
  ko:'섀도',ev:'그림자 연출가 섀도',color:'#66517e',speed:8,kb:3,windup:.9,duration:1.55,
  series:'인스톨 연합',art:'shadow100',
  role:'악마 초데미지 · 원거리 범위 · 열파 무효 · 2진 실드 브레이커',
  profile:'148번, 여성(트랜스젠더). 그림자극 연출가. 투사기로 만든 그림자를 전선 뒤쪽에 보내 악마 무리를 공격한다.',
  extra:{area:true,attackClass:'원거리 범위',surgeImmune:true,massiveVs:['aku']},
  forms:[
   {hp:30000,atk:9500,cost:1200,range:350,zone:[220,480],interval:4.4,wait:28,abilities:{}},
   {hp:90000,atk:52000,cost:4350,range:440,zone:[250,700],interval:5.5,windup:1.3,duration:1.95,wait:86,abilities:{shieldBreak:1}}
  ],
  evolution:'실드 브레이커 100% · 체력·공격력 증가 · 타격 범위 확대 · 선딜 0.9초 → 1.3초'
 }
};
for(const [id,config] of Object.entries(SKY_ALLIES93)){
 const base=config.forms[0];
 Object.assign(config,{hp:base.hp,atk:base.atk,cost:base.cost,range:base.range,interval:base.interval,wait:base.wait,series:config.series||'하늘 탐사대'});
 for(const form of [1,2]){
  const row=(y,count)=>Array.from({length:count},(_,i)=>[i*240,y*200,240,200,143,0]);
  RELEASE90_ART[id+'_'+form]={
   sheet:'assets/'+(config.art||'sky-allies93')+'/'+id+'-'+form+'.svg',sheetSize:[2880,800],
   scale:form===1?.39:.49,left:32,bodyWidth:64,groundAnchor:true,flip:false,continuousAttack:true,
   idle:row(0,6),walk:row(1,8),attack:row(2,12),hurt:row(3,4),walkStep:.1,idleStep:.2,strike:5
  };
 }
}
function skyAlly93Stats(id,stats,level){
 const form=SKY_ALLIES93[id].forms[stats.evolved?1:0];
 const base=data.units[id],target=LV20_TARGET[id];
 const growth=(key,lv)=>key==='hp'
  ?levelMult(base.hp,target.hp,lv,HP_CURVE,HP_LV10_MULT)*overMult(lv)
  :levelMult(base.atk,target.atk,lv,1,null,ATK_SLOPE[id])*overMult(lv);
 const n=chapterBonusCount();
 for(const key of ['hp','atk']){
  const treasure=(1+CHAPTER_BONUS[key]*n)/(1+CHAPTER_BONUS[key]*3);
  stats[key]=Math.round(form[key]*growth(key,level)/growth(key,30)*treasure);
 }
 Object.assign(stats,form.abilities,{
  ally93:true,
  range:form.range*ALLY_RANGE80_UNIT,cost:ch1Cost(form.cost),interval:form.interval,
  cooldown:Math.round((form.wait+CHAPTER_BONUS.research*(3-n))*100)/100,
  blindSpot:!!form.zone
 });
 if(form.windup){stats.windup=form.windup;stats.attackDuration=form.duration;}
 if(form.zone)[stats.zoneMin,stats.zoneMax]=form.zone.map(value=>value*ALLY_RANGE80_UNIT);
 return stats;
}
// 도감: 소파동을 파동과 구분하고 워프·고대의 저주 무효를 능력 목록에 적는다.
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){
 const a=before.apply(this,arguments);if(!s.ally93)return a;
 const list=a.map(x=>s.wave?.mini?x.replace('확률의 파동','확률의 소파동'):x);
 if(s.immune?.warp)list.push('워프 무효.');
 if(s.immune?.curse)list.push('고대의 저주 무효.');
 if(s.shieldBreak)list.push('실드 브레이커 '+Math.round(s.shieldBreak*100)+'%: 악마 실드를 바로 깨고 피해를 준다.');
 if(s.curseChance)list.push('고대의 저주 '+Math.round(s.curseChance*100)+'%, '+s.curseDuration+'초.');
 return list;
};}
