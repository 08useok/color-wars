// game.js + 전투에 영향을 주는 추가 스크립트(울슈레·좀비·땅굴·스테이지 완화·3진·아종·대포)를 화면 없이 올리는 전투 시험 도구.
// battle-harness.cjs와 같은 sim 규칙(성 위치, 경제 최대, 30fps, 야옹컴 정책)이며 추가 파일만 더 읽는다.
// addons: 읽을 추가 파일 이름 목록. 기본은 전투 관련 전부. levels: 아군 레벨(기본 30). trueForms: 3진 전환할 유닛 목록.
const fs=require('fs'),path=require('path');
const ROOT=path.join(__dirname,'..');
const DEFAULT_ADDONS=['save-boot89.js','clover-variant-atlases.js','clover-variant-integration.js','rank.js','catfruit.js','gold-beige-3.js','three-professions-3.js','subspecies.js','stage-tuning.js','zombie.js','zombie-burrow.js','amber.js','ubers-yellow.js','colors-motion-atlases.js','ubers-green.js','ubers-blue.js','ubers-turquoise.js','assets/platinum-motion/platinum-motion-atlases.js','ubers-platinum.js','assets/crisp-motion/crisp-motion-atlases.js','ubers-crisp.js','assets/allies-73-motion/motion-atlases.js','allies-73.js','assets/ocean-sea-motion/motion-atlases.js','allies-ocean-sea.js','assets/heliotrope-motion/motion-atlases.js','assets/busters-remaining-motion/motion-atlases.js','busters-75-allies.js','uber-series.js','cannon.js','cannon-loadout.js','cannon-effect-atlases.js','cannon-effects.js','cyclone-motion-atlases.js','cyclone-advents.js','cyclone-original-atlases.js','subspecies-motion-atlases.js','subspecies-motion.js','coral-3-motion-atlas.js','coral-third-form.js','assets/lava-3-motion/lava-motion-atlases.js','lava-third-form.js','legend-40.js','zombie-outbreak-data.js','zombie-completion-atlases.js','zombie-completion.js','zombie-original-atlases.js','zombie-original-motion.js','zombie-outbreak-original-data.js','zombie-outbreak-original.js','strike-hits.js','cosmos2-enemies.js','cosmos2-data.js','cosmos2.js','cyclone-advents2.js','boss-castle-guard.js','ivory-third-form.js','assets/hulasilver-motion/hulasilver-motion-atlases.js','assets/drumscarlet-motion/drumscarlet-motion-atlases.js','assets/ivory-3-motion/ivory-3-motion-atlases.js','assets/vermilion-motion/vermilion-motion-atlases.js','allies-71-motion.js','zyclone-original-atlas.js','zombie-cyclone.js','assets/cheer-dandelion-motion/motion-atlases.js','cheer-dandelion.js','four-third-form-drafts.js','assets/third-form-72-motion/motion-atlases.js','four-third-form-motion.js','ally-form-choice.js','third-forms-73.js','assets/third-form-74-motion/motion-atlases.js','third-forms-74.js','assets/verdigris-3-motion-v2/motion-atlases.js','verdigris-third-form.js','legend-41-49.js','hurricane-73-atlas.js','stages-73.js','assets/spintop-rainbow-motion/motion-atlases.js','spintop-rainbow.js','second-form-speed-buff.js','tier-test-stages.js','assets/third-form-80-redesign-motion/motion-atlases.js','third-forms-80.js','ally-range-80.js','assets/third-form-81-motion/motion-atlases.js','third-forms-81.js','ancient-curse.js','assets/busters-81-motion/motion-atlases.js','busters-81-allies.js','enemies-80.js','cosmos3-data.js','cosmos3.js','true-legend.js','readvent-81.js','assets/cyclone-allies-81-motion/motion-atlases.js','cyclone-allies-81.js','cyclones-81-atlases.js','cyclones-81.js','assets/march-yellow-motion/motion-atlases.js','march-yellow.js','clionel-atlas.js','clionel-advent.js','puffington-atlas.js','puffington.js','true-legend83.js','progress-ready.js','talents-81-v2.js','assets/basic-redesign-motion/motion-atlases.js','basic-redesign-motion.js','assets/basic-third83-motion/motion-atlases.js','basic-third83.js','assets/slate-motion/motion-atlases.js','slate.js','assets/zombie-rares-motion/motion-atlases.js','zombie-rares.js','assets/explorermintcyan-3-motion/atlas.js','primeval-readvent-86.js','talents-86.js','assets/third-form-86-motion/atlas.js','third-forms-86.js',"assets/saffron-parts/parts.js","assets/saffron-parts/saffron-rig.js","assets/saffron-parts/game-atlas.js","saffron-86.js",'enemies-86.js','true-legend86.js','assets/third-form-87-motion/atlas.js','third-forms-87.js','assets/third-form-88-motion/atlas.js','third-forms-88.js','assets/ex88-motion/game-atlas.js','ex-allies-88.js','legend-ex-rewards-88.js','assets/story-ex89-motion/atlas.js','story-ex-third89.js','assets/legend-ex89-motion/atlas.js','legend-ex-third89.js','assets/peach-3-motion/atlas.js','peach-third89.js','talents-89.js','assets/allies89-motion/atlas.js','allies-89.js','enemies-89-atlases.js','enemies-89.js','true-legend89.js','stages-89.js','enemies-89b-atlases.js','enemies-89b.js','true-legend89b.js','fixes-891.js','assets/third810-motion/atlas.js','third-forms-810.js','readvent-810.js','true-legend810.js','talents-810.js','assets/crisp-3-motion/atlas.js','crisp-third810.js','ally-combos-810.js','ally-combos-810-catalog.js','combo-catalog-ui.js','stage-gimmicks-810.js','alien-treasure-cumulative-810.js','cosmos-restrictions-810.js','assets/advents90-enemies/atlas.js','assets/advents90-allies/atlas.js','advents90-data.js','assets/lime91/atlas.js','advents90.js','assets/release90-motion/atlas.js','iridescent-92.js','sky-allies-93.js','allies-90.js','third-forms-90.js','talents-90.js','catfruit90-data.js','catfruit-90.js','assets/third91-motion/atlas.js','content-91.js','advent-91.js','dandelion-92.js','forest-92.js','canary-92.js','grey-92.js','talents-92.js','third-forms-93.js','talents-93.js','tier-traitless-92.js','dream-readvent-92.js','enemies-93-atlases.js','enemies-93.js','true-legend92.js','true-legend93.js','enemies-95-atlases.js','enemies-95.js','third-forms-95.js','talents-95.js','talents-100.js','third-forms-100-atlases.js','third-forms-100.js','behemoth-stages-95.js','enemies-100-atlases.js','enemies-100.js','aku-stages-100.js','talents-101.js','third-forms-101-atlases.js','third-forms-101.js','surge-fx-101.js','wave-blast-101.js','guard-fx-101.js','true-legend101.js','enemies-102-atlases.js','enemies-102.js','true-legend102.js','allies-102-atlases.js','allies-102.js','third-forms-102.js','advents-102.js','enemies-103-atlases.js','enemies-103.js','true-legend103.js','talents-103.js','allies-103-atlases.js','allies-103.js','third-forms-103.js','third-forms-104-atlases.js','third-forms-104.js','allies-105-atlases.js','third-forms-105.js','ancient-catfruit-103.js','enemies-103b-atlases.js','enemies-103b.js','advents-103.js','enemies-103c-atlases.js','enemies-103c.js','zombie-cosmos2-data.js','zombie-cosmos2.js','colossus-103.js','enemies-105-atlases.js','enemies-105.js','aids-105.js','raids-105.js','enemies-106-atlases.js','enemies-106.js','tower-106.js','allies-104-atlases.js','allies-104.js','ally-combos-104.js','ancient-seed-104.js','talents-104.js','talents-104b.js','talents-104c.js','enemies-107-atlases.js','enemies-107.js','zombie-cosmos3-107-data.js','zombie-cosmos3-107.js','enemies-108-atlases.js','enemies-108.js','true-legend-108.js','legend-rewards-108.js','allies-105.js','deck-slots.js'];
module.exports=function createFullEngine({fresh=false,addons=DEFAULT_ADDONS,savedLegend={},savedStorage={},sourceRoot=ROOT,level=30,base=10,wallet=20,prod=20,acc=20,extraSetup=''}={}){
 // gacha.js 대신: 추가 파일이 읽는 뽑기 전역만 흉내 낸다
 const PRELUDE=`\nconst EX_NAME={};const GACHA_UBER=[];const GACHA_RARE=[];const gacha={owned:[],t1:0,t10:0,fix:0,pulls:0};function gachaOwns(){return true}function saveGacha(){}function renderGachaBadge(){}function gachaToast(){}\n`;
 const skip=(process.env.HARNESS_SKIP||'').split(',').filter(Boolean);// 비교용: HARNESS_SKIP=ancient-curse.js 처럼 특정 추가 파일을 뺀다
 const sources=['game.js',...addons.filter(f=>!skip.includes(f))].map((f,i)=>`\n// ---- ${f}\n`+fs.readFileSync(path.join(sourceRoot,f),'utf8').replace('reset();openStages();requestAnimationFrame(loop);','reset();')+(i===0?PRELUDE:''));
 const noop=()=>{},els=new Map();
 function element(){
  const t={style:{setProperty:noop,removeProperty:noop},classList:{add:noop,remove:noop,toggle:noop,contains:()=>false},dataset:{},children:[],firstChild:{nodeValue:''},
   querySelector:()=>element(),querySelectorAll:()=>[],append:noop,appendChild:noop,prepend:noop,before:noop,after:noop,remove:noop,replaceWith:noop,insertBefore:noop,
   setAttribute:noop,getAttribute:()=>null,removeAttribute:noop,addEventListener:noop,removeEventListener:noop,closest:()=>null,matches:()=>false,cloneNode:()=>element(),
   getBoundingClientRect:()=>({left:0,width:1000,top:0,height:400}),getContext:()=>({}),focus:noop,blur:noop,click:noop,scrollIntoView:noop,insertAdjacentHTML:noop,
   innerHTML:'',textContent:'',value:'',disabled:false,hidden:false};
  return t;
 }
 const document={head:element(),body:element(),querySelector:s=>{if(!els.has(s))els.set(s,element());return els.get(s)},querySelectorAll:()=>[],getElementById:s=>{if(!els.has('#'+s))els.set('#'+s,element());return els.get('#'+s)},createElement:()=>element(),documentElement:element(),addEventListener:noop};
 const store={...savedStorage};
 const env={addEventListener:noop,console,Math:Object.create(Math),Date,URLSearchParams,location:{search:'',hash:''},document,
  localStorage:{getItem:k=>k==='red-battle-legend-v1'?JSON.stringify(savedLegend):(store[k]??null),setItem:(k,v)=>{store[k]=String(v)},removeItem:noop},
  requestAnimationFrame:noop,setTimeout:noop,setInterval:noop,Image:class{},window:{addEventListener:noop},performance:{now:()=>0},navigator:{userAgent:''},alert:noop,confirm:()=>true};
 const initCode=fresh
  ?'cleared.length=0;for(const t of ALLIES)training.levels[t]=1;training.baseLevel=1;training.walletLevel=0;training.prodLevel=0;training.accLevel=0;training.studyLevel=0;training.xp=0;'
  :'cleared=STAGES.map((_,i)=>i);for(const t of ALLIES)training.levels[t]='+level+';training.baseLevel='+base+';training.walletLevel='+wallet+';training.prodLevel='+prod+';training.accLevel='+acc+';allyUnlocked=()=>true;';
 const setup=`
 render=()=>{};tutorial=()=>{};animateUnit=()=>{};animateDog=()=>{};critBurst=()=>{};beamFx=()=>{};beamHit=()=>{};
 drawUnit=u=>{u.el=document.createElement('div');};
 syncBasePositions=()=>{data.bases.enemy.x=10;data.bases.enemy.frontX=12;data.bases.ally.x=90;data.bases.ally.frontX=88;};
 const harnessRuntimeFinish=finish;
 finish=win=>{game.ended=true;game.running=false;game.won=win;};
 ${initCode}
 target=u=>{if(typeof metalPriorityTarget==='function'){const metal=metalPriorityTarget(u);if(metal)return metal;}const own=u.ally?(u.stats||data.units[u.type]):null,only=own?.onlyTargets||(own?.onlyTraitless?['traitless']:null);/* 대상 한정(브론즈) */let nearest=null,best=Infinity,dir=u.ally?-1:1;for(const v of game.units){if(v.hp<=0||v.kbTime>0||v.emerging||v.ally===u.ally||dir*(v.x-u.x)<-1)continue;if(only){const t=traitsOf(data.units[v.type]);if(t.length?!t.some(x=>only.includes(x)):!only.includes('traitless'))continue;}const dist=Math.abs(v.x-u.x);if(dist<best){best=dist;nearest=v;}}return nearest;};
 ${fresh?'':'chapterBonusCount=()=>3;'}
 const originalAddUnit=addUnit;let deploymentCounts={};
 addUnit=(...args)=>{const before=game.units.length;originalAddUnit(...args);if(game.units.length>before&&ALLIES.includes(args[0]))deploymentCounts[args[0]]=(deploymentCounts[args[0]]||0)+1;};
 const _autoDeployBase=autoDeploy;let policy='auto';
 autoDeploy=function(){
  if(policy==='auto')return _autoDeployBase();
  const l=data.income[game.level];if(l.cost!==null&&game.money>=l.cost){game.money-=l.cost;game.level++}
  const foes=game.units.filter(v=>!v.ally&&v.hp>0);
  const front=foes.length?Math.max(...foes.map(v=>v.x)):0,danger=data.bases.ally.frontX-front<DANGER_ZONE||data.bases.ally.hp<data.bases.ally.max*.8;
  const rate=incomeRate(),full=game.money>=walletMax()*.97;
  const list=deck.filter(t=>allyUnlocked(t)&&allyStageAllowed(t));
  const order=policy==='smart2'&&danger?list.sort((a,b)=>unitCost(a)-unitCost(b)):list.sort((a,b)=>unitCost(b)-unitCost(a));
  for(const type of order){
   if(unitCooldown(type)>0)continue;
   const c=unitCost(type);
   if(game.money>=c)addUnit(type);
   else if(!danger&&!full&&c<=walletMax()&&c<=game.money+rate*4)break;
  }
 };
 const DANGER_ZONE=30;
 ${extraSetup}
 let maxIncomeStart=false;
 function simulate(index,crown,types,seed,limit=300,pol='auto',mods=null){
  policy=pol;
  const orig=STAGE_SPAWNS[index];
  if(mods){STAGE_SPAWNS[index]=orig.filter(r=>!(mods.remove||[]).includes(r.type)).map(r=>mods.mag&&mods.mag[r.type]!==undefined?{...r,mag:Math.max(1,Math.round((r.mag||100)*mods.mag[r.type]))}:r);}
  try{
  let state=seed;Math.random=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296;};
  selectedStage=index;legendCrown=crown;deck=types;deploymentCounts={};reset();if(maxIncomeStart)game.level=data.income.length-1;game.running=true;game.tutorial=6;game.auto=true;
  let frames=0;while(!game.ended&&game.elapsed<limit){update(1/30);frames++;}
  return {win:game.won===true,timeout:!game.ended,seconds:+game.elapsed.toFixed(2),allyHp:data.bases.ally.hp,enemyHp:data.bases.enemy.hp,frames,deployments:{...deploymentCounts}};
  }finally{STAGE_SPAWNS[index]=orig}
 }
 function setProfile(p={}){if(p.readvents&&typeof READVENT_EVENTS!=='undefined')for(const ev of READVENT_EVENTS)if(!cycloneClears.includes(ev.id))cycloneClears.push(ev.id);maxIncomeStart=!!p.maxIncome;for(const t of ALLIES){delete training.forms[t];if(typeof ALLY_FORM_CHOICE!=='undefined')delete ALLY_FORM_CHOICE[t];if(p.forms?.[t]===1)training.forms[t]=1;else if(p.forms?.[t]===2&&typeof ALLY_FORM_CHOICE!=='undefined')ALLY_FORM_CHOICE[t]=2;}
  if(p.state){const st=p.state;cleared.length=0;cleared.push(...(st.cleared||[]));for(const t of ALLIES)training.levels[t]=(st.levels&&st.levels[t])||1;training.baseLevel=st.baseLevel||1;training.walletLevel=st.walletLevel||0;training.prodLevel=st.prodLevel||0;training.accLevel=st.accLevel||0;training.studyLevel=st.studyLevel||0;trueForms.length=0;return;}const L=p.level??${level};for(const t of ALLIES)training.levels[t]=L;training.baseLevel=p.base??${base};training.walletLevel=p.wallet??${wallet};training.prodLevel=p.prod??${prod};training.accLevel=p.acc??${acc};if(p.suppressN!==undefined){const SUPP6=[...ALIEN_SUPPRESSORS,...ALIEN_SUPPRESSORS2,...ALIEN_SUPPRESSORS3];const SUPP=[...SUPP6,...ALIEN_SUPPRESSORS4];cleared.length=0;cleared.push(...STAGES.map((_,i)=>i).filter(i=>!SUPP.includes(i)||SUPP6.indexOf(i)>=0&&SUPP6.indexOf(i)<p.suppressN));}
 if(p.noSuppress!==undefined){const SUPP=[...ALIEN_SUPPRESSORS,...ALIEN_SUPPRESSORS2,...ALIEN_SUPPRESSORS3,...ALIEN_SUPPRESSORS4];cleared.length=0;cleared.push(...STAGES.map((_,i)=>i).filter(i=>!(p.noSuppress&&SUPP.includes(i))));}trueForms.length=0;if(p.trueForms)trueForms.push(...p.trueForms);if(p.trueFormsAll)for(const t of ALLIES)if(trueFormOpen(t)&&!data.units[t].noEvolve&&!trueForms.includes(t))trueForms.push(t);}
 return {trueBonus:TRUE_FORM_BONUS,damage,setProfile,lv20:LV20_TARGET,roles:ROLES,alienMagnification,itfSuppressed,alienSuppressed,setCleared:l=>{cleared.length=0;cleared.push(...l)},stageList:STAGES,roster:ALLIES,spawnList:STAGE_SPAWNS,units:data.units,names:UNIT_NAMES,gradeOf,simulate,unitStats,training,addUnit,update,reset,getGame:()=>game,legendIdx,legendSubOf,legendSubs:LEGEND_SUBS,chapterOf,legendCrownMult,enemyMagnification,DECK_SIZE};`;
 return new Function(...Object.keys(env),sources.join('\n')+setup)(...Object.values(env));
};
module.exports.DEFAULT_ADDONS=DEFAULT_ADDONS;// 시험에서 추가 파일을 끼워 넣을 수 있게 목록을 내보낸다
