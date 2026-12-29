// 풍운 냥코탑 1~20층 신규 적 20종: DB 065·068·087·089·101·103·104·110~113·130·131·136·140·141·158·200·201·215. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
const ENEMIES106={
 devilsanta:{name:'악마 산타왕',stats:{trait:'red',traits:['red','aku'],hp:45000,atk:3600,knockbacks:3,interval:133/30,speed:4*.5367,range:500*.034,area:true,reward:6000,windup:104/30,freezeChance:1,freezeDuration:4},text:'빨간 적이면서 악마. 사거리 500에서 맞은 아군을 반드시 4초 동안 멈춘다. 때리기까지 3초가 넘게 걸리니 그 사이에 파고들거나 정지 무효 아군을 보내자.'},
 luckysloth:{name:'오컬트 늘보보',stats:{hp:300000,atk:8000,knockbacks:3,interval:76/30,speed:2*.5367,range:350*.034,area:true,reward:2000,windup:27/30,blowChance:.2,blowDistance:14},text:'아주 느리게 기어 오지만 체력이 높고, 20% 확률로 아군을 날려버린다. 350보다 먼 곳에서 천천히 깎아 내자.'},
 samuraidoge:{name:'무사멍뭉이',stats:{trait:'red',traits:['red','black'],hp:135400,atk:2555,knockbacks:2,interval:9/30,speed:8*.5367,range:120*.034,area:true,reward:1600,windup:6/30,blowChance:1,blowDistance:14},text:'빨간 적이면서 검은 적. 0.3초마다 앞을 들이받아 아군을 반드시 날려버린다. 사거리가 아주 짧으니 멀리서 때리거나 밀치기 무효 아군으로 막자.'},
 gorygroom:{name:'고신랑',stats:{trait:'black',hp:170000,atk:2525,knockbacks:7,interval:16/30,speed:10*.5367,range:175*.034,area:true,reward:1789,windup:6/30,castleMult:4},text:'턱시도를 입은 검은 적. 쉬지 않고 주먹을 휘두르고, 성에는 4배 피해를 준다. 검은 적에게 강한 아군으로 성에 닿기 전에 막자.'},
 summerdoodle:{name:'여름 된장푸들',stats:{hp:80000,atk:3000,knockbacks:2,interval:96/30,speed:10*.5367,range:400*.034,area:true,reward:1000,windup:17/30},text:'양산을 든 푸들. 사거리 400에서 여럿을 한꺼번에 때린다. 공격 사이가 3초라서 빠른 아군으로 파고들면 쉽게 잡을 수 있다.'},
 enma:{name:'염마대왕',stats:{trait:'red',hp:112590,atk:6000,knockbacks:1,interval:245/30,speed:3*.5367,range:380*.034,area:true,reward:4590,windup:6/30},text:'코끼리를 탄 빨간 적. 한 방이 세지만 8초에 한 번만 때린다. 한 번 맞은 뒤에 빨간 적에게 강한 아군을 몰아 보내자.'},
 dashingface:{name:'달리는군',stats:{hp:50000,atk:600,knockbacks:3,interval:19/30,speed:25*.5367,range:170*.034,area:true,reward:4000,windup:12/30},text:'엄청난 속도로 달려와 전선을 밀어붙인다. 초반부터 방패를 넉넉히 세우자. 쓰러뜨리면 돈을 많이 준다.'},
 mightybear:{name:'배틀 쿠마쵸',stats:{hp:83000,atk:8300,knockbacks:3,interval:77/30,speed:2*.5367,range:350*.034,area:true,reward:2000,windup:18/30},text:'근육질 노인 곰. 아주 느리지만 사거리 350에서 큰 피해를 준다. 350보다 먼 곳에서 때리는 아군이 좋다.'},
 hermitpeng:{name:'펭 선인',stats:{hp:25000,atk:650,knockbacks:2,interval:36/30,speed:11*.5367,range:280*.034,area:true,reward:1000,windup:6/30},text:'수염을 기른 재키펭. 1.2초마다 기를 쏘아 앞의 아군을 한꺼번에 때린다. 체력이 낮아 금방 쓰러진다.'},
 masterdachs:{name:'마스터 독',stats:{hp:100000,atk:2700,knockbacks:3,interval:98/30,speed:16*.5367,range:180*.034,area:true,reward:1500,windup:19/30},text:'빠르게 다가와 긴 몸으로 내리친다. 공격 사이가 3초로 길어서 방패를 이어 보내면 막기 쉽다.'},
 piggeback:{name:'엘리자베스와 멍뭉이즈',stats:{trait:'red',hp:10000,atk:200,knockbacks:1,interval:31/30,speed:10*.5367,range:300*.034,area:true,reward:500,windup:21/30},text:'멍뭉이 셋이 떠받친 빨간 돼지. 높이 뛰어올라 사거리 300을 때린다. 밀려나지 않으니 한 번에 쓰러뜨리자.'},
 catdancer:{name:'고양이 댄서',stats:{hp:1500000,atk:21400,knockbacks:5,interval:100/30,speed:9*.5367,range:435*.034,area:true,reward:2220,windup:35/30},text:'20층의 주인. 사거리 435에서 방패를 한꺼번에 쓸어 버리며 밀고 온다. 방패를 네 종류쯤 이어 보내고 435보다 먼 곳에서 때리자.'},
 hypermr:{name:'Hyper Mr.',stats:{hp:478000,atk:4837,knockbacks:8,interval:16/30,speed:14*.5367,range:162*.034,area:true,reward:1100,windup:2/30},text:'권투 장갑을 쏘는 기계. 0.5초마다 때리지만 사거리가 짧고 자주 밀려난다.'},
 unicyclecat:{name:'고양이 외발자전거',stats:{hp:288000,atk:5800,knockbacks:6,interval:47/30,speed:10*.5367,range:370*.034,area:true,reward:1200,windup:16/30},text:'외발자전거로 뛰어올라 사거리 370을 때린다. 오래 끌면 고양이 댄서 뒤에서 나온다.'},
 riceballcat:{name:'고양이 주먹밥',stats:{hp:133300,atk:4440,knockbacks:2,interval:34/30,speed:18*.5367,range:220*.034,area:true,reward:500,windup:12/30,hits:[{at:12/30,share:1/3},{at:20/30,share:1/3},{at:28/30,share:1/3}]},text:'빠르게 다가와 밥알을 세 번 연달아 던진다. 튼튼한 방패로 막자.'},
 catamigo:{name:'고양이 아미고',stats:{hp:17500,atk:5700,knockbacks:3,interval:32/30,speed:8*.5367,range:250*.034,area:true,reward:200,windup:14/30,blowChance:.5,blowDistance:14},text:'마라카스를 흔드는 고양이. 체력은 낮지만 50% 확률로 아군을 날려버린다. 빠른 공격으로 먼저 치우자.'},
 marchkory:{name:'마치알라',stats:{hp:210000,atk:4800,knockbacks:4,interval:1,speed:7*.5367,range:320*.034,area:true,reward:900,windup:21/30},text:'커다란 방망이를 휘두르는 코알라. 1초마다 사거리 320을 때려 방패가 금방 녹는다. 320보다 먼 곳에서 때리자.'},
 owlcount:{name:'부엉큘라',stats:{trait:'floating',hp:166000,atk:6600,knockbacks:2,interval:116/30,speed:12*.5367,range:370*.034,area:true,reward:1600,windup:44/30,blowChance:.5,blowDistance:14,slowChance:.5,slowDuration:3},text:'망토를 두른 떠 있는 적. 사거리 370에서 절반 확률로 날려버리고, 절반 확률로 느리게 만든다. 떠 있는 적에게 강한 아군으로 잡자.'},
 batpigeon:{name:'박쥐구구',stats:{trait:'floating',hp:6300,atk:800,knockbacks:3,interval:44/30,speed:16*.5367,range:200*.034,area:true,reward:150,windup:5/30},text:'떼로 날아오는 떠 있는 적. 하나하나는 약하니 범위 공격으로 한꺼번에 치우자.'},
 santaraind:{name:'산타 사순록',stats:{trait:'red',hp:122500,atk:5963,knockbacks:10,interval:49/30,speed:20*.5367,range:300*.034,area:true,reward:1225,windup:20/30,blowChance:.3,blowDistance:14},text:'선물 자루를 끄는 빨간 순록. 빠르게 달려와 30% 확률로 날려버린다. 열 번이나 밀려나서 다른 적 뒤로 자주 숨는다.'}
};
for(const [id,s]of Object.entries(ENEMIES106)){
 const a=ENEMIES106_ATLASES[id],last=s.stats.hits?.at(-1).at??s.stats.windup;data.units[id]={...s.stats,attackDuration:Math.max(last,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
