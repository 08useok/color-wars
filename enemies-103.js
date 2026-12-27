// 10.3 신규 적 3종: DB 588·590·594. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367. 악마 실드는 enemies-100.js 규칙을 쓴다.
const ENEMIES103={
 midnightdeer:{name:'미드나이트 순록',stats:{trait:'aku',hp:300000,atk:23000,knockbacks:20,interval:41/30,speed:25*.5367,range:300*.034,area:true,reward:800,windup:20/30,shield:{hp:80000,regen:.5}},text:'악마. 8만 실드를 두르고, 밀려날 때마다 절반을 되살린다. 20번이나 밀려나며 빠르게 다시 달려와 1.4초마다 범위 공격한다. 실드 브레이커를 챙기고, 멈추거나 느리게 해서 앞줄을 지키자.'},
 deathkory:{name:'데스 코알락교',stats:{trait:'aku',hp:1270000,atk:23500,knockbacks:4,interval:100/30,speed:5*.5367,range:190*.034,area:true,reward:900,windup:21/30,wave:{chance:1,reach:1467.5*.034,mult:1},shield:{hp:600000,regen:1}},text:'악마 보스. 60만 실드를 두르고, 밀려나면 전부 되살린다. 공격할 때마다 6레벨 파동을 멀리 보내 뒤쪽 아군까지 때린다. 파동을 막는 아군과 실드 브레이커가 있으면 훨씬 쉽다. 사거리는 짧고 아주 느리다.'},
 redenerg:{name:'레드 에나 G',stats:{trait:'red',hp:340000,atk:6790,knockbacks:3,interval:89/30,speed:10*.5367,range:370*.034,area:true,reward:1313,windup:1,blowChance:1,blowDistance:14,surge:{start:150*.034,end:350*.034,dur:4/3,tick:2/3,mult:1,randomPoint:true}},text:'빨간 적. 하이 에너지의 빨간 아종. 공격하면 반드시 아군을 날려버리고, 150~350 사이에 2레벨 열파를 만든다. 밀치기 무효나 열파 무효 아군으로 버티거나, 사거리가 더 긴 딜러로 공격하자.'}
};
for(const [id,s]of Object.entries(ENEMIES103)){
 const a=ENEMIES103_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
