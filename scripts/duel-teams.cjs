// 10명씩 줄 세우기: scripts/duel-all.cjs의 1대1 결과로 계산한다(이긴 쪽은 늘 체력이 가득 차므로 판끼리 독립).
// 혼자: 적을 체력×공격력이 낮은 순서로 10명씩 조로 나눠, 한 번도 안 지고 이긴 조를 센다. 무승부(90초)는 넘어가고 승수에는 안 넣는다.
// 팀: 아군 10명이 한 명씩 나간다. 지면 다음 아군이 같은 적부터 이어 싸우고, 10명이 다 지면 끝.
// 본 순위와 팀은 메탈을 뺀 적으로 낸다. 메탈은 싸운 아군끼리만 따로 순위를 낸다.
// 사용: node scripts/duel-teams.cjs [결과.json]
const fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),IN=process.argv[2]||path.join(ROOT,'docs/simulations/duel-all-2026-12-27.json'),d=JSON.parse(fs.readFileSync(IN,'utf8'));
const foes=[...d.enemies].reverse().filter(f=>!f.metal),SIZE=10,groups=[];for(let i=0;i<foes.length;i+=SIZE)groups.push(foes.slice(i,i+SIZE));
const M=new Map(d.allies.map(a=>{const l=new Set(a.lost),w=new Set(a.drawn);return [a.id,foes.map(f=>l.has(f.id)?-1:w.has(f.id)?0:1)];})),info=new Map(d.allies.map(a=>[a.id,a]));
const solo=d.allies.map(a=>{const v=M.get(a.id),ok=groups.map((g,k)=>g.every((_,j)=>v[k*SIZE+j]>=0)),stop=ok.indexOf(false);return {id:a.id,name:a.name,grade:a.grade,row:stop<0?ok.length:stop,groups:ok.filter(Boolean).length,wins:a.wins,draws:a.draws,losses:a.losses};}).sort((x,y)=>y.row-x.row||y.wins-x.wins);
function play(team){let i=0,wins=0;const log=[];for(const id of team){const v=M.get(id),from=i,w0=wins;while(i<foes.length&&v[i]>=0){if(v[i]>0)wins++;i++;}log.push({id,name:info.get(id).name,from:from+1,wins:wins-w0,stop:i<foes.length?foes[i].name:null});if(i>=foes.length)break;}return {reach:i,wins,log};}
const val=t=>{const r=play(t);return r.reach*1000+r.wins;};
function search(pool){pool=pool.map(a=>a.id);let seed=7,best=null,bv=-1;const rnd=n=>{seed=(seed*1664525+1013904223)>>>0;return Math.floor(seed/4294967296*n);},n=Math.min(SIZE,pool.length);
 for(let s=0;s<12;s++){// 욕심쟁이로 시작(첫 명만 바꿔 가며) → 한 자리씩 바꾸고 순서를 섞어 개선
  let t=[];while(t.length<n){const c=pool.filter(x=>!t.includes(x)).map(x=>[val([...t,x]),x]).sort((a,b)=>b[0]-a[0]);t.push(c[t.length?0:Math.min(s,c.length-1)][1]);}
  let v=val(t);for(let k=0;k<20000;k++){const u=[...t],i=rnd(n);if(rnd(2)){const x=pool[rnd(pool.length)];if(u.includes(x))continue;u[i]=x;}else{const j=rnd(n);[u[i],u[j]]=[u[j],u[i]];}const w=val(u);if(w>=v){t=u;v=w;}}
  if(v>bv){bv=v;best=t;}}
 return play(best);}
const teams={'전체':search(d.allies),'EX·레어만':search(d.allies.filter(a=>['ex','rare'].includes(a.grade)))};
const wall=foes.map((f,i)=>({name:f.name,rank:foes.length-i,beaten:[...M.values()].filter(v=>v[i]>0).length})).sort((a,b)=>a.beaten-b.beaten);
console.log('적(메탈 제외)',foes.length);
console.log('조',groups.length);solo.slice(0,20).forEach((s,i)=>console.log(i+1,s.name,s.grade,'연속',s.row+'조','전체',s.groups+'조','승',s.wins,'무',s.draws,'패',s.losses));
for(const [k,t]of Object.entries(teams))console.log(k,'도달',t.reach+'/'+foes.length,'승',t.wins,t.log.map(l=>l.name+' '+l.wins+'승'+(l.stop?'→'+l.stop:'')).join(' | '));
console.log('못 이기는 적',wall.slice(0,20).map(w=>w.name+'('+w.beaten+')').join(', '));
const name=new Map(d.enemies.map(e=>[e.id,e.name])),metals=d.allies.filter(a=>a.metal).map(a=>({name:a.name,grade:a.grade,why:a.metal.why,won:a.metal.won.length,drawn:a.metal.drawn.map(x=>name.get(x)),lost:a.metal.lost.map(x=>name.get(x))})).sort((x,y)=>y.won-x.won||x.lost.length-y.lost.length);
console.log('메탈 적',d.enemies.filter(e=>e.metal).length);metals.forEach((m,i)=>console.log(i+1,m.name,'승',m.won,'무',m.drawn.length,'패',m.lost.length,'|',m.why));
fs.writeFileSync(IN.replace(/duel-all/,'duel-teams'),JSON.stringify({groups:groups.map(g=>g.map(f=>f.name)),solo,teams,wall,metals},null,1));
