// Read generated alpha bounds; leave original sprite pixels untouched.
const fs=require('fs'),path=require('path'),assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
const dir=path.resolve(__dirname,'../assets/ex88-motion'),atlas={};
for(const id of ['monochromerainbow_1','monochromerainbow_2','sunset_1','sunset_2']){
 const {w,h,out}=decode(path.join(dir,id+'.png')),frames=[];
 for(let n=0;n<12;n++){
  const left=Math.floor(n%4*w/4),right=Math.floor((n%4+1)*w/4),top=Math.floor(Math.floor(n/4)*h/3),bottom=Math.floor((Math.floor(n/4)+1)*h/3);
  let x0=right,y0=bottom,x1=left,y1=top,pixels=0,edge=0;
  for(let y=top;y<bottom;y++)for(let x=left;x<right;x++)if(out[(y*w+x)*4+3]>40){pixels++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);if(x===left||x===right-1||y===top||y===bottom-1)edge++;}
  assert(pixels>1000,id+' empty frame '+n);assert.equal(edge,0,id+' touches grid edge '+n);
  frames.push([x0,y0,x1-x0+1,y1-y0+1]);
 }
 atlas[id]={src:'assets/ex88-motion/'+id+'.png',width:w,height:h,frames,walk:[0,1,2,3,4,5],idle:[6,7,8,9],hurt:[10,11],walkDuration:.8,idleDuration:1.6,hurtDuration:1.2,fps:30};
}
fs.writeFileSync(path.join(dir,'atlas.js'),'const EX88_MOTION='+JSON.stringify(atlas)+';\n');
console.log('PASS: four transparent sheets, 48 nonempty frames, no frames touching cell edges');
