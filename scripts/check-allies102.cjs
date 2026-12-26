// 10.2 신규 3명·3진 6명: 확정 수치, 무효·맷집·정지·열파·공격력 다운·실드 브레이커가 실제로 되는지, 1회 공격 뒤 퇴장, 보상·뽑기 제외·저장, 진화 조건, 기존 캐릭터 불변.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),T=['white','burgundy','mustard','tangerine','teal','royalblue'],N=['terracotta','rust','indiaink'],files=['allies-102-atlases.js','allies-102.js','third-forms-102.js'];
const X=`globalThis.__t={u:unitStats,b:codexTraitBadges,a:NEW_ATLASES,n:unitDisplayName,g:gradeOf,ready:trueFormAssetReady,open:trueFormOpen,el:()=>document.createElement('div'),random:f=>Math.random=f,lists:()=>trueForms,resolve:resolveAttack,fire:(...a)=>fire(...a),surge:launchSurge,upd:updateSurges,wave:launchWave,fx:updateWaveFx,ts:traitsOf,has:hasTrueForm,can:canTrueForm,cat:catfruit,tr:training,allies:ALLIES,own:()=>{allyUnlocked=()=>true;},unlocked:allyUnlocked,owns:gachaOwns,gacha,recover:recoverLegendEx88,lp:legendProgress,give:giveSpecialItem,itemText:specialItemText,acq:ACQUIRE_TEXT,cl:cleared,max:LV_MAX,cost:trueFormCost,col:fruitColorOf,save:()=>saveTraining()};`;
make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X});const o=globalThis.__t,oe=make({addons:make.DEFAULT_ADDONS.filter(f=>!files.includes(f)),extraSetup:X}),o2=globalThis.__t;oe.setProfile({level:30});
const was=Object.fromEntries(Object.keys(oe.units).filter(id=>{try{return o2.u(id);}catch{return false;}}).map(id=>[id,JSON.stringify(o2.u(id))]));
const e=make({extraSetup:X}),h=globalThis.__t;e.setProfile({level:30});for(const id in was)assert.equal(JSON.stringify(h.u(id)),was[id],'그대로 '+id);
const two=Object.fromEntries(T.map(id=>[id,h.u(id)]));e.setProfile({level:30,trueForms:T});const s=Object.fromEntries([...T,...N].map(id=>[id,h.u(id)]));
const M={white:[72000,5100],burgundy:[280000,33000],mustard:[206000,35000],tangerine:[185000,23000],teal:[105000,26000],royalblue:[366000,42000],terracotta:[378000,18900],rust:[90000,6000],indiaink:[75000,15000]};
for(const id in M)assert(Math.abs(s[id].hp-M[id][0])<=2&&Math.abs(s[id].atk-M[id][1])<=2,id+' '+s[id].hp+' '+s[id].atk);
for(const id of T){assert(s[id].trueForm&&!two[id].trueForm&&h.ready(id));const skip=['hp','atk','trueForm','immune','waveImmune','surgeImmune','knockbackImmune'];for(const k of new Set([...Object.keys(two[id]),...Object.keys(s[id])]))if(!skip.includes(k))assert.deepEqual(s[id][k],two[id][k],'2진 그대로 '+id+' '+k);}
for(const [id,c,w,g]of [['terracotta',1800,52.5,'ex'],['rust',300,8,'rare'],['indiaink',750,25,'sr']]){h.cl.length||h.cl.push(...Array.from({length:e.stageList.length},(_,i)=>i));const q=h.u(id);assert.equal(Math.round(q.cost),c);assert(Math.abs(q.cooldown-w)<.01);assert.equal(h.g(id),g);assert(!h.ready(id));}
// 전투
e.reset();const G=e.getGame();Object.assign(G,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[]});h.random(()=>.99);
const unit=(type,ally,x,st,more={})=>({type,ally,x,stats:{...st,knockbacks:1},hp:1e9,max:1e9,kb:0,kbTime:0,hurtTime:0,atkCd:9,animTime:0,attackTime:0,flashTime:0,el:h.el(),...more}),lost=u=>1e9-u.hp;
const byTrait=t=>Object.keys(e.units).find(i=>!h.allies.includes(i)&&!i.startsWith('bench')&&h.ts(e.units[i]).join()===t&&!e.units[i].shield&&!e.units[i].barrier);
const foeHit=(id,st,patch)=>{const v=unit('nimoy',false,46,{...e.units.nimoy,...patch}),u=unit(id,true,50,st);G.elapsed+=60;G.units=[v,u];G.surges=[];e.damage(u,1000,v);return u;};
const left=(u,k)=>(u[k]||0)-G.elapsed;h.random(()=>0);
const P={freeze:[{freezeChance:1,freezeDuration:3},u=>left(u,'freezeUntil')>0],slow:[{slowChance:1,slowDuration:3},u=>left(u,'slowUntil')>0],weaken:[{atkDownChance:1,atkDownDuration:3,atkDownPct:.5},u=>left(u,'atkDownUntil')>0],curse:[{curseChance:1,curseDuration:3},u=>left(u,'cursedUntil')>0],poison:[{poisonPct:.5,poisonChance:1},u=>lost(u)>1e6]};
const want={white:['slow'],burgundy:['curse','weaken'],mustard:['poison','weaken','freeze'],tangerine:['poison','curse'],teal:['poison','curse','freeze','slow'],royalblue:['freeze','slow','weaken'],terracotta:['freeze','slow','weaken','curse'],rust:[],indiaink:[]};
for(const id in want)for(const k in P){const got=P[k][1](foeHit(id,s[id],P[k][0]));assert.equal(got,!want[id].includes(k),id+' '+k+' 무효='+want[id].includes(k));}
for(const id of ['royalblue','terracotta'])assert(s[id].immune.warp);for(const id of ['burgundy','royalblue','terracotta'])assert(s[id].knockbackImmune);
h.random(()=>.5);
const area=(id,fn)=>{const {shield,...f}=e.units.nimoy,v=unit('nimoy',false,46,f),u=unit(id,true,50,s[id]);G.units=[v,u];G.surges=[];G.elapsed+=60;fn(v);G.surges=[];return lost(u)>0;};
const sg=v=>{h.surge(v,{...v.stats,surge:{start:0,end:20,dur:.6,tick:.6,mult:1}});h.upd(.1);},wv=v=>{h.wave(v,{...v.stats,wave:{chance:1,reach:20,mult:1}});h.fx(.1);h.fx(.1);};
for(const id in M){assert.equal(area(id,wv),!['white','royalblue','terracotta'].includes(id),'파동 '+id);assert.equal(area(id,sg),!['tangerine','royalblue','terracotta'].includes(id),'열파 '+id);}
// 러스트 악마 맷집
{const take=foe=>{const {shield,...f}=e.units[foe],v=unit(foe,false,46,f),u=unit('rust',true,50,s.rust);G.units=[v,u];G.elapsed+=60;e.damage(u,1000,v);return lost(u);};assert(take('akkuma')<take('nimoy')*.3);}
// 인디아 잉크: 공격력 다운 대상과 확률, 실드 브레이커
{const go=(foe,r,sh)=>{const f={...e.units[foe]};if(!sh)delete f.shield;delete f.barrier;const v=unit(foe,false,42,f),u=unit('indiaink',true,50,s.indiaink);if(sh)v.shieldHp=f.shield.hp;G.units=[v,u];G.elapsed+=60;h.random(()=>r);h.resolve(u,v);return v;};
 for(const [f,y]of [[byTrait('black'),1],['akkuma',1],[byTrait('red'),0],['nimoy',0]]){assert.equal(left(go(f,.5),'atkDownUntil')>0,!!y,'공다 '+f);assert(!(left(go(f,.65),'atkDownUntil')>0));}
 assert.equal(go('akkuma',.3,1).shieldHp,0);assert(go('akkuma',.45,1).shieldHp>0);}
// 테라코타: 앞뒤 고대종 정지, 열파, 한 번 치고 퇴장
{h.random(()=>.99);const A=byTrait('ancient'),f={...e.units[A]};for(const x of [35,60]){const v=unit(A,false,x,f),u=unit('terracotta',true,50,s.terracotta);G.units=[v,u];G.surges=[];G.elapsed+=60;h.resolve(u,v);assert(left(v,'freezeUntil')>=6.6,'정지 '+x+' '+left(v,'freezeUntil'));assert.equal(G.surges.length,1);assert(Math.abs(G.surges[0].dur-2)<1e-9);}
 const r=unit(byTrait('red'),false,40,e.units[byTrait('red')]),u=unit('terracotta',true,50,s.terracotta);G.units=[r,u];h.resolve(u,r);assert(!(left(r,'freezeUntil')>0)&&lost(r)>0);
 e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,tutorial:99,elapsed:1,spawnRules:[],assetsLoading:false});const w=unit('terracotta',true,50,s.terracotta,{atkCd:0}),v=unit(A,false,40,{...f,speed:0,atk:0});g.units=[w,v];h.random(()=>.99);let hit=0,gone=0;for(let i=0;i<300&&!gone;i++){e.update(1/30);if(!hit&&lost(v)>0)hit=i/30;if(!g.units.includes(w))gone=i/30;}assert(hit>2.3&&hit<2.8&&gone>hit&&gone<3.6,'타격 '+hit+' 퇴장 '+gone);console.log('테라코타 타격',hit.toFixed(2),'초, 퇴장',gone.toFixed(2),'초');}
// 보상·뽑기·저장
assert(h.acq.terracotta.includes('신의 가면'));for(const id of ['rust','indiaink'])assert(h.acq[id],id+' 획득처');
{const f=make({fresh:true,extraSetup:'gachaOwns=t=>gacha.owned.includes(t);'+X}),t=globalThis.__t;for(const id of N)assert(!t.owns(id),'처음엔 없음 '+id);/* EX 지급(grantEx)은 시험 엔진에 없어 브라우저에서 확인한다 */t.give('rust',1);t.give('indiaink',1);assert(t.owns('rust')&&t.owns('indiaink'));assert(t.itemText('indiaink').startsWith('슈퍼 레어')&&t.itemText('rust').startsWith('레어'));}
make({savedStorage:{'red-battle-gacha-v1':JSON.stringify({owned:N}),'red-battle-trueform-v1':JSON.stringify(T),'red-battle-cleared-v1':JSON.stringify(Array.from({length:e.stageList.length},(_,i)=>i))},extraSetup:X});for(const id of T)assert(globalThis.__t.has(id),'3진 저장 '+id);
// 보유 저장과 뽑기 제외는 시험 엔진에 뽑기가 없어 브라우저에서 확인한다
// 진화 조건
{const t=globalThis.__t;t.lists().length=0;t.own();for(const id of T){const c=t.cost(id),col=t.col(id),full=()=>{t.tr.levels[id]=t.max;t.cat.fruit[col]=c.fruit;t.cat.seed[col]=c.seed;t.cat.epic=c.epic;t.tr.xp=c.xp;};full();assert(t.can(id),'진화 '+id);for(const f of [()=>t.tr.levels[id]--,()=>t.cat.fruit[col]--,()=>t.cat.seed[col]--,()=>t.tr.xp--]){full();f();assert(!t.can(id));}}}
for(const id of [...T,...N]){const A=T.includes(id)?[h.a[id].true]:[h.a[id],h.a[id].evolved];for(const a of A){const f=a.sheet.split('?')[0];assert(fs.existsSync(f)&&fs.statSync(f).size<9e5);assert.deepEqual(['walk','idle','attack','hurt'].map(k=>a[k].length),[6,4,8,2]);for(const k of ['walk','idle','attack','hurt'])for(const [x,y,w,hh]of a[k])assert(x+w<=a.sheetSize[0]&&y+hh<=a.sheetSize[1]);}}
console.log('통과');process.exit(0);
