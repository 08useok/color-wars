const fs=require('fs'),ink='#102521',jade='url(#jade)',jade2='#134638',gold='#ffda77',ivory='#fff3c9';
const p=(d,c='none',w=4,stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const g=(t,c)=>`<g transform="${t}">${c}</g>`;
const o=(x,y,a,b,c=jade,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${w}"/>`;
const line=(d,c,w)=>p(d,'none',w+7)+p(d,'none',w,c);
const tag=p('M-9 0H9L8 32H-8Z',ivory,2)+p('M0 4L5 10 0 16 -5 10Z M0 16V27 M-4 21H4','none',2.5,'#cc4832');
const staff=p('M-6 17V-57L0 -67 6 -57V17Z','#b37340',3)+p('M0 -58V-17','none',2,gold)+p('M-13 -14H13V-6H-13Z',gold,3);
function draw(row,n){
 const t=n*Math.PI/(row===1?4:3),s=row===1?Math.sin(t):0,h=row===3?[.5,1,.75,.2][n]:0;
 const a=row===2?[0,-.25,-.6,-1,-.85,1,1,.95,.85,.5,.2,0][n]:0;
 const b=row===0?2*Math.cos(t):row===1?-5*Math.abs(s):5*a-8*h;
 function leg(k){
  const x=k*(18+19*s),y=179-(row===1?13*Math.max(0,k*Math.cos(t)):0)-h*(17+7*k);
  return line('M'+k*13+' '+(143+b)+' L'+x+' '+y,jade2,17)+g('translate('+x+' '+y+') rotate('+(s*24*k+22*h)+')',o(-5,0,17,11)+p('M-19 5H8','none',3,gold));
 }
 const head=o(0,67,46,43)+o(-14,44,12,6,'#98dc87',0)+
 (h?p('M-38 64L-28 70 -38 74 M-10 64L-19 70 -10 74'):o(-33,68,4,9,ink,0)+o(-11,68,5,10,ink,0))+
 (a>.4?p('M-29 83H-15L-22 92Z','#ed8253',2):p('M-27 84Q-21 87 -16 83','none',3))+
 p('M-42 47Q-8 28 44 50L39 38Q0 14 -36 35Z',jade2,3)+p('M-42 45Q-8 27 41 47','none',3,gold)+
 p('M-25 34L-13 16 0 32 -12 47Z',gold,3)+o(-13,32,4,6,'#2aa775',2)+
 g('translate(36 43) rotate('+(-17-6*s)+')',tag)+o(36,42,6,6,gold,2);
 const coat=p('M-22 103L-35 148Q-2 165 38 149L26 106Z',jade2)+p('M-22 108L7 136 24 109 M-31 144Q0 156 34 145','none',5,ivory)+p('M-26 132L30 132V141H-28Z','#8e4030',3)+o(1,136,6,6,gold,2);
 const cloak=p('M18 102Q47 110 73 '+(127+s*8-25*a)+' L58 135 73 141Q54 161 22 150Z','#26704a')+p('M36 146L58 142','none',3,gold);
 const beads=Array.from({length:9},(_,i)=>o(i*8-32,115-(i-4)**2*.73,5.6,5.6,i===4?gold:'#bf7148',2.7)).join('');
 const palmX=-45-Math.abs(a)*6+5*s,palmY=130-10*a+26*Math.min(a,0)-h*13;
 const tool=g('translate('+palmX+' '+palmY+') rotate('+(-35-Math.max(0,a)*50-Math.min(0,a)*23+s*8+h*15)+')',staff+g('translate(0 -45) rotate('+(30+a*45)+') scale(.8)',tag));
 const arms=line('M-17 124 Q-23 146 '+palmX+' '+palmY,jade2,15)+tool+o(palmX,palmY,13,12)+
 line('M27 119 Q35 138 '+(32-17*a-9*s)+' '+(139-14*a),jade2,17)+o(32-17*a-9*s,139-14*a,13,12);
 let aura='';
 if(row===2&&n>=5&&n<10){
  aura=g('translate(-105 111) scale('+(1-(n-6)**2*.05)+' 1)',o(0,0,23,53,'#82ffe638',0)+p('M0 -51L23 0 0 51 -23 0Z','none',3,'#40e6b5')+p('M0 -35L16 0 0 35 -16 0Z','none',3,gold)+g('translate(0 -19) rotate('+(n-6)*4+')',tag));
 }
 return g('translate(145 0)',leg(1)+leg(-1)+g('translate('+(6*h-3*a)+' '+b+') rotate('+(h*12-4*a+2*s)+' 0 135)',cloak+coat+head+beads+arms)+aura);
}
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2880" height="800" stroke="#102521" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="jade" cx=".33" cy=".25" r=".75"><stop stop-color="#54ae52"/><stop offset=".73" stop-color="#297639"/><stop offset="1" stop-color="#135337"/></radialGradient></defs>';
[6,8,12,4].forEach((size,row)=>{for(let i=0;i<size;i++)svg+=g('translate('+i*240+' '+row*200+')',draw(row,i))});
fs.writeFileSync('assets/forest92/third.svg',svg+'</svg>');
