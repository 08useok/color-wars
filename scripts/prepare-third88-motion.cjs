// Inspect alpha and register source rectangles; never repaint generated PNGs.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
const dir=path.resolve(__dirname,'../assets/third-form-88-motion'),all={};
for(const id of ['marchyellow','slate','sea','sky']){
 const {w,h,out}=decode(path.join(dir,id+'-v1.png')),rows=[0],frames=[];
 // Use solid sprite pixels for bounds so faint generated edge glows do not
 // merge adjacent poses. Source image alpha remains untouched.
 const opaque=(x,y)=>out[(y*w+x)*4+3]>=128;
 for(let row=1;row<4;row++){const mid=Math.floor(row*h/4),radius=Math.floor(h/4*.3);let cut=-1;
  for(let d=0;d<=radius&&cut<0;d++)for(const y of [mid-d,mid+d]){let hit=false;for(let x=0;x<w;x++)if(opaque(x,y)){hit=true;break;}if(!hit){cut=y;break;}}
  assert(cut>rows.at(-1),id+' row gutter '+row);rows.push(cut);
 }rows.push(h);
 for(let row=0;row<4;row++){
  const t=rows[row],b=rows[row+1],cuts=[0];
  for(let col=1;col<5;col++){const mid=Math.floor(col*w/5),radius=Math.floor(w/5*.4);let cut=-1;
   for(let d=0;d<=radius&&cut<0;d++)for(const x of [mid-d,mid+d]){let hit=false;for(let y=t;y<b;y++)if(opaque(x,y)){hit=true;break;}if(!hit){cut=x;break;}}
   assert(cut>cuts.at(-1),id+' column gutter '+row+':'+col);cuts.push(cut);
  }cuts.push(w);
  for(let col=0;col<5;col++){
   const l=cuts[col],r=cuts[col+1];let x0=r,y0=b,x1=l,y1=t,count=0,edge=0;
   for(let y=t;y<b;y++)for(let x=l;x<r;x++)if(opaque(x,y)){count++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(x===l||x===r-1||y===t||y===b-1)edge++;}
   assert(count>1000,id+' empty frame '+frames.length);assert.equal(edge,0,id+' clipped frame '+frames.length);
   let fl=r,fr=l;for(let y=Math.floor(y1-(y1-y0)*.1);y<=y1;y++)for(let x=x0;x<=x1;x++)if(opaque(x,y)){fl=Math.min(fl,x);fr=Math.max(fr,x);}
   frames.push([x0,y0,x1-x0+1,y1-y0+1,(fl+fr)/2-x0,0]);
  }
 }
 const idle=frames.slice(6,10),height=idle[0][3];
 all[id]={sheet:'assets/third-form-88-motion/'+id+'.webp?v=1'/* 같은 크기의 webp(품질 90). 좌표는 원본 PNG(-v1.png, 커밋 안 함)에서 읽는다 */,sheetSize:[w,h],scale:110/height,left:32,lift:0,flip:false,groundAnchor:true,bodyWidth:64,walkStep:.8/6,idleStep:1.6/4,continuousAttack:true,strike:3,idle,walk:frames.slice(0,6),attack:frames.slice(10,18),hurt:frames.slice(18,20)};
}
fs.writeFileSync(path.join(dir,'atlas.js'),'const THIRD88_ATLASES='+JSON.stringify(all)+';\n');console.log('PASS: four new third forms, 80 nonempty unclipped frames, idle/walk/attack/hurt anchors');
