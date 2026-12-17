const fs=require('fs'),ink='#221d27',steel='url(#steel)',steel2='#454052',gold='#ffda77',ivory='#fff3c9';
const p=(d,c='none',w=4,stroke=ink)=>`<path d="${d}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const g=(t,c)=>`<g transform="${t}">${c}</g>`;
const o=(x,y,a,b,c=steel,w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke-width="${w}"/>`;
const line=(d,c,w)=>p(d,'none',w+7)+p(d,'none',w,c);
const rim='#cf7540',hot='url(#hot)',dark='#3a3641';
function wheel(x,r){
 return g('translate('+x+' 170) rotate('+r+')',o(0,0,22,22,dark)+o(0,0,15,15,steel,3)+p('M-12 0H12 M0 -12V12')+o(0,0,7,7,rim,3));
}
function draw(row,n){
 const t=n*Math.PI/(row===1?4:3),s=row===1?Math.sin(t):0,h=row===3?[.4,1,.65,.2][n]:0;
 const a=row===2?[0,-.3,-.6,-1,-.8,1,1,.9,.75,.5,.2,0][n]:0;
 const b=(row===0?2*Math.cos(t):row===1?-4*Math.abs(s):5*a-8*h);
 const furnace=g('translate(63 '+(3*a+2*s)+')',
  p('M12 67L7 14H32L28 66Z',dark)+p('M4 15H34V25H4Z',rim)+
  p('M-35 141L-38 88Q-37 48 1 48Q39 48 40 89V144Z',steel)+
  p('M-39 75H39V87H-39Z',dark)+p('M-37 120H39V130H-37Z',rim)+
  o(0,100,30,33,dark)+o(0,100,22,25,hot,3)+
  p('M-13 116Q-22 104 -8 86L-4 100 6 78Q23 105 10 116Z','#ffdb53',0)+
  p('M-12 118V94 M0 118V99 M12 118V94','none',4,dark));
 const cart=p('M-31 134H108V164L95 172H-24Z',dark)+p('M-18 146H100','none',5,rim)+wheel(14,-n*(row===1?45:0))+wheel(79,-n*(row===1?45:0));
 const foot=k=>g('translate('+(k*(15+15*s))+' '+(180-h*(13+6*k)-(row===1?Math.max(0,k*Math.cos(t))*10:0))+') rotate('+(k*20*s+h*16)+')',o(-3,0,15,10,'#743c27')+p('M-14 3H6','none',3,rim));
 const face=o(0,77,43,42)+o(-14,50,13,5,'#fff',0)+
 (h?p('M-38 73L-29 78 -38 83 M-11 73L-20 78 -11 83'):o(-32,77,8,13,'white',3)+o(-10,77,9,14,'white',3)+o(-35,78,4,8,ink,0)+o(-14,78,4,8,ink,0))+
 (a>.4?o(-22,99,5,6,'#f4773e',3):p('M-29 98Q-20 103 -14 96','none',3))+
 p('M-41 60Q-6 34 42 64L36 51Q-3 22 -36 49Z','#783d27',3)+
 [-29,-3].map(x=>g('translate('+x+' 48)',o(0,0,14,15,rim,3)+o(0,0,10,11,'#80cee1',2)+p('M-6 2L3 -7','none',3,'white'))).join('');
 const coat=p('M-26 108L-29 157Q0 166 31 156L25 106Z','#663525')+p('M-19 110L-9 131H13L22 109','none',6,rim)+p('M-22 143H25','none',6,gold);
 const x=-46-9*Math.max(0,a)+10*Math.min(a,0),y=124+19*a;
 const tool=g('translate('+x+' '+y+') rotate('+(-37-40*Math.max(0,a)-15*Math.min(a,0)+5*s+8*h)+')',line('M0 8V-31',rim,7)+p('M-20 -48H19L24 -27H-22Z',steel)+p('M-17 -34H19','none',6,'#ff8424')+o(0,1,13,13,'#82452e'));
 const body=coat+face+line('M-12 126 L'+x+' '+y,dark,15)+tool+line('M23 119L33 139',dark,15)+o(33,139,13,12,'#85482a');
 let flare='';
 if(row===2&&n>=5&&n<10){
  const k=[.5,1,.93,.67,.33][n-5];
  flare=g('translate(-81 171) scale(1 '+k+')',p('M-17 0Q-28 -24 -13 -59L-9 -31Q5 -56 -2 -91Q24 -64 16 -39L25 -51Q28 -13 17 0Z',hot,2,'#ff7823')+p('M-8 0Q-18 -12 0 -39Q1 -21 9 -29L13 0Z','#fff7af',0)+o(15,-85,3,6,gold,0)+o(-14,-76,3,5,rim,0));
 }
 return g('translate(110 0)',furnace+cart+foot(1)+foot(-1)+g('translate('+(7*h-2*a)+' '+b+') rotate('+(12*h-4*a+2*s)+' 0 140)',body)+flare);
}
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="2880" height="800" stroke="#221d27" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="steel" cx=".3" cy=".29" r=".77"><stop stop-color="#e4e4ee"/><stop offset=".74" stop-color="#a5a5a5"/><stop offset="1" stop-color="#696271"/></radialGradient><linearGradient id="hot" x2="0" y2="1"><stop stop-color="#d8340d"/><stop offset=".6" stop-color="#ff761c"/><stop offset="1" stop-color="#ffdc51"/></linearGradient></defs>';
[6,8,12,4].forEach((size,row)=>{for(let i=0;i<size;i++)svg+=g('translate('+i*240+' '+row*200+')',draw(row,i))});
fs.writeFileSync('assets/grey92/third.svg',svg+'</svg>');
