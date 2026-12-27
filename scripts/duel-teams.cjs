// 10명씩 줄 세우기: scripts/duel-all.cjs의 1대1 결과로 계산한다(이긴 쪽은 늘 체력이 가득 차므로 판끼리 독립).
// 혼자: 적을 체력×공격력이 낮은 순서로 10명씩 조로 나눠, 열 명을 모두 이긴 조를 센다. 무승부(90초, 또는 치고 사라지는 동료)는 이긴 것이 아니다.
// 팀: 아군 10명이 한 명씩 나간다. 지거나 비기면 다음 아군이 같은 적부터 이어 싸우고, 10명이 다 지면 끝.
// 본 순위와 팀은 메탈을 뺀 적으로 낸다. 메탈은 싸운 아군끼리만 따로 순위를 낸다.
// 사용: node scripts/duel-teams.cjs [결과.json]
const fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),IN=process.argv[2]||path.join(ROOT,'docs/simulations/duel-all-2026-12-27.json'),d=JSON.parse(fs.readFileSync(IN,'utf8'));
const foes=[...d.enemies].reverse().filter(f=>!f.metal),SIZE=10,groups=[];for(let i=0;i<foes.length;i+=SIZE)groups.push(foes.slice(i,i+SIZE));
const M=new Map(d.allies.map(a=>{const l=new Set(a.lost),w=new Set(a.drawn);return [a.id,foes.map(f=>l.has(f.id)?-1:w.has(f.id)?0:1)];})),info=new Map(d.allies.map(a=>[a.id,a]));
const solo=d.allies.map(a=>{const v=M.get(a.id),ok=groups.map((g,k)=>g.every((_,j)=>v[k*SIZE+j]>0)),stop=ok.indexOf(false);return {id:a.id,name:a.name,grade:a.grade,row:stop<0?ok.length:stop,groups:ok.filter(Boolean).length,wins:a.wins,draws:a.draws,losses:a.losses};}).sort((x,y)=>y.row-x.row||y.wins-x.wins);
function play(team){let i=0,wins=0;const log=[];for(const id of team){const v=M.get(id),from=i,w0=wins;while(i<foes.length&&v[i]>0){wins++;i++;}log.push({id,name:info.get(id).name,from:from+1,wins:wins-w0,stop:i<foes.length?foes[i].name:null});if(i>=foes.length)break;}return {reach:i,wins,log};}
// 도달 위치마다 후보 팀을 여러 개 남기며 한 명씩 늘린다. 한 명도 못 이기는 자리는 넣지 않는다.
function search(pool){let beam=[{i:0,t:[]}],best=beam[0];
 for(let s=0;s<SIZE&&beam.length;s++){const m=new Map();for(const b of beam)for(const a of pool){if(b.t.includes(a.id))continue;const v=M.get(a.id);let j=b.i;while(j<foes.length&&v[j]>0)j++;if(j===b.i)continue;const l=m.get(j)||[];if(l.length<30){l.push({i:j,t:[...b.t,a.id]});m.set(j,l);}}
  beam=[...m.entries()].sort((x,y)=>y[0]-x[0]).slice(0,60).flatMap(x=>x[1]);if(beam.length&&beam[0].i>best.i)best=beam[0];}
 return play(best.t);}
// 첫 적부터 끊기지 않고 이긴 수
for(const s of solo){const v=M.get(s.id),k=v.findIndex(x=>x<=0);s.run=k<0?foes.length:k;s.stop=k<0?null:foes[k].name;}
solo.sort((x,y)=>y.run-x.run||y.wins-x.wins);
const teams={'전체':search(d.allies),'EX·레어만':search(d.allies.filter(a=>['ex','rare'].includes(a.grade)))};
const wall=foes.map((f,i)=>({name:f.name,rank:foes.length-i,beaten:[...M.values()].filter(v=>v[i]>0).length})).sort((a,b)=>a.beaten-b.beaten);
console.log('적(메탈 제외)',foes.length);
console.log('조',groups.length);solo.slice(0,20).forEach((s,i)=>console.log(i+1,s.name,s.grade,'첫 패·무까지',s.run+'연승',s.stop||'','연속',s.row+'조','전체',s.groups+'조','승',s.wins,'무',s.draws,'패',s.losses));
for(const [k,t]of Object.entries(teams))console.log(k,'도달',t.reach+'/'+foes.length,'승',t.wins,t.log.map(l=>l.name+' '+l.wins+'승'+(l.stop?'→'+l.stop:'')).join(' | '));
console.log('못 이기는 적',wall.slice(0,20).map(w=>w.name+'('+w.beaten+')').join(', '));
const name=new Map(d.enemies.map(e=>[e.id,e.name])),metals=d.allies.filter(a=>a.metal).map(a=>({name:a.name,grade:a.grade,why:a.metal.why,won:a.metal.won.length,drawn:a.metal.drawn.map(x=>name.get(x)),lost:a.metal.lost.map(x=>name.get(x))})).sort((x,y)=>y.won-x.won||x.lost.length-y.lost.length);
console.log('메탈 적',d.enemies.filter(e=>e.metal).length);metals.forEach((m,i)=>console.log(i+1,m.name,'승',m.won,'무',m.drawn.length,'패',m.lost.length,'|',m.why));
fs.writeFileSync(IN.replace(/duel-all/,'duel-teams'),JSON.stringify({groups:groups.map(g=>g.map(f=>f.name)),solo,teams,wall,metals},null,1));
