// Register source-alpha rectangles. Generated pixels are never changed.
const fs=require('fs'),assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
const third91=process.argv.includes('--third91');
const folder=third91?'assets/third91-motion':'assets/release90-motion';
const ids=third91?['maroon','silver','plum','charcoal']:['pistachio','sage','celadon','pearl','opal','iron','carmine'],out={},audit=[];
const third91Selections=third91?JSON.parse(fs.readFileSync(folder+'/selected-art.json','utf8')):null;
for(const id of ids){const sheet=third91?third91Selections.find(entry=>entry.id===id).file:folder+'/'+id+(id==='carmine'?'-v4.png':id==='iron'?'-v2.png':'-v1.png'),{w,h,out:p}=decode(sheet),cols=third91||['iron','carmine'].includes(id)?4:8,forms=cols/4;
 assert(p.some((v,i)=>i%4===3&&v===0),'true alpha '+id);
 const rows=[0],cuts=[];
 // Find transparent horizontal gutters near the expected row centers.
 for(let r=1;r<4;r++){const mid=Math.round(h*r/4),radius=Math.round(h/4*.25);let run=-1,best=0,cut=-1;for(let y=mid-radius;y<=mid+radius+1;y++){let occupied=y>mid+radius;if(!occupied)for(let x=0;x<w;x++)if(p[(y*w+x)*4+3]>=128){occupied=true;break;}if(!occupied&&run<0)run=y;if(occupied&&run>=0){if(y-run>best){best=y-run;cut=Math.floor((run+y)/2);}run=-1;}}assert(cut>rows.at(-1),'row gutter '+id+r);rows.push(cut);}rows.push(h);
 const frames=[];for(let r=0;r<4;r++){const top=rows[r],bottom=rows[r+1],bounds=[0];for(let c=1;c<cols;c++){const mid=w*c/cols,radius=w/cols*.3;let best=Infinity,cut=-1;for(let x=Math.floor(mid-radius);x<=Math.ceil(mid+radius);x++){let count=0;for(let y=top;y<bottom;y++)if(p[(y*w+x)*4+3]>=128)count++;const score=count*1000+Math.abs(x-mid);if(score<best){best=score;cut=x;}}assert(cut>bounds.at(-1),'column gutter');bounds.push(cut);}bounds.push(w);cuts.push(bounds);
  frames[r]=[];for(let c=0;c<cols;c++){let x0=bounds[c+1],y0=bottom,x1=-1,y1=-1,count=0;for(let y=top;y<bottom;y++)for(let x=bounds[c];x<bounds[c+1];x++)if(p[(y*w+x)*4+3]>=128){count++;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}assert(count>500,'empty '+id+r+c);assert(x0>0&&x1<w-1&&y0>0&&y1<h-1,'canvas clipped '+id+r+c);assert(x0>bounds[c]&&x1<bounds[c+1]&&y0>top&&y1<bottom,'cell clipped '+id+r+c);
   let fl=x1,fr=x0;for(let y=Math.floor(y1-(y1-y0)*.08);y<=y1;y++)for(let x=x0;x<=x1;x++)if(p[(y*w+x)*4+3]>=128){fl=Math.min(fl,x);fr=Math.max(fr,x);}frames[r][c]=[x0,y0,x1-x0+1,y1-y0+1,(fl+fr)/2-x0,0];
  }
 }
 for(let f=0;f<forms;f++){const form=forms===1?3:f+1,first=f*4,part=r=>frames[r].slice(first,first+4),idle=part(1),a={sheet,sheetSize:[w,h],scale:(form===1?76:form===3&&id==='iron'?118:100)/idle[0][3],left:32,groundAnchor:true,bodyWidth:64,flip:false,continuousAttack:true,walk:part(0),idle,attack:part(2),hurt:part(3).slice(0,2),walkStep:.2,idleStep:.375,strike:1};out[id+'_'+form]=a;}
 if(id==='iron')out.iron_3.attackKeys=[[0,0],[18,1],[48,2],[58,3]];
 audit.push({id,w,h,frames:forms*14,cuts});
}
fs.writeFileSync(folder+'/atlas.js','const '+(third91?'THIRD91_ART':'RELEASE90_ART')+'='+JSON.stringify(out)+';\n');fs.writeFileSync(folder+'/bounds-audit.json',JSON.stringify(audit,null,2));console.log('Registered',Object.keys(out).length,'forms',audit.reduce((n,s)=>n+s.frames,0),'poses');
