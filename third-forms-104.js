// 10.4 울슈레 3진 3명: 바닐라·에메랄드·앰버. 고대종 대항을 더하고, 재료로 고대 개다래 열매 3·씨앗 5가 더 든다(ancient-seed-104.js).
// 확정 능력은 docs/3진-아종/10.4-10.5-그림-요청-모음-2026-12-30.md. 사거리·공격 간격·가격·생산은 2진 그대로다. 체력·공격력은 2진 대비 배율.
// ancient-catfruit-103.js와 ancient-seed-104.js가 진화 재료 확인을 덧붙이므로 반드시 둘보다 먼저 불러온다.
const THIRD104={
 vanilla:{name:'고대 향료의 조향장 바닐라',hp:157000/120750,atk:78900/56350,role:'에이리언·고대종에게 강함과 확정 정지 · 베리어 파괴 · 저주·정지 무효',text:'고대 향료를 되살린 조향장. 에이리언과 고대종에게 엄청 강하고, 맞은 적을 반드시 3초 멈춘다. 저주와 정지에 걸리지 않는다.',
  weak:'에이리언과 고대종이 아니면 멈추지 못한다. 파동과 열파는 그대로 맞는다.',bonus:{strongVs:['alien','ancient'],statusVs:['alien','ancient'],freezeDuration:3,immune:{curse:true,freeze:true}}},
 emerald:{name:'고대 보석의 명장 에메랄드',hp:193200/161000,atk:115900/96600,role:'고대종에게 강함 · 크리티컬 · 메탈 킬러 · 혼신의 일격 · 저주 무효',text:'고대 보석을 깎는 명장. 고대종에게 엄청 강하고, 30% 확률로 세 배 피해를 준다. 크리티컬과 메탈 킬러로 메탈도 깎는다.',
  weak:'한 번에 한 마리만 때려서 적이 많으면 보스까지 닿기 어렵다.',bonus:{strongVs:['ancient'],savageChance:.3,savageMult:3,immune:{curse:true}}},
 amber:{name:'고대 호박의 수호자 앰버',hp:251200/193200,atk:149700/124775,role:'검은 적·떠있는 적·고대종·좀비 초데미지 · 좀비 킬러 · 빠른 돌격',text:'고대 호박 방패를 들고 빠르게 달려간다. 검은 적, 떠있는 적, 고대종, 좀비 무리에게 초데미지를 주고, 좀비를 다시 일어나지 못하게 한다.',
  weak:'사거리가 150으로 아주 짧다. 저주에 걸리면 초데미지가 사라진다.',bonus:{massiveVs:['black','floating','ancient','zombie'],zombieKiller:true}}
};
{
 const own=id=>Object.hasOwn(THIRD104,id);
 for(const [id,s] of Object.entries(THIRD104)){
  THIRD100[id]=s;TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.hp;TRUE_FORM_ATK_MULT[id]=s.atk;TRUE_FORM_BONUS[id]=s.bonus;
  NEW_ATLASES[id].true=THIRD104_ATLASES[id];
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
 for(const id of Object.keys(THIRD104))try{
  const saved=SAVE_BOOT89.trueForms;
  if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}
 }catch{}
 const nameBefore=unitDisplayName;
 unitDisplayName=function(id,third=false,evolved=false){return own(id)&&third?THIRD104[id].name:nameBefore(id,third,evolved);};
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
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){const b=badgesBefore.apply(this,arguments);if(d.trueForm&&d.immune?.curse&&!b.some(x=>x.includes('저주')&&x.includes('무효')))b.push('고대의 저주 무효');return b;};
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment;
  codexReviewAssessment=function(id,s){const c=s.trueForm&&own(id)&&THIRD104[id];return c?{strength:c.text,weakness:c.weak,use:'세계편 3장 달 클리어 후 Lv.'+LV_MAX+'·개다래·XP로 진화한다. '+c.role+' 역할로 편성한다.'}:before.apply(this,arguments);};
 }
 renderTraining();renderNewButtons();renderDeckButtons();
}
