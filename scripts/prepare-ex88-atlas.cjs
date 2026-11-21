// 8.8 신규 EX 모노크롬 레인보우·선셋: 생성 시트의 좌표(assets/ex88-motion/atlas.js·attack-atlas.js)를 게임 아틀라스 형식으로 바꾼다.
// 원본 PNG는 다시 쓰지 않는다. 걷기·대기·넉백은 발 근처(아래 10%) 불투명 픽셀의 가운데를 기준점으로 읽고, 공격은 생성 때 잰 기준점을 그대로 쓴다.
// 공격 시트는 캐릭터를 다른 배율로 그렸으므로 첫 공격 장면(기본 자세)의 높이를 대기 자세 높이에 맞춰 공격 배율을 따로 정한다(work/ex88-motion/preview.js와 같은 방식).
// 게임은 같은 크기의 webp(품질 90: {id}_{f}.webp, {id}_{f}-attack.webp)를 쓰고, 좌표·기준점은 원본 PNG(커밋 안 함)에서 읽는다.
// 사용: node scripts/prepare-ex88-atlas.cjs  →  assets/ex88-motion/game-atlas.js (EX88_ATLASES)
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict'),{decode}=require('./third87-png.cjs');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'assets/ex88-motion');
const ctx={};vm.createContext(ctx);
for(const f of ['atlas.js','attack-atlas.js'])vm.runInContext(fs.readFileSync(path.join(dir,f),'utf8'),ctx);
const M=vm.runInContext('EX88_MOTION',ctx),A=vm.runInContext('EX88_ATTACK',ctx);
// 화면에서 대기 자세의 키(px). 7.5·8.2 울슈레 2진 몸 높이(81~92px)와 1진 크기를 기준으로 했다.
const BODY={1:72,2:96};
function footX(img,[x,y,w,h]){const op=(px,py)=>img.out[(py*img.w+px)*4+3]>=128;let l=x+w,r=x;
 for(let py=Math.floor(y+h*.9);py<y+h;py++)for(let px=x;px<x+w;px++)if(op(px,py)){l=Math.min(l,px);r=Math.max(r,px);}
 assert(r>=l,'empty foot row');return (l+r)/2-x;}
const out={};
for(const id of ['monochromerainbow','sunset']){
 const forms={};
 for(const f of [1,2]){const key=id+'_'+f,m=M[key],a=A[key],img=decode(path.join(root,m.src));
  assert.equal(m.frames.length,12,key);assert.equal(a.frames.length,8,key);
  const frame=i=>{const r=m.frames[i];return [r[0],r[1],r[2],r[3],+footX(img,r).toFixed(1),0];};
  const idleH=m.frames[m.idle[0]][3],scale=BODY[f]/idleH,attackScale=scale*idleH/a.frames[0][3];
  forms[f]={sheet:'assets/ex88-motion/'+key+'.webp?v=1',sheetSize:[m.width,m.height],scale:+scale.toFixed(5),left:32,lift:0,flip:false,groundAnchor:true,bodyWidth:64,
   walkStep:m.walkDuration/m.walk.length,idleStep:m.idleDuration/m.idle.length,continuousAttack:true,strike:a.contactFrames[0],
   walk:m.walk.map(frame),idle:m.idle.map(frame),hurt:m.hurt.map(frame),
   // 공격은 다른 시트: 엔진이 공격 중에만 attackAtlas의 sheet·scale·attack으로 바꾼다
   attack:a.sequence.map(k=>{const r=a.frames[k];return [r[0],r[1],r[2],r[3],a.anchors[k][0],0];}),
   attackAtlas:{sheet:'assets/ex88-motion/'+key+'-attack.webp?v=1',sheetSize:[a.width,a.height],scale:+attackScale.toFixed(5),attack:a.sequence.map(k=>{const r=a.frames[k];return [r[0],r[1],r[2],r[3],a.anchors[k][0],0];})},
   attackDuration:a.duration,contactFrames:a.contactFrames};
 }
 out[id]={...forms[1],evolved:forms[2]};
}
fs.writeFileSync(path.join(dir,'game-atlas.js'),'// scripts/prepare-ex88-atlas.cjs가 만든다. 원본: atlas.js·attack-atlas.js\nconst EX88_ATLASES='+JSON.stringify(out)+';\n');
console.log('PASS: EX88 game atlas — 2 characters × 2 forms, walk 6 · idle 4 · hurt 2 · attack 8 (separate sheet), foot anchors from alpha');
