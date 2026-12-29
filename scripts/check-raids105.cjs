// 초생명체 강습 6종 120단계와 에이드 A·B·C: 출현표, 잠금, 도전 횟수, 첫 보상, 보스 배율, 저장, 요일 스테이지 열기를 확인한다.
const a=require('assert/strict'),e=require('./full-harness.cjs')({extraSetup:`globalThis.addCatseyes=(g,n)=>{if(g==='uber')globalThis.__eyes=(globalThis.__eyes||0)+n};finish=win=>{if(game.ended)return;harnessRuntimeFinish(win);game.ended=true;game.running=false;game.won=win};globalThis.__r={R:RAIDS105,S:RAIDS105_STAGES,st:raid105,open:raid105Open,tries:raid105Tries,spend:raid105Spend,refill:raid105Refill,aids,addAid,useAid,buyAid,days:AID_DAYS,dayOf:aidDayOf,text:raid105RewardText,WAIT:RAID105_WAIT,xp:n=>{if(n!==undefined)training.xp=n;return training.xp},sel:i=>{selectedStage=i;const g=game;reset();const ok=game!==g;game.running=true;return ok},fin:w=>finish(w),add:(t,m)=>{addUnit(t,true,m);return game.units.at(-1)},eyes:()=>globalThis.__eyes||0,epic:()=>catfruit.epic,nyan:()=>nyancom,ls:k=>localStorage.getItem(k),need:RAID105_NEED,clr:cleared,spawns:STAGE_SPAWNS,stages:STAGES,cl:isStageCleared,setDay:f=>{for(const d of AID_DAYS)d.open=f}};`});
const q=globalThis.__r;e.setProfile({level:30,trueFormsAll:true});
a.equal(q.S.length,120);a.equal(q.R.length,6);
for(const [k,s]of q.S.entries()){a.equal(q.stages[s.index].raid105,k);a.equal(q.spawns[s.index].length,s.rules.length);for(const r of s.rules)a(e.units[r.type],r.type);if(k%20)a(s.rules.find(x=>x.boss).mag>=q.S[k-1].rules.find(x=>x.boss).mag);}
const hp={baronseal:3300000,legrim:3000000,megamooth:1200000,superhyppoh:2520000,archexiel:3307500,bigpengz:2520000},atk={baronseal:66000,legrim:90000,megamooth:20000,superhyppoh:45000,archexiel:16800,bigpengz:3000};
q.st.clears.push(...q.S.keys());
for(const [n,r]of q.R.entries()){const s=q.S[n*20+19];a(q.sel(s.index));const u=q.add(r.id,s.rules.find(x=>x.boss).mag/100);a.equal(u.max,hp[r.id],r.name);a.equal(u.stats.atk,atk[r.id],r.name);a(e.units[r.id].colossus);}
// 잠금: 앞 단계를 깨야 열린다
q.st.clears.length=0;a(q.open(0));a(!q.open(1));a(!q.sel(q.S[1].index));
// 도전 횟수: 이길 때만 줄고, 3번이면 막히고, 30분마다 1번
q.sel(q.S[0].index);q.fin(false);a.equal(q.tries(0).left,3);
q.sel(q.S[0].index);q.fin(true);a.equal(q.aids.A,3);a.equal(q.tries(0).left,2);a(q.open(1));a(q.cl(q.S[0].index));
q.sel(q.S[0].index);q.fin(true);a.equal(q.aids.A,3,'첫 보상은 한 번만');q.sel(q.S[0].index);q.fin(true);a.equal(q.tries(0).left,0);a(!q.sel(q.S[0].index));a.equal(q.tries(1).left,3);
a(q.refill(0));a.equal(q.tries(0).left,1);a.equal(q.aids.A,2);a(q.sel(q.S[0].index));a(!q.refill(1),'가득 차면 안 쓴다');a.equal(q.aids.A,2);
const now=Date.now();a.equal(q.tries(0,now+q.WAIT-5000).left,1);a.equal(q.tries(0,now+q.WAIT+5000).left,2);a.equal(q.tries(0,now+2*q.WAIT+5000).left,3);
q.spend(1,now);a(q.tries(1,now-9e9).wait<=30,'시계를 돌려도 30분 이하');
// 보상 20단계
const s0={x:q.xp(),e:q.eyes(),p:q.epic(),n:q.nyan(),A:q.aids.A,B:q.aids.B,C:q.aids.C};
q.st.clears.length=0;for(const k of q.S.keys())q.st.clears.push(k);for(let n=0;n<20;n++){q.st.clears.splice(q.st.clears.indexOf(40+n),1);delete q.st.tries.megamooth;a(q.sel(q.S[40+n].index),'Lv '+(n+1));q.fin(true);}
a.deepEqual([q.aids.A-s0.A,q.aids.B-s0.B,q.aids.C-s0.C],[3,3,3]);a.equal(q.eyes()-s0.e,5);a.equal(q.epic()-s0.p,1);a(q.nyan()-s0.n>=3);a(q.xp()-s0.x>=300000);
const saved=JSON.parse(q.ls('red-battle-raids105-v1'));a.equal(saved.clears.length,120);a.deepEqual(JSON.parse(q.ls('red-battle-aids-v1')),{...q.aids});
// 에이드로 닫힌 요일 스테이지 열기, 구매
q.setDay(()=>false);q.aids.A=1;q.aids.B=0;q.aids.C=1;const d=q.days[0];a.equal(q.dayOf(d.start+3).aid,'C');
a(q.sel(d.start));a.equal(q.aids.A,0);a(!q.sel(d.start),'다시 도전도 에이드가 든다');a(!q.sel(d.start+1));a(q.sel(d.start+2));a.equal(q.aids.C,0);q.setDay(()=>true);a(q.sel(d.start),'열린 날은 공짜');a.equal(q.dayOf(q.S[0].index),null);
q.xp(1000);a(q.buyAid('A'));a.equal(q.xp(),400);a.equal(q.aids.A,3);a(!q.buyAid('C'));
console.log('통과: 강습 120단계, 도전 횟수, 보상, 에이드');process.exit(0);
