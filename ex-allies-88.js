// 8.8 신규 EX 2명(128 모노크롬 레인보우·129 선셋). 획득처는 legend-ex-rewards-88.js가 신레전드 첫 클리어 확정 보상으로 등록한다
// (원시에 깃든 혼 → 모노크롬 레인보우, 삽 하나에 건 목숨 → 선셋). 수치는 Lv.30·2진·보물 완성 기준(사용자 승인 2026-11-21),
// 가격·생산은 화면 표시값(세계편 1장 가격 2/3 할인 적용 전 원가 = cost). 그림 좌표는 assets/ex88-motion/game-atlas.js(scripts/prepare-ex88-atlas.cjs).
//   모노크롬 레인보우: 무속성 적에게 맷집(받는 피해 1/4), 넉백 5회, 근접 개체(1진 영사기·2진 방패 치기).
//     무속성 맷집은 resistVs에 'traitless'로 적는다. 저주(ancient-curse.js)가 resistVs를 봉인하므로 함께 풀리고, 덱 편집의 무속성 대항 목록에도 잡힌다.
//     기존 traitMult는 속성이 없는 적이면 바로 1을 돌려주므로 아래에서 속성 없는 적만 따로 비교한다.
//   선셋: 고대종 초데미지 + 느리게 60%·3초, 원거리 범위(사각지대 없음).
// 반드시 ally-range-80.js·ancient-curse.js·codex-review.js 뒤, legend-ex-rewards-88.js 앞에 불러온다.
const EX88={
 monochromerainbow:{name:'모노크롬 레인보우',color:'#9a9a9a',hp:200000,dps:4000,interval:2.5,speed:5,range:6.8,cost:1350,wait:30,kb:5,
  role:'근접 탱커 · 무속성 맷집',extra:{attackClass:'개체',resistVs:['traitless']},
  profile:'남성. 영사·조명 기사. 흑백 영사기와 접이식 영사막 방패로 무속성 적의 공격을 받아낸다(받는 피해 1/4). 넉백 횟수가 많아 오래 버티지만 공격력은 낮다.',
  evolved:'흰 작업 재킷과 은빛 영사막 방패를 갖췄다. 방패로 앞의 적을 밀어붙이며 전선을 지킨다.'},
 sunset:{name:'선셋',color:'#fd5e53',hp:90000,dps:7000,interval:3,speed:5,range:17,cost:1425,wait:40,kb:3,
  role:'원거리 범위 · 고대종 초데미지 · 느리게',extra:{area:true,attackClass:'원거리 범위',zoneMin:0,zoneMax:22,massiveVs:['ancient'],statusVs:['ancient'],slowChance:.6,slowDuration:3},
  profile:'여성. 일몰 풍경 화가. 노을빛 붓을 휘둘러 멀리 있는 고대종 무리에게 초데미지를 주고 60% 확률로 3초간 느리게 한다. 다른 속성에는 능력이 적용되지 않는다.',
  evolved:'팔레트와 큰 붓을 든 화가 차림. 노을빛 물감을 더 넓게 흩뿌린다.'}
};
for(const [id,s]of Object.entries(EX88)){
 for(const list of [EX_TYPES,EX_GRADE,ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES])if(!list.includes(id))list.push(id);
 // 7.5 울슈레와 같은 환산: Lv.30 성장 × 2진 1.15 × 보물 완성 2.5 = 4.025
 const art=EX88_ATLASES[id],target={hp:s.hp/4.025,atk:s.dps*s.interval/4.025};
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:s.interval,speed:s.speed,range:s.range,cost:s.cost,cooldown:s.wait+3,knockbacks:s.kb,flatCost:true,noRangeGrow:true,
  windup:+(art.attackDuration*art.contactFrames[0]/art.attack.length).toFixed(3),attackDuration:art.attackDuration,...s.extra};
 LV20_TARGET[id]=target;UNIT_NAMES[id]=EX_NAME[id]=s.name;COLORS[id]=s.color;ROLES[id]=s.role;
 PROFILE_TEXT[id]=s.profile;PROFILE_TEXT_EVOLVED[id]=s.evolved+' '+s.profile;EVOLUTION_TEXT[id]='체력·공격력 +15%';
 const saved=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(saved)?Math.max(1,Math.min(LEVEL_HARD_MAX,saved)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 const {evolved,...base}=art;NEW_ATLASES[id]={...base,evolved:{...evolved}};EVO_BODY_H[id]=100;
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+s.color+'"></i><strong>'+s.name+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
// 무속성 맷집: 속성이 없는 적에게 받는 피해만 1/4(보물 효과 없음).
{const before=traitMult;traitMult=function(own,other){const r=before(own,other);return own?.resistVs?.includes('traitless')&&other&&!traitsOf(other).length?[r[0],r[1]*.25]:r;};}
{const before=codexTraitBadges;codexTraitBadges=function(d){return before(d).map(t=>t.replace(/^undefined에게/,'무속성 적에게'));};}
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){// 화면 없는 시험 엔진에는 도감 총평이 없다
 if(id==='monochromerainbow')return {strength:'무속성 적에게 받는 피해를 1/4로 줄이는 근접 탱커다. 넉백이 5회라 한 번에 밀려나지 않고 전선을 오래 붙든다. 저주에 걸리면 맷집이 잠시 사라진다.',weakness:'공격력이 낮아 적을 처리하는 역할은 맡기 어렵다. 속성이 있는 적에게는 맷집이 적용되지 않고, 생산 대기도 길다.',use:'원시에 깃든 혼 첫 클리어로 획득한다. 무속성 보스·대형 적 앞에 세워 딜러가 공격할 시간을 번다.'};
 if(id==='sunset')return {strength:'멀리서 고대종 무리를 범위 초데미지로 치고 60% 확률로 3초간 느리게 하는 원거리 딜러 겸 방해 요원이다. 사각지대가 없어 가까이 붙은 적도 칠 수 있다.',weakness:'체력이 낮고 능력은 고대종에게만 적용된다. 느리게는 확률이라 연속으로 이어지지 않을 수 있고, 고대종의 저주에 걸리면 초데미지와 느리게가 봉인된다.',use:'삽 하나에 건 목숨 첫 클리어로 획득한다. 고방 뒤에서 고대종 전선을 늦추고, 저주 무효 아군과 함께 편성한다.'};
 return before(id,s);
};}
renderNewButtons();renderDeckButtons();renderTraining();
