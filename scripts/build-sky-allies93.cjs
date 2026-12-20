const fs=require('node:fs'),path=require('node:path');
const orchard=process.argv.includes('--orchard');
const third=process.argv.includes('--third');
const shadow=process.argv.includes('--shadow');
const out=path.join(__dirname,shadow?'../assets/shadow100':third?'../assets/third-forms93':orchard?'../assets/orchard-allies93':'../assets/sky-allies93');
fs.mkdirSync(out,{recursive:true});

const width=240,height=200,counts=[6,8,12,4];
const characters=shadow?[
 {id:'shadow',light:'#b6a9d1',color:'#66517e',shade:'#3b284e',cloth:'#372941',trim:'#c6b3ec',dark:'#201729'}
]:third?[
 {id:'cherry',light:'#ffabc2',color:'#dc245a',shade:'#a50b3c',cloth:'#8f2443',trim:'#ffe3b5',dark:'#34151f'},
 {id:'celadon',light:'#fff3dd',color:'#ffdfbd',shade:'#e6aa8c',cloth:'#41434a',trim:'#dfac68',dark:'#252b29'}
]:orchard?[
 {id:'candy',light:'#ffc6e3',color:'#e862a3',shade:'#a8326a',cloth:'#76234e',trim:'#fff2c8',dark:'#3d1a30'},
 {id:'appleblossom',light:'#ffdace',color:'#f59d90',shade:'#bc685b',cloth:'#486852',trim:'#ffecd7',dark:'#332837'},
 {id:'wheat',light:'#ffefb4',color:'#d5a85a',shade:'#987437',cloth:'#675439',trim:'#fff3cd',dark:'#352b1f'}
]:[
 {id:'cerulean',light:'#a5f1ff',color:'#159cc8',shade:'#076385',cloth:'#244d68',trim:'#ffd17d',dark:'#122732'},
 {id:'periwinkle',light:'#edecff',color:'#a8aef6',shade:'#706bb7',cloth:'#4c467e',trim:'#f8d586',dark:'#292449'},
 {id:'moonstone',light:'#f8ffff',color:'#ccede8',shade:'#7aa8b0',cloth:'#304455',trim:'#a5f4d1',dark:'#192934'}
];
const shape=(d,fill='none',w=4,stroke='currentColor')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const oval=(x,y,rx,ry,fill='url(#skin)',w=4)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="currentColor" stroke-width="${w}"/>`;
const group=(transform,art)=>`<g transform="${transform}">${art}</g>`;
const star=(x,y,size,fill)=>group(`translate(${x} ${y}) scale(${size})`,
 shape('M0 -12 Q2 -2 10 0 Q2 2 0 12 Q-2 2 -10 0 Q-2 -2 0 -12Z',fill,2));
const limb=(d,color,w)=>shape(d,'none',w+7)+shape(d,'none',w,color);

function headDetails(c,ev,y,swing){
 if(c.id==='shadow'){
  const fringe=shape(`M-45 ${y-12}Q-51 ${y-50} -14 ${y-53}Q17 ${y-62} 41 ${y-36}Q55 ${y-11} 42 ${y+15}L29 ${y+22}Q30 ${y-8} 16 ${y-24}Q-10 ${y-6} -16 ${y-19}L-24 ${y-12} -26 ${y-23}Z`,'#322641');
  return fringe+shape(`M-39 ${y-30}Q-19 ${y-55} 10 ${y-46}`,'none',3,'#68527e')
   +star(32,y-31,ev?.66:.43,c.trim)
   +(ev?shape(`M34 ${y-21}Q51 ${y-20} 47 ${y+4}L35 ${y+28} 29 ${y+16}Z`,'#4c3a69',3):'');
 }
 if(c.id==='cherry'){
  return group(`translate(30 ${y-33}) rotate(${swing*9}) scale(.82)`,
   shape('M-2 5Q0 -13 9 -17Q17 -32 34 -31L28 -22Q40 -25 46 -18L35 -14Q46 -7 43 5Q26 -8 9 4Z','#bf1b48')
   +shape('M8 -8L12 3 5 7 0 -4Z',c.trim,2)
   +Array.from({length:5},(_,i)=>group('rotate('+i*72+')',oval(0,-5,3.2,5,'#ffdeea',1.2))).join('')
   +oval(0,0,2.8,2.8,c.trim,1));
 }
 if(c.id==='celadon'){
  return shape(`M-44 ${y+9}Q-45 ${y-3} -53 ${y-5}Q-47 ${y-29} -31 ${y-43}Q-12 ${y-60} 19 ${y-47}L28 ${y-54}Q40 ${y-45} 40 ${y-35}L50 ${y-32} 44 ${y-24}Q54 ${y-11} 48 ${y+4}L33 ${y+13}Q30 ${y-7} 24 ${y-12}L19 ${y+4}Q3 ${y+2} -8 ${y-20}Q-24 ${y+1} -44 ${y+9}Z`,'#9bb99f')
   +shape(`M-40 ${y-24}Q-20 ${y-44} 1 ${y-40}Q-8 ${y-28} -35 ${y-19}Z`,'#cfe6c8',0)
   +shape(`M28 ${y-14}q10 10 10 25`,'none',4,'#7d9d8a');
 }
 if(c.id==='candy'){
  return shape(`M-44 ${y-7} Q-54 ${y-42} -16 ${y-51} Q10 ${y-65} 37 ${y-43} Q55 ${y-29} 43 ${y+8} L30 ${y-15} L10 ${y-24} Q-8 ${y-9} -44 ${y-7}Z`,c.cloth)
   +group(`translate(30 ${y-33}) rotate(${-12+swing*9})`,
    shape('M0 0L-16 -8 -16 8Z M0 0L16 -8V8Z',ev?'#8de1da':c.trim,3)+oval(0,0,5,5,c.trim,2))
   +(ev?shape(`M-31 ${y-41} Q-7 ${y-57} 15 ${y-46}`,'none',4,'#ffc7e0'):'');
 }
 if(c.id==='appleblossom'){
  const bloom=Array.from({length:5},(_,i)=>group('rotate('+i*72+')',oval(0,-7,4.6,7,'#fff5eb',1.5))).join('')+oval(0,0,3.8,3.8,'#eab959',1.4);
  return shape(`M-47 ${y-20} Q-25 ${y-55} 7 ${y-48} Q44 ${y-46} 49 ${y-13} Q23 ${y-20} 10 ${y-29} L-7 ${y-20} -13 ${y-29}Z`,c.cloth)
   +shape(`M8 ${y-49}q22 -7 30 1q-10 13 -30 9Z`,'#91ba68',2.5)
   +group(`translate(21 ${y-42})`,bloom)+(ev?group(`translate(37 ${y-28}) scale(.74)`,bloom):'');
 }
 if(c.id==='wheat'){
  return shape(`M-43 ${y-27} Q-41 ${y-53} -7 ${y-52} Q25 ${y-57} 37 ${y-29} L42 ${y-21} -42 ${y-19}Z`,'#c09151')
   +oval(-6,y-24,53,8,c.trim,3)+shape(`M-38 ${y-32}q29 8 67 -4`,'none',5,c.cloth)
   +(ev?shape(`M25 ${y-26} l15 -24 m-5 8 l-9 -3 m13 -2 l7 -6`,'none',3,'#e9b451'):'');
 }
 if(c.id==='cerulean'){
  const cap=ev
   ?shape(`M-49 ${y-12} Q-53 ${y-58} 0 ${y-57} Q46 ${y-55} 51 ${y-8} L29 ${y-12} Q12 ${y-36} -49 ${y-12}Z`,c.cloth)
   :shape(`M-43 ${y-25} Q-22 ${y-54} 17 ${y-48} L42 ${y-35} Q38 ${y-20} 20 ${y-18} Q-2 ${y-38} -43 ${y-25}Z`,c.cloth);
  return cap+shape(`M-35 ${y-29} Q-4 ${y-40} 25 ${y-25}`,'none',5,c.trim)
   +oval(26,y-22,13,9,'#f4c480')+oval(25,y-23,8,5,'#b5edff',2)+(ev?oval(40,y+3,10,12,c.trim):'');
 }
 if(c.id==='periwinkle'){
  return shape(`M-47 ${y-8} Q-53 ${y-53} 3 ${y-54} Q49 ${y-54} 48 ${y-14} Q28 ${y-30} 19 ${y-32} Q0 ${y-16} -13 ${y-16} L-9 ${y-30} Q-25 ${y-14} -47 ${y-8}Z`,c.cloth)
   +(ev?shape(`M-37 ${y-39} Q-12 ${y-52} 20 ${y-42} L24 ${y-49} Q-6 ${y-67} -33 ${y-55}Z`,c.trim):'')
   +star(31,y-24,.9,c.trim)+star(17,y-35,.45,'#fff5ca');
 }
 return shape(`M-49 ${y-17} Q-37 ${y-48} -12 ${y-50} Q17 ${y-60} 42 ${y-34} L49 ${y+15} Q37 ${y+6} 26 ${y-23} Q13 ${y-10} -7 ${y-13} L-1 ${y-29} Q-25 ${y-13} -49 ${y-17}Z`,c.cloth)
  +(ev?shape(`M27 ${y-31} Q49 ${y-39} 52 ${y-7} L48 ${y+swing*5+28} 36 ${y+19} L38 ${y-5}Z`,c.cloth):'')
  +shape(`M33 ${y-31} Q21 ${y-23} 32 ${y-15} Q19 ${y-15} 19 ${y-24} Q20 ${y-32} 33 ${y-31}Z`,c.trim,2);
}

function equipment(c,ev,attack){
 const gold=c.trim,cloth=c.cloth;
 if(c.id==='shadow'){
  return shape(ev?'M-31 -5L-20 -20H15L25 -9V16H-30Z':'M-24 -10L-16 -16H13L20 -10V14H-24Z','#47355a')
   +shape('M-11 -18Q-10 -29 4 -24L10 -16','none',3,gold)
   +oval(-13,0,ev?15:11,ev?13:10,'#8770aa',3)
   +oval(-15,0,ev?9:6,ev?8:6,attack?'#ffedff':'#c1a3e8',2)
   +shape('M5 -7H16M5 2H16M5 10H12','none',2,gold);
 }
 if(c.id==='cherry')return group(`rotate(${attack?-42:-14})`,
  shape('M-1 7L-10 -28 -8 -49 0 -44 8 5Z','#f9e5ee',3)+shape('M-6 -38L3 -1','none',2,'#eb9ba9')
  +shape('M-10 5H16M1 5L5 23','none',6,gold));
 if(c.id==='celadon')return shape('M-11 -4L12 19','none',7,'#b58553')
  +shape('M-24 -2L-7 -20 3 -11 -13 7Z','#c8dfcd',3)
  +shape('M-22 -2l9 -10','none',2,'#ffffff');
 if(c.id==='candy'){
  return shape('M-9 -14L3 18','none',7,'#b67453')
   +oval(-11,-13,ev?21:16,ev?20:16,attack?'#ffc94b':'#fff3e6',3)
   +shape('M-11 -13q-7 3 -8 -3q-2 -8 8 -10q14 1 13 12q-1 13 -16 14','none',4,'#d34b84')
   +(ev?shape('M-31 -16l-7 -6m46 10l7 6','none',3,'#81d9d3'):'');
 }
 if(c.id==='appleblossom'){
  return shape('M-23 -3H24L18 16H-18Z','#a87349')
   +shape('M-21 -3Q-16 -21 2 -23 Q19 -21 22 -3','none',4,'#56794f')
   +oval(-11,-6,7,7,'#dd6456',2)+oval(2,-9,8,8,'#f77c60',2)+oval(13,-5,7,7,'#d85752',2)
   +shape('M-15 6H17 M-11 11H14','none',2,gold)
   +(ev?shape('M17 1L30 -9 26 12Z','#94b575',3):'');
 }
 if(c.id==='wheat'){
  return shape(ev?'M-31 -10H20L28 -1V15H-27L-35 6Z':'M-25 -7L-17 -19H13L23 -7V14H-25Z','#ad8051')
   +oval(-8,-2,ev?19:14,ev?18:13,'#d5ac71',3)
   +shape('M-9 8V-12M-9 3l-7 -4m7 0l7 -5m-7 0l-6 -4','none',3,gold)
   +shape('M12 9L24 -10 30 -6','none',4,cloth);
 }
 if(c.id==='cerulean'){
  return shape(ev?'M-29 -2L-8 -9 9 -25 27 -26 18 -7 30 -3 24 5 7 5 -6 17 -18 16 -14 6 -29 4Z':'M-27 0L14 -15 27 0 14 8 -3 7 -12 14 -14 4Z','#e5f9ff')
   +shape('M-25 0L14 -5 20 0','none',3,cloth)+oval(3,-2,5,3,gold,2);
 }
 if(c.id==='periwinkle'){
  return shape(ev?'M-24 5L-30 -5 -18 -19H14L23 -7 18 10 8 15H-16Z':'M-24 5L-26 -5 -13 -19H13L22 -5 18 10H-16Z',cloth)
   +oval(-5,-7,ev?18:14,13,'#8089d6',3)+oval(-5,-8,10,9,attack?'#fff6c1':'#bdbbf8',2)
   +star(-7,-8,.55,gold)+shape('M-9 11L-14 20H13L8 11Z',gold,3);
 }
 return shape('M-20 -14H23V13H-20Z',cloth)+shape('M4 -20H17V-14H4Z',gold,3)
  +shape(ev?'M-38 -10L-16 -8 -16 9 -38 11Z':'M-29 -9L-16 -7 -16 8 -29 10Z','#517988')
  +oval(ev?-38:-29,0,5,10,'#b5fff2',3)+oval(14,-5,3,3,gold,1)+shape('M2 2H17','none',2,gold);
}

function impact(c,ev,x,y,step){
 if(c.id==='shadow'){
  return group(`translate(${x-24} ${y})`,
   shape('M0 -4Q-19 -8 -37 -19L-51 1 -39 20Q-18 9 0 5Z',ev?'#b498e1':'#c6b6e8',2)
   +star(-34,1,ev?.86:.57,'#fff0ff'));
 }
 if(c.id==='cherry'){
  const dx=Math.max(0,step-5)*3;
  return group(`translate(${x-12-dx} ${y-4})`,shape('M-49 11Q-30 -21 4 -22Q-27 -11 -39 14Z','#f79ab6',3)
   +oval(-34,-18,5,3,'#ffdae8',1.5)+oval(-44,0,4,3,'#ffdae8',1.5));
 }
 if(c.id==='celadon'){
  const far=step>=9;
  return group(`translate(${x-(far?37:14)} ${y+10})`,
   shape(far?'M-21 8L-8 -12 5 -14 1 3 13 7 -7 13Z':'M-13 9L-7 -6 3 -10 0 3 11 8 -2 13Z','#d6f4db',2.5)
   +shape('M-7 7l4 -6 6 2','none',2,'#75ad97'));
 }
 const q=step-5,origin=x-22-q*6;
 if(c.id==='candy')return star(origin-19,y-6-q*3,ev?1.12:.82,'#fff4bc')+oval(origin-5,y+8,6,5,'#f187b6',2)+oval(origin-29,y+9,4,3,'#9be6dc',2);
 if(c.id==='appleblossom')return oval(origin-12,y-7-q*3,9,8,'#e9604b',3)+shape(`M${origin-14} ${y-15-q*3} q7 -7 12 -4`,'none',3,'#8cbd5d')+star(origin-29,y+6,.45,'#fff1d7');
 if(c.id==='wheat')return group(`translate(${origin-18} ${y})`,shape('M-26 13Q-32 5 -19 2 Q-24 -8 -9 -9 Q2 -20 10 -7 Q24 -4 17 7 Q13 15 -26 13Z',ev?'#fff1cb':'#f8e1af',2)+shape('M-17 2l4 3m11 -8l5 2m-2 6l5 2','none',2,'#bd8c55'));
 if(c.id==='cerulean'){
  return group(`translate(${origin} ${y-q}) scale(${ev?1.12:.9})`,
   shape('M-35 -2L3 -15 -7 -2 3 7Z','#c9ffff',2)+shape('M-26 12L2 5 M-27 -13L-5 -11','none',3,'#43d3ff'));
 }
 if(c.id==='periwinkle'){
  return star(origin-11,y-9-q*3,ev?1.2:.93,'#ffe897')+star(origin-24,y+7,.56,'#d7c5ff')
   +shape(`M${origin-25} ${y+17} Q${origin-5} ${y+22} ${origin+7} ${y-8}`,'none',3,'#ad97ff');
 }
 return star(origin-9,y,ev?1.48:1.14,'#edfff0')+shape(`M${origin-28} ${y}H${origin+2} M${origin-17} ${y-16}l11 9 M${origin-17} ${y+16}l11 -9`,'none',3,'#82f3db');
}

function draw(c,ev,row,index){
 const walk=row===1,attack=row===2,hurt=row===3;
 const phase=index*Math.PI/(walk?4:3),step=walk?Math.sin(phase):0;
 const strikes=c.id==='celadon'?[0,-.2,-.5,-.72,-.48,.82,.52,.11,-.45,1,.55,0]:[0,-.2,-.5,-.72,-.48,1,1,.84,.57,.36,.15,0];
 const strike=attack?strikes[index]:0;
 const recoil=hurt?[.45,1,.67,.2][index]:0;
 const bob=(row===0?Math.cos(phase)*2:walk?-Math.abs(step)*5:0)-6*recoil+3*Math.abs(strike);
 const y=ev?79:106,r=ev?43:50,hip=ev?147:149;
 const foot=side=>{
  const x=side*(17+(ev?16:9)*step),lift=walk?Math.max(0,side*Math.cos(phase))*(ev?12:7):0;
  const fy=(ev?178:160+bob)-lift-recoil*(side>0?15:20);
  const leg=ev?limb(`M${side*12} ${hip+bob} Q${x-4} 162 ${x} ${fy}`,c.cloth,16):'';
  return leg+group(`translate(${x} ${fy}) rotate(${side*step*16+recoil*20})`,
   oval(-4,0,16,10,ev?c.cloth:'url(#skin)')+(ev?shape('M-16 4H6','none',3,c.trim):''));
 };
 let coat=ev?shape('M-23 111Q-2 104 25 110L34 148Q6 163 -33 147Z',c.cloth)
  +shape('M-24 118L0 135 20 116 M-29 146Q2 157 29 146','none',4,c.trim)
  +oval(3,139,4,4,c.trim,2):'';
 let back='';
 if(c.id==='cerulean'&&ev)back=shape('M33 99L54 84 61 93 54 130 40 137 36 119Z',c.cloth)+shape('M45 107L56 98','none',5,'#b0f4ff');
 if(c.id==='periwinkle'&&ev)back=shape(`M21 110Q50 124 66 ${131+step*7} L57 146 65 151Q45 159 26 151Z`,'#786fb4')+star(50,144,.55,c.trim);
 if(c.id==='moonstone'&&ev)back=shape('M34 107Q56 101 60 124L60 144 37 150Z',c.cloth)+shape('M38 122H57 M39 133H56','none',3,c.trim);
 if(c.id==='candy'&&ev)back=shape('M25 113Q53 112 62 138L46 151 28 145Z','#da83ae')+star(43,132,.52,c.trim);
 if(c.id==='appleblossom'&&ev)back=shape('M27 114Q47 108 62 125L57 149 34 145Z','#91b56f')+shape('M37 120L52 139 M53 124L42 129','none',3,c.cloth);
 if(c.id==='wheat'&&ev)back=shape('M29 122L40 110H57L65 144 56 157H32Z','#d6b37b')+shape('M39 118H56 M34 145H59','none',4,c.cloth);
 if(c.id==='shadow'&&ev)back=shape('M17 109Q50 108 60 127L67 158 55 154 47 162 26 149Z','#584274')
  +shape('M30 117Q40 129 55 145','none',3,c.trim)+star(50,142,.38,c.trim);
 if(c.id==='cherry'){
  back=shape('M13 112L38 106 59 126 65 153 52 147 33 159 22 142Z','#6e1435')+shape('M27 113L45 145','none',4,c.trim);
  coat+=shape('M-27 111L-13 110 -11 124 -23 133 -37 128Z M25 109L36 115 40 128 23 132 16 121Z','#be3453',3)
   +shape('M-30 139Q0 150 30 139 M-27 146Q0 157 29 146','none',2,c.trim);
 }
 if(c.id==='celadon'){
  coat=shape('M-24 111L20 107 30 148Q0 161 -33 148Z','#efddbb')
   +shape('M-17 112H12L19 129 27 150Q-4 157 -30 149L-22 130Z',c.cloth)
   +shape('M-25 137Q1 143 23 135L24 141 10 145 15 155 7 156 3 146Q-14 147 -26 143Z','#c78e50',2)
   +shape('M-15 128q9 5 19 0v8q-8 4 -17 0Z','#668982',2);
 }
 const face=oval(0,y,r,r-1)+oval(-r*.38,y-r*.53,13,6,c.light,0)
  +(hurt?shape(`M-35 ${y-6}l8 7 -8 6 M-10 ${y-6}l-7 7 7 6`,'none',4):
    (c.id==='cherry'?oval(-28,y+2,6,10,c.dark,0)+shape(`M-33 ${y-5}l-4 -4 M-27 ${y-7}l-1 -4`,'none',2.5):
     oval(-32,y,4.8,9,c.dark,0)+oval(-10,y-1,5.3,10,c.dark,0))
     +(['periwinkle','moonstone','candy','shadow'].includes(c.id)?shape(`M-37 ${y-9}l-4 -4 M-6 ${y-10}l3 -4`,'none',2.7):''))
  +(hurt||strike>.5?oval(-22,y+17,5,5,'#d77783',2):shape(`M-28 ${y+14}q7 7 14 0`,'none',3))
  +headDetails(c,ev,y,step);
 const lx=-43-13*Math.max(0,strike)+7*Math.min(0,strike)+step*5,ly=(ev?133:138)-strike*9-recoil*9;
 const hand=ev?limb(`M-19 120Q-29 143 ${lx+9} ${ly}`,c.cloth,15):'';
 const tool=group(`translate(${lx} ${ly}) rotate(${-4+strike*6-recoil*12})`,
  equipment(c,ev,strike>.4)+oval(10,9,10,10,ev?c.trim:'url(#skin)',3));
 const offhandX=ev?31-step*9:40-step*5;
 const offhand=(ev?limb(`M21 118L${offhandX} 139`,c.cloth,13):'')+oval(offhandX,139,10,10,ev?c.trim:'url(#skin)',3)
  +(c.id==='celadon'?group(`translate(${offhandX+11} 128) rotate(${step*8-recoil*24})`,
   shape('M-10 -17H11L8 -12Q22 -8 21 4Q20 18 1 18Q-17 18 -19 5Q-20 -7 -8 -12Z','#a4d0b2',3)
   +oval(0,-17,10,3.5,'#4d7d68',2)+shape('M-13 -1Q1 6 15 -2M-12 7Q1 14 15 7','none',2.5,'#5c9681')):'');
 const fired=attack&&(c.id==='celadon'?[5,6,9,10].includes(index):index>=5&&index<=8)?impact(c,ev,lx,ly-4,index):'';
 const pose=foot(1)+foot(-1)+group(`translate(${recoil*9-strike*3} ${bob}) rotate(${recoil*14-strike*5+step*2} 0 140)`,
  back+coat+face+offhand+hand+tool)+fired;
 return group(c.id==='cherry'?'translate(143 190) scale(.88) translate(0 -190)':'translate(143 0)',pose);
}

const metadata={width,height,columns:12,counts,rows:['idle','walk','attack','hurt'],frameTicks:[6,3,3,5],impactFrame:5,anchor:[143,0],units:{}};
for(const c of characters){
 metadata.units[c.id]=[];
 for(const form of third?[3]:[1,2]){
  const file=`${c.id}-${form}.svg`;
  const ev=form>1;
  let sheet=`<svg xmlns="http://www.w3.org/2000/svg" width="${width*12}" height="${height*4}" color="${c.dark}" stroke-linejoin="round" stroke-linecap="round"><defs><radialGradient id="skin" cx=".34" cy=".30" r=".75"><stop stop-color="${c.light}"/><stop offset=".65" stop-color="${c.color}"/><stop offset="1" stop-color="${c.shade}"/></radialGradient></defs>`;
  counts.forEach((count,row)=>{
   for(let i=0;i<count;i++)sheet+=group(`translate(${i*width} ${row*height})`,draw(c,ev,row,i));
  });
  fs.writeFileSync(path.join(out,file),sheet+'</svg>\n');
  metadata.units[c.id].push({form,file});
 }
}
fs.writeFileSync(path.join(out,'motion.json'),JSON.stringify(metadata,null,2)+'\n');
