// 초수 특효 본능: 초수 5종의 속성마다 맞는 3진 한 명씩. 기존 본능은 그대로 두고 한 칸만 더한다(효과는 enemies-95.js의 behemothSlayer).
const TALENTS95_IDS=['lightcream','hotpink','indigo','cobalt','cream'];
{
 let saved;
 try{saved=JSON.parse(localStorage.getItem(TALENT81_KEY)||'{}');}catch{}
 for(const id of TALENTS95_IDS){
  TALENT81_SPEC[id].behemoth=[1,'초수 특효 (피해 2.5배 · 받는 피해 0.6배 · 5% 확률로 1초 공격 무효)'];
  talent81[id].behemoth=saved?.[id]?.behemoth===1?1:0;
 }
 const before=unitStats;
 unitStats=function(id,...args){
  const s=before(id,...args);
  if(s.trueForm&&TALENTS95_IDS.includes(id)&&talent81[id].behemoth)s.behemothSlayer=true;
  return s;
 };
}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){const a=before.apply(this,arguments);if(s.behemothSlayer)a.push('초수 특효: 초수에게 피해 2.5배, 초수에게 받는 피해 0.6배, 초수의 공격을 5% 확률로 1초 동안 무효. 속성 특효와 곱해지고 고대의 저주로 막히지 않습니다.');return a;};}
renderTraining();
