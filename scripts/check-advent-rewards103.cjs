// 10.3 강림 5맵을 실제로 이긴 뒤 게임의 진짜 승리 처리(finish)를 돌려 보상 캐릭터·XP·클리어 기록·저장을 확인한다.
const a=require('assert/strict'),store={};
const e=require('./full-harness.cjs')({extraSetup:`{const track=new Set(ADVENTS103.map(x=>x.reward));gachaOwns=t=>!track.has(t)||gacha.owned.includes(t)};finish=win=>{if(game.ended)return;harnessRuntimeFinish(win);game.ended=true;game.running=false;game.won=win};globalThis.__r={ev:ADVENTS103,own:id=>gachaOwns(id),drop:id=>{gacha.owned=gacha.owned.filter(x=>x!==id)},clears:cycloneClears,xp:()=>training.xp,g:()=>game,sel:i=>{selectedStage=i;reset();game.running=true},fin:w=>finish(w),detail:()=>$('#resultDetail').textContent,N:UNIT_NAMES,open:cycloneStageOpen,ls:()=>[localStorage.getItem('red-battle-cyclone-v1'),Object.keys(gacha).length],plus:()=>JSON.stringify(typeof progression!=='undefined'?progression.plus:{})};`});
const q=globalThis.__r,D={uber:'yellow,purple,ivory,azure,mint,iron,apricot,blossom,lime,night',mix:'peach,mintcyan,ivory,azure,darklilac,fusioncream,iron,apricot,blossom,night'};
e.setProfile({level:30,trueFormsAll:true,readvents:true});let fail=0;
// 앞 강림을 안 깨면 잠겨 있고, 깨면 열린다
for(const ev of q.ev)if(ev.after){a(!q.open(ev),ev.name+' 잠김');q.clears.push(ev.after);a(q.open(ev),ev.name+' 열림')}
for(const ev of q.ev){const id=ev.reward,out=[];q.clears.splice(0,q.clears.length,...q.clears.filter(x=>x!==ev.id));let wins=0,drops=0,secs=[];
 for(let seed=1;seed<=6;seed++){q.drop(id);a(!q.own(id));const xp=q.xp(),r=e.simulate(ev.index,1,D[ev.id==='countchi'?'uber':'mix'].split(','),seed*7919,400,'smart2');
  if(!r.win){a(!q.own(id),'졌는데 획득');out.push('패'+Math.round(r.seconds));continue}
  wins++;secs.push(r.seconds);if(q.own(id))drops++;a(q.xp()>xp,'XP');a(q.clears.includes(ev.id));out.push(q.own(id)?'획득':'-');if(wins===1)console.log('  첫 결과:',q.detail(),'| XP +',Math.round(q.xp()-xp))}
 // 확률: 승리 처리만 2000번
 let n=0;let s=12345;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};for(let i=0;i<2000;i++){q.drop(id);q.sel(ev.index);q.fin(true);if(q.own(id))n++}
 // 이미 가진 뒤 다시 깨도 문제없고, 지면 안 준다
 q.drop(id);let lost=0;for(let i=0;i<200;i++){q.sel(ev.index);q.fin(false);if(q.own(id))lost++}a.equal(lost,0);
 console.log(ev.name,'→',ev.rewardName,'| 이긴 판',wins+'/6',secs.length?Math.round(Math.min(...secs))+'~'+Math.round(Math.max(...secs))+'초':'','| 획득',drops,'|',out.join(' '),'| 2000번 중',(n/20).toFixed(1)+'%');
 if(!wins||Math.abs(n/2000-.3)>.04)fail++}
console.log(fail?'실패 '+fail:'통과');process.exit(fail?1:0);
