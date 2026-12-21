// 10.1 열파 그림: 줄무늬 네모 대신 원작 열파 기둥(아군 분홍·적 파랑), 데스 열파의 악마 영혼, 열파 카운터 표시.
// 그림만 바꾸고 피해·범위·시간은 건드리지 않는다. 그림은 scripts/build-surge101.py가 만든다.
const SURGE101={cell:96,column:8.5,frame:1/15,max:6,
 art:{ally:'assets/surge101/surge-ally.webp?v=1',enemy:'assets/surge101/surge-enemy.webp?v=1',soul:'assets/surge101/demon-soul.webp?v=1',mark:'assets/surge101/counter-mark.webp?v=1'}};
{
 // 전투 중 처음 나올 때 비어 보이지 않게 미리 받아 둔다.
 if(typeof Image==='function')SURGE101.images=Object.values(SURGE101.art).map(src=>{const i=new Image();i.src=src;return i;});
 const cell=(el,k)=>{el.style.backgroundPosition=-k*SURGE101.cell+'px 0';};
 // 솟아오름 2장 → 기둥 4장 반복 → 사라짐 2장
 const surgeCell=(t,dur,phase)=>{
  const f=SURGE101.frame,left=dur-t;
  if(t<f)return 0;if(t<2*f)return 1;
  if(left<=f)return 7;if(left<=2*f)return 6;
  return 2+(Math.floor(t/f)+phase)%4;
 };
 const paint=sg=>{sg.el.style.opacity='1';sg.columns.forEach((c,i)=>cell(c,surgeCell(sg.t,sg.dur,i)));};
 // 잠깐 떴다 사라지는 표시(악마 영혼·카운터). at부터 life초 동안 보인다.
 const popup=(kind,x,at,life,frames)=>{
  const el=document.createElement('span');el.className='surge101-pop surge101-'+kind;el.style.left=x+'%';unitsEl.append(el);
  (game.surgePops??=[]).push({el,at,life,frames});
 };
 const movePops=()=>{
  if(!game.surgePops?.length)return;
  game.surgePops=game.surgePops.filter(q=>{
   const p=(game.elapsed-q.at)/q.life;
   if(p>=1||p<0){q.el.remove();return false;}
   cell(q.el,Math.min(q.frames-1,Math.floor(p*q.frames*1.4)));
   q.el.style.opacity=Math.min(1,p*6,(1-p)*5).toFixed(2);
   q.el.style.transform='translateY('+(-34*Math.min(1,p*1.6)).toFixed(1)+'px)';
   return true;
  });
 };
 const launchBefore=launchSurge;
 launchSurge=function(u,d){
  const had=game.surges?.length||0,result=launchBefore.apply(this,arguments);
  for(const sg of (game.surges||[]).slice(had)){
   if(sg.columns)continue;
   const width=sg.hi-sg.lo,n=Math.max(1,Math.min(SURGE101.max,Math.round(width/SURGE101.column)));
   sg.el.className='surge101 '+(sg.ally?'surge101-ally':'surge101-enemy');sg.columns=[];
   for(let i=0;i<n;i++){const c=document.createElement('i');c.style.left=(i+.5)/n*100+'%';sg.el.append(c);sg.columns.push(c);}
   paint(sg);
  }
  if(d.surge?.counter)popup('mark',u.x,game.elapsed,.7,3);
  return result;
 };
 const surgesBefore=updateSurges;
 updateSurges=function(dt){const result=surgesBefore.apply(this,arguments);for(const sg of game.surges||[])if(sg.columns)paint(sg);return result;};
 const updateBefore=update;
 update=function(dt){
  const result=updateBefore.apply(this,arguments);
  if(game.paused)return result;
  for(const d of game.deathSurges||[])if(!d.soul){d.soul=true;popup('soul',d.x,game.elapsed,DEATH_SURGE100_DELAY+.25,4);}
  movePops();
  return result;
 };
}
