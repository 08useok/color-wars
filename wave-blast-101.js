// 10.1 파동·폭파를 원작 규칙으로 맞춘다.
// 파동: 0.1초(소파동 0.05초)마다 200씩 앞으로 가며, 폭 400의 판정에 닿은 적만 한 번씩 맞는다. 다음 파동이 나오면 앞 파동의 판정은 사라진다.
//   아군은 -67.5~332.5, 적은 67.5~467.5에서 시작하고 레벨마다 200씩 늘어난다.
// 폭파: 맞은 자리에서 0.33초마다 세 번 퍼진다. 가운데 150(100%) → 양옆 100(70%) → 바깥 100(40%). 직접 맞은 적도 다시 맞는다.
const WAVE101={k:.034,step:200,width:400,gap:.1,miniGap:.05,first:{ally:332.5,enemy:467.5},
 // 레벨 없이 거리만 정해져 있던 아군의 레벨 [1진, 2진, 3진]
 level:{magenta:[4,5,6],grey:[5,6,6],selenite:[3,4,4],night:[4,5,5]}};
const BLAST101={gap:1/3,life:.5,rings:[[0,75,1],[75,175,.7],[175,275,.4]],size:[1,.85,.7]};
const waveReach101=(level,ally)=>(WAVE101.first[ally?'ally':'enemy']+WAVE101.step*(level-1))*WAVE101.k;
{
 const K=WAVE101.k;
 if(typeof Image==='function')WAVE101.images=['blast-ally','mini-wave-ally','mini-wave-enemy'].map(n=>{const i=new Image();i.src='assets/blast101/'+n+'.webp?v=1';return i;});
 // 아군 파동은 모두 레벨로 거리를 정한다.
 const statsBefore=unitStats;
 unitStats=function(id,...args){
  const s=statsBefore(id,...args);
  if(!s?.wave)return s;
  const level=WAVE101.level[id]?.[s.trueForm?2:s.evolved?1:0]??s.wave.level??1;
  s.wave={...s.wave,level,reach:waveReach101(level,true)};
  return s;
 };
 const levelOf=(w,ally)=>w.level??Math.max(1,Math.round((w.reach/K-WAVE101.first[ally?'ally':'enemy'])/WAVE101.step)+1);
 // 추가 공격은 그것을 만든 타격의 능력을 그대로 가진다. 피해가 늦게 들어가므로 쏠 때의 능력치를 복사해 두고(타격별 능력은 그 순간에만 붙는다: strike-hits.js) 피해를 줄 때만 되돌려 쓴다.
 const strike=(u,d,v,amount,flag)=>{const own=u.stats,was=game[flag];u.stats=d;game[flag]=true;try{damage(v,amount,u);}finally{u.stats=own;game[flag]=was;}};
 const open=(v,u)=>v.hp>0&&v.kbTime<=0&&v.ally!==u.ally;
 launchWave=function(u,d){
  const w=d.wave,dir=u.ally?-1:1;
  (game.waves101??=[]).push({u,d:{...d},ally:u.ally,x:u.x,dir,n:levelOf(w,u.ally),first:WAVE101.first[u.ally?'ally':'enemy'],reach:u.ally?0:w.reach||0,
   gap:w.mini?WAVE101.miniGap:WAVE101.gap,mini:!!w.mini,amount:d.atk*(w.mult||1),t:0,k:-1,hit:new Set(),lo:0,hi:0});
 };
 const drawWave=(q,centre)=>{
  if(centre<-3||centre>103)return;
  const el=document.createElement('span');el.className='wave-seg '+(q.mini?'mini101 mini101-':'wave-')+(q.ally?(q.mini?'ally':'cat'):'enemy');
  el.style.left=centre+'%';el.style.display='none';unitsEl.append(el);(game.waveFx??=[]).push({el,t:0});
 };
 const moveWave=(q,dt)=>{
  q.t+=dt;
  while(q.k<q.n){
   const next=Math.floor(q.t/q.gap+1e-6)-1;
   if(next>q.k){
    q.k++;if(q.k>=q.n)return false;
    const far=q.first+WAVE101.step*q.k,near=far-WAVE101.width,end=q.k===q.n-1?Math.max(far*K,q.reach):far*K,a=q.x+q.dir*near*K,b=q.x+q.dir*end;
    q.lo=Math.min(a,b);q.hi=Math.max(a,b);drawWave(q,q.x+q.dir*(near+WAVE101.width/2)*K);
   }else if(q.k<0)return true;
   // 파동 스토퍼: 판정에 닿은 가장 앞의 스토퍼에서 파동이 끝나고, 그 아군과 뒤쪽 아군은 맞지 않는다.
   let block=null;
   if(!q.ally)for(const b of game.units)if(b.ally&&b.hp>0&&b.kbTime<=0&&b.stats?.waveBlock&&b.x>=Math.max(q.x,q.lo)&&b.x<=q.hi&&(!block||b.x<block.x))block=b;
   for(const v of [...game.units])if(open(v,q)&&!q.hit.has(v)&&v.x>=q.lo&&v.x<=q.hi&&!(block&&v.x>=block.x)){q.hit.add(v);strike(q.u,q.d,v,q.amount,'inWave');}
   if(block){waveBlockFx(block);return false;}
   if(next<=q.k)return true;
  }
  return false;
 };
 globalThis.launchBlast101=function(u,d,centre){(game.blasts101??=[]).push({u,d:{...d},ally:u.ally,centre,t:0,k:0,live:[]});};
 const drawBlast=(q,x,i)=>{
  const el=document.createElement('span');el.className='blast101';el.style.left=x+'%';el.style.transform='scale('+BLAST101.size[i]+')';unitsEl.append(el);return el;
 };
 const moveBlast=(q,dt)=>{
  q.t+=dt;
  while(q.k<BLAST101.rings.length&&q.t>=BLAST101.gap*(q.k+1)-1e-6){
   const [a,b,mult]=BLAST101.rings[q.k],zones=a?[[q.centre-b*K,q.centre-a*K],[q.centre+a*K,q.centre+b*K]]:[[q.centre-b*K,q.centre+b*K]];
   q.live.push({t:0,mult,zones,hit:new Set(),els:zones.map(z=>drawBlast(q,(z[0]+z[1])/2,q.k))});q.k++;
  }
  for(const r of [...q.live]){
   if(r.t>=BLAST101.life){r.els.forEach(e=>e.remove());q.live.splice(q.live.indexOf(r),1);continue;}
   for(const e of r.els)e.style.backgroundPosition=-96*Math.min(7,Math.floor(r.t/BLAST101.life*8))+'px 0';
   for(const v of [...game.units])if(open(v,q)&&!v.emerging&&!r.hit.has(v)&&r.zones.some(z=>v.x>=z[0]&&v.x<=z[1])){r.hit.add(v);strike(q.u,q.d,v,q.d.atk*r.mult,'inBlast');}
   r.t+=dt;
  }
  return q.k<BLAST101.rings.length||q.live.length>0;
 };
 const fxBefore=updateWaveFx;
 updateWaveFx=function(dt){
  // 진행 중에 새로 생긴 파동(파동에 맞은 반격 등)도 잃지 않게 끝난 것만 뺀다.
  for(const [key,move]of [['waves101',moveWave],['blasts101',moveBlast]])for(const q of [...(game[key]||[])])if(!move(q,dt))game[key].splice(game[key].indexOf(q),1);
  return fxBefore.apply(this,arguments);
 };
 if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){const a=before.apply(this,arguments);if(s.explosion)a.push('폭파 공격: 맞은 자리에서 0.33초마다 세 번 퍼집니다. 가운데 150에 100%, 양옆 100에 70%, 바깥 100에 40% 피해를 줍니다. 직접 맞은 적도 다시 맞습니다.');return a;};}
}
