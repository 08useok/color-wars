// 초수 토벌 신규 적 7종: DB 556·558·605~609. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
// 초수·초생명체는 원작처럼 기존 속성 위에 덧붙는 꼬리표라 traits가 아닌 behemoth 표시로 둔다(무속성 초수는 계속 무속성 특효가 통한다).
TRAIT_NAMES.aku='악마';
// 이름만 찾히게 한다. 열거되면 카드의 '모든 속성' 판정이 달라진다.
Object.defineProperty(TRAIT_TARGET,'aku',{value:'악마'});
const ENEMIES95_HIT=(at,share,min,max)=>({at,share,abilities:{zoneMin:min*.034,zoneMax:max*.034}});
const ENEMIES95={
 cerberose:{name:'케르베로즈',stats:{trait:'aku',hp:2500,atk:2500,knockbacks:1,interval:52/30,speed:10*.5367,range:120*.034,reward:66,windup:13/30,freezeChance:.3,freezeDuration:4},text:'악마. 한 명만 공격하지만 30% 확률로 움직임을 4초 동안 멈춘다. 앞을 잘 막는 작은 적이다. 정지 무효 아군이나 범위 공격으로 빨리 치우자.'},
 hellgorilla:{name:'고릴아쿠마',stats:{trait:'aku',hp:85000,atk:6868,knockbacks:4,interval:16/30,speed:18*.5367,range:160*.034,area:true,reward:500,windup:6/30,savageChance:.1,savageMult:3},text:'악마. 0.5초마다 범위 공격을 하고, 10% 확률로 피해가 3배인 혼신의 일격을 날린다. 공격이 빨라 혼신이 자주 나온다. 먼 거리에서 느리게 하거나 밀쳐 내자.'},
 wilddoge:{name:'야생의 멍뭉이',stats:{behemoth:true,hp:55000,atk:16500,knockbacks:3,interval:47/30,speed:25*.5367,range:150*.034,area:true,reward:300,windup:8/30,survive:.3,surviveOnce:true,surgeImmune:true},text:'무속성 초수. 빠르게 달려와 강한 범위 공격을 하고, 쓰러질 때 30% 확률로 한 번 살아남는다. 열파는 통하지 않는다. 무속성 특효와 정지·느리게가 잘 통한다.'},
 duckjaw:{name:'초조수 오리쿡',stats:{trait:'red',behemoth:true,hp:1200000,atk:19500,knockbacks:5,interval:66/30,speed:15*.5367,range:250*.034,area:true,reward:1500,windup:10/30,savageChance:.05,savageMult:3,surgeImmune:true,immune:{freeze:true,slow:true},hits:[ENEMIES95_HIT(10/30,1/3,0,251),ENEMIES95_HIT(21/30,1/3,0,301),ENEMIES95_HIT(32/30,1/3,0,351)]},text:'빨간 적 초수. 부리로 세 번 연달아 찍고, 찍을 때마다 범위가 251·301·351로 넓어진다. 한 번마다 5% 확률로 혼신의 일격(3배)이 나온다. 열파·정지·느리게는 통하지 않으니 공격력 다운이나 밀치기로 버티고 351보다 먼 곳에서 때리자.'},
 owlhazuku:{name:'초룡수 부엉소쩍',stats:{trait:'floating',behemoth:true,hp:1850000,atk:36600,knockbacks:3,interval:159/30,speed:8*.5367,range:480*.034,zoneMin:330*.034,zoneMax:1060*.034,area:true,reward:2500,windup:50/30,surgeImmune:true,surge:{chance:.2,start:400*.034,end:1200*.034,dur:2/3,tick:2/3,mult:1,randomPoint:true,width:250*.034}},text:'떠있는 적 초수. 330~1,060의 먼 범위를 공격하고 20% 확률로 400~1,200 사이에 1레벨 열파를 만든다. 열파는 통하지 않는다. 안쪽 330까지는 공격하지 못하니 근접 아군으로 파고들자.'},
 scissorrex:{name:'초갑수 시저렉스',stats:{trait:'alien',behemoth:true,hp:1400000,atk:37000,knockbacks:2,interval:207/30,speed:6*.5367,range:400*.034,area:true,reward:1600,windup:17/30,slowChance:1,slowDuration:3,waveImmune:true,hits:[ENEMIES95_HIT(17/30,16/37,0,401),ENEMIES95_HIT(42/30,21/37,0,601)]},text:'에이리언 초수. 집게로 두 번 공격하고 두 번째는 601까지 닿는다. 맞으면 3초 동안 느려진다. 파동은 통하지 않는다. 공격 주기가 길고 정지가 통하니 공격 사이에 몰아치자.'},
 giantbunny:{name:'파워 엘리트래빗',stats:{trait:'red',hp:65000,atk:9000,knockbacks:3,interval:43/30,speed:22*.5367,range:150*.034,area:true,reward:200,windup:12/30,blowChance:.3,blowDistance:14,hits:[ENEMIES95_HIT(12/30,.5,0,151),ENEMIES95_HIT(14/30,.5,100,250)]},text:'빨간 적. 두 번 연달아 공격하고 두 번째는 100~250에 닿는다. 한 번마다 30% 확률로 아군을 날려버린다. 밀치기 무효 아군을 앞에 세우자.'}
};
for(const [id,s]of Object.entries(ENEMIES95)){
 const a=ENEMIES95_ATLASES[id];data.units[id]={...s.stats,attackDuration:Math.max(s.stats.windup,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;
}
// 먼저 들어온 초수.
data.units.ragingory.behemoth=true;
ENEMY_TEXT.ragingory='검은 적 초수. 빠르게 달려와 0.5초마다 범위 공격을 퍼붓고, 움직임을 멈춘다를 무효로 한다. 느리게·공격력 다운·밀치기는 통한다.';
// '모든 속성' 대상(빨강~고대종을 모두 적어 둔 능력)은 카드 글대로 악마에게도 통한다.
const ALL_TRAITS95=['red','black','floating','angel','alien','zombie','ancient'];
function withAku95(list){return Array.isArray(list)&&!list.includes('aku')&&ALL_TRAITS95.every(t=>list.includes(t))?[...list,'aku']:list;}
{const before=traitMult;traitMult=function(own,other){
 if(own&&other&&traitsOf(other).includes('aku')){const o={...own};for(const k in TRAIT_MULT)if(o[k])o[k]=withAku95(o[k]);return before.call(this,o,other);}
 return before.apply(this,arguments);
};}
{const before=statusLands;statusLands=function(from,v){
 const list=from?.stats?.statusVs;
 if(list&&traitsOf(data.units[v.type]).includes('aku')&&withAku95(list).includes('aku'))return true;
 return before.apply(this,arguments);
};}
// 초수 특효(stats.behemothSlayer): 초수에게 2.5배, 초수에게 받는 피해 0.6배, 초수 공격을 5% 확률로 1초 동안 무효. 속성 특효와 곱해지고 저주로 봉인되지 않는다.
const BEHEMOTH_SLAYER={deal:2.5,take:.6,dodge:.05,time:1};
const isBehemoth=u=>!!u&&!u.ally&&!!data.units[u.type]?.behemoth;
{const before=damage;damage=function(v,amount,from){
 const s=v&&!v.ally&&ENEMIES95[v.type]?.stats;
 if(s&&((game.inWave&&s.waveImmune)||(game.inSurge&&s.surgeImmune)))return;
 if(from?.ally&&from.stats?.behemothSlayer&&isBehemoth(v))amount*=BEHEMOTH_SLAYER.deal;
 if(v?.ally&&v.hp>0&&v.stats?.behemothSlayer&&isBehemoth(from)){
  if(v.behemothDodgeUntil>game.elapsed)return;
  if(Math.random()<BEHEMOTH_SLAYER.dodge){v.behemothDodgeUntil=game.elapsed+BEHEMOTH_SLAYER.time;return;}
  amount*=BEHEMOTH_SLAYER.take;
 }
 const result=before.call(this,v,amount,from);
 if(s?.immune){if(s.immune.freeze)v.freezeUntil=0;if(s.immune.slow)v.slowUntil=0;}
 return result;
};}
// 적의 혼신의 일격: 타격마다 한 번 굴려 그 타격 전체(성 포함)에 적용한다. 열파에는 붙지 않는다.
{const before=fire;fire=function(u,...args){
 const s=!u.ally&&ENEMIES95[u.type]&&u.stats;
 if(!s?.savageChance||Math.random()>=s.savageChance)return before.call(this,u,...args);
 const atk=s.atk;s.atk=atk*s.savageMult;u.savageFxUntil=game.elapsed+STATUS_FX_TIME;
 try{return before.call(this,u,...args);}finally{s.atk=atk;}
};}
{const before=update;update=function(dt){
 const result=before.apply(this,arguments);
 for(const u of game.units)if(u.behemothDodgeUntil!==undefined&&u.el)u.el.classList.toggle('dodging',u.behemothDodgeUntil>game.elapsed||u.dodgeUntil>game.elapsed);
 return result;
};}
{const before=codexTraitBadges;codexTraitBadges=function(d){
 const b=before.apply(this,arguments);
 if(d.behemoth)b.splice(1+traitsOf(d).filter(t=>TRAIT_NAMES[t]).length,0,'초수');
 if(d.behemothSlayer)b.push('초수 특효(피해 ×2.5 · 받는 피해 ×0.6 · 5% 확률로 1초 공격 무효)');
 return b;
};}
