const fs=require('fs'), {createCanvas}=require('@napi-rs/canvas');
const dir='assets/lime91',atlas={},W=360,H=240,tau=Math.PI*2;
fs.mkdirSync(dir,{recursive:true});
for(const evo of [false,true]){
 const c=createCanvas(W*6,H*7),g=c.getContext('2d'),id='strollerlime_'+(evo?2:1),a=atlas[id]={sheet:dir+'/'+id+'.png',sheetSize:[c.width,c.height],groundAnchor:true,bodyWidth:80,left:32,scale:evo?.47:.43,flip:false,continuousAttack:true,walkStep:1/18,idleStep:1/8,strike:9};
 g.lineCap=g.lineJoin='round';
 const ink='#181524',lime='#c6f604',cream='#fff9df',dark='#18534c',teal='#29c7ad',orange='#ff8753';
 function paint(f,s=5){if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=ink;g.lineWidth=s;g.stroke()}}
 function oval(x,y,w,h,f,s,rot=0){g.beginPath();g.ellipse(x,y,w,h,rot,0,tau);paint(f,s)}
 function box(x,y,w,h,r,f,s){g.beginPath();g.roundRect(x,y,w,h,r);paint(f,s)}
 function line(x,y,X,Y,f=ink,s=4){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=s;g.strokeStyle=f;g.stroke()}
 function shape(path,f,s=5){const p=new Path2D(path);g.fillStyle=f;g.fill(p);if(s){g.lineWidth=s;g.strokeStyle=ink;g.stroke(p)}}
 const {Path2D}=require('@napi-rs/canvas');
 function citrus(x,y,r){oval(x,y,r,r,cream,3);oval(x,y,r*.78,r*.78,lime,0);for(let i=0;i<6;i++)line(x,y,x+.83*r*Math.cos(i*tau/6),y+.83*r*Math.sin(i*tau/6),cream,2)}
 function arm(x,y,X,Y,col){line(x,y,X,Y,ink,22);line(x,y,X,Y,col,13);oval(X,Y,11,12,lime,4)}
 let k=0;
 for(const [state,n] of Object.entries({idle:8,walk:12,attack:16,hurt:6})){
 a[state]=[];
 for(let i=0;i<n;i++,k++){
 const x=k%6*W,y=Math.floor(k/6)*H,p=i/n,t=tau*p,walk=state==='walk',hurt=state==='hurt',hit=state==='attack';
 const force=hit?[0,-2,-5,-8,-10,-12,-12,-7,12,42,38,28,18,9,3,0][i]:0;
 const recoil=hurt?Math.sin((i+1)/7*Math.PI):0,step=walk?Math.sin(t):0,bob=(walk?Math.cos(t*2)*3:Math.sin(t)*2)+force*.09;
 g.save();g.translate(x,y);g.beginPath();g.rect(0,0,W,H);g.clip();
 const X=241-force*.64+recoil*14,Y=(evo?81:125)+bob-recoil*13;
 g.save();g.translate(X,Y);g.rotate(.25*recoil-force*.002);
 for(let j of [-1,1]){
 const fx=j*(evo?20:24)+step*j*15,fy=(evo?121:77)-Math.max(0,j*step)*14-recoil*(j===1?1:14)-bob;
 if(evo){line(j*13,84,fx,fy,ink,22);line(j*13,84,fx,fy,dark,13)}
 oval(fx,fy,20,12,evo?cream:lime,5,step*j*.2)
 }
 if(evo){box(-28,42,56,51,14,cream);shape('M-21 47 L-13 47 L-12 60 L12 60 L13 47 L21 47 L28 93 L-28 93 Z',dark,4);citrus(0,76,11)}
 const grad=g.createRadialGradient(-18,-28,2,2,5,evo?53:63);grad.addColorStop(0,'#eeff77');grad.addColorStop(.75,lime);grad.addColorStop(1,'#8fc900');
 const R=evo?51:60;oval(0,0,R,R,grad,6);oval(-21,-R*.62,14,6,'#ffffd3',0,-.52);
 if(evo){
 box(-52,-36,104,17,8,dark,4);shape('M-38 -37 Q-29 -75 21 -63 Q45 -58 46 -31 L-38 -31Z',teal,5);
 box(-71,-36,91,12,6,cream,4);citrus(17,-43,13);
 }
 for(const xx of [-34,-5]){
 if(recoil>.4||state==='idle'&&i===6){line(xx-6,2,xx+6,5);line(xx+6,5,xx-5,9)}
 else{oval(xx,3,5.5,11,ink,0);line(xx-3,-5,xx-7,-10,ink,3);line(xx,-6,xx-1,-12,ink,3);oval(xx-1,0,1.7,3,cream,0)}
 }
 oval(9,15,7,4,'#ffab70',0);
 if(recoil>.4||force>20)oval(-20,21,5,6,ink,0);else{g.beginPath();g.moveTo(-27,18);g.quadraticCurveTo(-21,25,-14,18);paint(null,3)}
 g.restore();
 g.save();g.translate(121-force+recoil*7,183);g.rotate(recoil*.115);
 for(let j of [-1,1]){
 g.save();g.translate(j*39,14);g.rotate(walk?-t*2:-force/18);oval(0,0,17,17,dark,5);oval(0,0,9,9,cream,3);line(-5,0,5,0,orange,4);g.restore()
 }
 line(-41,6,35,-32,ink,8);line(41,6,-35,-32,ink,8);
 const grip=evo?-58:-28;line(37,-20,65,grip,ink,9);line(65,grip,78,grip,ink,10);
 if(evo){
 box(-54,-58,108,56,9,cream);box(-54,-42,108,32,6,teal,3);citrus(0,-28,17);
 for(const j of [-1,0,1]){const cx=j*31;line(cx,-83,cx+8,-108,ink,5);box(cx-11,-90,22,30,6,j===0?lime:orange,4);box(cx-14,-94,28,7,3,cream,3);oval(cx-4,-79,2,6,cream,0)}
 box(-61,-63,122,10,4,dark,4);
 }else{
 shape('M-54 -37 Q-55 -97 0 -89 Q35 -86 36 -37Z',teal);
 shape('M-37 -39 Q-38 -81 3 -84 Q-17 -65 -11 -39Z',cream,3);
 oval(18,-53,21,20,'#ffcc81',4);oval(13,-56,3,4,ink,0);oval(26,-56,3,4,ink,0);
 shape('M-55 -45 L54 -45 Q47 -4 23 -4 L-29 -4 Q-49 -6 -55 -45Z',orange);
 box(-60,-50,118,11,5,cream,4);citrus(0,-25,14)
 }
 g.restore();
 const reach=199-force+recoil*(evo?13:10);
 arm(X-20,Y+(evo?58:42),reach-7,(evo?125:155)+recoil*9,evo?cream:lime);
 arm(X+13,Y+(evo?58:45),reach+6,(evo?130:160)+recoil*9,evo?teal:lime);
 if(hit&&i>=8&&i<=12){g.save();g.translate(54-force*.6,147);g.scale(1,1-Math.abs(10-i)*.21);shape('M16 -5 L-7 -37 L-4 -12 L-26 -22 L-12 0 L-24 15 L-2 8 L-5 32 L15 9Z','#ffec55',3);g.restore()}
 g.restore();a[state].push([x+2,y+2,356,220,179,0]);
 }}
 fs.writeFileSync(a.sheet,c.toBuffer('image/png'));
}
fs.writeFileSync(dir+'/atlas.js','Object.assign(ADVENT90_ALLY_ATLASES,'+JSON.stringify(atlas)+');\n');
