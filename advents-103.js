// 10.3 강림 5맵: 원작 s001-158·215·217·219·220. 출현표·성 체력·최대 출현 수·XP 그대로, 이름은 한국판. 원작 900초의 간판 아가씨(시간 알림용)는 다른 맵처럼 뺐다.
// 보상 아군 5명은 이름만 정해졌다. 이 파일보다 먼저 CYCLONE_ALLIES에 등록되면 30% 획득이 켜지고, 아직 없으면 XP만 준다.
const ADVENTS103=[
 {id:'countchi',name:'치와와 백작 강림',stage:'N-1 그랑프리',boss:'countchi',reward:CYCLONE_ALLIES.sherbet?'sherbet':undefined,rewardName:'셔벗',chance:.3,requires:CYCLONE_EVENTS.find(e=>e.id==='cosmic').requires,hp:1500000,max:12,width:6200,flag:'🎩',color:'#8a7a5c',source:'https://battlecats-db.com/stage/001/158/001.html',requireText:'미래편 3장 클리어 필요',rules:[
  csp('squirrel',3000,0,100,1200,500,800),csp('otta',400,3,100,4600,500,700),csp('darkdog',800,6,100,200,600),csp('darkdog',800,1,100,7000),csp('darkdog',800,0,100,7100,1000,1800),csp('shadowboxer',300,1,100,7200),csp('shibalien',4800,2,100,800,1000),csp('scissorman',800,1,100,3400),csp('countchi',100,1,100,2,0,0,true),csp('zoge',400,1,100,400),csp('zoge',400,2,100,7000,200,300),csp('zangroo',200,1,100,3000)]},
 {id:'blueimpact',name:'블루 임팩트',stage:'리버 피그 플래닛',boss:'tesser',reward:CYCLONE_ALLIES.neonblue?'neonblue':undefined,rewardName:'네온 블루',chance:.3,requires:COSMOS2_END-1,hp:999999,max:12,width:5000,flag:'☄️',color:'#3f6fb0',source:'https://battlecats-db.com/stage/001/215/001.html',requireText:'우주편 2장 클리어 필요',rules:[
  csp('starpeng',2400,4,100,800,500,600),csp('starpeng',2400,4,100,3000,400,500),csp('starpeng',2400,4,100,4800,300,400),csp('starpeng',2400,0,100,6200,1200,1500),csp('painter',2400,1,100,2400),csp('captainmogu',2400,3,100,1500,1200,1500),csp('tesser',100,1,100,600,0,0,true)]},
 {id:'narakumon',name:'나락문',stage:'극락정토',boss:'okame',reward:CYCLONE_ALLIES.thistle?'thistle':undefined,rewardName:'시슬',chance:.3,after:'hannya',hp:1200000,max:8,width:5800,flag:'👺',color:'#7a3f46',source:'https://battlecats-db.com/stage/001/217/001.html',requireText:'지옥문 클리어 필요',rules:[
  csp('darkdog',1000,0,100,400,880,960),csp('darkdog',1000,3,100,2600,60,120),csp('darkdog',1000,3,100,5800,100,180),csp('gorydark',300,5,100,800,1760,1800),csp('redsnache',500,3,100,800,160,240),csp('redsnache',500,3,100,4400,30,100),csp('redsnache',500,5,100,7600,200,280),csp('okame',100,1,100,100,0,0,true)]},
 {id:'saintpopo',name:'성자 뚱땡이 강림',stage:'교회 언니',boss:'saintpopo',reward:CYCLONE_ALLIES.umber?'umber':undefined,rewardName:'엄버',chance:.3,after:'daboo',hp:1200000,max:6,width:4200,flag:'📖',color:'#c9b98a',source:'https://battlecats-db.com/stage/001/219/001.html',requireText:'죽은 뚱땡이 강림 클리어 필요',rules:[
  csp('dagshund',300,1,100,700),csp('dagshund',300,1,100,3500),csp('dagshund',300,1,100,6100),csp('walldoge',700,0,100,300,1400,1480),csp('inglis',100,0,100,300,1040,1120),csp('inglis',100,1,100,400),csp('inglis',100,2,100,2100,440,520),csp('inglis',100,2,100,4700,440,520),csp('saintpopo',100,1,100,100,0,0,true)]},
 {id:'queenflight',name:'왕비의 비행',stage:'I\'ll Bee Bug',boss:'ancientbee',reward:CYCLONE_ALLIES.slime?'slime':undefined,rewardName:'슬라임',chance:.3,after:'queenbee',hp:1111111,max:8,width:4400,flag:'🐝',color:'#8c7440',source:'https://battlecats-db.com/stage/001/220/001.html',requireText:'여왕의 비행 클리어 필요',rules:[
  csp('rhino',2000,3,100,1200,1680,1760),csp('redsnache',500,0,100,300,440,640),csp('professor',200,2,100,100,4300,4400),csp('ancientdog',100,1,100,2600),csp('ancientdog',100,1,100,4800),csp('ancientdog',100,2,100,6000,360,480),csp('ancientbee',100,1,100,300,0,0,true)]}
];
for(const ev of ADVENTS103){
 CYCLONE_EVENTS.push(ev);registerCycloneEvent(ev);const s=STAGES[ev.index];
 Object.assign(s,{flag:ev.flag,xp:17860,originalSchedule:true,originalWidth:ev.width,noContinue:true,source:ev.source,desc:ev.name+' · 보스 '+UNIT_NAMES[ev.boss]+' · '+(ev.reward?'레어 '+ev.rewardName+' 30% 획득':'클리어 XP · 보상 '+ev.rewardName+' 준비 중')+' · 보스를 쓰러뜨려야 클리어 · 컨티뉴 불가'});
 if(s.special)s.special.xp=17860;
 if(ev.id==='countchi'){s.allowedAllyGrades=['basic','uber'];s.desc+=' · 출격 조건: 기본·울슈레만';}
}
{const before=cycloneStageOpen;cycloneStageOpen=function(ev){return ADVENTS103.includes(ev)&&ev.after?cycloneClears.includes(ev.after):before(ev);};}
try{const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');if(Array.isArray(saved))for(const ev of ADVENTS103)if(saved.includes(ev.id)&&!cycloneClears.includes(ev.id))cycloneClears.push(ev.id);}catch{}
{const before=renderSpecialStages;renderSpecialStages=function(...args){const r=before(...args);for(const ev of ADVENTS103){
 const row=document.querySelector('.cyclone-event[data-cyclone="'+ev.id+'"]');if(!row)continue;
 const title=row.querySelector('.special-label strong');if(title)title.textContent=ev.flag+' '+ev.name;
 const note=row.querySelector('button small');if(note){if(!cycloneStageOpen(ev))note.textContent=ev.requireText;else if(!ev.reward)note.textContent='클리어 XP · 보상 '+ev.rewardName+' 준비 중';}}
 return r;};}
renderSpecialStages();
