// 신레전드 DB 31~36장 신규 적 5종: DB 540·543·549·551·553. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
const ENEMIES93={
 borejr:{name:'보이 보어',stats:{hp:55500,atk:23500,knockbacks:2,interval:27/30,speed:20*.5367,range:130*.034,area:true,reward:350,windup:8/30,wave:{chance:1,level:5,reach:1267.5*.034,mult:.2,mini:true}},text:'무속성. 몸집은 작지만 빠르게 달려와 범위 공격을 하고, 공격할 때마다 공격력 20%의 5레벨 소파동(1,267.5까지)을 낸다. 체력은 낮으니 빨리 쓰러뜨리자. 파동 무효·파동 스토퍼가 통한다.'},
 raynard:{name:'폭시',stats:{trait:'red',hp:98000,atk:9800,knockbacks:4,interval:229/30,speed:4*.5367,range:1700*.034,zoneMin:300*.034,zoneMax:1700*.034,area:true,reward:600,windup:3,surge:{start:150*.034,end:1900*.034,dur:2,tick:2/3,mult:1,randomPoint:true,width:250*.034}},text:'빨간 적. 300~1,700의 아주 넓은 원거리 범위 공격을 하고, 공격할 때마다 150~1,900 사이 무작위 위치에 3레벨 열파를 만든다. 체력은 낮다. 빠른 아군으로 사거리 안쪽까지 파고들자.'},
 mrmer:{name:'Mr.머',stats:{hp:1250000,atk:16000,knockbacks:1,interval:77/30,speed:4*.5367,range:260*.034,area:true,reward:1000,windup:.2,wave:{chance:1,level:3,reach:867.5*.034,mult:.2,mini:true}},text:'무속성. 공격할 때마다 공격력 20%의 3레벨 소파동(867.5까지)을 낸다. 히트백이 1번뿐이라 잘 밀리지 않는다. 파동 무효·파동 스토퍼로 뒤쪽 아군을 지키자.'},
 ragingory:{name:'분노의 블랙 고릴라저씨',stats:{trait:'black',hp:321234,atk:11234,knockbacks:8,interval:16/30,speed:30*.5367,range:180*.034,area:true,reward:555,windup:.2,immune:{freeze:true}},text:'검은 적. 빠르게 달려와 0.5초마다 범위 공격을 퍼붓고, 움직임을 멈춘다를 무효로 한다. 느리게·공격력 다운·밀치기는 통한다. (원작의 초수 속성은 이 게임에 없다.)'},
 elderdoron:{name:'고대 화염신 드론',stats:{trait:'ancient',hp:2222222,atk:22222,knockbacks:1,interval:132/30,speed:20*.5367,range:400*.034,zoneMin:0,zoneMax:600*.034,backRange:1000*.034,area:true,reward:2222,windup:76/30,singleAttack:true,atkDownChance:1,atkDownDuration:40,atkDownPct:.99,waveImmune:true,surgeImmune:true,knockbackImmune:true,immune:{freeze:true,slow:true,weaken:true},surge:{start:500*.034,end:1000*.034,dur:160/30,tick:20/30,mult:1,randomPoint:true,width:250*.034}},text:'고대종. 딱 한 번만 공격하고 사라진다. 앞 600·뒤 1,000 전방위 공격으로 공격력을 40초 동안 1%로 떨어뜨리고, 500~1,000 사이에 8레벨 열파를 남긴다. 파동·열파·밀치기·정지·느리게·공격력 다운 무효. 공격력 다운 무효 아군을 세우거나 값싼 아군으로 공격을 먼저 받아 내자.'}
};
for(const [id,s]of Object.entries(ENEMIES93)){
 const a=ENEMIES93_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
// 기존 무효 처리는 아군에게만 걸려 있어, 이 5종에만 적용하는 무효를 더한다.
{const before=damage;damage=function(v,...args){
 const s=v&&!v.ally&&ENEMIES93[v.type]?.stats;
 if(s&&((game.inWave&&s.waveImmune)||(game.inSurge&&s.surgeImmune)))return;
 const result=before.call(this,v,...args);
 if(s?.immune){if(s.immune.freeze)v.freezeUntil=0;if(s.immune.slow)v.slowUntil=0;if(s.immune.weaken){v.atkDownUntil=0;v.atkDownMult=1;}}
 return result;
};}
// 1회 공격: 공격이 나간 뒤 남은 모션을 마치면 사라진다. 스스로 사라진 적은 돈을 주지 않는다.
{const before=fire;fire=function(u,...args){
 const result=before.call(this,u,...args),s=!u.ally&&ENEMIES93[u.type]?.stats;
 if(s?.singleAttack&&u.vanishAt===undefined)u.vanishAt=game.elapsed+data.units[u.type].attackDuration-s.windup;
 return result;
};}
{const before=update;update=function(dt){
 const result=before.apply(this,arguments);
 for(const u of [...game.units])if(u.vanishAt<=game.elapsed&&!game.ended){game.units.splice(game.units.indexOf(u),1);u.el.remove();}
 return result;
};}
// talents-810.js의 소파동 배지는 1레벨로 고정돼 있어, 레벨을 적어 둔 소파동은 그 값으로 바꾼다.
{const before=codexTraitBadges;codexTraitBadges=function(s){const b=before(s);return s.wave?.mini&&s.wave.level>1?b.map(x=>x.replace(/^1레벨 소파동/,s.wave.level+'레벨 소파동')):b;};}
