for(const form of [1,2]){
 const row=(y,count)=>Array.from({length:count},(_,i)=>[i*240,y*200,240,200,137,0]);
 RELEASE90_ART['iridescent_'+form]={
  sheet:'assets/iridescent92/form'+form+'.svg',sheetSize:[2400,800],scale:form===1?.39:.49,left:32,bodyWidth:64,groundAnchor:true,flip:false,continuousAttack:true,
  idle:row(0,6),walk:row(1,8),attack:row(2,10),hurt:row(3,4),walkStep:.1,idleStep:.2,strike:5
 };
}
