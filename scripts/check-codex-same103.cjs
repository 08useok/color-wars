// 같은 적이 도감에 두 번 나오지 않는지, 숨긴 적의 등장·만남 기록이 남은 쪽에 합쳐지는지
const assert=require('assert');
const e=require('./full-harness.cjs')({extraSetup:"globalThis.__t={N:UNIT_NAMES,O:ENEMY_ORDER,S:CODEX_SAME,H:CODEX_UNUSED,U:data.units,z:zombieOutbreakStagesOf,s:stagesOfEnemy,seen:t=>enemySeen(t),save:zombieSave,list:w=>{codexTab='enemy';codexWiki=w;const r=codexEntries();codexWiki=false;codexTab='ally';return r}};"}),t=globalThis.__t;
const w=t.list(true),names=w.map(i=>t.N[i]);
assert.equal(new Set(names).size,names.length,'도감 이름 겹침');
assert.equal(w.length,t.O.length-Object.keys(t.S).length-t.H.length);
for(const[h,v]of Object.entries(t.S)){assert(t.U[h],h+' 전투 데이터 유지');assert(!w.includes(h)&&w.includes(v));assert.equal(t.s(h).length,0,h+' 일반 스테이지에 나오면 합쳐야 함')}
const L=t.z('miniundeadcyclone');assert.equal(L.length,28);
e.setCleared([]);t.save.clear=[];assert(!t.seen('miniundeadcyclone'));t.save.clear=[L[0]];assert(t.seen('miniundeadcyclone')&&t.list(false).includes('miniundeadcyclone'));
for(const i of w)assert(t.s(i).length||t.z(i).length,i+' 나오는 스테이지 없음');
for(const i of t.H)assert(!t.s(i).length&&!t.z(i).length,i+' 이제 나오니 숨김 해제');
console.log('통과 도감 적',w.length,'| 어디에도 안 나오는 적:',w.filter(i=>!t.s(i).length&&!t.z(i).length).map(i=>i+'='+t.N[i]).join(', ')||'없음');process.exit(0);
