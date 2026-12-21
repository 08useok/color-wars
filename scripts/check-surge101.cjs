// 10.1 열파: 모든 열파가 한 점에 생기고 안쪽 250·바깥쪽 125(폭 375)를 때리는지, 고정·랜덤 위치, 기둥 하나, 소열파 표시.
const assert=require('assert/strict'),e=require('./full-harness.cjs')({extraSetup:`globalThis.__t={u:unitStats,surge:launchSurge,upd:updateSurges,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,b:codexTraitBadges,mit:SURGE_COUNTER101,cast:castDeathSurge100};`}),h=globalThis.__t,K=.034,r=v=>Math.round(v/K);
e.setProfile({level:30,trueForms:['grey','orchid','verdigris']});e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,elapsed:1,spawnRules:[]});
const unit=(type,ally,x,s)=>({type,ally,x,stats:{...s,knockbacks:1,surgeImmune:false,waveImmune:false},hp:1e9,max:1e9,kb:0,kbTime:0,atkCd:9,animTime:0,attackTime:0,hurtTime:0,flashTime:0,el:h.el()});
const of=s=>s.surge||s.hits?.map(q=>q.abilities?.surge).filter(Boolean)[0];
const test=(id,ally,s,a,b)=>{const q={...of(s),chance:2};for(const [v,p]of [[0,a],[.5,(a+b)/2],[1,b]]){
 const x=ally?70:25,dir=ally?-1:1,u=unit(id,ally,x,s);g.units=[u];g.surges=[];h.random(v);h.surge(u,{...s,surge:q});const sg=g.surges[0];assert.equal(g.surges.length,1,id);
 const lo=x+dir*(p-250)*K,hi=x+dir*(p+125)*K;assert(Math.abs(sg.lo-Math.max(0,Math.min(lo,hi)))<1e-6&&Math.abs(sg.hi-Math.min(100,Math.max(lo,hi)))<1e-6,id+' 범위 '+v+' '+sg.lo+' '+sg.hi);assert(Math.abs(sg.point-(x+dir*p*K))<1e-6);
 if(sg.hi>sg.lo)assert.equal(sg.columns.length,1,'기둥 하나');
 const foe=d=>unit(ally?'gory':'red',!ally,x+dir*d*K,e.units[ally?'gory':'red']),ins=[foe(p-248),foe(p+123)],out=[foe(p-252),foe(p+127)];g.units=[u,...ins,...out];h.upd(.01);
 for(const f of ins)if(f.x>0&&f.x<100)assert(f.hp<1e9,id+' 안');for(const f of out)assert.equal(f.hp,1e9,id+' 밖');}
 g.surges=[];console.log(id,a===b?'고정 '+a:'랜덤 '+a+'~'+b);};
const A=id=>h.u(id);
test('grey',true,A('grey'),350,350);test('spring',true,A('spring'),250,250);test('verdigris',true,A('verdigris'),8/K,30/K);{const o=of(A('orchid'));assert.equal(o.start,20);assert.equal(o.end,56);const near=[20/K,56/K];test('orchid',true,A('orchid'),...near);}
for(const [id,a,b]of [['angeldober',150,350],['surgecastle',150,2000],['raynard',150,1900],['elderdoron',500,1000],['owlhazuku',400,1200],['jagando',150,750]])test(id,false,e.units[id],a,b);
for(const id in e.units){const q=of(e.units[id]);if(q)assert(q.randomPoint&&!('width' in q),'옛 방식 열파 '+id);}
{h.random(.5);g.units=[];g.surges=[];h.cast({type:'guiltypeng',x:20,stats:e.units.guiltypeng});const s=g.surges[0];assert(Math.abs(s.hi-s.lo-375*K)<1e-6);}
assert(h.b(A('spring')).includes('소열파')&&!h.b(A('grey')).includes('소열파')&&h.b(A('grey')).includes('열파'));assert.equal(Math.round(h.mit.at/K),250);
console.log('통과');process.exit(0);
