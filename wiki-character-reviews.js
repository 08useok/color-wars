// Presentation only. Each review combines authored tactics with live form stats.
const wikiReviewEscape=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wikiReviewNumber=n=>Number(n).toLocaleString('ko-KR',{maximumFractionDigits:2});
const wikiReviewPercent=n=>wikiReviewNumber(n*100)+'%';
const wikiReviewRange=n=>wikiReviewNumber(catRange(n));
function wikiReviewTraits(list){return (list||[]).map(t=>t==='alien'?'<span class="wiki-trait-alien">에이리언</span>':wikiReviewEscape(TRAIT_TARGET[t]||t)).join('·');}
function wikiReviewValue(n,kind='damage'){return typeof codexHighStat==='function'?codexHighStat(n,kind):wikiReviewNumber(n);}
function wikiReviewFormStats(type,form,noTalents=false){
 const owned=trueForms,choice=typeof ALLY_FORM_CHOICE!=='undefined'?ALLY_FORM_CHOICE:null,had=choice&&Object.hasOwn(choice,type),oldChoice=choice?.[type];
 const talents=typeof talent81!=='undefined'&&talent81[type],hasTalents=talents&&typeof talents==='object';
 try{
  if(form<3)trueForms=owned.filter(id=>id!==type);
  if(choice){if(form===2)choice[type]=2;else delete choice[type];}
  if(noTalents&&hasTalents)talent81[type]=Object.fromEntries(Object.keys(talents).map(k=>[k,0]));
  return codexReviewStats(type,form!==1);
 }finally{trueForms=owned;if(choice){if(had)choice[type]=oldChoice;else delete choice[type];}if(noTalents&&hasTalents)talent81[type]=talents;}
}
function wikiReviewStrength(type,s){
 const n=wikiReviewNumber,p=wikiReviewPercent,traits=wikiReviewTraits,a=[];
 // Do not infer a role from a grade or test rank.
 if(['red','yellow','white','mintcyan','marchyellow','explorermintcyan','ash'].includes(type))a.push('현재 가격 <b>'+n(s.cost)+'원</b>, 생산 대기 <b>'+n(s.cooldown)+'초</b>를 기준으로 앞줄을 보충한다.');
 const damageTargets=(s.extremeVs||s.massiveVs||[]).filter(t=>t!=='metal');
 if(damageTargets.length)a.push(traits(damageTargets)+'에게 '+(s.extremeVs?'극데미지':'초데미지')+'를 줘, 해당 속성의 적을 처리하는 데 공격 한 번의 가치가 커진다.');
 if(s.strongVs?.length||s.resistVs?.length)a.push('특효 대상('+traits(s.resistVs||s.strongVs)+')을 상대로 '+(s.resistVs?'받는 피해를 줄여 앞줄을 유지한다.':'주는 피해와 받는 피해 양쪽에서 이득을 얻는다.'));
 if(s.redStrong)a.push('빨간 적에게 주는 피해와 받는 피해에서 이득을 얻어, 해당 속성과 직접 교전할 때 공방 능력을 함께 활용한다.');
 if(s.floatStrong)a.push('떠 있는 적과의 교전에서 공격·방어 효율이 높아진다.');
 const target=s.statusVs?.length?'대상('+traits(s.statusVs)+')':'메탈을 제외한 적';
 if(s.freezeChance)a.push(target+'을 <b>'+p(s.freezeChance)+'</b> 확률로 기본 <b>'+n(s.freezeDuration)+'초</b> 멈춘다. 적의 이동과 공격을 함께 끊어 후속 타격 기회를 만든다.');
 if(s.slowChance)a.push(target+'을 <b>'+p(s.slowChance)+'</b> 확률로 기본 <b>'+n(s.slowDuration)+'초</b> 느리게 한다. 접근을 늦추는 효과이며 적의 공격 자체를 막지는 않는다.');
 if(s.atkDownPct)a.push(target+'의 공격력을 <b>'+p(s.atkDownChance??1)+'</b> 확률로 기본 <b>'+n(s.atkDownDuration)+'초</b> 동안 '+p(1-s.atkDownPct)+'로 낮춘다. 같은 적과 싸우는 다른 아군의 생존도 함께 돕는다.');
 if(s.curseChance)a.push(target+'에게 <b>'+p(s.curseChance)+'</b> 확률로 기본 <b>'+n(s.curseDuration)+'초</b> 저주를 걸어, 저주로 봉인할 수 있는 특수 능력을 잠시 막는다.');
 if(s.intervalUpChance)a.push('공격 주기 증가로 대상 적의 반격 빈도를 낮춘다. 이동을 멈추는 효과는 아니므로 별도의 전선 유지가 필요하다.');
 if(s.wave)a.push('직접 타격에 더해 '+(s.wave.level?n(s.wave.level)+'레벨 ':'')+(s.wave.mini?'소파동을 ':'파동을 ')+p(s.wave.chance)+' 확률로 발생시킨다. 파동이 통하는 전선에서는 앞의 적을 때리면서 뒤쪽 적에게도 피해를 보낼 수 있다.');
 if(s.surge)a.push('발생한 열파 안에 적이 머물면 직접 타격 이후에도 추가 피해를 넣는다. 밀치기로 적을 열파 밖으로 옮기는 편성은 실제 적중 횟수를 살펴야 한다.');
 if(s.pierce)a.push('한 타격에 '+(Number.isFinite(s.pierce)?n(s.pierce)+'명':'범위 안 모든 적')+'까지 관통한다.'+(s.pierceGrowth>1?' 뒤쪽 관통 대상의 피해가 커져 적이 여러 겹으로 서 있는 전선에서 공격 가치가 높아진다.':' 앞의 적에 막히는 개체 딜러보다 뒤쪽 적을 함께 견제하기 좋다.'));
 if(s.boomerang)a.push('부메랑이 나갈 때와 돌아올 때 모두 적중할 수 있다. 왕복 중 표적이 이동하면 두 차례의 피해를 전부 얻지는 못한다.');
 if(s.critChance)a.push('크리티컬 확률은 <b>'+p(s.critChance)+'</b>다. '+(s.critChance>=1?'맞힌 타격에는 확정 크리티컬이 적용되어 메탈 상대 불발 위험을 줄인다.':'타격 기회를 여러 번 확보할수록 크리티컬 불발에 따른 처치 시간의 흔들림을 줄일 수 있다.'));
 if(s.metalKiller)a.push(s.metalKiller===1?'메탈 킬러로 정상 적중한 메탈을 남은 체력에 관계없이 마무리한다. 공격 무효나 타격 실패까지 무시하는 능력은 아니다.':'메탈 킬러로 남은 체력에 비례한 피해를 보탠다. 일반 속성 특효와 달리 메탈의 체력에 따라 피해량이 달라진다.');
 if(s.killGold)a.push('직접 처치한 적에게서 얻는 보상금은 <b>'+n(1+s.killGold)+'배</b>다. 마지막 타격을 가져오면 다음 고방과 딜러의 생산 자금을 회수할 수 있다.');
 if(s.zombieKiller)a.push('좀비 킬러로 직접 마무리한 좀비의 부활을 막는다. 다른 아군이 마지막 타격을 주면 이 능력으로 부활을 차단할 수 없다.');
 if(s.waveBlock)a.push('<b>파동 스토퍼</b>로 적 파동이 뒤쪽으로 이어지는 것을 막아 후방 아군을 보호한다.');
 if(s.waveImmune||s.surgeImmune)a.push([s.waveImmune?'파동':null,s.surgeImmune?'열파':null].filter(Boolean).join('·')+' 피해를 받지 않아 추가 공격이 거센 전선에서도 자신의 공격 기회를 유지하기 좋다.');
 if(s.survive)a.push('<b>'+p(s.survive)+'</b> 확률로 치명적인 피해에서 살아남는다.'+(s.surviveOnce?' 출격한 개체당 한 번만 적용된다.':'')+' 생존 뒤에도 체력은 거의 남지 않으므로 다음 생산으로 앞줄을 이어 줘야 한다.');
 if(s.dodge)a.push((s.dodge.vs?.length?traits(s.dodge.vs)+'의 공격을 받을 때 ':'피격 시 ')+'<b>'+p(s.dodge.chance)+'</b> 확률로 <b>'+n(s.dodge.duration)+'초</b> 공격 무효를 노린다. 발동 전에 받은 피해나 대상 밖의 공격까지 막는 능력은 아니다.');
 if(s.savageChance)a.push('혼신의 일격은 <b>'+p(s.savageChance)+'</b> 확률로 피해를 '+n(s.savageMult||3.5)+'배로 늘린다. 크리티컬과는 다른 능력이다.');
 if(s.strengthen)a.push('체력이 '+p(s.strengthen.at)+' 이하일 때 공격력이 '+n(s.strengthen.mult)+'배가 된다. 체력을 일부러 잃기보다 생존한 개체가 반격할 시간을 확보하는 편이 좋다.');
 if(s.castleMult>1)a.push('성에는 피해가 <b>'+n(s.castleMult)+'배</b>로 들어가 성 파괴 담당으로 활용할 수 있다.');
 if(!a.length)a.push('사거리 <b>'+wikiReviewRange(s.range)+'</b>, 공격 주기 <b>'+n(s.interval)+'초</b>를 이용해 '+(s.area||s.splash||s.dash?'적 무리에':'한 대상에')+' 피해를 누적한다.');
 // Keep the prose focused; the complete conditions remain in the ability details.
 return a.slice(0,4).join(' ');
}
function wikiReviewWeakness(type,s){
 const n=wikiReviewNumber,parts=[],blind=hasBlindSpot(s)?(s.zoneMin??s.range*DEAD_ZONE_RATIO):(s.zoneMin||0);
 if(blind>0)parts.push('안쪽 <b>'+wikiReviewRange(blind)+'</b>까지는 사각지대다. 빠르게 파고드는 적을 다른 아군으로 막아야 한다.');
 else if(catRange(s.range)<=300)parts.push('사거리 <b>'+wikiReviewRange(s.range)+'</b> 안에서 교전해야 하므로, 긴 사거리의 적에게 접근하는 동안 먼저 피해를 받을 수 있다.');
 else parts.push('사거리가 '+wikiReviewRange(s.range)+'보다 긴 적이나 앞줄을 넘어오는 공격에는 안전한 공격 위치를 잃을 수 있다.');
 if(!s.area&&!s.splash&&!s.pierce&&!s.dash&&!s.boomerang)parts.push('개체 공격은 앞의 잡몹에 소모될 수 있으므로 범위 딜러와 역할을 나누는 편이 좋다.');
 if(s.interval>=4)parts.push('공격 주기 '+n(s.interval)+'초 사이에 표적이 이동하거나 공격을 취소당하면 타격 손실이 크다.');
 else if(s.windup>=.5)parts.push('선딜 '+n(s.windup)+'초 동안 밀려나거나 쓰러지면 예정된 타격을 놓칠 수 있다.');
 if((s.freezeChance&&s.freezeChance<1)||(s.critChance&&s.critChance<1)||(s.barrierBreak&&s.barrierBreak<1))parts.push('확률 능력은 필요한 순간에 실패할 수 있어, 발동 한 번에 전선 유지나 처치를 전부 맡기면 불안정하다.');
 if(s.onlyTraitless)parts.push('공격 대상은 무속성 적과 성으로 제한되어 다른 속성의 적은 별도로 처리해야 한다.');
 if((s.massiveVs||s.extremeVs||s.resistVs||s.strongVs||s.statusVs)?.length)parts.push('지정된 속성 밖의 적에게는 같은 특화 효과를 기대하기 어렵다.');
 if(s.cooldown>=30)parts.push('생산 대기도 '+n(s.cooldown)+'초이므로 잃은 개체를 곧바로 다시 보충하기 어렵다.');
 return parts.slice(0,3).join(' ');
}
function wikiReviewRivals(type,s){
 const peers={
 red:'레드와 옐로우는 서로 교체하기보다 생산 대기의 빈틈을 메우며 함께 앞줄을 유지하는 식으로 활용할 수 있다.',
 yellow:'레드와 번갈아 생산하면 한 종류의 재생산 대기 때문에 전선이 비는 것을 줄일 수 있다.',
 brown:'피치는 빠른 공격으로 화력을 보태는 천사 딜탱이고, 브라운은 공격을 받아내는 역할에 무게가 실린다. 공격과 탱킹 중 부족한 쪽에 맞춰 선택한다.',
 peach:'브라운과 비교할 때 피치는 짧은 공격 간격으로 직접 피해를 보태는 비중이 크다. 적의 공격을 받아내는 역할과 마무리 화력을 구분해 편성한다.',
 coral:'카키의 후방 저격과 코랄의 반복 투입을 비교해 선택할 수 있다. 긴 사거리만 필요한지, 적 무리까지 함께 공격해야 하는지는 현재 진화 형태에 맞춰 판단한다.',
 khaki:'코랄과 같은 떠 있는 적 딜러라도 공격 범위·가격·생산 대기가 다르다. 후방에서 오래 공격할 자리를 만들 수 있는지가 선택의 기준이다.',
 cream:'베이지의 정지는 적의 이동과 공격을 모두 끊고, 크림의 느리게는 접근 속도를 낮춘다. 적에게 이미 맞고 있는 상황과 접근을 늦춰야 하는 상황을 구분해 선택한다.',
 beige:'크림의 느리게와 달리 정지는 적의 공격도 끊는다. 대신 정지가 빗나갔을 때 앞줄을 버틸 고방과 함께 운용하는 편이 좋다.',
 midnight:'길리먼 블루는 에이리언 정지에 초데미지도 더하는 딜러다. 미드나잇은 가격·생산 대기·현재 공격 범위를 비교해 저렴한 제어 슬롯으로 선택할 수 있다.',
 lightcream:'그레이프프루트 펄프와 비교할 때 크리티컬 확률뿐 아니라 한 번의 피해, 공격 간격, 접근 거리를 함께 확인해야 한다.',
 herbmint:'검도 네이비·연금 퍼플이 처치를 맡는 동안 허브 민트는 접근을 늦추는 식으로 역할을 나눌 수 있다.',
 kendonavy:'허브 민트의 느리게나 리듬 핑크의 정지를 붙이면 짧은 사거리에서 크리티컬을 여러 번 시도할 시간을 확보하기 좋다.',
 alchemypurple:'빠르게 여러 번 시도하는 검도 네이비와 달리, 연금 퍼플은 메탈이 겹친 범위에 한 번의 크리티컬을 맞히는 가치를 노린다.',
 smoke:'슬레이트는 좀비를 밀어 거리를 벌리고 스모크는 움직임을 멈춘다. 적을 죽이지 않아야 하는 공략인지, 부활을 막아야 하는 공략인지 먼저 확인한다.',
 slate:'스모크의 정지는 좀비를 제자리에 붙잡고, 슬레이트의 밀치기는 위치를 바꾼다. 후속 딜러가 원하는 공격 거리에 맞춰 선택한다.',
 blossom:'애프리와 비교하면 블로섬은 천사·좀비, 애프리는 고대종·좀비를 담당한다. 블로섬에는 좀비 킬러가 없으므로 부활 차단을 별도로 준비해야 한다.',
 apricot:'블로섬의 천사·좀비 대응과 달리 애프리는 고대종·좀비 및 부활 차단을 함께 맡는다. 등장 속성과 저주 유무에 맞춰 선택할 수 있다.',
 ocean:'아이언의 근접 좀비 교전과 달리 오션은 후방에서 에이리언·좀비에게 범위 화력을 제공하는 쪽에 무게가 실린다.'
 };
 const pieces=[];if(peers[type])pieces.push(peers[type]);
 if(type==='lava'&&s.trueForm)pieces.push('<b>왕부리 새 카운터</b>로 기용할 수 있다. 다만 확률적인 공격 무효와 파동 무효는 다른 능력이며, 뒤쪽 아군까지 파동으로부터 보호하지는 않는다.');
 if(type==='crisp'&&s.trueForm&&s.waveImmune)pieces.push('배틀 코알락교처럼 빨간 적과 파동이 겹치는 교전에서 특화 공방과 파동 무효를 함께 활용할 수 있다. 적의 직접 공격까지 무효가 되는 것은 아니다.');
 if(type==='salmon'&&s.trueForm)pieces.push('보스는 끌어오지 못하지만 보스에게 주는 피해는 30% 늘어난다. 기본 캐릭터의 초기 3진이자 <b>최초로 파동 스토퍼를 가진 캐릭터</b>라는 특징도 있다.');
 if(type==='raspberry'&&s.trueForm)pieces.push('<strong class="wiki-review-emphasis">사각지대가 없어 바로 앞의 적도 타격한다.</strong> 관통 순번에 따른 피해 증가와 표적까지의 거리에 따른 피해 구간은 별개의 조건이다.');
 if(type==='garnet'&&s.evolved&&s.atk*(s.castleMult||1)>=77777)pieces.push('현재 표시 기준의 한 방 피해로 <b>고수의 큐비즘</b>의 체력 77,777인 성을 부술 수 있다. 실제 공략에서는 잡몹을 정리하고, 다른 아군이 먼저 성을 건드리지 않도록 출격을 조절해야 한다.');
 return pieces.join(' ');
}
function wikiReviewEvolution(type,s){
 if(!s.evolved)return '';
 const third=!!s.trueForm,base=wikiReviewFormStats(type,third?2:1,true),current=third?wikiReviewFormStats(type,3,true):s,n=wikiReviewNumber,p=wikiReviewPercent,changes=[];
 const release=third&&((typeof TRUE_FORM_REVIEW_RELEASE!=='undefined'&&TRUE_FORM_REVIEW_RELEASE[type])||WIKI_REVIEW_RELEASE_FAMILIES.find(([,ids])=>ids.includes(type))?.[0]);
 const pending=third&&((typeof THIRD810!=='undefined'&&THIRD810[type])||type==='crisp');
 let text=pending?'8.10.0 버전에 3진이 추가되었다. ':release?wikiReviewEscape(release)+' 버전에 3진이 추가되었다. ':third?'3진에서는 ':'';
 if(third&&current.hp===base.hp&&current.atk===base.atk)text+='체력과 공격력은 그대로다.';
 else if(third&&current.hp===base.hp)text+='체력은 그대로이고 공격력은 <b>'+n(Math.round(current.atk/base.atk*100))+'%</b>가 된다.';
 else text+='체력과 공격력이 각각 <b>'+n(Math.round(current.hp/base.hp*100))+'%</b>, <b>'+n(Math.round(current.atk/base.atk*100))+'%</b>가 된다.';
 if(third&&WIKI_THIRD_TACTICS91[type]){
  const change={
   maroon:'빨간 적 느리게 확률이 55%에서 <b>100%</b>로 올랐다. <b>50% 확률로 공격력 다운</b>을 걸고 <b>파동 무효</b>도 얻었다.',
   silver:'인식 사거리는 그대로이고 <b>전방 타격 범위가 30 늘었다.</b>',
   plum:'사거리가 520에서 <b>570</b>으로 늘고 <b>원거리 범위 공격</b>으로 바뀌었다. 천사에게 공격력 다운을 걸 확률이 65%에서 <b>100%</b>로 올랐다.',
   charcoal:'공격 간격 증가 대상에 <b>고대종</b>이 추가됐다. 검은 적과 고대종을 <b>50% 확률로 밀쳐낸다.</b>'
  };
  return '<h4>3단 진화</h4><p>'+text+' '+change[type]+'</p>';
 }
 if(current.interval<base.interval-1e-8)changes.push('공격 주기가 '+n(base.interval)+'초에서 <b>'+n(current.interval)+'초</b>로 줄어 타격 공백이 짧아졌다.');
 if(Math.abs(current.range-base.range)>1e-8)changes.push('사거리는 '+wikiReviewRange(base.range)+'에서 <b>'+wikiReviewRange(current.range)+'</b>으로 '+(current.range>base.range?'늘어 접근 부담을 줄인다.':'줄어 전선 가까이에서 교전해야 한다.'));
 if(current.cooldown<base.cooldown-1e-8)changes.push('생산 대기가 '+n(base.cooldown)+'초에서 <b>'+n(current.cooldown)+'초</b>로 줄어 잃은 개체를 보충하기 쉬워졌다.');
 if(current.cost<base.cost)changes.push('가격도 '+n(base.cost)+'원에서 <b>'+n(current.cost)+'원</b>으로 내려 반복 투입 부담을 줄였다.');
 if(current.area&&!base.area&&!base.splash&&!base.pierce&&!base.dash&&!base.boomerang)changes.push('개체 공격에서 <b>범위 공격</b>으로 바뀌어 겹친 적을 함께 타격할 수 있다.');
 const count=d=>d.hits?.length||(!d.area&&!d.pierce&&!d.dash&&!d.projectile&&!d.boomerang?(d.multiHit||1):1);
 if(count(current)>count(base))changes.push('한 차례 공격이 '+count(base)+'타에서 <b>'+count(current)+'타</b>로 늘었다.');
 for(const[key,label]of [['freezeChance','정지'],['slowChance','느리게'],['atkDownChance','공격력 다운'],['critChance','크리티컬'],['barrierBreak','베리어 파괴'],['blowChance','밀치기'],['survive','생존'],['savageChance','혼신의 일격'],['curseChance','저주']])if((current[key]||0)>(base[key]||0)+1e-8)changes.push(label+' 확률이 '+p(base[key]||0)+'에서 <b>'+p(current[key])+'</b>로 높아졌다.');
 for(const[key,label]of [['freezeDuration','정지'],['slowDuration','느리게'],['atkDownDuration','공격력 다운']])if((current[key]||0)>(base[key]||0)+1e-8)changes.push(label+' 기본 지속시간이 '+n(base[key]||0)+'초에서 <b>'+n(current[key])+'초</b>로 늘었다.');
 for(const[key,label]of [['statusVs','상태 이상'],['massiveVs','초데미지'],['strongVs','엄청 강하다'],['resistVs','맷집']]){const added=(current[key]||[]).filter(t=>!base[key]?.includes(t));if(added.length)changes.push(wikiReviewTraits(added)+'에 대한 <b>'+label+'</b> 대응이 추가되었다.');}
 if(current.wave&&!base.wave)changes.push('<b>파동</b>이 추가되어 후방을 함께 견제할 수 있다.');
 else if(current.wave&&base.wave&&current.wave.reach>base.wave.reach)changes.push('파동의 도달 거리가 늘어 뒤쪽 적을 견제하기 좋아졌다.');
 if(current.surge&&!base.surge)changes.push('<b>열파</b>가 추가되어 적이 머무는 구역에 후속 피해를 남긴다.');
 if(current.windup!==undefined&&current.windup<(base.windup||0))changes.push('선딜이 '+n(base.windup)+'초에서 <b>'+n(current.windup)+'초</b>로 줄어 공격 전의 빈틈을 줄였다.');
 if(current.attackDuration===0&&base.attackDuration>0)changes.push('<b>후딜이 없어져</b> 타격 뒤 회복 동작에 묶이지 않는다. 공격 주기 자체는 별도로 적용된다.');
 if(current.curseDuration&&(current.curseDuration> (base.curseDuration||0)))changes.push('저주의 기본 지속시간은 <b>'+n(current.curseDuration)+'초</b>다.');
 if(current.dodge&&!base.dodge)changes.push((current.dodge.vs?.length?wikiReviewTraits(current.dodge.vs)+' 대상 ':'')+'<b>'+p(current.dodge.chance)+' 확률·'+n(current.dodge.duration)+'초 공격 무효</b>가 추가되었다.');
 for(const[key,label]of [['waveImmune','파동 무효'],['surgeImmune','열파 무효'],['waveBlock','파동 스토퍼'],['zombieKiller','좀비 킬러']])if(current[key]&&!base[key])changes.push('<b>'+label+'</b>를 얻어 대응 수단이 늘었다.');
 const imm={freeze:'정지',slow:'느리게',weaken:'공격력 다운',curse:'고대의 저주',poison:'독',warp:'워프'};for(const[key,label]of Object.entries(imm))if(current.immune?.[key]&&!base.immune?.[key])changes.push('<b>'+label+' 무효</b>가 추가되었다.');
 if(third&&['crystal','raspberry'].includes(type))changes.push('전용 3진 모션은 6.6.0 버전에 추가되었다.');
 return '<h4>'+(third?'3단 진화':'진화 후 변화')+'</h4><p>'+text+'</p>'+(changes.length?'<p>'+changes.join(' ')+'</p>':'');
}
function wikiReviewTalents(type,s){
 if(!s.trueForm||typeof TALENT81_SPEC==='undefined'||!TALENT81_SPEC[type])return '';
 const spec=TALENT81_SPEC[type],bought=talent81[type]||{},maxed=Object.entries(spec).every(([key,[max]])=>(bought[key]||0)>=max);
 const labels=Object.values(spec).map(([,label])=>wikiReviewEscape(label));
 return '<h4>본능</h4><p>'+labels.join(' · ')+'.</p><p>현재 수치는 '+(maxed?'<b>풀본능 기준</b>이다.':'구매한 본능 단계만 반영한다. 미구매 능력을 이미 가진 것으로 계산하지 않는다.')+' 내성은 피해나 상태 이상 시간을 줄이는 효과이며, 해당 능력의 무효와는 구분해야 한다.</p>';
}
function wikiCharacterReview(type,evolved){
 const s=codexReviewStats(type,evolved),e=wikiReviewEscape,n=wikiReviewNumber,reveal=!s.hiddenAbility||codexWiki||futureOpen();
 const intro=reveal?((s.trueForm&&WIKI_THIRD_NOTES91[type])||WIKI_REVIEW_NOTES[type]):'현재 공개된 공격 방식과 사거리로 전선을 보조하는 캐릭터다. 미래편 진입 후 특수 능력 설명이 공개된다.';
 const metrics=codexDirectMetrics(s),numbers=[['체력',wikiReviewValue(s.hp,'hp')],['표시 공격력',wikiReviewValue(s.atk)],['사거리',wikiReviewRange(s.range)],['공격 주기',n(s.interval)+'초'],['선딜',n(s.windup||0)+'초'],['생산 대기',n(s.cooldown)+'초'],['가격',n(s.cost)+'원']];
 if(reveal)numbers.push(['무속성 직접 기대 DPS',wikiReviewValue(metrics.expectedDps,'dps')]);
 const spatial={...s,massiveVs:s.massiveVs?.filter(t=>t!=='metal'),extremeVs:s.extremeVs?.filter(t=>t!=='metal'),push:s.push?catRange(s.push):s.push,pullDistance:s.pull?catRange(s.pullDistance||3):s.pullDistance,blowDistance:s.blowChance?catRange(s.blowDistance||14):s.blowDistance,...(s.wave?{wave:{...s.wave,reach:catRange(s.wave.reach)}}:{})};
 const ability=reveal?codexReviewAbilities(spatial).map(t=>s.metalKiller===1&&t.startsWith('메탈 킬러:')?'메탈 킬러: 정상 적중한 메탈에게 남은 체력 이상인 피해를 적용합니다.':s.dodge?.vs?.length&&t.startsWith('피격 시')?s.dodge.vs.map(t=>TRAIT_TARGET[t]||t).join('·')+'의 공격에 '+t:t):[],specialized=reveal?Object.entries(metrics.traits).filter(([t,v])=>t!=='metal'&&v.dps>metrics.expectedDps*1.001):[];
 if(reveal&&(s.massiveVs?.includes('metal')||s.extremeVs?.includes('metal')))ability.push('메탈에게는 일반 타격 피해 1 제한이 먼저 적용됩니다. 속성 특효만으로 이 제한을 뚫지 못하며 크리티컬이나 메탈 킬러가 필요합니다.');
 const conditions=reveal?'<p>직접 DPS는 크리티컬·혼신의 일격 기대값을 반영한다. '+(s.damageTiers?'가장 큰 직접 피해가 나오는 거리 구간, ':'')+(s.pierce?'관통 첫 대상, ':'')+(s.boomerang?'왕복 명중, ':'')+'타격을 계속 맞히는 조건이며 파동·열파 추가 피해는 따로 본다.</p>':'';
 const tactics=reveal&&s.trueForm&&WIKI_THIRD_TACTICS91[type];
 const assessment=tactics?wikiReviewEvolution(type,s)+tactics.map(line=>'<p>'+e(line)+'</p>').join('')+wikiReviewTalents(type,s):(reveal?'<p>'+wikiReviewStrength(type,s)+'</p>':'')+'<p>'+wikiReviewWeakness(type,s)+'</p>'+(reveal&&wikiReviewRivals(type,s)?'<p>'+wikiReviewRivals(type,s)+'</p>':'')+(reveal?wikiReviewEvolution(type,s)+wikiReviewTalents(type,s):'');
 return '<section class="codex-review codex-consistent-review wiki-character-review" data-character="'+e(type)+'" data-form="'+(s.trueForm?3:s.evolved?2:1)+'"><h3>총평</h3><small>합산 Lv.30 · '+(s.trueForm?'3진':s.evolved?'2진':'1진')+' · 현재 보물 반영 · 세계편 2·3장 가격 · 사거리는 냥코식</small><p><b>'+e(intro||'현재 공격 방식에 맞춰 전선에 투입하는 캐릭터다.')+'</b></p>'+assessment+'<details class="codex-review-figures"><summary>현재 수치와 능력</summary><dl class="codex-review-numbers">'+numbers.map(([label,value])=>'<dt>'+e(label)+'</dt><dd>'+value+'</dd>').join('')+'</dl>'+(specialized.length?'<p>속성별 직접 기대 DPS: '+specialized.map(([t,v])=>wikiReviewTraits([t])+' <b>'+wikiReviewValue(v.dps,'dps')+'</b>').join(' · ')+'.</p>':'')+(ability.length?'<ul>'+ability.map(t=>'<li>'+e(t)+'</li>').join('')+'</ul>':'')+conditions+'</details></section>';
}
allyReview=wikiCharacterReview;
