// 10.5 신레전드 42·43장 신규 적 3종: DB 601·610·611. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367. 이름은 한국판.
const ENEMIES108_HIT=(at,share,min,max,extra)=>({at:at/30,share,abilities:{zoneMin:min*.034,zoneMax:max*.034,...extra}});
const ENEMIES108={
 naala:{name:'초 고대수 나라',stats:{trait:'ancient',behemoth:true,hp:3000000,atk:60000,knockbacks:3,interval:136/30,speed:16*.5367,range:400*.034,zoneMin:1*.034,zoneMax:600*.034,area:true,reward:3000,windup:40/30,freezeChance:1,freezeDuration:3,curseChance:1,curseDuration:10,surgeImmune:true,hits:[ENEMIES108_HIT(40,.5,1,201),ENEMIES108_HIT(60,.25,200,400),ENEMIES108_HIT(80,.25,400,600)]},text:'고대종 초수. 벼락을 세 번 내리쳐 1~201, 200~400, 400~600 범위를 차례로 때린다. 맞으면 반드시 3초 정지하고 10초 저주에 걸린다. 열파는 통하지 않는다. 저주 무효나 정지 무효 아군으로 막고, 사거리가 600보다 긴 아군으로 공격하자.'},
 lildoge:{name:'꼬맹이 멍뭉이',stats:{hp:2000,atk:100,knockbacks:3,interval:47/30,speed:20*.5367,range:100*.034,reward:30,windup:8/30,dodge:{chance:.2,duration:1}},text:'무속성. 멍뭉이의 손자. 약하지만 공격을 받으면 20% 확률로 1초 동안 모든 공격을 무효로 한다. 떼로 몰려와 앞을 막으니 여러 번 때리는 범위 공격으로 치우자. 저주를 걸면 공격 무효를 쓰지 못한다.'},
 golemsunfish:{name:'고대 병기 개복치',stats:{traits:['floating','ancient'],hp:1800000,atk:31850,knockbacks:3,interval:278/30,speed:3*.5367,range:650*.034,zoneMin:150*.034,zoneMax:1450*.034,area:true,reward:3333,windup:59/30,freezeChance:1,freezeDuration:2,curseChance:1,curseDuration:8,hits:[ENEMIES108_HIT(59,19600/31850,150,650),ENEMIES108_HIT(64,9800/31850,650,1050,{freezeChance:0,curseChance:0}),ENEMIES108_HIT(69,2450/31850,1050,1450,{freezeChance:0,curseChance:0})]},text:'떠있는 적·고대종. 광선이 150~650, 650~1050, 1050~1450 범위를 차례로 훑어 아주 먼 곳까지 닿는다. 가장 아픈 첫 타에 맞으면 2초 정지하고 8초 저주에 걸린다. 공격이 9.3초에 한 번이고 바로 앞 150 안쪽은 때리지 못하니 붙어서 싸우자.'}
};
for(const [id,s]of Object.entries(ENEMIES108)){
 const a=ENEMIES108_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,s.stats.hits?.at(-1).at||0,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
// 적의 공격 무효: 아군의 공격에 맞을 때 확률로 발동하고, 그동안 아군의 피해와 상태이상을 받지 않는다. 저주에 걸리면 봉인된다(원작).
{const before=damage;damage=function(v,amount,from){
 const s=v&&!v.ally&&ENEMIES108[v.type]&&v.stats;
 if(s&&s.surgeImmune&&game.inSurge)return;
 if(s&&s.dodge&&v.hp>0&&from?.ally&&!(v.cursedUntil>game.elapsed)){
  if(v.dodgeUntil>game.elapsed)return;
  if(Math.random()<s.dodge.chance){v.dodgeUntil=game.elapsed+s.dodge.duration;return;}
 }
 return before.apply(this,arguments);
};}
{const before=update;update=function(dt){
 const result=before.apply(this,arguments);
 for(const u of game.units)if(!u.ally&&u.dodgeUntil!==undefined&&ENEMIES108[u.type]&&u.el)u.el.classList.toggle('dodging',u.dodgeUntil>game.elapsed);
 return result;
};}
