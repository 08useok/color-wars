// 초생명체 강습 보스 6종: DB 501·512·517·527·595·596. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
const ENEMIES105={
 baronseal:{name:'거대 바・다레오파드',stats:{trait:'red',hp:15000,atk:300,knockbacks:4,interval:28/30,speed:8*.5367,range:320*.034,area:true,reward:2500,windup:6/30,freezeChance:.3,freezeDuration:3,atkDownChance:.3,atkDownDuration:3,atkDownPct:.5},text:'빨간 적 초생명체. 1초마다 앞을 쓸어 버리고, 30% 확률로 멈추게 하거나 공격력을 절반으로 낮춘다. 정지 무효나 빨간 적에게 강한 아군으로 버티고, 320보다 먼 곳에서 때리자.'},
 legrim:{name:'자이언트 블랙 빠옹',stats:{trait:'black',hp:20000,atk:2000,knockbacks:1,interval:185/30,speed:3*.5367,range:480*.034,area:true,reward:1300,windup:6/30,slowChance:1,slowDuration:200/30},text:'검은 적 초생명체. 사거리 480에서 맞은 아군을 모두 6.7초 느리게 만든다. 6초에 한 번만 때리니, 느리게 무효나 480보다 먼 곳에서 때리는 아군으로 공격 사이를 노리자.'},
 megamooth:{name:'슈퍼 나나나난나방',stats:{trait:'floating',hp:12000,atk:800,knockbacks:4,interval:88/30,speed:10*.5367,range:370*.034,zoneMin:0,zoneMax:470*.034,backRange:470*.034,area:true,reward:1500,windup:34/30,blowChance:1,blowDistance:14},text:'떠 있는 적 초생명체. 앞뒤 470까지 닿는 공격으로 맞은 아군을 반드시 날려버린다. 밀치기 무효 아군이나 470보다 먼 곳에서 때리는 아군이 좋다.'},
 superhyppoh:{name:'빅 하앜마양',stats:{trait:'alien',hp:1800,atk:50,knockbacks:20,interval:33/30,speed:12*.5367,range:222*.034,zoneMin:0,zoneMax:350*.034,backRange:300*.034,area:true,reward:1000,windup:8/30,slowChance:1,slowDuration:2},text:'에이리언 초생명체. 1.1초마다 앞 350, 뒤 300까지 때려 반드시 느리게 만든다. 20번에 나눠 밀려나니, 느리게 무효 아군으로 버티면서 멀리서 때리자.'},
 archexiel:{name:'대천사 엑스엘',stats:{trait:'angel',hp:945000,atk:4800,knockbacks:8,interval:31/30,speed:35*.5367,range:210*.034,zoneMin:0,zoneMax:260*.034,backRange:390*.034,area:true,reward:750,windup:13/30,atkDownChance:1,atkDownDuration:15,atkDownPct:.5,warpChance:1,warpDistance:1500*.034,warpDuration:2},text:'천사 초생명체. 아주 빠르게 달려들어 맞은 아군을 멀리 워프시키고 15초 동안 공격력을 절반으로 낮춘다. 워프 무효 아군으로 앞을 막고, 정지나 느리게로 발을 묶자.'},
 bigpengz:{name:'빅펜 Z',stats:{trait:'zombie',hp:840000,atk:1000,knockbacks:3,interval:179/30,speed:9*.5367,range:150*.034,zoneMin:0,zoneMax:500*.034,backRange:400*.034,area:true,reward:1500,windup:20/30,poisonChance:1,poisonPct:.5,reviveCount:Infinity,reviveDelay:1,reviveHp:.1},text:'좀비 초생명체. 한 번 때릴 때마다 최대 체력의 절반을 깎는 독을 걸고, 쓰러져도 1초 뒤 체력 10%로 끝없이 되살아난다. 좀비 킬러로 마무리하고 독 무효 아군으로 앞을 막자.'}
};
for(const [id,s]of Object.entries(ENEMIES105)){
 const a=ENEMIES105_ATLASES[id];data.units[id]={...s.stats,colossus:true,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;COLOSSUS_ENEMIES.push(id);
}
