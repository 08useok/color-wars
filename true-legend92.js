// 9.2 original stages, in the project's zero-based Uncanny Legends numbering.
{
 const timed=(type,mag,t,count=1,repeat=0)=>({
  type,mag,at:{t},count,...(count>1?{delay:[repeat,repeat]}:{})
 });
 const clash=(type,mag,hp=94)=>({type,mag,at:{hp},count:1,boss:true});
 const timedBoss=(type,mag,t)=>({...timed(type,mag,t),boss:true});
 const curseProjector=(mag,t)=>timed('cursecastle',mag,t);
 const chapters=[
  {
   name:'저주받은 심야극장',sky:'#544e70',land:'#6f5964',stars:[10,10],
   maps:[
    ['스파이럴 링',850000,7600,[curseProjector(900,0),timed('shyboy',650,4,4,11),timed('stpigge',405,13,3,15),clash('nyandam',345,88),timed('bore',195,27)]],
    ['13일의 월급날',960000,8000,[curseProjector(1050,0),timed('darkdog',815,4,5,7),timed('shadowboxer',410,13,4,9),timed('gorydark',480,23,3,10),clash('bunbunblack',135,87)]],
    ['고양이 전기톱 연쇄침략사건',1020000,8400,[curseProjector(1000,2),timed('pigeon',460,6,5,10),timed('scissorman',455,16,3,14),timed('face',185,25),timedBoss('nimoy',225,33)]],
    ['극성',1150000,8800,[curseProjector(1150,0),timed('gabriel',530,4,5,8),timed('gonzales',345,12,4,13),timed('calamaria',145,24),clash('sleipnir',215,86)]],
    ['냉정 스크림',1200000,9200,[curseProjector(1200,2),timed('zomboe',485,4,3,14),timed('zory',525,9,4,12),timed('zbrollow',430,17,5,15),timedBoss('zbore',240,30)]],
    ['세븐 센스',1400000,10000,[curseProjector(1250,0),timed('kangaroo',5100,6,4,9),timed('kory',325,16,2,17),timed('ostrich',100,30),timedBoss('sloth',255,36)]]
   ]
  },
  {
   name:'잠수 공업도시',sky:'#708d9b',land:'#6b8088',stars:[10,10],
   maps:[
    ['다양성과 알카리성',950000,8000,[timed('metalhippo',640,4,6,8),timed('gabriel',390,8,4,10),timed('gonzales',265,15,3,13),timed('supermetalhippo',155,23,2,19),clash('angeldober',110,88)]],
    ['아이언 샌드 해변 공원',1000000,8500,[timed('metalhippo',580,4,5,8),timed('gorydark',410,12,3,11),timed('gonzales',280,21,3,12),clash('metalseal',170,87)]],
    ['기름 무지개',1050000,8800,[timed('zackiepeng',355,5,3,15),timed('metalhippo',580,11,5,9),timed('zbrollow',415,19,3,10),timed('supermetalhippo',142,25,2,18),clash('zbore',212,87)]],
    ['연애 콤비나트',1150000,9200,[timed('metalhippo',645,3,7,7),timed('leboin',625,13,2,18),timed('kangaroo',4300,22,3,9),clash('metalkoala',120,86)]],
    ['야경 잔업 문제',1220000,9600,[timed('waninator',310,4,8,6),timed('metalhippo',470,14,3,9),clash('kurosawah',170,87),{type:'cyberface',mag:345,at:{hp:87},firstDelay:2,count:2,delay:[16,16]}]],
    ['브라운관의 인플루언서',1450000,10300,[timed('metalhippo',515,6,5,10),timed('waninator',235,15,3,14),timed('redsnache',530,22,3,9),clash('professor',155,89)]]
   ]
  },
  {
   name:'열대 수상 장터',sky:'#719782',land:'#a18961',stars:[10,10],
   maps:[
    ['앙코르 S.W.A.T',1080000,8600,[timed('surgecastle',1080,0),timed('zomboe',560,7,2,17),timed('daddy',120,17),timedBoss('bigsal',160,28)]],
    ['열대 초코 바나나 공원',1160000,9000,[timed('nimoy',152,6),timed('ursamajor',395,14),clash('face',250,85),{type:'nimoy',mag:172,at:{hp:85},firstDelay:12,count:1}]],
    ['풋팟퐁커리 VS 팟타이',1250000,9500,[timed('inglis',540,5,5,8),timed('stpigge',510,13,3,12),timed('bore',215,26),clash('camelle',252,86)]],
    ['포이즌 치킨라이스',1320000,9800,[timed('ancientdog',460,8,2,16),timed('gobble',125,16,2,19),timed('zackiepeng',400,25,2,16),timedBoss('fenrirurs',130,34)]],
    ['불타는 카오만까이',1400000,10400,[timed('leboin',480,6,2,15),timed('ancientdog',530,16,3,13),timed('fenrirurs',105,38),clash('henry',175,83)]],
    ['미식가 머메이드',1600000,11500,[timed('kory',375,7,2,22),timed('darkdog',690,19,5,12),timed('calamaria',210,34),timedBoss('nimoy',245,40)]]
   ]
  }
 ];
 const firstKey=LEGEND_STAGES.length;
 const firstStage=STAGES.length;
 for(const chapter of chapters){
  const sub=LEGEND_SUBS.length;
  LEGEND_SUBS.push({name:chapter.name,start:LEGEND_STAGES.length,len:chapter.maps.length});
  LEGEND_SUB_CROWN[sub]=[1,1.3,1.7,1];
  LEGEND_STAR_RANGES[sub]=chapter.stars;
  for(const [name,hp,xp,rules] of chapter.maps){
   for(const rule of rules)if(!data.units[rule.type])throw Error('Missing enemy for '+name+': '+rule.type);
   const k=LEGEND_STAGES.length,index=STAGES.length;
   const stage={
    name,hp,xp,max:14,flag:'🗺️',sky:chapter.sky,land:chapter.land,
    desc:[...new Set(rules.map(rule=>UNIT_NAMES[rule.type]))].join(' · ')
   };
   LEGEND_STAGES.push(stage);
   STAGES.push({...stage,chapter:4,legend:{k},gap:4,wave:0,maxEnemies:stage.max,originalSchedule:true});
   STAGE_SPAWNS[index]=rules;
  }
 }
 const endKey=LEGEND_STAGES.length;
 const indexBefore=legendIdx,crownBefore=legendCrownMult;
 legendIdx=function(k){return k>=firstKey&&k<endKey?firstStage+k-firstKey:indexBefore(k);};
 const firstSub=LEGEND_SUBS.length-chapters.length;
 legendCrownMult=function(c,sub){return sub>=firstSub&&sub<LEGEND_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:crownBefore(c,sub);};
 try{
  const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
  for(const crown of [1,2,3,4]){
   if(!Array.isArray(saved[crown]))continue;
   for(const k of saved[crown])if(Number.isInteger(k)&&k>=firstKey&&k<endKey&&!legendProgress[crown].includes(k)){
    legendProgress[crown].push(k);
   }
  }
 }catch{}
}
