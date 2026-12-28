// 10.3 3진 9명: 레어 콘, 슈퍼 레어 길리먼 블루·그레이프프루트 펄프·아틀라스 레드(고대종 대항, 고대 개다래 2), 울슈레 바나나·스프링·레인보우·프리즘·제이드.
// 확정 능력은 docs/3진-아종/10.3-*-그림-요청-2026-12-27.md. 적지 않은 값(가격·생산·간격 등)은 2진 그대로다. 체력·공격력은 2진 대비 배율.
// ancient-catfruit-103.js가 진화 재료를 덧붙이므로 반드시 그보다 먼저 불러온다.
const THIRD103={
 korn:{name:'팝콘 축제 사장 콘',hp:77000/48300,atk:21000/13283,role:'초장거리 개체 · 좀비 킬러 · 격파 머니 2배 · 파동 무효',text:'팝콘 대포를 메고 가볍게 뛰어온다. 250~800 사이의 적을 쏘고, 좀비를 다시 일어나지 못하게 한다. 쓰러뜨리면 돈을 두 배로 받는다.',
  weak:'250보다 가까운 적은 때리지 못한다. 한 번에 한 마리만 맞힌다.',bonus:{blindSpot:true,attackClass:'원거리 개체',speed:8,zombieKiller:true,waveImmune:true,killGold:1}},
 cornflower:{name:'고대 행성의 탐사대장 길리먼 블루',hp:103000/64400,atk:31000/22138,role:'에이리언·고대종 초데미지와 정지 · 저주 무효',text:'고대 행성까지 다녀온 탐사대장. 에이리언과 고대종에게 초데미지를 주고 50% 확률로 2초 멈춘다.',
  weak:'한 마리만 때리고, 에이리언과 고대종이 아니면 평범한 딜러다.',bonus:{massiveVs:['alien','ancient'],statusVs:['alien','ancient'],immune:{curse:true}}},
 bittersweet:{name:'고대 화덕의 요리왕 그레이프프루트 펄프',hp:180000/90160,atk:26600/17710,role:'고대종 맷집 · 범위 크리티컬 · 저주 무효',text:'고대 화덕에서 달군 타이어 팬을 휘두른다. 고대종의 공격을 잘 버티고, 55% 크리티컬로 앞의 적을 한꺼번에 때린다.',
  weak:'사거리가 220으로 짧다. 고대종이 아닌 적에게는 맷집이 없다.',bonus:{area:true,attackClass:'범위',resistVs:['ancient'],immune:{curse:true}}},
 claret:{name:'고대 보물선의 대선장 아틀라스 레드',hp:95000/59570,atk:18800/13440,role:'고대종 초데미지 · 3연속 공격 · 격파 머니 2배 · 파동 무효',text:'고대 보물선을 찾아낸 대선장. 고대종에게 초데미지를 세 번 연달아 주고, 쓰러뜨리면 돈을 두 배로 받는다.',
  weak:'한 번에 한 마리를 노리고, 저주는 막지 못한다.',bonus:{massiveVs:['ancient'],killGold:1,waveImmune:true}},
 banana:{name:'스무디 제국의 사장 바나나',hp:210000/140875,atk:80500/40250,role:'에이리언 맷집 · 범위 3연속 · 격파 머니 2배 · 파동·워프·정지 무효',text:'스무디 가게가 제국이 되었다. 큰 믹서기로 세 번 연달아 뿜고, 에이리언의 공격과 방해를 버틴다.',
  weak:'날려버릴 확률이 25%로 낮다. 느리게와 공격력 다운은 막지 못한다.',bonus:{resistVs:['alien'],waveImmune:true,immune:{warp:true,freeze:true}}},
 spring:{name:'천년 묘목원의 주인 스프링',hp:217000/144900,atk:96600/48300,role:'악마 맷집 · 범위 느리게 · 소열파 · 열파·저주·공격력 다운 무효',text:'천 년 묵은 묘목을 돌본다. 악마의 공격과 열파를 버티며, 80% 확률로 적을 3초 느리게 한다.',
  weak:'악마 실드를 바로 깨지는 못한다. 파동과 정지는 막지 못한다.',bonus:{resistVs:['aku'],surgeImmune:true,immune:{curse:true,weaken:true}}},
 rainbow:{name:'모든 빛의 화가 레인보우',hp:1.2,atk:1.2,role:'빨간 적·떠있는 적·메탈·검은 적·천사·에이리언·고대종·악마 초데미지 · 저주 무효',text:'여덟 속성의 적에게 초데미지를 주는 화가. 고대종과 악마까지 그릴 수 있게 되었다.',
  weak:'무속성과 좀비에게는 초데미지가 없다. 메탈은 크리티컬이 없으면 1씩만 깎인다.',bonus:{massiveVs:['red','floating','metal','black','angel','alien','ancient','aku'],immune:{curse:true}}},
 prism:{name:'빛의 총지휘자 프리즘',hp:1.3,atk:1,role:'원거리 범위 · 확정 밀치기 · 파동·정지 무효',text:'모든 빛을 지휘한다. 파동과 정지에 끊기지 않고 멀리서 적 무리를 계속 밀어낸다.',
  weak:'170보다 가까운 적은 때리지 못한다. 밀치기 무효인 적은 밀리지 않는다.',bonus:{waveImmune:true,immune:{freeze:true}}},
 jade:{name:'해상 구조대장 제이드',hp:600000/402500,atk:54000/36225,role:'빨간 적·검은 적 맷집과 정지 · 모든 적 날려버리기 70% · 밀치기 무효',text:'큰 구조 부표를 방패처럼 든다. 모든 적을 70% 확률로 날려버리고, 빨간 적과 검은 적은 70% 확률로 2초 멈춘다.',
  weak:'사거리가 230으로 짧고, 파동·열파·정지는 막지 못한다.',bonus:{blowChance:.7,freezeChance:.7,freezeDuration:2,statusVs:['red','black'],knockbackImmune:true}}
};
{
 const own=id=>Object.hasOwn(THIRD103,id);
 for(const [id,s] of Object.entries(THIRD103)){
  THIRD100[id]=s;TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.hp;TRUE_FORM_ATK_MULT[id]=s.atk;TRUE_FORM_BONUS[id]=s.bonus;
  NEW_ATLASES[id].true=ALLIES103_ATLASES[id];
 }
 // 울슈레 등록 파일이 3진을 막아 둔 캐릭터까지 연다.
 const hasBefore=hasTrueForm;
 hasTrueForm=function(id){return own(id)?(typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id):hasBefore(id);};
 const canBefore=canTrueForm;
 canTrueForm=function(id){
  if(!own(id))return canBefore(id);
  if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
  const c=trueFormCost(id),col=fruitColorOf(id);
  return (catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
 };
 for(const id of Object.keys(THIRD103))try{
  const saved=SAVE_BOOT89.trueForms;
  if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}
 }catch{}
 const nameBefore=unitDisplayName;
 unitDisplayName=function(id,third=false,evolved=false){return own(id)&&third?THIRD103[id].name:nameBefore(id,third,evolved);};
 const trainingBefore=renderTraining;
 renderTraining=function(){
  trainingBefore.apply(this,arguments);
  for(const card of $('#trainingGrid').children){
   const id=card.dataset.type;
   if(!own(id)||trueForms.includes(id)||card.querySelector('.true-btn'))continue;
   const b=document.createElement('button');b.className='true-btn';b.disabled=!canTrueForm(id);b.title=costText(id);
   b.textContent=!trueFormOpen(id)?'3진: 세계편 3장 달 클리어 필요':(training.levels[id]||1)<LV_MAX?'3진: Lv.'+LV_MAX+' 필요':'3진 진화 · '+costText(id);
   b.onclick=()=>evolveTrueForm(id);card.append(b);
  }
 };
 // 콘 3진: 사거리 600, 250~800 구간만 때린다. TRUE_FORM_BONUS의 거리는 뒤에서 옛 단위로 줄어들어 여기서 정한다.
 const statsBefore=unitStats;
 unitStats=function(id,...args){const s=statsBefore(id,...args);if(id==='korn'&&s.trueForm)Object.assign(s,{range:600*.034,zoneMin:250*.034,zoneMax:800*.034});return s;};
 const deadBefore=deadZone;
 deadZone=function(u){return u.ally&&u.type==='korn'&&u.stats?.trueForm?u.stats.zoneMin:deadBefore.apply(this,arguments);};
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment;
  codexReviewAssessment=function(id,s){const c=s.trueForm&&own(id)&&THIRD103[id];return c?{strength:c.text,weakness:c.weak,use:'세계편 3장 달 클리어 후 Lv.'+LV_MAX+'·개다래·XP로 진화한다. '+c.role+' 역할로 편성한다.'}:before.apply(this,arguments);};
 }
 renderTraining();renderNewButtons();renderDeckButtons();
}
