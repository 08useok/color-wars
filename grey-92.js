// 9.2 · 그레이
{
 const row=(r,n)=>Array.from({length:n},(_,k)=>[k*240,r*200,240,200,110,0]);
 NEW_ATLASES.grey.true={
  sheet:'assets/grey92/third.svg',sheetSize:[2880,800],scale:.63,left:32,groundAnchor:true,bodyWidth:64,flip:false,
  idle:row(0,6),idleStep:.2,walk:row(1,8),walkStep:.1,attack:row(2,12),attackKeys:[[0,0],[4,1],[9,2],[14,3],[20,4],[24,5],[27,6],[30,7],[34,8],[39,9],[44,10],[49,11]],continuousAttack:true,hurt:row(3,4)
 };

 const id='grey';
 TRUE_NAME[id]='용광로 그레이';
 TRUE_FORM_HP_MULT[id]=2;
 TRUE_FORM_ATK_MULT[id]=2;
 const level=5,tick=.6;
 TRUE_FORM_BONUS[id]={
  wave:null,blowChance:1,blowDistance:8,
  surge:{level,start:350*.034,end:350*.034,randomPoint:true,dur:level*tick,tick,mult:.5}
 };
 THIRD91[id]={name:TRUE_NAME[id],hp:TRUE_FORM_HP_MULT[id],atk:TRUE_FORM_ATK_MULT[id],bonus:TRUE_FORM_BONUS[id]};
 renderTraining();renderDeckButtons();
}
