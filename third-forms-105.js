// 10.5 울슈레 3진 2명: 사파이어(복싱즈)·로즈(가든즈). 확정 능력: 2026-12-30(docs/3진-아종/10.4-10.5-그림-요청-모음-2026-12-30.md).
// 진화·이름·도감 처리는 third-forms-104.js가 THIRD104 표를 보고 하므로 여기서는 표에 더하기만 한다.
// third-forms-104.js 뒤, ancient-catfruit-103.js와 ancient-seed-104.js(진화 재료 확인) 앞에 불러온다.
const THIRD105={
 sapphire:{name:'푸른 챔피언 사파이어',hp:157000/120750,atk:106300/88550,role:'전 속성 확정 날려버리기 · 혼신의 일격 · 장거리 개체',text:'푸른 보석을 박은 큐대를 든 챔피언. 준비 동작 없이 찔러 맞은 적을 속성과 상관없이 반드시 날려버리고, 45% 확률로 3.5배 피해를 준다.',
  weak:'한 번에 한 마리만 때려서 적이 많으면 밀린다. 날려버리기 무효인 적은 밀어내지 못한다.',bonus:{interval:2.4,blowChance:1,speed:8,windup:.034,attackDuration:.1}},
 rose:{name:'장미 정원의 여주인 로즈',hp:235500/181125,atk:2,role:'전 속성 느리게·공격력 다운·저주 · 3연속 공격 · 저주 무효',text:'가시덩굴로 감싼 장미 다발을 세 번 휘두른다. 맞은 적을 속성과 상관없이 반드시 느리게 하고 공격력을 낮추며, 절반 확률로 저주를 건다.',
  weak:'사거리가 310으로 짧다. 파동과 열파, 정지는 그대로 맞는다.',bonus:{interval:2.55,speed:6,slowChance:1,slowDuration:3,curseChance:.5,curseDuration:3,barrierBreak:.3,shieldBreak:.3,immune:{curse:true},strikes:true,hits:[.4,.6,.8].map(at=>({at,share:1/3})),windup:.4,attackDuration:1.2}}
};
Object.assign(THIRD104,THIRD105);
for(const [id,s] of Object.entries(THIRD105)){
 THIRD100[id]=s;TRUE_NAME[id]=s.name;TRUE_FORM_HP_MULT[id]=s.hp;TRUE_FORM_ATK_MULT[id]=s.atk;TRUE_FORM_BONUS[id]=s.bonus;
 NEW_ATLASES[id].true=ALLIES105_ATLASES[id];
 try{const saved=SAVE_BOOT89.trueForms;if(Array.isArray(saved)&&saved.includes(id)&&!trueForms.includes(id)){trueForms.push(id);saveTrueForms();}}catch{}
}
// 로즈는 3·5·7번째 그림에서 맞는다.
NEW_ATLASES.rose.true.attackKeys=[[0,0],[6,1],[12,2],[15,3],[18,4],[21,5],[24,6],[30,7]];
NEW_ATLASES.sapphire.true.attackKeys=[[0,0],[5,1],[8,2],[10,3],[12,4],[14,5],[16,6],[18,7]];
{
 // 사파이어는 후딜이 없어서, 찌르고 큐대를 거두는 모습만 0.65초 보여 준다(움직이거나 맞으면 바로 멈춘다. 능력에는 영향이 없다).
 const POSE=.65,attackBefore=attack,animateBefore=animateAtlas;
 attack=function(u){const r=attackBefore.apply(this,arguments);if(u.ally&&u.type==='sapphire'&&u.stats?.trueForm&&u.attackTime>0){u.poseAt=game.elapsed;u.poseX=u.x;}return r;};
 animateAtlas=function(u){
  const past=u.poseAt===undefined?Infinity:game.elapsed-u.poseAt;
  if(!(past<POSE)||u.hurtTime>0||u.x!==u.poseX)return animateBefore.apply(this,arguments);
  const time=u.attackTime,stats=u.stats;
  try{u.stats={...stats,attackDuration:POSE};u.attackTime=Math.max(.001,POSE-past);return animateBefore.apply(this,arguments);}
  finally{u.attackTime=time;u.stats=stats;}
 };
 const badgesBefore=codexTraitBadges;
 codexTraitBadges=function(d){const b=badgesBefore.apply(this,arguments);if(d.trueForm&&d.strikes&&d.curseChance===.5&&d.hits?.length===3&&!b.some(x=>x.includes('연속 공격')))b.push('3회 연속 공격');return b;};
}
renderTraining();renderNewButtons();renderDeckButtons();
