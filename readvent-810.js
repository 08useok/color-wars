// Original red/black/white cyclone re-advents, appended after released stage IDs.
const READVENT810_EVENTS=[
 {id:'re-red-1',after:'red',readvent:1,name:'붉은 카타스트로프 재강림',stage:'진격의 붉은 소용돌이 · 재강림',boss:'redcyclone',hp:200000,max:10,width:5800,db:'s01169-01',restriction:'생산 비용 1,200원 이상',color:'#d85a55',rules:[
  csp('guys',100,0,100,0,60,180),csp('rabbit',400,10,100,100,40,100),csp('shyboy',300,5,100,700,100,200),csp('stpigge',200,3,100,400,800,1000),csp('seal',300,0,99,0,300,500),csp('rabbit',400,6,99,0,40,60),
  ...Array.from({length:3},()=>csp('rhino',500,3,99,0,2800,2820)),...Array.from({length:4},()=>csp('rabbit',500,0,99,0,2000,2020)),csp('redcyclone',100,1,99,0,0,0,true)]},
 {id:'re-red-2',after:'re-red-1',readvent:2,third:'herbmint',name:'붉은 카타스트로프 재강림',stage:'절격의 붉은 소용돌이',boss:'redcyclone',hp:500000,max:20,width:4500,db:'s01169-02',color:'#d85a55',rules:[
  csp('rhino',2000,1,100,0,0,0,true),csp('rabbit',2000,10,100,300,120,360),csp('rabbit',2000,10,100,600,80,240),csp('rabbit',2000,10,100,900,40,120),csp('rabbit',2000,0,100,1800,400,600),csp('strayguy',200,20,99,0,200,300),csp('redsnache',200,10,99,0,300,500),csp('mrmole',100,1,99,0),csp('redcyclone',200,1,99,0,0,0,true)]},
 {id:'re-black-1',after:'black',readvent:1,name:'어둠의 천국 재강림',stage:'진격의 검은 소용돌이 · 재강림',boss:'blackcyclone',hp:200000,max:10,width:5800,db:'s01172-01',restriction:'레어만 출격',color:'#574b6b',rules:[
  csp('guys',100,0,100,0,100,180),csp('darkdog',300,10,100,300,140,300),csp('darkdog',300,0,99,200,300,600),csp('shadowboxer',100,0,99,0,1200,1600),csp('gorydark',100,0,99,0,900,1300),csp('gorydark',100,3,99,0,60,100),csp('nyandam',200,1,99,0),csp('blackcyclone',100,1,99,0,0,0,true)]},
 {id:'re-black-2',after:'re-black-1',readvent:2,third:'kendonavy',name:'어둠의 천국 재강림',stage:'절격의 검은 소용돌이',boss:'blackcyclone',hp:500000,max:15,width:4800,db:'s01172-02',color:'#574b6b',rules:[
  csp('zoge',200,5,100,0,180,360),csp('shadowboxer',300,1,100,600),csp('shadowboxer',300,2,100,1800,60,120),csp('darkdog',800,0,100,3000,600,1200),csp('zackiepeng',200,8,99,0,600,700),csp('zory',200,4,99,0,800,900),csp('gorydark',300,10,99,0,300,600),csp('blackcyclone',200,3,99,0,900),csp('darkdog',100,1,99,0,0,0,true)]},
 {id:'re-white-1',after:'white',readvent:1,name:'국사무쌍 재강림',stage:'진격의 하얀 소용돌이 · 재강림',boss:'whitecyclone',hp:400000,max:10,width:6000,db:'s01176-01',restriction:'아군 동시 출격 10명',color:'#bdcad9',rules:[
  csp('guys',100,0,100,0,160,500),csp('kangaroo',400,7,100,100,40,120),csp('duche',100,3,100,700,100,110),csp('duche',100,15,100,2400,600,1000),csp('sloth',150,1,100,2000),csp('squirrel',100,0,100,2000,100,200),csp('otta',100,0,100,3000,1000,1400),csp('otta',100,3,90,0,2),csp('otta',100,3,80,0,2),csp('dagshund',100,3,100,2700,20,22),csp('dagshund',100,3,100,2200,20,22),csp('whitecyclone',100,1,100,2000,0,0,true)]},
 {id:'re-white-2',after:'re-white-1',readvent:2,third:'alchemypurple',name:'국사무쌍 재강림',stage:'절격의 하얀 소용돌이',boss:'whitecyclone',hp:600000,max:10,width:5000,db:'s01176-02',color:'#bdcad9',rules:[
  csp('whitecyclone',200,1,100,700,0,0,true),csp('owlbrow',400,5,100,100,150,200),csp('liz56',600,1,100,1100),csp('liz56',600,1,100,2300),csp('liz56',600,1,100,3400)]}
];
for(const e of READVENT810_EVENTS){
 e.reward=null;CYCLONE_EVENTS.push(e);registerCycloneEvent(e);READVENT_EVENTS.push(e);
 const s=STAGES[e.index];Object.assign(s,{originalSchedule:true,originalWidth:e.width,source:'https://battlecats-db.com/stage/'+e.db+'.html',special:{xp:3800},...(e.id==='re-white-1'?{allyLimit:10}:{})});
 s.desc=e.name+' · '+e.stage+' · '+(e.restriction?e.restriction+' · ':'')+(e.third?UNIT_NAMES[e.third]+' 3진 권한':'첫 클리어 XP '+READVENT_XP.toLocaleString())+' · 사이클론 격파 필요';
 if(e.third)READVENT_THIRD_GATE[e.third]=e.index;
}
try{const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');if(Array.isArray(saved))for(const e of READVENT810_EVENTS)if(saved.includes(e.id)&&!cycloneClears.includes(e.id))cycloneClears.push(e.id);}catch{}
// Three black cyclones are scheduled; defeating just the first cannot drop the castle guard.
{const before=startHitback;startHitback=function(u,...args){const e=READVENT810_EVENTS.find(e=>e.index===selectedStage),lethal=e?.id==='re-black-2'&&u&&!u.ally&&u.type===e.boss&&u.hp<=0&&u.reviveAt===undefined;const r=before.call(this,u,...args);if(lethal){game.readvent810BossKills=(game.readvent810BossKills||0)+1;game.cyBossDown=game.readvent810BossKills>=3;}return r;};}
{const before=allyStageAllowed;allyStageAllowed=function(id,i=selectedStage){
 if(!before(id,i))return false;
 if(i===READVENT810_EVENTS[0].index){const cost=unitStats(id).cost*(chapterOf(selectedStage)===1&&!data.units[id].flatCost?1.5:1);return cost>=1200;}
 if(i===READVENT810_EVENTS[2].index)return gradeOf(id)==='rare';
 return true;
};}
// Limit only these newly released advent true forms; ordinary rares keep the moon gate.
const READVENT810_THIRDS=READVENT810_EVENTS.filter(e=>e.third).map(e=>e.third);
{const before=trueFormOpen;trueFormOpen=function(id){return before(id)&&(!READVENT810_THIRDS.includes(id)||readventCleared(id));};}
{const before=costText;costText=function(id){const e=READVENT810_EVENTS.find(e=>e.third===id);return e&&!readventCleared(id)?e.stage+' 클리어 필요':before(id);};}
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){const r=before(id,s),e=s.trueForm&&READVENT810_EVENTS.find(e=>e.third===id);return e?{...r,use:e.stage+' 클리어로 3진 권한을 얻는다. 세계편 3장 달·Lv.'+LV_MAX+'·개다래·XP 조건을 충족하면 진화할 수 있다.'}:r;};}
{const before=finish;finish=function(win){
 const fresh=!game.ended,e=READVENT810_EVENTS.find(e=>e.index===selectedStage),first=e&&!cycloneClears.includes(e.id);
 before.apply(this,arguments);if(!fresh||!win||!e)return;
 if(e.readvent===1&&first){const xp=studyXP(READVENT_XP)*(boostActive('doctor')?2:1);training.xp+=xp;saveTraining();$('#resultDetail').textContent='첫 클리어 보상 +'+xp.toLocaleString()+' XP · 다음 재강림이 열렸어요!';}
 if(e.third){$('#resultDetail').textContent=UNIT_NAMES[e.third]+' 3진 권한 획득! 세계편 3장 달·레벨·개다래·XP 조건을 충족하면 진화할 수 있어요.';renderTraining();}
};}
{const before=renderSpecialStages;renderSpecialStages=function(){before.apply(this,arguments);for(const e of READVENT810_EVENTS){const small=document.querySelector('.cyclone-event[data-cyclone="'+e.id+'"] button small');if(!small)continue;const prev=CYCLONE_EVENTS.find(p=>p.id===e.after);small.textContent=!cycloneStageOpen(e)?(prev?.stage||e.after)+' 클리어 필요':e.third?(cycloneClears.includes(e.id)?'3진 권한 획득 ✓':UNIT_NAMES[e.third]+' 3진 권한'):e.restriction+' · 첫 클리어 XP '+READVENT_XP.toLocaleString();}};}
// Latest form-info wrappers supply the specific advent gate rather than a generic moon message.
{const before=renderTraining;renderTraining=function(){before.apply(this,arguments);for(const card of $('#trainingGrid').children){const id=card.dataset.type,e=READVENT810_EVENTS.find(e=>e.third===id);if(!e||readventCleared(id))continue;const b=card.querySelector('.true-btn');if(b){b.disabled=true;b.textContent='3진: '+e.stage+' 클리어 필요';b.title=costText(id);}}};}
renderSpecialStages();renderTraining();
