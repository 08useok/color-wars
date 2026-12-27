// 마계편 49맵: 원작 출현표(따로 읽어 대조), 기존 내용 유지, 열림·저장, 제단 레벨 제한.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs');
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!['aku-stages-100.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js'].includes(f))}),n0=before.stageList.length,bs=JSON.stringify(before.stageList),bu=JSON.stringify(before.units);
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/true-legend10[123]|-10[23]/.test(f)),extraSetup:`globalThis.__k={S:AKU100_START,E:AKU100_END,I:AKU100_INVASION,iopen:akuInvasionOpen100,free:v=>{akuFreed100=v},c3e:COSMOS3_END,A:AKU100,spawns:STAGE_SPAWNS,unl:isUnlocked,story:isStoryStage,chain:isChainEnd,tag:chapterTag,cat:codexCatOf,clear:i=>{cleared.push(i)},wipe:()=>{cleared=cleared.filter(i=>!inAku100(i))},save:saveProgress,names:UNIT_NAMES,stats:unitStats,cap:akuLevelCap100,seal:v=>{akuSeal100=v},add:addUnit,sel:i=>{selectedStage=i},ls:localStorage,xp:stageXP};`}),h=globalThis.__k;
assert.equal(h.S,n0);assert.equal(h.I,h.E);assert.equal(e.stageList.length,h.E+1);assert.equal(h.E-h.S,49);assert.equal(JSON.stringify(e.stageList.slice(0,n0)),bs);assert.equal(JSON.stringify(e.units),bu);
// 원작 표를 줄 단위 글자로 다시 읽어 대조(생성기와 다른 방식)
let rules=0;for(const s of [...h.A,{n:50,file:'stage-004-042-001.html'}]){
 const t=fs.readFileSync('reference-sheets/content100/'+(s.file||'stage-030-000-'+String(s.n).padStart(3,'0')+'.html'),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|'),i=h.S+s.n-1,st=e.stageList[i],num=x=>+x.replace(/[,체体]/g,'');
 const m=t.match(/城体力\|([\d,]+)\|ステージ幅\|([\d,]+)\|敵の最大出現数\|(\d+)\|獲得XP\|([\d,]+)/);assert.deepEqual([st.hp,st.originalWidth,st.maxEnemies,s.file?st.special.xp:h.xp(i)],[num(m[1]),num(m[2]),num(m[3]),num(m[4])]);
 const rows=[...t.matchAll(/\|0(\d{3})\|(?:[^|]+\|)+?(BOSS\|)?([^|]+)\|([\d,]+)％\|([\d,]+)％\|(無制限|[\d,]+体)\|(戦闘開始|城体力)\|([\d.,]+)(秒|％)\|(－|[\d.～]+秒)/g)].filter(r=>r[1]!=='023'&&r[1]!=='576');
 assert.equal(rows.length,h.spawns[i].length,s.n+' 줄 수');
 rows.forEach((r,k)=>{const x=h.spawns[i][k],msg=s.n+'-'+k+' '+r[3]+' '+x.type;assert(h.names[x.type]&&e.units[x.type],msg);assert.equal(x.mag,num(r[4]),msg);assert.equal(x.count,r[6]==='無制限'?undefined:num(r[6]),msg);assert.equal(!!x.boss,!!r[2],msg);
  if(r[7]==='城体力')assert.equal(x.at.hp,num(r[8]),msg);else assert(Math.abs(x.at.t-num(r[8]))<.02,msg);if(r[10]==='－')assert(!x.delay,msg);else{const d=r[10].replace('秒','').split('～').map(Number);assert(Math.abs(x.delay[0]-d[0])<.02&&Math.abs(x.delay[1]-(d[1]??d[0]))<.02,msg);}rules++;});
}
// 열림·이름·저장
h.wipe();const c=h.c3e-1;assert(h.story(h.S)&&h.chain(h.E-1)&&!h.chain(h.S));assert.equal(h.tag(h.S),' (마계편)');assert.equal(h.cat(h.S),'aku');assert.equal(e.stageList[h.S].name,'한국');assert.deepEqual([28,29,30,48].map(k=>e.stageList[h.S+k].name),['덴마크','마계 화산','노르웨이','달']);assert.deepEqual(h.spawns[h.S+29].filter(r=>r.boss).map(r=>r.type),['mamon']);assert.deepEqual(h.spawns[h.S+48].filter(r=>r.boss).map(r=>r.type),['himamon']);
h.clear(c);assert(h.unl(h.S)&&!h.unl(h.S+1));assert.equal(h.cap(),1);h.clear(h.S);assert(h.unl(h.S+1));assert.equal(h.cap(),2);h.save();assert.equal(h.ls.getItem('red-battle-aku100-v1'),'[1]');h.wipe();
// 습격: 49맵을 모두 깨야 열리고, 깨면 닫히며 제한이 사라진다
{h.wipe();for(let k=0;k<48;k++)h.clear(h.S+k);assert(!h.iopen());h.clear(h.E-1);assert(h.iopen()&&h.cap()===50);assert(!h.story(h.I)&&h.cat(h.I)==='aku'&&e.stageList[h.I].noContinue);e.setProfile({level:30,maxIncome:true});h.wipe();for(let k=0;k<49;k++)h.clear(h.S+k);const go=i=>{h.sel(i);e.reset();const g=e.getGame();Object.assign(g,{running:true,money:99999,tutorial:99,assetsLoading:false});h.add('red');return g.units.find(u=>u.ally)?.stats.hp;};h.sel(h.I);e.reset();assert.equal(e.getGame().spawnRules.length,7);h.wipe();h.clear(h.S);const low=go(h.S);h.free(true);const full=go(h.S);assert.equal(full,h.stats('red').hp);assert(low<full/3);h.free(false);h.wipe();}
// 레벨 제한: 원작 성장 비율, 20부터는 원래 공식, 낮은 레벨은 그대로, 형태·가격 유지
e.setProfile({level:30,forms:{red:2,opal:2,blue:2},maxIncome:true});h.wipe();
for(const id of ['red','opal','blue']){const full=h.stats(id),l20=h.stats(id,20);h.seal(true);const one=h.stats(id),five=h.stats(id,5);h.seal(false);
 assert(Math.abs(one.hp/l20.hp-1/4.8)<.01,id+' 체력 '+one.hp/l20.hp);assert(Math.abs(one.atk/l20.atk-1/4.8)<.02,id);assert.equal(one.evolved,full.evolved);assert.equal(one.cost,full.cost);assert.equal(one.range,full.range);assert(five.hp<h.stats(id,5).hp||h.stats(id,5).hp<5);console.log(id,'Lv.30',full.hp,full.atk,'→ 제한 1',one.hp,one.atk);}
for(let k=0;k<24;k++)h.clear(h.S+k);h.seal(true);assert.deepEqual(h.stats('red').hp,(h.seal(false),h.stats('red',25).hp));h.wipe();
// 실제 출격에만 적용되고 다른 맵은 그대로
const g=e.getGame();for(const [i,ratio]of [[h.S,1/4.8],[0,0]]){h.sel(i);e.reset();Object.assign(e.getGame(),{running:true,money:99999,tutorial:99,assetsLoading:false});h.add('red');const u=e.getGame().units.find(u=>u.ally);assert(u,'출격');const want=ratio?h.stats('red',20).hp*ratio:h.stats('red').hp;assert(Math.abs(u.stats.hp/want-1)<.06,i+' '+u.stats.hp+' '+want);}
console.log('통과: 마계편 49맵+습격 '+rules+'개 출현 규칙 원작 일치, 기존 '+n0+'맵·적 그대로, 열림·저장·레벨 제한');process.exit(0);
