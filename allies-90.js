// User-set HP/ATK refer to Lv.30 second form with completed treasures.
// Unspecified prices/timings are the accepted 9.0 production recommendations.
const ALLIES90_TRAITS=['red','black','floating','metal','angel','alien','zombie','ancient'];
TRAIT_NAMES.traitless='무속성';TRAIT_TARGET.traitless='무속성 적';
const ALLIES90={
 iridescent:{ko:'이리드',ev:'오로라 래퍼 이리드',color:'#77e2e0',series:'글라스 군단',hp:100000,atk:32200,range:410,cost:3900,wait:75,speed:13,kb:3,interval:3.2,windup:.5,duration:1,
  extra:{area:true,attackClass:'범위',statusVs:['black','traitless'],atkDownChance:1,atkDownPct:.5,atkDownDuration:3.5},
  role:'무속성·검은 적 확정 범위 공격력 다운',profile:'100번, 남성. 자동차 래핑 디자이너. 글라스 군단 소속. 햇빛에 따라 빛깔이 달라지는 필름을 펼쳐 무속성 적과 검은 적의 공격력을 낮춘다.'},
 pistachio:{ko:'피스타',ev:'젤라토 마스터 피스타',color:'#93c572',series:'스위츠',hp:98000,atk:43000,range:430,cost:4350,wait:91,speed:12,kb:6,interval:4,windup:.55,duration:1.25,
  extra:{area:true,attackClass:'원거리 범위',zoneMin:230*.034,zoneMax:630*.034,massiveVs:['traitless'],strengthen:{at:.3,mult:2},waveImmune:true,immune:{warp:true}},
  role:'무속성 초데미지 · 원거리 범위 · 체력 30% 이하 공격력 증가',profile:'95번, 남성. 젤라토 제조사. 스위츠 소속. 긴 스쿱으로 젤라토를 날려 무속성 전선을 공격한다. 체력이 30% 이하로 떨어지면 공격력이 두 배가 되지만 안쪽 사각지대와 다른 속성에는 주의해야 한다.'},
 sage:{ko:'세이지',ev:'허브티 마스터 세이지',color:'#9aab87',series:'가든즈',hp:100000,atk:23000,range:551,cost:4200,wait:95,speed:8,kb:10,interval:4.5,windup:.7,duration:1.4,
  extra:{area:true,attackClass:'범위',statusVs:ALLIES90_TRAITS,slowChance:1,slowDuration:4},role:'무속성 제외 모든 속성 확정 느리게 · 후방 범위 지원',profile:'96번, 남성. 허브티 블렌더. 가든즈 소속. 허브의 향으로 속성 적 무리를 느리게 한다. 무속성 적과 느리게 무효 적은 저지하지 못하며 히트백이 많아 공격이 끊기기 쉽다.'},
 celadon:{ko:'셀라',ev:'청자 명장 셀라',color:'#ace1af',series:'인스톨 연합',hp:60000,atk:60000,range:230,cost:2250,wait:25,speed:8,kb:3,interval:2.1,windup:.6,duration:1.1,
  extra:{attackClass:'개체'},role:'특수 능력 없는 근접 개체 화력',profile:'97번, 남성. 도예가. 인스톨 연합 소속. 도예 도구로 한 적에게 강한 타격을 넣는다. 공격 동작 1.1초와 다음 공격 대기 1초를 합쳐 2.1초마다 공격한다. 속성 대항과 무효 능력이 없어 적의 직접 피해와 방해 효과에 취약하다.'},
 pearl:{ko:'펄',ev:'진주 양식 명인 펄',color:'#eae0c8',series:'워터즈',hp:230000,atk:34000,range:200,cost:5100,wait:110,speed:6,kb:5,interval:5,windup:1,duration:1.8,
  extra:{area:true,attackClass:'범위',resistVs:['traitless'],resistMult:.25,wave:{chance:1,level:10,reach:(267.5+200*10)*.034,mult:1}},role:'무속성 맷집 · 확정 10레벨 파동',profile:'98번, 여성. 진주 양식업자. 워터즈 소속. 단단한 조개로 무속성 적의 공격을 버티며 긴 파동을 일으킨다. 파동 무효와 파동 스토퍼에는 후방 공격이 막히고 무속성이 아닌 적에게는 맷집이 적용되지 않는다.'},
 opal:{ko:'오팔',ev:'홀로그램 장인 오팔',color:'#a8c3bc',series:'글라스 군단',hp:110000,atk:36000,range:450,cost:4500,wait:100,speed:10,kb:3,interval:6,windup:1,duration:1.8,
  extra:{area:true,attackClass:'원거리 범위',zoneMin:300*.034,zoneMax:700*.034,massiveVs:ALLIES90_TRAITS,waveImmune:true,immune:{warp:true}},role:'전 속성 초데미지 · 원거리 범위 · 파동·워프 무효',profile:'99번, 여성. 홀로그램 필름 제작자. 글라스 군단 소속. 필름에서 뻗는 빛으로 속성 적 무리를 공격한다. 복합 속성에도 초데미지는 한 번만 적용되며 무속성에는 적용되지 않는다. 긴 공격 주기와 안쪽 사각지대는 고방으로 보호하자.'}
};
for(const[id,c]of Object.entries(ALLIES90)){
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,EX_TYPES,EX_GRADE])if(!list.includes(id))list.push(id);
 const target={hp:c.hp/4.025,atk:c.atk/4.025};LV20_TARGET[id]=target;
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),range:c.range*.034,cost:c.cost,cooldown:c.wait+3,speed:c.speed*.5367,knockbacks:c.kb,interval:c.interval,windup:c.windup,attackDuration:c.duration,flatCost:true,noRangeGrow:true,release90:true,...c.extra};
 UNIT_NAMES[id]=EX_NAME[id]=c.ko;COLORS[id]=c.color;ROLES[id]=c.role;PROFILE_TEXT[id]=c.profile;PROFILE_TEXT_EVOLVED[id]=c.ev+'. '+c.profile;EVOLUTION_TEXT[id]='체력·공격력 15% 증가 · 가격·사거리 유지';
 NEW_ATLASES[id]={...RELEASE90_ART[id+'_1'],evolved:{...RELEASE90_ART[id+'_2']}};EVO_BODY_H[id]=100;
 const lv=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(lv)?Math.max(1,Math.min(LEVEL_HARD_MAX,lv)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 if(SAVE_BOOT89.progression&&typeof progression!=='undefined')for(const k of ['plus','used']){const n=SAVE_BOOT89.progression[k]?.[id];if(Number.isInteger(n)&&n>=0)progression[k][id]=Math.min(10,n);}
 if(typeof UBER_SERIES!=='undefined')UBER_SERIES[id]=c.series;
 if(!GACHA_UBER.some(x=>x.id===id))GACHA_UBER.push({id,name:c.ko});
 if(typeof SERIES_MEMBERS!=='undefined')for(const series of [c.series,'울트라 고양이 축제','하이퍼 고양이 축제']){const list=SERIES_MEMBERS[series]||(SERIES_MEMBERS[series]=[]);if(!list.some(x=>x.id===id))list.push({id,name:c.ko});if(!SERIES_LIST.includes(series))SERIES_LIST.push(series);}
 ACQUIRE_TEXT[id]=c.series+' 전용 뽑기 · 울트라·하이퍼 고양이 축제';
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+c.color+'"></i><strong>'+c.ko+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
{const before=gradeOf;gradeOf=function(id){return ALLIES90[id]?'uber':before(id);};}
{const before=unitStats;unitStats=function(id,...args){const s=before(id,...args),c=ALLIES90[id];if(!c)return s;s.range=c.range*.034;
 // Calibrate the existing integer growth curve to the designated Lv.30 ATK.
 // Retain the same relative growth, treasure and form multipliers at other levels.
 if(id==='pistachio')s.atk=Math.round(s.atk*43000/43003);
 if(c.extra.zoneMin!==undefined){s.zoneMin=c.extra.zoneMin;s.zoneMax=c.extra.zoneMax;s.blindSpot=true;}return s;};}
{const before=deadZone;deadZone=function(u){return ALLIES90[u.type]?.extra.zoneMin??before.apply(this,arguments);};}
// Empty traits mean traitless. Existing EX code already handles traitless resist.
{const before=traitMult;traitMult=function(own,other){const r=before.apply(this,arguments);if(own?.release90&&!traitsOf(other).length&&own.massiveVs?.includes('traitless'))r[0]*=3;return r;};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){const c=ALLIES90[id];return c?(ev?c.ev:c.ko):before(id,tr,ev);};}
{const before=hasTrueForm;hasTrueForm=function(id){return ALLIES90[id]?false:before.apply(this,arguments);};}
{const before=canTrueForm;canTrueForm=function(id){return ALLIES90[id]?false:before.apply(this,arguments);};}
{const before=animateAtlas;animateAtlas=function(u){if(!ALLIES90[u.type])return before(u);const base=NEW_ATLASES[u.type],a=u.stats?.evolved?base.evolved:base,walk=a.walk,step=a.walkStep,hurt=a.hurt,still=u.release90X===u.x;u.release90X=u.x;try{if(u.hurtTime>0){if(u.release90Mode!=='hurt')u.release90HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.release90HurtDuration||.8)));a.hurt=[hurt[Math.floor(p*hurt.length)]];u.release90Mode='hurt';}else{u.release90Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.release90Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}const r=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return r;}finally{a.walk=walk;a.walkStep=step;a.hurt=hurt;}};}
function release90Profile(a,name){const[x,y,w,h]=a.idle[0],k=110/h;return '<div class="generated-profile" role="img" aria-label="'+name+' 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:'+w*k+'px;height:'+h*k+'px;transform:translateX(-50%);background-image:url('+a.sheet+');background-size:'+a.sheetSize[0]*k+'px '+a.sheetSize[1]*k+'px;background-position:-'+x*k+'px -'+y*k+'px"></span></div>';}
{const before=profileMarkup;profileMarkup=function(id,ev){return ALLIES90[id]?release90Profile(ev?NEW_ATLASES[id].evolved:NEW_ATLASES[id],ALLIES90[id].ko):before.apply(this,arguments);};}
renderNewButtons();renderDeckButtons();renderTraining();
