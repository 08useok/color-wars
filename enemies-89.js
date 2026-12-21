// Original enemy DB 269/514/515/519. Range *.034, frames /30, enemy speed *.5367.
const ENEMIES89={
 hannya:{name:'반야아왕',stats:{trait:'red',hp:1000000,atk:36000,knockbacks:3,interval:151/30,speed:3*.5367,range:800*.034,area:true,reward:4500,windup:24/30,atkDownChance:1,atkDownDuration:5,atkDownPct:.75},text:'빨간 적. 사거리 800의 범위 공격으로 5초간 공격력을 25%로 낮춘다. 지옥문 수라의 길의 보스다. 빨간 적 대항과 공격력 다운 무효, 빠른 접근을 조합하자.'},
 miniundeadcyclone:{name:'미니 언데드 사이클론',stats:{trait:'zombie',hp:333333,atk:333,knockbacks:1,interval:5/30,speed:14*.5367,range:100*.034,area:true,reward:300,windup:1/30,burrow:{dist:1250/55,times:1},reviveCount:1,reviveDelay:4,reviveHp:1},text:'좀비. 빠른 범위 공격을 하고 한 번 잠복해 전선을 지나친다. 쓰러져도 4초 뒤 체력 전부로 한 번 부활한다. 좀비 킬러와 후방 방어를 준비하자.'},
 angeldober:{name:'천사 도베르',stats:{trait:'angel',hp:1800000,atk:23000,knockbacks:2,interval:42/30,speed:8*.5367,range:130*.034,zoneMin:0,zoneMax:200*.034,backRange:300*.034,area:true,reward:800,windup:1,surge:{chance:.33,start:150*.034,end:350*.034,dur:80/30,tick:80/90,mult:1,randomPoint:true}},text:'천사. 앞 200·뒤 300 전방위 공격을 하고 33% 확률로 3회 피해를 주는 열파를 만든다. 파동 무효는 열파를 막지 못하므로 천사 맷집과 열파 대책을 구분하자.'},
 metalkoala:{name:'메탈 코알락교',stats:{trait:'metal',hp:150,atk:15000,knockbacks:5,interval:2,speed:5*.5367,range:240*.034,area:true,reward:900,windup:.7,wave:{chance:1,reach:1067.5*.034,mult:1}},text:'메탈. 체력 150이며 4레벨 파동을 확정으로 만든다. 일반 타격은 1 피해로 줄어들어 크리티컬과 파동 무효·파동 스토퍼를 함께 준비하면 좋다.'}
};
for(const [id,s]of Object.entries(ENEMIES89)){
 const a=ENEMIES89_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
// Chance belongs to the surge alone; direct attacks always resolve normally.
{const before=launchSurge;launchSurge=function(u,d){if(d.surge?.chance!==undefined&&Math.random()>=d.surge.chance)return;return before.apply(this,arguments);};}
