// 10.5 우주편 3장 좀비 침공 신규 적 2종: DB 656·725. 원작 모션·수치, 사거리 ×.034, 프레임 /30, 이동 ×.5367.
const ENEMIES107={
 megabaabaa:{name:'메가 메에메에',colossus:true,stats:{hp:48000,atk:39000,knockbacks:1,interval:79/30,speed:8*.5367,range:200*.034,zoneMin:0,zoneMax:230*.034,backRange:70*.034,reward:200,windup:12/30,hits:[{at:12/30,share:1/3},{at:16/30,share:1/3},{at:20/30,share:1/3}],surgeCounter:true},text:'무속성 초생명체. 몸을 말아 굴러와 한 명을 빠르게 세 번 때린다. 열파에 맞으면 같은 열파를 되돌려 보내니, 열파를 쓰는 아군은 빼는 편이 좋다. 체력과 사거리는 짧으니 멀리서 먼저 쓰러뜨리자.'},
 commanderostromeda:{name:'안드로메 타조',stats:{trait:'alien',hp:700000,atk:14000,knockbacks:5,interval:19/30,speed:16*.5367,range:290*.034,area:true,reward:1080,windup:4/30,warpChance:.15,warpDistance:800*.034,warpDuration:200/30},text:'에이리언. 0.6초마다 범위 공격을 퍼붓고, 15% 확률로 아군을 6.7초 동안 사라지게 한 뒤 멀리 뒤로 보낸다. 별 에이리언은 아니라서 억제기 배율은 붙지 않는다. 워프 무효인 아군을 앞에 세우자.'}
};
for(const [id,s]of Object.entries(ENEMIES107)){
 const a=ENEMIES107_ATLASES[id];data.units[id]={...s.stats,...(s.colossus?{colossus:true}:{}),attackDuration:Math.max(s.stats.windup,s.stats.hits?.at(-1).at||0,Math.min(s.stats.interval,a.attack.length*a.attackStep/30))};
 UNIT_NAMES[id]=s.name;ENEMY_TEXT[id]=s.text;ENEMY_ORDER.push(id);NEW_ATLASES[id]=a;if(s.colossus)COLOSSUS_ENEMIES.push(id);
}
// 적의 열파 카운터: 맞은 열파와 같은 레벨·크기·자리로 되돌려 준다. 피해는 자기 첫 타(연타의 1타)만큼이고, 열파 하나에 한 번이다.
// 원작처럼 카운터 열파는 다른 카운터를 부르지 않는다(아군 쪽 판정은 talents-101.js의 sg.counter).
{const before=launchSurge;launchSurge=function(u,d){
 const had=game.surges?.length||0,result=before.apply(this,arguments);
 for(const sg of (game.surges||[]).slice(had)){sg.spec=d.surge;if(d.surge?.counter)sg.counter=true;}
 return result;
};}
{const before=damage;damage=function(v,amount,from){
 const s=v&&!v.ally&&v.stats?.surgeCounter&&game.inSurge&&v.hp>0?v.stats:null,hp=v?.hp;
 const found=s?(game.surges||[]).filter(sg=>sg.ally&&!sg.counter&&sg.spec&&sg.from===from&&v.x>=sg.lo&&v.x<=sg.hi&&!sg.countered?.has(v)):[];
 const result=before.apply(this,arguments);
 if(found.length&&v.hp<hp)for(const sg of found){
  (sg.countered??=new Set()).add(v);
  const {chance,...spec}=sg.spec;
  launchSurge(v,{...s,surge:{...spec,dur:sg.dur,tick:sg.tick,mult:(spec.mult<1?spec.mult:1)*(s.hits?.[0]?.share??1),counter:true}});
 }
 return result;
};}
// 데스도그: 3장 침공에 나오므로 도감 숨김을 풀고, 이동·공격 시점·보상을 원작(DB 746)에 맞춘다.
Object.assign(data.units.zdagshund,{speed:8*.5367,range:440*.034,interval:192/30,windup:13/30,attackDuration:50/30,reward:900});
{const i=CODEX_UNUSED.indexOf('zdagshund');if(i>=0)CODEX_UNUSED.splice(i,1);}
