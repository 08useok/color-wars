// 10.2 신규 적 5종: DB 562·575·585·586·589. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367. 악마 실드는 enemies-100.js 규칙을 쓴다.
const ENEMIES102={
 devilcyclone:{name:'데빌 사이클론',stats:{trait:'aku',hp:1666666,atk:6666,knockbacks:4,interval:6/30,speed:3*.5367,range:200*.034,area:true,reward:6666,windup:1/30,shield:{hp:1666666,regen:1}},text:'악마 보스. 떠 있는 적이 아니다. 체력과 똑같은 166만 실드를 두르고, 밀려날 때마다 전부 되살린다. 0.2초마다 범위 공격하지만 아주 느리다. 실드 브레이커로 실드를 깬 뒤 멈추거나 느리게 하고 화력을 몰아치자.'},
 catqueen:{name:'조종당하는 고양이 여왕',stats:{trait:'aku',hp:980000,atk:31500,knockbacks:10,interval:276/30,speed:6*.5367,range:520*.034,zoneMin:0,zoneMax:620*.034,backRange:630*.034,area:true,reward:2500,windup:103/30,slowChance:1,slowDuration:4,wave:{chance:1,level:6,reach:1467.5*.034,mult:.2,mini:true},shield:{hp:1200000,regen:1}},text:'악마 보스. 악마에 홀린 고양이 왕국의 여왕. 120만 실드를 두르고, 밀려날 때마다 전부 되살린다. 앞 620, 뒤 630까지 공격해 4초 동안 느리게 하고 6레벨 소파동을 멀리 보낸다. 공격 주기는 9초로 길다. 실드 브레이커와 파동 무효 아군을 꼭 챙기자.'},
 madew:{name:'마두군',stats:{trait:'aku',hp:788000,atk:8800,knockbacks:1,interval:93/30,speed:6*.5367,range:240*.034,area:true,reward:1000,windup:6/30,surge:{start:150*.034,end:750*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true}},text:'악마. 공격할 때마다 150~750 사이에 1레벨 열파를 만든다. 한 번도 밀려나지 않는다. 뒤쪽 딜러가 맞기 쉬우니 열파 무효 아군을 섞자.'},
 sisterdevil:{name:'미스터 데빌',stats:{trait:'aku',hp:300,atk:1250,knockbacks:1,interval:28/30,speed:40*.5367,range:100*.034,area:true,reward:75,windup:9/30,atkDownChance:.3,atkDownDuration:5,atkDownPct:.5,shield:{hp:15000,regen:.5}},text:'악마. 체력은 300뿐이지만 1만 5천 실드를 두르고 아주 빠르게 달려온다. 30% 확률로 5초 동안 공격력을 절반으로 낮춘다. 한 번에 크게 때려 실드부터 깨자.'},
 devilkatsuya:{name:'데빌 해마',stats:{trait:'aku',hp:53000,atk:30000,knockbacks:2,interval:171/30,speed:6*.5367,range:450*.034,zoneMin:650*.034,zoneMax:900*.034,area:true,reward:550,windup:32/30,freezeChance:.3,freezeDuration:2,hits:[{at:32/30,share:1/2},{at:52/30,share:1/3},{at:72/30,share:1/6}],shield:{hp:450000,regen:1}},text:'악마. 체력은 5만 3천이지만 45만 실드를 두르고, 밀려나면 전부 되살린다. 650~900의 먼 곳을 15,000·10,000·5,000으로 세 번 때리고 30% 확률로 2초 동안 멈춘다. 650보다 안쪽은 못 때리니 가까이 붙어서 싸우자.'}
};
for(const [id,s]of Object.entries(ENEMIES102)){
 const a=ENEMIES102_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
