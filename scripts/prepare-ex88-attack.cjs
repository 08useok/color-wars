// Register generated attack poses without modifying any source PNG pixels.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
const dir=path.resolve(__dirname,'../assets/ex88-motion'),atlas={};
for(const id of ['monochromerainbow_1','monochromerainbow_2','sunset_1','sunset_2']){
 const file=id+'-attack-'+(id.startsWith('sunset')?'v2':'v1')+'.png',image=decode(path.join(dir,file)),{w,h,out}=image,frames=[],anchors=[],boundaries=[];
 // Generated drawings may sit off the ideal grid. Find actual transparent
 // gutters around each column boundary rather than cutting a neighboring flash.
 for(let row=0;row<2;row++){
  const t=Math.floor(row*h/2),b=Math.floor((row+1)*h/2),cuts=[0];
  for(let col=1;col<4;col++){
   const nominal=Math.floor(col*w/4),radius=Math.floor(w/4*.35);let cut=-1;
   for(let delta=0;delta<=radius&&cut<0;delta++)for(const x of [nominal-delta,nominal+delta]){
    let occupied=false;for(let y=t;y<b;y++)if(out[(y*w+x)*4+3]>40){occupied=true;break;}
    if(!occupied){cut=x;break;}
   }
   assert(cut>cuts.at(-1),id+' missing transparent gutter');cuts.push(cut);
  }cuts.push(w);boundaries.push(cuts);
 }
 for(let n=0;n<8;n++){
  const row=Math.floor(n/4),l=boundaries[row][n%4],r=boundaries[row][n%4+1],t=Math.floor(row*h/2),b=Math.floor((row+1)*h/2);
  let x0=r,y0=b,x1=l,y1=t,count=0,edge=0;
  for(let y=t;y<b;y++)for(let x=l;x<r;x++)if(out[(y*w+x)*4+3]>40){count++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(x===l||x===r-1||y===t||y===b-1)edge++;}
  assert(count>1000,id+' empty pose '+n);assert.equal(edge,0,id+' clipped pose '+n);
  let feetLeft=r,feetRight=l;for(let y=Math.max(y0,Math.floor(y1-(y1-y0)*.1));y<=y1;y++)for(let x=x0;x<=x1;x++)if(out[(y*w+x)*4+3]>100){feetLeft=Math.min(feetLeft,x);feetRight=Math.max(feetRight,x);}
  frames.push([x0,y0,x1-x0+1,y1-y0+1]);anchors.push([(feetLeft+feetRight)/2-x0,y1-y0+1]);
 }
 atlas[id]={src:'assets/ex88-motion/'+file,width:w,height:h,frames,anchors,sequence:[0,1,2,3,4,5,6,7],duration:1.4,contactFrames:[3,4],fps:30};
}
fs.writeFileSync(path.join(dir,'attack-atlas.js'),'const EX88_ATTACK='+JSON.stringify(atlas)+';\n');console.log('PASS: 32 attack poses, no clipped cells, feet anchors registered');
