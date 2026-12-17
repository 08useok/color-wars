const fs=require('fs'),ink='#281621',sun='url(#sun)',crimson='#b32432',gold='#ffda77',ivory='#fff3c9';
const p=(d,c='none',w=4,stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const g=(t,c)=>`<g transform="${t}">${c}</g>`;
const o=(x,y,a,b,c=sun,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${w}"/>`;
const line=(d,c,w)=>p(d,'none',w+7)+p(d,'none',w,c);
function draw(row,n){
 const t=n*Math.PI/(row===1?4:3),s=row===1?Math.sin(t):0,h=row===3?[.5,1,.75,.2][n]:0;
 const a=row===2?[0,-.25,-.6,-1,-.85,1,1,.95,.85,.5,.2,0][n]:0;
 const b=row===0?2*Math.cos(t):row===1?-5*Math.abs(s):5*a-8*h;
 function leg(k){
  const x=k*(18+19*s),y=179-(row===1?13*Math.max(0,k*Math.cos(t)):0)-h*(17+7*k);
  return line('M'+k*13+' '+(143+b)+' L'+x+' '+y,crimson,17)+g('translate('+x+' '+y+') rotate('+(s*24*k+22*h)+')',o(-5,0,17,11)+p('M-19 5H8','none',3,gold));
 }
 const bolt=p('M1 -15L-10 3H-2L-6 16 11 -5H3L9 -15Z','#ffeb42',2);
 const drum=(x,y,k,angle)=>g('translate('+x+' '+y+') rotate('+angle+') scale('+k+')',
  o(5,0,25,26,crimson)+o(0,0,25,26,gold,3)+o(0,0,20,21,ivory,2)+
  Array.from({length:8},(_,j)=>g('rotate('+j*45+')',o(0,23,1.6,1.6,ink,0))).join('')+bolt);
 const back=line('M26 120 Q83 65 34 44 L-12 44',crimson,8)+drum(51,87,.86,12)+drum(43,46,.86,3)+drum(6,33,.83,-8);
 const head=o(-3,73,43,40)+o(-16,50,12,5,'#fffbd8',0)+
 (h?p('M-37 68L-28 74 -37 78 M-10 68L-18 74 -10 78'):
 o(-32,72,4,9,ink,0)+o(-10,72,5,10,ink,0)+p('M-40 62Q-38 67 -29 66 M-20 61Q-17 67 -6 66','none',3))+
 (a>.45||h?o(-22,89,5,5,'#c53731',2):p('M-28 88Q-22 94 -16 88','none',3))+
 p('M-39 52Q-6 40 34 62L31 50Q-7 27 -33 43Z',crimson,3)+
 g('translate(20 47) scale(.9)',bolt)+o(31,75,8,11,crimson,3)+o(31,76,4,6,gold,2);
 const robe=p('M-22 106 L-31 149 Q-2 161 32 148L20 102Z',crimson)+
 p('M-20 108L10 140 M18 111L-8 139','none',5,ivory)+p('M-28 133H28V143H-28Z','#402342',3)+
 o(1,138,7,7,gold,2)+p('M-26 147Q0 155 28 147','none',3,gold);
 const dx=-52-7*a+4*s,dy=142-9*a-16*h;
 const front=armDrum();
 function armDrum(){
  return line('M-18 125 L'+dx+' '+dy,crimson,13)+o(dx+5,dy+4,11,10)+drum(dx,dy,.86,-10);
 }
 const wristX=-36-15*Math.max(-a,0)+6*Math.max(a,0)+4*s,wristY=126-30*Math.max(-a,0)-21*h;
 const mallet=line('M22 119 Q8 145 '+wristX+' '+wristY,crimson,16)+
 g('translate('+wristX+' '+wristY+') rotate('+(-32-66*Math.max(0,a)+5*s-12*h)+')',line('M0 9V-31','#a45328',7)+o(0,-33,12,12,ivory,3)+o(0,0,12,12));
 let spark='';
 if(row===2&&n>=5&&n<=9){
  const q=n-5;
  const arc='M-68 125 L-92 107 -85 126 -109 '+(112-q*6)+' -103 135 -124 '+(130-q*4);
  spark=p(arc,'none',11,'#f29924')+p(arc,'none',7,'#ffed20')+p(arc,'none',3,'#fff');
  for(const k of [-1,1])spark+=g('translate('+(-94-q*6)+' '+(115+k*(26+7*q))+') rotate('+(k*48)+') scale(.78)',bolt);
 }
 return g('translate(145 0)',leg(1)+leg(-1)+g('translate('+(3*h-3*a)+' '+b+') rotate('+(7*h-4*a+2*s)+' 0 135)',back+robe+head+front+mallet)+spark);
}
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2880" height="800" stroke="#281621" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="sun" cx=".35" cy=".32" r=".72"><stop stop-color="#fff98a"/><stop offset=".68" stop-color="#fde804"/><stop offset="1" stop-color="#ffb012"/></radialGradient></defs>';
[6,8,12,4].forEach((size,row)=>{for(let i=0;i<size;i++)svg+=g('translate('+i*240+' '+row*200+')',draw(row,i))});
fs.writeFileSync('assets/canary92/third.svg',svg+'</svg>');
