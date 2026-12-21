// 10.1 울슈레 3진: 철거왕 브론즈 · 전장의 수간호사 터콰이즈 · 버터 성의 주인 버터. 사거리·공격 간격·가격·생산 시간은 2진 그대로다.
// 동작·프로필·도감 역할은 third-forms-100.js의 THIRD100 처리를 함께 쓴다.
const THIRD101={
 bronze:{name:'철거왕 브론즈',hp:1.24,atk:1.24,role:'무속성·떠있는 적·악마 초데미지 · 성·베리어·실드 파괴 · 워프 무효',text:'건물을 지키던 안전기사였지만 힘이 너무 세졌다. 살짝 두드려도 전부 부서져서, 이제는 아예 부수는 일을 맡는다. 무속성·떠있는 적·악마·에이리언과 성만 노린다.',
  weak:'개체 공격이고 공격 간격이 6초로 길어 잡몹이 많으면 보스를 때리기 어렵다. 빨간 적·검은 적·천사·메탈·좀비·고대종만 있는 전선에서는 공격하지 않는다.',
  bonus:{onlyTraitless:false,onlyTargets:['traitless','floating','aku','alien'],massiveVs:['traitless','floating','aku'],barrierBreak:1,shieldBreak:1,immune:{warp:true}}},
 turquoise:{name:'전장의 수간호사 터콰이즈',hp:1.6,atk:1.8,role:'악마·떠있는 적 맷집 · 공격 무효 50% · 파동·열파·정지·느리게·독 무효',text:'어떤 병도 옮지 않고, 어떤 공격도 쉽게 맞지 않는다. 악마 앞에서도 하트 방패를 들고 침착하게 환자를 지킨다.',
  weak:'사거리가 짧아 적의 공격 범위 안에서 싸운다. 공격 무효는 확률이라 연달아 맞을 수 있고, 맷집은 악마와 떠있는 적에게만 통한다.',
  bonus:{resistVs:['aku','floating'],dodge:{chance:.5,duration:2.5},immune:{freeze:true,slow:true,poison:true}}},
 butter:{name:'버터 성의 주인 버터',hp:1.4,atk:1.7,role:'모든 적 느리게 100% · 밀치기·파동·열파 무효',text:'끈적한 버터로 성을 쌓았다. 한 번 닿으면 누구도 빨리 움직이지 못하고, 파도와 열기에도 녹지 않는다.',
  weak:'느리게는 적의 공격을 멈추지 않고, 느리게 무효인 적에게는 통하지 않는다. 사거리가 짧아 먼 곳에서 때리는 적에게 약하다.',
  bonus:{slowChance:1,waveImmune:true,surgeImmune:true}}
};
{
 for(const [id,s] of Object.entries(THIRD101)){
  THIRD100[id]=s;TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.hp;TRUE_FORM_ATK_MULT[id]=s.atk;TRUE_FORM_BONUS[id]=s.bonus;
  NEW_ATLASES[id].true=THIRD101_ATLASES[id];
  try{
   const saved=SAVE_BOOT89.trueForms;
   if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}
  }catch{}
 }
 // 울슈레 등록 파일(ubers-yellow·ubers-turquoise)이 3진을 막아 둔 세 명만 연다.
 const own=id=>Object.hasOwn(THIRD101,id);
 const hasBefore=hasTrueForm;
 hasTrueForm=function(id){return own(id)?(typeof ALLY_FORM_CHOICE==='undefined'||ALLY_FORM_CHOICE[id]!==2)&&trueFormAssetReady(id)&&trueFormOpen(id)&&trueForms.includes(id):hasBefore(id);};
 const canBefore=canTrueForm;
 canTrueForm=function(id){
  if(!own(id))return canBefore(id);
  if(!trueFormAssetReady(id)||!trueFormOpen(id)||trueForms.includes(id)||!allyUnlocked(id)||data.units[id].noEvolve||(training.levels[id]||1)<LV_MAX)return false;
  const c=trueFormCost(id),col=fruitColorOf(id);
  return (catfruit.fruit[col]||0)>=c.fruit&&(catfruit.seed[col]||0)>=c.seed&&catfruit.epic>=c.epic&&training.xp>=c.xp;
 };
 const nameBefore=unitDisplayName;
 unitDisplayName=function(id,third=false,evolved=false){return own(id)&&third?THIRD101[id].name:nameBefore(id,third,evolved);};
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
 // 브론즈 3진: 정해진 속성만 노린다. 속성이 둘인 적은 하나라도 맞으면 때린다.
 const listed=(v,list)=>{const t=traitsOf(data.units[v.type]);return t.length?t.some(x=>list.includes(x)):list.includes('traitless');};
 const targetBefore=target;
 target=function(u){
  const list=u.ally&&(u.stats||data.units[u.type]).onlyTargets;
  if(!list)return targetBefore.apply(this,arguments);
  return game.units.filter(v=>v.hp>0&&v.kbTime<=0&&!v.emerging&&!v.ally&&u.x-v.x>=-1&&listed(v,list)).sort((a,b)=>Math.abs(a.x-u.x)-Math.abs(b.x-u.x))[0];
 };
 // 기본 traitMult는 속성 없는 적을 건너뛰어 무속성 초데미지가 빠진다(allies-90.js는 9.0 동료에게만 적용).
 const multBefore=traitMult;
 traitMult=function(own,other){
  const r=multBefore.apply(this,arguments);
  if(own?.onlyTargets&&own.massiveVs?.includes('traitless')&&other&&!traitsOf(other).length)r[0]*=3;
  return r;
 };
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){
  const b=badgesBefore.apply(this,arguments);
  if(d.onlyTargets)b.push('무속성·떠있는 적·악마·에이리언과 성만 공격');
  if(d.trueForm&&d.immune?.poison&&!b.some(x=>x.includes('독')))b.push('독 무효');
  if(d.trueForm&&d.immune?.warp&&!b.some(x=>x.includes('워프')))b.push('워프 무효');
  return b;
 };
 if(typeof codexDirectMetrics==='function'){
  const before=codexDirectMetrics;
  codexDirectMetrics=function(s){const m=before.apply(this,arguments);if(s.onlyTargets)for(const k in m.traits)if(!s.onlyTargets.includes(k))m.traits[k].dps=0;return m;};
 }
 if(typeof codexReviewAbilities==='function'){
  const before=codexReviewAbilities;
  codexReviewAbilities=function(s){
   const a=before.apply(this,arguments);
   if(s.onlyTargets)a.push('무속성 적, 떠있는 적, 악마, 에이리언과 성만 공격합니다. 다른 속성만 가진 적은 지나칩니다.');
   if(s.onlyTargets&&s.shieldBreak)a.push('실드 브레이커 100%: 악마 실드를 바로 깨고 피해를 줍니다.');
   return a;
  };
 }
 if(typeof codexReviewAssessment==='function'){
  const before=codexReviewAssessment;
  codexReviewAssessment=function(id,s){const c=s.trueForm&&own(id)&&THIRD101[id];return c?{strength:c.text,weakness:c.weak,use:'세계편 3장 달 클리어 후 Lv.'+LV_MAX+'·개다래·XP로 진화한다. '+c.role+' 역할로 편성한다.'}:before.apply(this,arguments);};
 }
 renderTraining();renderNewButtons();renderDeckButtons();
}
