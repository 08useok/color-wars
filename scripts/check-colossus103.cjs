// 초생명체 특효: 표시 2종, 주고받는 배율, 속성 특효와 곱, 다른 적·성에는 무영향, 기존 아군 불변.
const a=require('assert/strict'),make=require('./full-harness.cjs');
const setup="globalThis.__k={badges:codexTraitBadges,review:typeof codexReviewAbilities==='function'?codexReviewAbilities:null,T:ENEMY_TEXT,N:UNIT_NAMES,A:ALLIES,u:id=>unitStats(id),f:codexTraitBadges};";
const old=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)&&f!=='colossus-103.js'),extraSetup:setup}),ob=globalThis.__k,before=Object.fromEntries(ob.A.map(i=>[i,JSON.stringify(ob.u(i))]));
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)),extraSetup:setup}),k=globalThis.__k;
for(const i of k.A){a.equal(JSON.stringify(k.u(i)),before[i],i);a(i==='ochre'||!k.u(i).colossusSlayer)}
const tagged=Object.keys(e.units).filter(i=>e.units[i].colossus);a.deepEqual(tagged.sort(),['chibinel','giantbunny']);
// 이름이 비슷하게 표기됐더라도 빠진 초생명체가 없는지(원작 분류 13종)
const norm=s=>s.replace(/[\s・·]/g,''),all=['대천사 엑스엘','거대 바・다레오파드','빅펜 Z','그레이트 토용뭉이','대천사 꼬마넬','파워 엘리트래빗','대천사 개복치','자이언트 블랙 빠옹','메가 메에메에','슈퍼 나나나난나방','오멘즈','빅 하앜마양','초생명체 제로 루자'].map(norm);
for(const i of Object.keys(e.units))if(k.N[i]&&all.includes(norm(k.N[i])))a(e.units[i].colossus,i+' 표시 빠짐');
e.reset();const g=e.getGame();g.running=true;g.tutorial=6;g.money=1e9;g.spawnRules=[];
const mk=(t,ally,st)=>{const el=new Proxy(function(){},{get:(_,p)=>p===Symbol.toPrimitive?()=>'':el,set:()=>true,apply:()=>el}),s=ally?k.u(t):e.units[t];return {type:t,ally,stats:{...s,hp:1e8,...st},hp:1e8,max:1e8,x:20,atkCd:0,kb:0,animTime:0,attackTime:0,hurtTime:0,kbTime:0,flashTime:0,el}};
const S={colossusSlayer:true},hit=(t,st)=>{const v=mk(t,false),x=mk('red',true,st);g.units=[v,x];e.damage(v,1000,x);return Math.round(1e8-v.hp)},take=(t,st)=>{const v=mk(t,false),x=mk('red',true,st);g.units=[v,x];e.damage(x,1000,v);return Math.round(1e8-x.hp)};
const rnd=Math.random;Math.random=()=>.99;
for(const t of ['giantbunny','chibinel']){a.equal(hit(t,{}),1000);a.equal(hit(t,S),1600,t);a.equal(take(t,{}),1000);a.equal(take(t,S),700,t)}
for(const t of ['dog','wilddoge','piggicus']){a.equal(hit(t,S),hit(t,{}),t);a.equal(take(t,S),take(t,{}),t)}
a.equal(hit('giantbunny',{...S,massiveVs:['red'],release90:true}),1.6*hit('giantbunny',{massiveVs:['red'],release90:true}),'속성 특효와 곱');
Math.random=rnd;
for(const [t,x]of [['giantbunny',['빨간 적','초생명체']],['chibinel',['천사','초생명체']]])a.deepEqual(k.badges(e.units[t]).slice(1,3),x);
a(k.T.giantbunny.startsWith('빨간 적 초생명체.')&&k.T.chibinel.includes('초생명체'));
a(k.badges({...k.u('red'),...S}).some(b=>b.includes('초생명체 특효')));if(k.review)a(k.review({...k.u('red'),...S}).some(b=>b.includes('초생명체 특효')));
console.log('통과: 초생명체 2종, 피해 1.6배·받는 피해 0.7배, 다른 적은 그대로, 아군',k.A.length,'명 불변');process.exit(0);
