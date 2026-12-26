// 10.2 강림 2맵: 원작 s001-259(메가 사탄)·s001-272(유혹의 교향곡). 출현표·성 체력·최대 출현 수·XP 그대로, 이름은 한국판.
// 보상 아군(rust·indiaink)이 이 파일보다 먼저 등록되면 30% 획득이 켜지고, 아직 없으면 XP만 준다.
const advent102Reward=id=>CYCLONE_ALLIES[id]?id:undefined;
const ADVENTS102=[
 {id:'megasatan',name:'메가 사탄',stage:'악마소용돌이',boss:'devilcyclone',reward:advent102Reward('rust'),chance:.3,chapter:3,hp:1666666,max:10,width:6000,flag:'🌪️',color:'#4a4f86',source:'https://battlecats-db.com/stage/001/259/001.html',requireText:'세계편 3장 클리어 필요',rules:[
  csp('redsnache',200,3,100,1800,600,700),csp('redsnache',200,3,100,3600,600,700),csp('redsnache',200,3,100,5400,600,700),csp('devilwan',400,10,100,600,600,800),csp('cerberose',400,0,100,300,300,500),csp('hellgorilla',200,5,100,1000,900,1100),csp('hellgorilla',200,2,100,4400,1100,1300),csp('hellgorilla',200,3,75,100),csp('devilcyclone',100,1,100,200,0,0,true)]},
 {id:'temptation',name:'유혹의 교향곡',stage:'악마의 선율',boss:'catqueen',reward:advent102Reward('indiaink'),chance:.3,chapter:3,hp:1200000,max:4,width:4800,flag:'👑',color:'#3f4a78',source:'https://battlecats-db.com/stage/001/272/001.html',requireText:'마계편 49맵 모두 클리어 필요',rules:[
  csp('darkdog',1200,5,100,400,700,900),csp('shadowboxer',300,2,100,4400,1400,1400),csp('heavenlyhippoe',400,1,100,800),csp('heavenlyhippoe',400,1,100,4000),csp('devilwan',400,0,100,3600,1300,1700),csp('devilwan',400,0,100,11000,900,1100),csp('hellgorilla',200,2,100,1400,1100,1300),csp('hellgorilla',200,1,100,4600),csp('hellgorilla',200,0,100,6400,1700,1900),csp('hellgorilla',200,2,75,30),csp('catqueen',100,1,100,300,0,0,true)]}
];
for(const ev of ADVENTS102){
 CYCLONE_EVENTS.push(ev);registerCycloneEvent(ev);const a=CYCLONE_ALLIES[ev.reward];
 Object.assign(STAGES[ev.index],{flag:ev.flag,xp:17860,originalSchedule:true,originalWidth:ev.width,noContinue:true,source:ev.source,desc:ev.name+' · 악마 보스 '+UNIT_NAMES[ev.boss]+' · '+(a?(a.grade==='sr'?'슈퍼 레어 ':'레어 ')+a.name+' 30% 획득':'클리어 XP · 보상 캐릭터 준비 중')+' · 보스를 쓰러뜨려야 클리어 · 컨티뉴 불가'});
 if(STAGES[ev.index].special)STAGES[ev.index].special.xp=17860;
}
{const before=cycloneStageOpen;cycloneStageOpen=function(ev){return ev.id==='temptation'?akuClears100().length===AKU100.length:before(ev);};}
try{const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');if(Array.isArray(saved))for(const ev of ADVENTS102)if(saved.includes(ev.id)&&!cycloneClears.includes(ev.id))cycloneClears.push(ev.id);}catch{}
{const before=renderSpecialStages;renderSpecialStages=function(...args){const r=before(...args);for(const ev of ADVENTS102){
 const row=document.querySelector('.cyclone-event[data-cyclone="'+ev.id+'"]');if(!row)continue;
 const title=row.querySelector('.special-label strong');if(title)title.textContent=ev.flag+' '+ev.name;
 const note=row.querySelector('button small');if(note&&!cycloneStageOpen(ev))note.textContent=ev.requireText;}
 return r;};}
renderSpecialStages();
