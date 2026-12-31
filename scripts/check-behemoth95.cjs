// 초수 토벌 12맵, 신규 적 7종, 초수·악마 속성, 초수 특효 검사.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),added=['enemies-95-atlases.js','enemies-95.js','third-forms-95.js','talents-95.js','behemoth-stages-95.js','enemies-100-atlases.js','enemies-100.js','aku-stages-100.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-104-atlases.js','allies-104.js','allies-103-atlases.js','allies-103.js','third-forms-103.js','third-forms-104-atlases.js','third-forms-104.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js','enemies-103b-atlases.js','enemies-103b.js','advents-103.js','enemies-103c-atlases.js','enemies-103c.js','zombie-cosmos2-data.js','zombie-cosmos2.js','colossus-103.js'];
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)&&!added.includes(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={stages:JSON.stringify(before.stageList),n:before.stageList.length,units:JSON.parse(JSON.stringify(before.units)),spawns:globalThis.__b};
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)&&!['aku-stages-100.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-104-atlases.js','allies-104.js','allies-103-atlases.js','allies-103.js','third-forms-103.js','third-forms-104-atlases.js','third-forms-104.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js','enemies-103b-atlases.js','enemies-103b.js','advents-103.js','enemies-103c-atlases.js','enemies-103c.js','zombie-cosmos2-data.js','zombie-cosmos2.js','colossus-103.js'].includes(f)),extraSetup:`globalThis.__t={maps:BEHEMOTH95,spawns:STAGE_SPAWNS,atlases:NEW_ATLASES,open:behemoth95Open,clears:behemoth95Clears,cleared,need:BEHEMOTH95_NEED,select:i=>selectedStage=i,fire,attack,update,badges:codexTraitBadges,xp:stageXP,done:isStageCleared,finish,mult:traitMult,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,names:UNIT_NAMES,all:ALLIES,lands:statusLands};`}),h=globalThis.__t;
// 기존 내용은 그대로
assert.equal(e.stageList.length,b.n+12);assert.equal(JSON.stringify(e.stageList.slice(0,b.n)),b.stages);
const old=JSON.parse(b.spawns);for(const k of Object.keys(old))assert.equal(JSON.stringify(h.spawns[k]),JSON.stringify(old[k]),'출현표 '+k);
for(const id of Object.keys(b.units)){const now=JSON.parse(JSON.stringify(e.units[id]));if(id==='ragingory')delete now.behemoth;assert.deepEqual(now,b.units[id],id);}
// 맵: 원작 목록 쪽(배율 표)과 따로 대조
const text=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();let rules=0;
const back=Object.fromEntries(Object.entries({...require('../reference-sheets/content89/enemy-map.json'),...require('../reference-sheets/truelegend89b/enemy-map.json'),556:'cerberose',558:'hellgorilla',605:'wilddoge',606:'duckjaw',607:'owlhazuku',608:'scissorrex',609:'giantbunny'}).map(([k,v])=>[k,v]));
for(const [k,s]of h.maps.entries()){
 const st=e.stageList[s.index];assert.equal(s.index,b.n+k);assert.equal(st.hp,s.hp);assert.equal(st.originalWidth,s.width);assert.equal(st.maxEnemies,s.max);assert(st.originalSchedule);assert.equal(h.spawns[s.index],s.rules);assert.equal(st.special.xp,s.xp);
 const page=fs.readFileSync(`reference-sheets/content95/stage-031-00${s.area}.html`,'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),tables=page.split(/(?=<table)/).filter(t=>t.includes('/enemy/')),rows=[...tables[s.n].split('</table>')[0].matchAll(/<tr[\s\S]*?<\/tr>/g)].map(m=>text(m[0])).filter(t=>/^0\d{3}/.test(t)&&!t.startsWith('0023'));
 const want=[...new Set(rows.map(r=>back[r.slice(1,4)]+' '+Number(r.match(/([\d,]+)％ [\d,]+％/)[1].replace(/,/g,''))))].sort(),have=[...new Set(s.rules.map(r=>r.type+' '+r.mag))].sort();assert.deepEqual(have,want,s.name);
 for(const r of s.rules){rules++;assert(e.units[r.type]&&h.atlases[r.type],r.type);assert(fs.existsSync(h.atlases[r.type].sheet.split('?')[0]));assert(r.count||r.delay);}
}
// 열림과 저장
for(const a of [0,1,2]){const k=a*4;h.cleared.length=0;assert(!h.open(k));h.cleared.push(h.need[a][0]);assert(h.open(k)&&!h.open(k+1));h.clears.push(k);assert(h.open(k+1)&&!h.open(k+2));h.clears.length=0;}
// 승리 기록·저장은 하네스가 finish를 가짜로 바꿔 두므로 브라우저에서 확인한다.
h.clears.push(0);assert(h.done(h.maps[0].index)&&!h.done(h.maps[1].index));h.clears.length=0;
h.cleared.push(...Array.from({length:b.n},(_,i)=>i));h.select(h.maps[0].index);e.reset();
// 전투 능력
const g=e.getGame();Object.assign(g,{running:true,ended:false,elapsed:1,spawnRules:[],surges:[]});
const unit=(type,ally,x,o)=>({type,ally,x,stats:{...e.units[type],...o},hp:1e8,max:1e8,kb:0,kbTime:0,hurtTime:0,atkCd:99,animTime:0,attackTime:0,flashTime:0,el:h.el()});
const red=(x,o)=>unit('red',true,x,{knockbacks:1,...o}),U=.034;h.random(.99);
const strike=(type,dists,n)=>{const u=unit(type,false,10),hs=u.stats.hits;const t=dists.map(d=>red(10+d*U));g.units=[u,...t];u.currentHit=hs?.[n]||null;h.fire(u,undefined,hs?hs[n].share:1);u.currentHit=null;return t.map(v=>Math.round(1e8-v.hp));};
assert.deepEqual([0,1,2].map(n=>strike('duckjaw',[200,290,340,360],n)),[[6500,0,0,0],[6500,6500,0,0],[6500,6500,6500,0]],'오리쿡 3타');
assert.deepEqual([0,1].map(n=>strike('scissorrex',[300,500,620],n)),[[16000,0,0],[21000,21000,0]],'시저렉스 2타');
assert.deepEqual([0,1].map(n=>strike('giantbunny',[50,140,240,260],n)),[[4500,4500,0,0],[0,4500,4500,0]],'엘리트래빗 2타');
assert.deepEqual(strike('owlhazuku',[300,400,1000,1100],0),[0,36600,36600,0],'부엉소쩍 범위');assert.equal(g.surges.length,0);
h.random(.01);g.surges=[];strike('owlhazuku',[400],0);assert.equal(g.surges.length,1);assert.equal(Math.round(g.surges[0].dur/g.surges[0].tick),1,'1레벨');g.surges=[];
assert.deepEqual(strike('duckjaw',[200],0),[19500],'혼신 3배');assert.deepEqual(strike('hellgorilla',[100],0),[20604]);assert.deepEqual(strike('cerberose',[50,60],0).filter(Boolean),[2500],'개체');assert.equal(g.units.filter(u=>u.freezeUntil===5).length,1,'4초 정지');
h.random(.99);assert.equal(e.units.duckjaw.atk,19500);
const mez=red(30,{slowChance:1,slowDuration:5,freezeChance:1,freezeDuration:5});h.random(0);
{const d=unit('duckjaw',false,20),s=unit('scissorrex',false,20),w=unit('wilddoge',false,20);g.units=[d,s,w,mez];for(const u of [d,s,w])e.damage(u,10,mez);assert(!d.freezeUntil&&!d.slowUntil);assert(s.freezeUntil&&w.freezeUntil);
 const hp=u=>u.hp;let a=[d,s,w].map(hp);g.inSurge=true;for(const u of [d,s,w])e.damage(u,10,mez);g.inSurge=false;assert.deepEqual([d,s,w].map((u,i)=>a[i]-u.hp),[0,10,0]);a=[d,s,w].map(hp);g.inWave=true;for(const u of [d,s,w])e.damage(u,10,mez);g.inWave=false;assert.deepEqual([d,s,w].map((u,i)=>a[i]-u.hp),[10,0,10]);
 w.hp=100;e.damage(w,500,red(30));assert.equal(w.hp,1,'생존');}
// 초수 특효
h.random(.5);const sl=red(30,{behemothSlayer:true}),plain=red(31);
for(const [t,m]of [['wilddoge',2.5],['ragingory',2.5],['giantbunny',1],['hellgorilla',1]]){const v=unit(t,false,20);g.units=[v,sl];e.damage(v,1000,sl);assert.equal(1e8-v.hp,1000*m,t);}
{const v=unit('wilddoge',false,20),v2=unit('wilddoge',false,20),x=red(30,{behemothSlayer:true,release90:true,massiveVs:['traitless']});g.units=[v,v2,x];e.damage(v,1000,x);assert.equal(1e8-v.hp,7500,'무속성 초데미지와 곱');e.damage(v2,1000,plain);assert.equal(1e8-v2.hp,1000);
 e.damage(sl,1000,v);assert.equal(Math.round(1e8-sl.hp),600);e.damage(sl,1000,unit('dog',false,20));assert.equal(Math.round(1e8-sl.hp),1600);h.random(.01);e.damage(sl,1000,v);h.random(.5);e.damage(sl,1000,v);assert.equal(Math.round(1e8-sl.hp),1600,'1초 무효');g.elapsed+=1.1;e.damage(sl,1000,v);assert.equal(Math.round(1e8-sl.hp),2200);}
// 악마와 '모든 속성'
const all=['red','black','floating','metal','angel','alien','zombie','ancient'],aku=e.units.hellgorilla;
assert.equal(h.mult({massiveVs:all},aku)[0],3);assert.equal(h.mult({massiveVs:['red','traitless']},aku)[0],1);assert(h.lands({stats:{statusVs:all}},{type:'hellgorilla'}));assert(!h.lands({stats:{statusVs:['black','traitless']}},{type:'hellgorilla'}));
for(const [t,x]of [['wilddoge',['초수']],['duckjaw',['빨간 적','초수']],['scissorrex',['에이리언','초수']],['hellgorilla',['악마']],['ragingory',['검은 적','초수']]]){const bd=h.badges(e.units[t]);assert.deepEqual(bd.slice(1,1+x.length),x,t);}
console.log('덱 카드 예',h.badges(e.units.duckjaw).join(' · '));console.log('XP',h.maps.map(s=>h.xp(s.index)).join(','));
console.log('통과: 12맵 '+rules+'개 출현 규칙, 기존 '+b.n+'맵·동료·적 그대로, 열림·저장, 신규 적 7종, 초수 특효·악마');process.exit(0);
