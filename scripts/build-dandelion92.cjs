const fs=require('fs'),gold='url(#sun)',green='url(#leaf)',ink='#241b0c';
const path=(d,c='none',w=4,s=ink)=>`<path d="${d}" stroke="${s}" stroke-width="${w}" fill="${c}"/>`;
const g=(t,x)=>`<g transform="${t}">${x}</g>`;
const oval=(x,y,a,b,c=gold,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${w}"/>`;
const arm=(d,w)=>path(d,'none',w+8)+path(d,'none',w,'#ffca15');
const leaf=path('M0 0 Q8 -29 39 -19 Q24 -18 24 -8 Q14 4 0 0Z',green,3)+path('M0 0L21 -12','none',2,'#355822');
const flower=Array.from({length:10},(_,i)=>g('rotate('+i*36+')',oval(0,-10,4,9,'#fffceb',1.6))).join('')+oval(0,0,7,7,'#fca810',2);
const puff=oval(0,0,21,21,'#ffffed',3)+Array.from({length:14},(_,i)=>g('rotate('+i*360/14+')',path('M0 -4V-16','none',1.4,'#cdb98d')+oval(0,-17,4,4,'white',0))).join('')+oval(0,0,5,5,'#c18937',2);
function draw(row,n){
 const hit=row===3,walk=row===1,t=n*Math.PI/(walk?4:3),s=walk?Math.sin(t):0;
 const a=row===2?[0,-.3,-.6,-.7,-.4,1,1,.94,.8,.5,.2,0][n]:0,h=hit?[.4,1,.75,.2][n]:0;
 const bob=walk?-5*Math.abs(s):row===0?Math.cos(t)*2:4*a-8*h;
 const leg=k=>{
  const x=17*k+20*s*k,y=179-12*Math.max(0,k*(walk?Math.cos(t):0))-(15+6*k)*h;
  return arm('M'+12*k+' '+(142+bob)+' Q'+(x-7)+' '+(163+bob)+' '+x+' '+y,15)+g('translate('+x+' '+y+') rotate('+(s*24*k+22*h)+')',oval(-4,0,17,11)+oval(-10,-3,6,2,'#fffab7',0));
 };
 const tail=path('M23 103 Q46 '+(97+s*8)+' 71 '+(84-10*a+s*6)+' L63 101 77 109 Q53 125 27 123Z',green)+path('M35 113L56 106','none',3,'#d7ef84');
 const body=path('M-21 104Q-27 124 -31 149Q-5 164 32 148L20 103Z',green)+path('M-25 139Q-5 151 29 139','none',5,'#fff8cd')+oval(0,128,4,4,'#ffe968',2);
 const face=oval(0,66,45,43)+oval(-13,41,13,6,'#fff9b8',0)+
 (hit?path('M-36 60L-25 67 -35 74 M-9 60L-18 67 -9 74'):oval(-31,66,4.6,10,ink,0)+oval(-9,66,5,10,ink,0))+
 (a>.4||hit?oval(-24,84,5,5,'#a43e22',2):path('M-27 83Q-21 88 -16 83','none',3))+
 g('translate(18 35) rotate(-10) scale(.85)',leaf)+g('translate(19 32) rotate(-80) scale(.57)',leaf)+g('translate(26 38) rotate('+s*14+')',flower);
 const scarf=path('M-38 92Q-4 113 38 88 Q49 92 40 111Q3 129 -37 110Z',green)+path('M-28 104Q-7 113 14 107','none',3,'#c9f169');
 const x=-53-6*a+3*s,y=126-13*a-7*h;
 const stalk=g('translate('+x+' '+y+') rotate('+(-20-11*a+3*s-14*h)+')',path('M0 14V-50','none',7)+path('M0 14V-50','none',3,'#80b92e')+g('translate(0 -48) scale('+(a>.55?.67:1)+')',puff)+g('translate(0 -15) scale(.5)',leaf));
 const hand=arm('M-17 122Q-24 143 '+x+' '+y,13)+oval(x,y,12,12);
 const rear=arm('M22 119Q32 137 '+(36-9*s)+' '+(133-23*a),14)+oval(36-9*s,133-23*a,12,13);
 let seeds='';
 if(row===2&&n>=5&&n<=10){
  for(let k=0;k<5;k++){
   const q=(n-5)/5;
   seeds+=g('translate('+(-86-q*34+5*Math.sin(k+q*6))+' '+(68+(k-2)*(7+15*q)-q*11)+') rotate('+(-55+k*13+q*22)+') scale('+(1-.45*q)+')',path('M0 8V-4 M-6 -8L0 -3 6 -8 M0 -4V-12','none',4,'#948057')+path('M0 8V-4 M-6 -8L0 -3 6 -8 M0 -4V-12','none',2.2,'#ffffea')+oval(0,8,2,3,'#da9e3e',1));
  }
 }
 return g('translate(145 0)',leg(1)+leg(-1)+g('translate('+(h*8-a*5)+' '+bob+') rotate('+(12*h-6*a+2*s)+' 0 135)',tail+body+face+scarf+rear+stalk+hand)+seeds);
}
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2880" height="800" stroke="#241b0c" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="sun" cx=".35" cy=".3" r=".74"><stop stop-color="#fff164"/><stop offset=".7" stop-color="#ffce08"/><stop offset="1" stop-color="#eba00a"/></radialGradient><linearGradient id="leaf" x2="0" y2="1"><stop stop-color="#9dd832"/><stop offset="1" stop-color="#338538"/></linearGradient></defs>';
[6,8,12,4].forEach((size,row)=>{for(let i=0;i<size;i++)svg+=g('translate('+i*240+' '+row*200+')',draw(row,i))});
fs.writeFileSync('assets/dandelion92/third.svg',svg+'</svg>');
