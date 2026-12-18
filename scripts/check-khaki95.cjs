// 카키 3진: 2진 불변, 130% 배율, 고대종 초데미지, 초수 특효, 그림 20장.
const assert=require('assert/strict'),make=require('./full-harness.cjs');
const X=`globalThis.__t={u:unitStats,b:codexTraitBadges,a:NEW_ATLASES,n:unitDisplayName,ready:trueFormAssetReady,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,lists:()=>trueForms};`;
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>f!=='third-forms-95.js'),extraSetup:X});old.setProfile({level:30});const was=JSON.stringify(globalThis.__t.u('khaki',30,2));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});const two=h.u('khaki',30,2);assert.equal(JSON.stringify(two),was,'2진 그대로');
e.setProfile({level:30,trueForms:['khaki']});const s=h.u('khaki');assert(s.trueForm&&h.ready('khaki'));
assert.equal(s.hp,Math.round(two.hp*1.3));assert(Math.abs(s.atk-two.atk*1.3)<=1);for(const k of ['range','interval','cost','cooldown','speed','windup','blindSpot','attackDuration','knockbacks'])assert.equal(s[k],two[k],k);
assert.deepEqual([...s.massiveVs],['floating','ancient']);assert(s.behemothSlayer&&!two.behemothSlayer);
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(.99);
const hit=(st,foe)=>{const v={type:foe,ally:false,x:40,stats:{...e.units[foe],knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el()},u={...v,type:'khaki',ally:true,x:55,stats:{...st,knockbacks:1},el:h.el()};g.units=[v,u];e.damage(v,1000,u);return 1e9-v.hp;};
const r={멍뭉이:hit(s,'wilddoge'),오리쿡:hit(s,'duckjaw'),고릴라:hit(s,'gory')};assert(Math.abs(r.오리쿡/r.고릴라-2.5)<1e-9);assert.equal(hit(two,'wilddoge'),r.고릴라);
const a=h.a.khaki.true;assert.deepEqual(['walk','idle','attack','hurt'].map(k=>a[k].length),[6,4,8,2]);for(const k of ['walk','idle','attack','hurt'])for(const [x,y,w,hh]of a[k])assert(x+w<=1960&&y+hh<=1232);
make({savedStorage:{'red-battle-trueform-v1':'["khaki"]','red-battle-cleared-v1':JSON.stringify(Array.from({length:e.stageList.length},(_,i)=>i))},extraSetup:X});assert(globalThis.__t.lists().includes('khaki'),'저장 유지');
console.log(h.n('khaki',true,true),s.hp,s.atk,h.b(s).join(' / '),r);console.log('통과');process.exit(0);
