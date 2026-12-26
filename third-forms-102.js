// 10.2 3진 6명. 새 능력은 사용자 지정에 따라 전부 무효다(공격 능력을 더하지 않는다). 사거리·공격 간격·가격과 2진 능력은 그대로다.
// 동작·프로필·도감 역할은 third-forms-100.js의 THIRD100 처리를 함께 쓴다. 배율은 확정 수치 ÷ 2진 수치(Lv.30·보물 완성).
const THIRD102={
 white:{name:'설원의 투수 화이트',hp:72000/48300,atk:5100/3423,role:'값싼 원거리 양산 · 파동·느리게 무효',text:'눈보라 속에서도 공을 던지는 투수. 파동에 앞줄이 쓸리지 않고, 추워도 느려지지 않는다.',
  weak:'한 마리만 때리고 체력이 낮다. 열파와 정지는 막지 못한다.',bonus:{waveImmune:true,immune:{slow:true}}},
 burgundy:{name:'물러서지 않는 검성 버건디',hp:280000/155245,atk:33000/22218,role:'빨간 적 특화 탱커 · 저주·밀치기·공격력 다운 무효',text:'어떤 방해에도 자세가 흐트러지지 않는 검성. 저주에 걸리지 않아 빨간 적에게 강한 힘을 끝까지 지킨다.',
  weak:'사거리가 짧고 한 마리만 때린다. 빨간 적이 아니면 공격과 방어가 평범하다.',bonus:{knockbackImmune:true,immune:{curse:true,weaken:true}}},
 mustard:{name:'강철 광맥의 광부 머스터드',hp:206000/128800,atk:35000/21840,role:'빨간 적 범위 초데미지 · 독·공격력 다운·정지 무효',text:'독가스가 차는 깊은 갱도에서도 곡괭이질을 멈추지 않는다. 빨간 적 무리를 한꺼번에 내리찍는다.',
  weak:'사거리가 짧은 편이고 파동과 열파를 막지 못한다. 빨간 적이 없으면 초데미지가 나오지 않는다.',bonus:{immune:{poison:true,weaken:true,freeze:true}}},
 tangerine:{name:'지옥불 진압대장 탠저린',hp:185000/115920,atk:23000/15295,role:'빨간 적 범위 느리게 · 열파·독·저주 무효',text:'불기둥과 유독 가스를 뚫고 들어가는 대장. 물줄기로 빨간 적 무리를 느리게 만든다.',
  weak:'느리게는 빨간 적에게만 걸리고 적의 공격을 멈추지는 못한다. 파동은 그대로 맞는다.',bonus:{surgeImmune:true,immune:{poison:true,curse:true}}},
 teal:{name:'만능 약학 박사 틸',hp:105000/65568,atk:26000/20108,role:'공격력 다운 · 독·저주·정지·느리게 무효',text:'자기 약으로 온갖 이상한 상태를 막는다. 빨간 적·떠있는 적·검은 적·천사·에이리언의 공격력을 절반으로 낮춘다.',
  weak:'한 마리에게만 약을 쏜다. 메탈·좀비·고대종·악마와 무속성 적의 공격력은 낮추지 못한다.',bonus:{immune:{poison:true,curse:true,freeze:true,slow:true}}},
 royalblue:{name:'대함대의 총수 로열 블루',hp:366000/281750,atk:42000/32200,role:'범위 딜탱 · 파동·열파·밀치기·워프까지 거의 다 무효',text:'함대를 이끄는 총수. 파도에도 불기둥에도 자리를 지키고, 한 번 쓰러질 위기를 버틴 뒤 더 강해진다.',
  weak:'가격이 비싸고 저주와 독은 막지 못한다. 공격력 업은 체력이 절반 아래로 내려가야 켜진다.',bonus:{waveImmune:true,surgeImmune:true,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true,warp:true}}}
};
{
 const own=id=>Object.hasOwn(THIRD102,id);
 for(const [id,s] of Object.entries(THIRD102)){
  THIRD100[id]=s;TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.hp;TRUE_FORM_ATK_MULT[id]=s.atk;TRUE_FORM_BONUS[id]=s.bonus;
  NEW_ATLASES[id].true=ALLIES102_ATLASES[id];
 }
 // 울슈레 등록 파일(ubers-blue)이 3진을 막아 둔 로열 블루까지 연다.
 const hasBefore=hasTrueForm;
 hasTrueForm=function(id){return own(id)?(typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id):hasBefore(id);};
 const canBefore=canTrueForm;
 canTrueForm=function(id){
  if(!own(id))return canBefore(id);
  if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
  const c=trueFormCost(id),col=fruitColorOf(id);
  return (catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
 };
 for(const id of Object.keys(THIRD102))try{
  const saved=SAVE_BOOT89.trueForms;
  if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}
 }catch{}
 const nameBefore=unitDisplayName;
 unitDisplayName=function(id,third=false,evolved=false){return own(id)&&third?THIRD102[id].name:nameBefore(id,third,evolved);};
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
 codexTraitBadges=function(d){
  const b=badgesBefore.apply(this,arguments);
  if(d.trueForm||d.singleAttack)for(const [k,word,label]of [['poison','독','독 무효'],['warp','워프','워프 무효'],['curse','저주','고대의 저주 무효']])
   if(d.immune?.[k]&&!b.some(x=>x.includes(word)&&x.includes('무효')))b.push(label);
  return b;
 };
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment;
  codexReviewAssessment=function(id,s){const c=s.trueForm&&own(id)&&THIRD102[id];return c?{strength:c.text,weakness:c.weak,use:'세계편 3장 달 클리어 후 Lv.'+LV_MAX+'·개다래·XP로 진화한다. '+c.role+' 역할로 편성한다.'}:before.apply(this,arguments);};
 }
 renderTraining();renderNewButtons();renderDeckButtons();
}
