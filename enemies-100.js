// 마계편 신규 적 9종: DB 554·555·557·559·560·561·572·573·574. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
// 새 규칙 두 가지: 악마 실드(stats.shield), 데스 열파(stats.deathSurge).
const ENEMIES100_SURGE=(chance,level,min,max)=>({chance,level,start:min*.034,end:max*.034});
const ENEMIES100={
 devilwan:{name:'데빌 멍뭉이',stats:{trait:'aku',hp:4500,atk:2200,knockbacks:3,interval:37/30,speed:25*.5367,range:110*.034,reward:200,windup:8/30,shield:{hp:4500,regen:.5}},text:'악마. 체력만큼의 실드를 두르고 빠르게 달려온다. 밀려날 때마다 실드가 절반 되살아난다. 한 번에 크게 때려 실드와 체력을 빨리 깎자.'},
 infernyoro:{name:'인페르 낼름이',stats:{trait:'aku',hp:8200,atk:2800,knockbacks:2,interval:37/30,speed:12*.5367,range:120*.034,area:true,reward:120,windup:10/30,deathSurge:ENEMIES100_SURGE(.5,1,350,750)},text:'악마. 쓰러질 때 50% 확률로 350~750 사이에 1레벨 데스 열파를 남긴다. 뒤쪽 아군이 맞기 쉬우니 열파 무효 아군을 섞자.'},
 guiltypeng:{name:'길티 펭',stats:{trait:'aku',hp:32250,atk:4200,knockbacks:3,interval:39/30,speed:10*.5367,range:280*.034,area:true,reward:420,windup:16/30,slowChance:.5,slowDuration:3,deathSurge:ENEMIES100_SURGE(1,3,450,950)},text:'악마. 머리에서 빔을 쏘아 50% 확률로 3초 동안 느리게 한다. 쓰러지면 반드시 450~950 사이에 3레벨 데스 열파를 남긴다. 먼 곳의 딜러가 위험하니 열파 무효 아군으로 마무리하자.'},
 akubehemoth:{name:'악마 베헤모스',stats:{trait:'aku',hp:380000,atk:13600,knockbacks:1,interval:185/30,speed:5*.5367,range:380*.034,zoneMin:0,zoneMax:410*.034,backRange:100*.034,area:true,reward:800,windup:6/30,shield:{hp:800000,regen:.5}},text:'악마. 체력의 두 배가 넘는 80만 실드를 두르고 느리게 걸어온다. 밀려나는 일이 없어 한 번 깬 실드는 되살아나지 않는다. 공격 주기가 6초로 길다. 실드 브레이커가 있으면 훨씬 빨리 잡는다.'},
 akkuma:{name:'악마 각하',stats:{trait:'aku',hp:75000,atk:15000,knockbacks:3,interval:69/30,speed:8*.5367,range:345*.034,area:true,reward:1200,windup:6/30,shield:{hp:250000,regen:.5},deathSurge:ENEMIES100_SURGE(1,1,450,1050)},text:'악마. 체력보다 큰 25만 실드를 두르고, 밀려날 때마다 12만 5천씩 되살린다. 쓰러지면 450~1,050 사이에 1레벨 데스 열파를 남긴다. 실드가 깨진 순간에 화력을 몰아치자.'},
 magaou:{name:'마아왕',stats:{trait:'aku',hp:452000,atk:10200,knockbacks:2,interval:161/30,speed:2*.5367,range:460*.034,area:true,reward:2300,windup:32/30,freezeChance:.3,freezeDuration:2,wave:{chance:1,level:4,reach:1067.5*.034,mult:.2,mini:true},shield:{hp:322000,regen:1}},text:'악마. 먼 거리에서 범위 공격과 4레벨 소파동을 쏘고 30% 확률로 2초 동안 멈춘다. 밀려나면 32만 2천 실드가 전부 되살아난다. 파동을 막는 아군을 앞에 세우자.'},
 mamon:{name:'신관 마몬',stats:{trait:'aku',hp:680000,atk:20999,knockbacks:3,interval:201/30,speed:5*.5367,range:360*.034,zoneMin:0,zoneMax:420*.034,backRange:300*.034,area:true,reward:3000,windup:105/30,shield:{hp:1200000,regen:.5}},text:'악마 보스. 120만 실드를 두르고, 밀려날 때마다 60만씩 되살린다. 주문을 3.5초 동안 외운 뒤 앞 420, 뒤 300까지 공격한다. 주문을 외우는 동안 밀쳐 내면 공격이 끊긴다.'},
 himamon:{name:'대신관 마몬',stats:{trait:'aku',hp:1620000,atk:32200,knockbacks:3,interval:201/30,speed:5*.5367,range:400*.034,zoneMin:0,zoneMax:500*.034,backRange:300*.034,area:true,reward:3000,windup:105/30,poisonChance:1,poisonPct:.15,shield:{hp:1800000,regen:1}},text:'악마 보스. 180만 실드를 두르고, 밀려나면 전부 되살린다. 앞 500, 뒤 300까지 닿는 공격에는 최대 체력의 15%를 깎는 독이 있다. 실드 브레이커와 악마에게 강한 아군을 함께 쓰자.'},
 jagando:{name:'파괴신 자간드',stats:{trait:'aku',hp:2000000,atk:36000,knockbacks:2,interval:151/30,speed:6*.5367,range:300*.034,zoneMin:0,zoneMax:450*.034,backRange:500*.034,area:true,reward:5000,windup:20/30,hits:[{at:20/30,share:1/6},{at:35/30,share:1/6},{at:108/30,share:4/6,abilities:{surge:{chance:.3,start:150*.034,end:750*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true,width:250*.034}}}],shield:{hp:1800000,regen:1}},text:'악마 보스. 봉인에서 풀려난 파괴신. 180만 실드를 두르고, 밀려나면 전부 되살린다. 앞 450, 뒤 500까지 6,000·6,000·24,000으로 세 번 때리고, 세 번째 타격은 30% 확률로 1레벨 열파를 일으킨다. 공격이 느리니 실드 브레이커로 실드를 깬 뒤 화력을 몰아치자.'}
};
for(const [id,s]of Object.entries(ENEMIES100)){
 const a=ENEMIES100_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
// 악마 실드: 남은 내구도가 모든 피해를 대신 받고 넘친 피해는 버린다. 켜져 있는 동안 상태이상·밀치기도 막는다.
// 내구도는 체력과 같은 배율로 커지고, 피해로 밀려나면(쓰러질 때 제외) regen만큼 되살아난다. 이미 걸린 상태이상은 그대로 둔다.
// 최종 피해량은 game.js의 damage 안에서만 알 수 있어 그 자리에서 absorbShield100을 부른다.
const shieldMax100=u=>u.shieldMax??=Math.round(u.stats.shield.hp*u.max/data.units[u.type].hp);
const shieldUp100=u=>!!u&&!u.ally&&u.hp>0&&!!u.stats?.shield&&(u.shieldHp??=shieldMax100(u))>0;
function shieldFx100(u,kind){
 if(!u.el)return;
 u.shieldFxEl?.remove();
 const el=u.shieldFxEl=document.createElement('span');el.className='aku-shield shield-'+kind;
 const a=NEW_ATLASES[u.type],f=a?.walk?.[0],size=f?Math.max(34,Math.min(120,Math.max(f[2],f[3])*a.scale)):50;
 el.style.width=el.style.height=size+'px';el.style.left=(f?a.left+(f[2]/2-(f[4]||0))*a.scale:21)+'px';u.el.append(el);u.shieldFxUntil=game.elapsed+(kind==='hit'?.25:.45);
}
function absorbShield100(u,amount){
 if(!shieldUp100(u))return false;
 u.shieldHp=Math.max(0,u.shieldHp-amount);shieldFx100(u,u.shieldHp>0?'hit':'crack');
 return true;
}
{const before=damage;damage=function(v,amount,from){
 const s=v&&!v.ally&&v.stats;
 if(!s||!(s.shield||s.deathSurge))return before.apply(this,arguments);
 const alive=v.hp>0,kb=v.kb;
 // 실드 브레이커(stats.shieldBreak): 확률로 실드를 바로 깨고 그 공격은 본체에 그대로 들어간다.
 if(alive&&!(v.kbTime>0)&&!game.ended&&from?.stats?.shieldBreak&&shieldUp100(v)&&Math.random()<from.stats.shieldBreak){v.shieldHp=0;shieldFx100(v,'pierce');}
 const result=before.apply(this,arguments);
 if(s.shield&&v.hp>0&&v.kb>kb)v.shieldHp=Math.max(v.shieldHp??0,Math.round(shieldMax100(v)*s.shield.regen));
 if(s.deathSurge&&alive&&v.hp<=0&&Math.random()<s.deathSurge.chance)(game.deathSurges??=[]).push({at:game.elapsed+DEATH_SURGE100_DELAY,type:v.type,x:v.x,stats:s});
 return result;
};}
// 데스 열파: 쓰러진 자리에서 혼이 떠오른 뒤 열파를 만든다. 쓰러지기 전에 걸린 공격력 다운 같은 상태이상은 이어받지 않는다.
const DEATH_SURGE100_DELAY=.7;
function castDeathSurge100(d){
 const s=d.stats,q=s.deathSurge,tick=2/3;
 launchSurge({type:d.type,ally:false,x:d.x,hp:1,max:1,stats:s},{...s,surge:{start:q.start,end:q.end,dur:q.level*tick,tick,mult:1,randomPoint:true,width:250*.034}});
}
{const before=update;update=function(dt){
 const result=before.apply(this,arguments);
 if(!game.running||game.paused||game.ended)return result;
 if(game.deathSurges?.length){const due=game.deathSurges.filter(d=>d.at<=game.elapsed);if(due.length){game.deathSurges=game.deathSurges.filter(d=>d.at>game.elapsed);due.forEach(castDeathSurge100);}}
 for(const u of game.units)if(u.shieldFxEl&&u.shieldFxUntil<=game.elapsed){u.shieldFxEl.remove();u.shieldFxEl=null;}
 return result;
};}
// 번개·느리게 대포는 damage를 거치지 않고 상태이상을 직접 건다. 실드가 켜진 적에게는 듣지 않게 되돌린다.
{const before=fireCannon;fireCannon=function(){
 const kept=(game.units||[]).filter(shieldUp100).map(u=>[u,u.freezeUntil,u.slowUntil]);
 const result=before.apply(this,arguments);
 for(const [u,freeze,slow]of kept){u.freezeUntil=freeze;u.slowUntil=slow;}
 return result;
};}
{const before=codexTraitBadges;codexTraitBadges=function(d){
 const b=before.apply(this,arguments);
 if(d.shield)b.push(`악마 실드 ${d.shield.hp.toLocaleString()}`+(d.knockbacks>1?` · 밀려날 때 ${Math.round(d.shield.regen*100)}% 재생`:''));
 {const s=d.hits?.find(h=>h.abilities?.surge?.chance)?.abilities.surge;if(s&&!d.surge)b.push(`마지막 타격에 ${Math.round(s.dur/s.tick)}레벨 열파(${freqWord(s.chance)})`);}
 if(d.deathSurge)b.push(`${d.deathSurge.level}레벨 데스 열파(${freqWord(d.deathSurge.chance)})`);
 if(d.shieldBreak)b.push(`실드 브레이커(${freqWord(d.shieldBreak)})`);
 return b;
};}
