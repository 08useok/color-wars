// Targets below are Lv.30, second form, full treasures; raw prices are unchanged between forms.
const ALLIES89={
 expressblue:{name:'특급 블루',evolved:'초특급 기관사 블루',grade:'sr',color:'#247de8',hp:45000,atk:70000,interval:12,speed:25,range:160,cost:900,wait:20,kb:2,
  extra:{attackClass:'개체',killGold:1,immune:{weaken:true},windup:.3,attackDuration:1.2},role:'고속 개체 돌격 · 처치 시 돈 2배 · 공격력 다운 무효',
  profile:'여성. 특급열차 기관사인 블루의 독립 아종. 작은 기관차로 빠르게 접근해 한 번의 강한 타격을 넣는다. 직접 처치하면 돈을 더 받지만 다음 공격까지 오래 기다려야 한다.',evo:'기관사 제복과 열차형 충각으로 전선을 돌파한다.'},
 henna:{name:'헤나',evolved:'문양 장인 헤나',grade:'uber',color:'#8b3a2f',hp:150000,atk:42000,interval:3.5,speed:6,range:440,cost:3750,wait:60,kb:3,
  extra:{area:true,attackClass:'범위',massiveVs:['red','black'],immune:{weaken:true},windup:.6,attackDuration:1.4},role:'빨간 적·검은 적 초데미지 · 공격력 다운 무효',
  profile:'130번, 남성. 인스톨 연합의 문양 염색 장인. 무거운 문양 롤러로 빨간 적과 검은 적 무리를 범위 초데미지로 공격한다. 공격력 다운에 화력이 줄지 않지만 긴 사거리의 적은 고방의 지원이 필요하다.',evo:'염색 작업복과 황동 문양 롤러를 갖춘 헤나.'}
};
for(const [id,s]of Object.entries(ALLIES89)){
 for(const list of [ALLIES,NEW_ALLY_TYPES,GENERIC_CD_TYPES,s.grade==='uber'?EX_TYPES:SR_TYPES])if(!list.includes(id))list.push(id);
 if(s.grade==='uber'&&!EX_GRADE.includes(id))EX_GRADE.push(id);
 const target={hp:s.hp/4.025,atk:s.atk/4.025};
 data.units[id]={hp:Math.round(target.hp/28),atk:Math.round(target.atk/9),interval:s.interval,speed:s.speed,range:s.range*.034,cost:s.cost,cooldown:s.wait+3,knockbacks:s.kb,flatCost:true,noRangeGrow:true,...s.extra};
 LV20_TARGET[id]=target;UNIT_NAMES[id]=EX_NAME[id]=s.name;COLORS[id]=s.color;ROLES[id]=s.role;
 PROFILE_TEXT[id]=s.profile;PROFILE_TEXT_EVOLVED[id]=s.evo+' '+s.profile;EVOLUTION_TEXT[id]='체력·공격력 15% 증가 · 가격·사거리 유지';
 const art=CONTENT89_ATLASES;NEW_ATLASES[id]={...art[id+'_1'],evolved:{...art[id+'_2']}};EVO_BODY_H[id]=100;
 const lv=SUBSPECIES_SAVED_TRAINING?.levels?.[id];training.levels[id]=Number.isInteger(lv)?Math.max(1,Math.min(LEVEL_HARD_MAX,lv)):1;if(SUBSPECIES_SAVED_TRAINING?.forms?.[id]===1)training.forms[id]=1;
 const b=document.createElement('button');b.id=id+'Btn';b.className='unit-btn';b.innerHTML='<i style="background:'+s.color+'"></i><strong>'+s.name+'</strong><small></small><em></em>';b.onclick=()=>addUnit(id);$('.controls').append(b);
}
{const before=gradeOf;gradeOf=function(id){return ALLIES89[id]?.grade||before(id);};}
{const before=unitStats;unitStats=function(id,...args){const s=before(id,...args),d=ALLIES89[id];if(d){s.range=d.range*.034;s.cost=d.cost;}return s;};}
{const before=unitDisplayName;unitDisplayName=function(id,tr=false,ev=false){return ALLIES89[id]?(ev?ALLIES89[id].evolved:ALLIES89[id].name):before(id,tr,ev);};}
{const before=animateAtlas;animateAtlas=function(u){
 if(!ALLIES89[u.type])return before(u);const base=NEW_ATLASES[u.type],a=u.stats?.evolved?base.evolved:base,walk=a.walk,step=a.walkStep,hurt=a.hurt,still=u.allies89X===u.x;u.allies89X=u.x;
 try{
  if(u.hurtTime>0){if(u.allies89Mode!=='hurt')u.allies89HurtDuration=u.hurtTime;const p=Math.max(0,Math.min(.999,1-u.hurtTime/(u.allies89HurtDuration||.8)));a.hurt=[hurt[Math.min(hurt.length-1,Math.floor(p*hurt.length))]];u.allies89Mode='hurt';}
  else{u.allies89Mode=u.attackTime>0?'attack':still?'idle':'walk';if(u.allies89Mode==='idle'){a.walk=a.idle;a.walkStep=a.idleStep;}}
  const result=before(u);u.el.querySelector('.dog-sprite').style.backgroundImage='url('+a.sheet+')';return result;
 }finally{a.walk=walk;a.walkStep=step;a.hurt=hurt;}
};}
// Register the advent drop in the existing dedicated reward path, never the SR gacha pool.
CYCLONE_ALLIES.expressblue={name:ALLIES89.expressblue.name,evolved:ALLIES89.expressblue.evolved,grade:'sr'};
ACQUIRE_TEXT.expressblue='지옥문 / 수라의 길 클리어 시 30% 획득';
if(!GACHA_UBER.some(x=>x.id==='henna'))GACHA_UBER.push({id:'henna',name:'헤나'});
if(typeof UBER_SERIES!=='undefined')UBER_SERIES.henna='인스톨 연합';
if(typeof SERIES_MEMBERS!=='undefined')for(const series of ['인스톨 연합','울트라 고양이 축제','하이퍼 고양이 축제']){
 const list=SERIES_MEMBERS[series]||(SERIES_MEMBERS[series]=[]);if(!list.some(x=>x.id==='henna'))list.push({id:'henna',name:'헤나'});
 if(typeof SERIES_LIST!=='undefined'&&!SERIES_LIST.includes(series))SERIES_LIST.push(series);
}
ACQUIRE_TEXT.henna='인스톨 연합 전용 뽑기 · 울트라·하이퍼 고양이 축제';
// Recover late-registered duplicate/catseye levels without touching old characters.
if(typeof progression!=='undefined')try{const save=JSON.parse(localStorage.getItem(PROGRESSION_KEY)||'{}');for(const id of Object.keys(ALLIES89))for(const key of ['plus','used'])if(Number.isInteger(save[key]?.[id]))progression[key][id]=Math.max(0,Math.min(10,save[key][id]));}catch{}
{const before=profileMarkup;profileMarkup=function(id,evolved){if(!ALLIES89[id])return before.apply(this,arguments);const base=NEW_ATLASES[id],a=evolved?base.evolved:base,[x,y,w,h]=a.idle[0],scale=110/h;return `<div class="generated-profile" role="img" aria-label="${evolved?ALLIES89[id].evolved:ALLIES89[id].name} 프로필" style="position:relative;overflow:hidden"><span style="position:absolute;display:block;left:50%;bottom:0;width:${w*scale}px;height:${h*scale}px;transform:translateX(-50%);background-image:url(${a.sheet});background-size:${a.sheetSize[0]*scale}px ${a.sheetSize[1]*scale}px;background-position:-${x*scale}px -${y*scale}px"></span></div>`;};}
if(typeof codexReviewAssessment==='function'){const before=codexReviewAssessment;codexReviewAssessment=function(id,s){if(!ALLIES89[id])return before(id,s);return id==='henna'?{strength:'빨간 적·검은 적에게 범위 초데미지를 주는 후방 딜러다. 공격력 다운 무효로 반야아왕 같은 약화 적을 상대로 화력을 유지한다.',weakness:'다른 속성에는 초데미지가 없고 정지·밀치기·파동·열파를 막지 못한다. 긴 사거리의 보스에게 접근하는 동안 고방의 보호가 필요하다.',use:'인스톨 연합과 울트라·하이퍼 고양이 축제에서 획득한다. 빨간 적·검은 적이 섞인 전선의 주력 범위 딜러로 편성한다.'}:{strength:'빠르게 합류해 한 적에게 강한 타격을 넣는 돌격 딜러다. 직접 적을 마무리하면 처치 돈 보너스로 다음 아군 생산을 돕는다.',weakness:'체력과 사거리가 낮고 개체 공격이다. 다음 공격까지 12초라 잡몹에 첫 타격이 소모되거나 적 앞에 멈추면 쉽게 쓰러질 수 있다.',use:'지옥문 수라의 길에서 30% 확률로 획득한다. 보스의 공격 직후 빈틈이나 큰 적을 마무리할 순간을 골라 출격한다.'};};}
renderTraining();renderNewButtons();renderDeckButtons();
