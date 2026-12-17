// 9.2 · 포레스트
{
 const row=(r,n)=>Array.from({length:n},(_,k)=>[k*240,r*200,240,200,145,0]);
 NEW_ATLASES.forest.true={
  sheet:'assets/forest92/third.svg',sheetSize:[2880,800],scale:.56,left:32,groundAnchor:true,bodyWidth:64,flip:false,
  idle:row(0,6),idleStep:.2,walk:row(1,8),walkStep:.1,attack:row(2,12),continuousAttack:true,hurt:row(3,4)
 };

 const id='forest';
 TRUE_NAME[id]='결계사 포레스트';
 TRUE_FORM_HP_MULT[id]=1.5;
 TRUE_FORM_ATK_MULT[id]=1.5;
 TRUE_FORM_BONUS[id]={strongVs:['angel','ancient'],immune:{curse:true},blowChance:.5,blowVs:['angel','ancient']};
 THIRD91[id]={name:TRUE_NAME[id],hp:TRUE_FORM_HP_MULT[id],atk:TRUE_FORM_ATK_MULT[id],bonus:TRUE_FORM_BONUS[id]};
 renderTraining();renderDeckButtons();
}
