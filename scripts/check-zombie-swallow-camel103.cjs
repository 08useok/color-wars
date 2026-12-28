// 좀비 제비(Zollow)·좀비 낙타(Zamelle): 원작 수치, 독 80%, 성 피해 4배를 실제 전투 함수로 확인한다.
const a=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:"globalThis.__z={u:id=>unitStats(id),T:ENEMY_TEXT};"}),k=globalThis.__z,near=(x,y,m)=>a(Math.abs(x-y)<1e-6,m+' '+x+' '+y);
const b=e.units.zbrollow,c=e.units.zcamelle;
near(b.speed/.5367,55,'제비 속도');near(b.range/.034,100,'제비 사거리');near(b.interval*30,137,'제비 간격');a.equal(b.hp,4500);a.equal(b.atk,10000);
near(c.speed/.5367,6,'낙타 속도');near(c.range/.034,550,'낙타 사거리');near(c.interval*30,90,'낙타 간격');a.equal(c.hp,120000);a.equal(c.atk,5937);a.equal(c.castleMult,4);
e.reset();const g=e.getGame();g.running=true;g.tutorial=6;g.spawnRules=[];
const mk=(t,ally,st,x)=>{const el=new Proxy(function(){},{get:(_,p)=>p===Symbol.toPrimitive?()=>'':el,set:()=>true,apply:()=>el}),s=ally?k.u(t):e.units[t];return {type:t,ally,stats:{...s,hp:1e6,...st},hp:1e6,max:1e6,x,atkCd:0,kb:0,animTime:0,attackTime:0,hurtTime:0,kbTime:0,flashTime:0,el}};
const take=(t,st)=>{const v=mk('red',true,st,20),x=mk(t,false,{},20);g.units=[v,x];e.damage(v,e.units[t].atk,x);return 1e6-v.hp};
near(take('zbrollow',{immune:{}}),810000,'독 80%+공격');near(take('zbrollow',{immune:{poison:true}}),10000,'독 무효');near(take('zcamelle',{immune:{}}),5937,'낙타 공격');
a(k.T.zbrollow.includes('80%')&&k.T.zcamelle.includes('4배'));
console.log('통과: 좀비 제비·좀비 낙타 원작 수치, 독 80%(무효면 1만), 성 피해 4배');process.exit(0);
