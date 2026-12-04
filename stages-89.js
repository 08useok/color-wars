// Original Hell's Gate: s01117-01. Timings in frames are converted by the existing csp helper.
const HANNYA89_EVENT={id:'hannya',name:'지옥문',stage:'수라의 길',boss:'hannya',reward:'expressblue',chance:.3,requires:FUTURE_END-1,requireText:'미래편 1장 클리어 필요',hp:666666,max:10,color:'#a95c4d',rules:[
 csp('hannya',100,1,100,300,0,0,true),
 csp('redsnache',200,3,100,800,120,180),csp('redsnache',200,4,100,1200,60,90),csp('redsnache',200,2,100,2400,160,240),csp('redsnache',200,3,100,3000,80,120),csp('redsnache',200,1,100,4000),csp('redsnache',200,2,100,4800,100,150),
 csp('bore',200,1,100,1000),csp('ostrich',100,1,100,2500),csp('bore',200,1,100,4000),csp('ostrich',100,1,100,6000),csp('bore',200,0,100,8500,5000,5000),csp('ostrich',100,0,100,11000,5000,5000),csp('seal',2000,3,100,7000,1500,2000)
]};
CYCLONE_EVENTS.push(HANNYA89_EVENT);registerCycloneEvent(HANNYA89_EVENT);
Object.assign(STAGES[HANNYA89_EVENT.index],{flag:'🔥',originalSchedule:true,originalWidth:6000,noContinue:true,source:'https://battlecats-db.com/stage/s01117-01.html',desc:'지옥문 · 빨간 적 보스 반야아왕 · 슈퍼 레어 특급 블루 30% 획득 · 보스 처치 필요'});
try{const saved=JSON.parse(localStorage.getItem('red-battle-cyclone-v1')||'[]');if(Array.isArray(saved)&&saved.includes('hannya')&&!cycloneClears.includes('hannya'))cycloneClears.push('hannya');}catch{}
{const before=specialItemText;specialItemText=function(id,n){return id==='expressblue'?'슈퍼 레어 특급 블루 획득!':before.apply(this,arguments);};}
// Three original challenge maps, kept separate from the original UL chapter sequence.
const DELIVERY89=[
 {name:'소포 정류장',hp:350000,max:10,xp:8000,rules:[{type:'dog',at:{t:0},mag:1500,count:30,delay:[2,3]},{type:'redsnache',at:{t:8},mag:500,count:15,delay:[4,6]},{type:'bore',at:{hp:70},mag:200,count:1,boss:true}]},
 {name:'야간 화물 환승장',hp:500000,max:12,xp:12000,rules:[{type:'darkdog',at:{t:0},mag:500,count:30,delay:[3,4]},{type:'shadowboxer',at:{t:15},mag:200,count:5,delay:[15,20]},{type:'gorydark',at:{hp:80},mag:300,count:8,delay:[7,10],boss:true}]},
 {name:'파동 종착역',hp:650000,max:12,xp:18000,rules:[{type:'gabriel',at:{t:0},mag:400,count:25,delay:[4,6]},{type:'metalkoala',at:{t:25},mag:100,count:1,boss:true},{type:'heavenlyhippoe',at:{hp:70},mag:200,count:3,delay:[20,25]}]}
];
let delivery89Clears=[];try{const s=JSON.parse(localStorage.getItem('red-battle-delivery89-v1')||'[]');if(Array.isArray(s))delivery89Clears=[...new Set(s.filter(k=>Number.isInteger(k)&&k>=0&&k<DELIVERY89.length))];}catch{}
for(const [k,d]of DELIVERY89.entries()){d.index=STAGES.length;STAGES.push({name:d.name,flag:'🚆',chapter:'special',hp:d.hp,maxEnemies:d.max,gap:4,wave:0,special:{xp:d.xp},delivery89:k,sky:'#bfccd6',land:'#918b83',desc:'특급 운송 작전 · '+d.name+' · 클리어 XP '+d.xp.toLocaleString()});STAGE_SPAWNS[d.index]=d.rules;}
function delivery89Open(k){return cleared.includes(FUTURE_END-1)&&(k===0||delivery89Clears.includes(k-1));}
{const before=reset;reset=function(){const k=STAGES[selectedStage]?.delivery89;if(k!==undefined&&!delivery89Open(k)){openStages();return;}return before.apply(this,arguments);};}
{const before=finish;finish=function(win){const fresh=!game.ended,k=STAGES[selectedStage]?.delivery89;before.apply(this,arguments);if(fresh&&win&&k!==undefined&&!delivery89Clears.includes(k)){delivery89Clears.push(k);try{localStorage.setItem('red-battle-delivery89-v1',JSON.stringify(delivery89Clears));}catch{}renderSpecialStages();}};}
{const before=isStageCleared;isStageCleared=function(i){const k=STAGES[i]?.delivery89;return k!==undefined?delivery89Clears.includes(k):before(i);};}
{const before=renderSpecialStages;renderSpecialStages=function(){before.apply(this,arguments);
 const row=document.querySelector('.cyclone-event[data-cyclone="hannya"]');if(row){const title=row.querySelector('.special-label strong');if(title)title.textContent='🔥 지옥문';const small=row.querySelector('button small');if(small)small.textContent=!cycloneStageOpen(HANNYA89_EVENT)?HANNYA89_EVENT.requireText:gachaOwns('expressblue')?'특급 블루 획득 완료 ✓':'슈퍼 레어 특급 블루 30%';}
 for(const [k,d]of DELIVERY89.entries()){const row=document.createElement('div');row.className='special-row today';const label=document.createElement('div');label.className='special-label';label.innerHTML='<b class="day">상시</b><strong>🚆 특급 운송 작전</strong>';const b=document.createElement('button');b.className='stage-card';b.disabled=!delivery89Open(k);b.innerHTML='<strong>'+d.name+'</strong><small>'+(!b.disabled?(delivery89Clears.includes(k)?'클리어 ✓ · ':'')+'XP '+d.xp.toLocaleString():k===0?'미래편 1장 클리어 필요':'이전 운송 작전 클리어 필요')+'</small>';b.onclick=()=>{selectedStage=d.index;reset();};row.append(label,b);$('#specialGrid').append(row);}
};}
renderSpecialStages();
