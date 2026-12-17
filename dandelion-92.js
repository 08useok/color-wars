// 9.2 · 민들레. Share idle, knockback and attack playback with the 9.1 forms.
{
 const row=(r,n)=>Array.from({length:n},(_,k)=>[k*240,r*200,240,200,145,0]);
 NEW_ATLASES.dandelion.true={
  sheet:'assets/dandelion92/third.svg',sheetSize:[2880,800],scale:.56,left:32,groundAnchor:true,bodyWidth:64,flip:false,
  idle:row(0,6),idleStep:.2,walk:row(1,8),walkStep:.1,attack:row(2,12),continuousAttack:true,hurt:row(3,4)
 };
 const id='dandelion';
 TRUE_NAME[id]='바람꽃 민들레';
 TRUE_FORM_HP_MULT[id]=1.5;
 TRUE_FORM_ATK_MULT[id]=1.5;
 TRUE_FORM_BONUS[id]={area:true,attackClass:'범위'};
 THIRD91[id]={name:TRUE_NAME[id],hp:TRUE_FORM_HP_MULT[id],atk:TRUE_FORM_ATK_MULT[id],bonus:TRUE_FORM_BONUS[id]};
 const before=unitStats;
 unitStats=function(type,...args){
  const s=before(type,...args);
  if(type===id&&s.trueForm){
   s.range=400*ALLY_RANGE80_UNIT;
   s.cost=ch1Cost(270);
   s.cooldown=Math.max(2,s.cooldown-3);
  }
  return s;
 };
 renderTraining();renderDeckButtons();
}
