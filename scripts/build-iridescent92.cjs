const fs=require('fs'),out='assets/iridescent92/';
const grad=(name,colors)=>'<linearGradient id="'+name+'" x2="85%" y2="100%">'+colors.split(' ').map((c,i,a)=>'<stop offset="'+i/(a.length-1)+'" stop-color="#'+c+'"/>').join('')+'</linearGradient>';
const ink='#171529',dark='#34344e',foil='url(#foil)',skin='url(#skin)';
const el=(x,y,r,h,c=skin,w=5)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${c}" stroke-width="${w}"/>`;
const path=(d,c='none',w=5,stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const g=(t,art)=>'<g transform="'+t+'">'+art+'</g>';
const line=(d,c,w)=>path(d,'none',w+8)+path(d,'none',w,c);
const star=(x,y,k)=>g('translate('+x+' '+y+') scale('+k+')',path('M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12','white',1));
function frame(ev,row,i){
 const hit=row===3,move=row===1,phase=2*Math.PI*i/(move?8:6),s=move?Math.sin(phase):0;
 const a=row===2?[0,-.2,-.45,-.55,-.28,1,1,.85,.5,.22][i]:0;
 const recoil=hit?[.5,1,.8,.4][i]:0,bob=move?-6*Math.abs(s):row===0?3*Math.sin(phase):5*Math.min(1,Math.abs(a));
 const hip=ev?149:153,cy=ev?79:114,r=ev?48:57;
 const foot=sign=>{
  let x=sign*(19+(ev?23:10)*s),y=(ev?179:175+Math.min(0,bob)-Math.abs(s)*5)-(move?15*Math.max(0,sign*Math.cos(phase)):0)-recoil*(sign>0?11:20);
  return (ev?line('M'+sign*13+' '+(hip+bob)+' L'+x+' '+y,dark,15):'')+g('translate('+x+' '+y+') rotate('+(sign*s*22+recoil*26)+')',el(-4,0,18,12,ev?dark:skin)+(ev?path('M-18 5L9 5','none',4,'#76ffe8'):''));
 };
 const head=el(0,cy,r,r-2)+el(-r*.34,cy-r*.55,14,6,'#fff',0)+star(21,cy+11,.62)+
 (hit?path('M-35 '+(cy-5)+' l10 7 -10 5 M-10 '+(cy-5)+' l-9 7 9 5','none',4):el(-33,cy,5,10,ink,0)+el(-8,cy,6,11,ink,0))+
 (hit?el(-21,cy+17,6,6,'#ff8187',3):a>.5?path('M-31 '+(cy+13)+'q10 20 18 -1Z','#ff9ca2',3):path('M-27 '+(cy+14)+'q7 6 13 -1','none',3))+
 (ev?path('M-47 54 Q-36 14 5 20 Q49 21 49 71 L26 60 L10 44 L5 54 L-4 46Z',dark)+path('M-42 46 Q-76 44 -63 55 Q-41 64 25 51 L18 41Z',foil)+path('M-12 28 L-4 37 5 27','none',5,'#cbff91')+el(39,76,12,16,dark)+el(38,76,6,10,foil,2):'');
 const body=ev?path('M-24 110 Q0 99 23 114 L29 152 Q6 163 -30 152Z',dark)+path('M-24 128 L-4 140 23 122 25 132 -4 150 -26 139Z',foil,2)+path('M-5 121L-5 154','none',3,'white'):'';
 const x=-54-16*a+8*s,y=138-24*a-11*Math.abs(s)-recoil*24;
 const arm=ev?line('M-21 125 Q-35 146 '+x+' '+y,dark,14):'';
 const rear=g('translate('+(51-7*s-21*recoil)+' '+(125-9*a)+') rotate('+(15-16*s+recoil*8)+')',path('M-13 -44H13V15H-13Z',foil,4)+el(0,-44,13,6,'white',4)+el(0,-44,6,3,dark,1)+el(0,7,14,14,ev?dark:skin));
 const ribbon=a>.45?g('translate('+x+' '+y+')',path('M0 -16 Q-26 -26 -49 -49 L-39 -13 -52 -5 Q-23 -9 0 9Z',foil,3)+star(-31,-19,.8)+star(-44,7,.5)):'';
 const tool=g('translate('+x+' '+y+') rotate('+(a*75-30-recoil*45)+')',path('M-13 -26H13L9 -3H-9Z',foil,4)+path('M-10 -22H10','none',5,'white')+el(0,2,13,13,ev?dark:skin,4));
 return g('translate(137 0)',foot(1)+foot(-1)+g('translate('+(recoil*8-a*5)+' '+(bob-recoil*11)+') rotate('+(recoil*12-a*8+s*3)+' 0 143)',rear+body+head+arm+ribbon+tool));
}
for(const form of [1,2]){
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="800" stroke="'+ink+'" stroke-linejoin="round" stroke-linecap="round"><defs>'+grad('skin','fffbd6 93fff1 6cdcf5 a599f8 ff99cf')+grad('foil','f8ff77 7affc4 8fcaff f6a2ff fff3c4')+'</defs>';
 [6,8,10,4].forEach((n,row)=>{for(let i=0;i<n;i++)svg+=g('translate('+240*i+' '+row*200+')',frame(form===2,row,i))});
 fs.writeFileSync(out+'form'+form+'.svg',svg+'</svg>');
}
