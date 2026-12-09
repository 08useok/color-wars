// Source-alpha rectangle registration only; never modify generated pixels.
const assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
module.exports=function readRows(file){
 const {w,h,out}=decode(file),opaque=(x,y)=>out[(y*w+x)*4+3]>=128,rows=[0],frames=[];
 assert(out.some((v,i)=>i%4===3&&v===0),'transparent alpha required: '+file);
 for(let row=1;row<4;row++){
  // Split at the middle of the widest transparent gutter, not the first
  // clear scanline next to a boot or prop.
  const mid=Math.floor(row*h/4),radius=Math.floor(h/4*.3);let cut=-1,best=0,run=-1;
  for(let y=mid-radius;y<=mid+radius+1;y++){let hit=y>mid+radius;
   if(!hit)for(let x=0;x<w;x++)if(opaque(x,y)){hit=true;break;}
   if(!hit&&run<0)run=y;
   if(hit&&run>=0){if(y-run>best){best=y-run;cut=Math.floor((run+y-1)/2);}run=-1;}
  }
  assert(cut>rows.at(-1),file+' row '+row);rows.push(cut);
 }rows.push(h);
 for(let row=0;row<4;row++){
  const top=rows[row],bottom=rows[row+1],runs=[];let start=-1,last=-1;
  for(let x=0;x<w;x++){let hit=false;for(let y=top;y<bottom;y++)if(opaque(x,y)){hit=true;break;}if(hit){if(start<0)start=x;last=x;}else if(start>=0&&x-last>(file.includes('batamber_1-')?3:10)){runs.push([start,last+1]);start=-1;}}
  if(start>=0)runs.push([start,last+1]);assert.equal(runs.length,5,file+' row '+row+' sprites');
  for(const [left,right]of runs){let x0=right,y0=bottom,x1=left,y1=top,count=0;
   for(let y=top;y<bottom;y++)for(let x=left;x<right;x++)if(opaque(x,y)){count++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
   assert(count>1000,file+' nonempty frame '+frames.length);assert(x0>0&&x1<w-1&&y0>top&&y1<bottom-1,file+' clipped '+frames.length);
   let fl=right,fr=left;for(let y=Math.floor(y1-(y1-y0)*.1);y<=y1;y++)for(let x=x0;x<=x1;x++)if(opaque(x,y)){fl=Math.min(fl,x);fr=Math.max(fr,x);}
   frames.push([x0,y0,x1-x0+1,y1-y0+1,(fl+fr)/2-x0,0]);
  }
 }
 assert.equal(frames.length,20);return{w,h,frames};
};
