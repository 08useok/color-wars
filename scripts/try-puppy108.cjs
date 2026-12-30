// 신레전드 43장 4번째 '눈물 젖은 강아지' 해법 시험: 성을 85% 위에서 한 방에 부수는 덱을 찾는다. 인자: 나눔 번호, 나눔 수.
const [p,n]=process.argv.slice(2).map(Number),e=require('./full-harness.cjs')({extraSetup:'globalThis.__p=legendProgress;globalThis.__n=UNIT_NAMES;'});
for(let i=1;i<578;i++)if(i!==575)globalThis.__p[1].push(i);
const i=e.legendIdx(575);if(e.stageList[i].name!=='눈물 젖은 강아지')throw Error(e.stageList[i].name);
e.setProfile({level:30,trueFormsAll:true,readvents:true});
const big=e.roster.map(id=>[id,e.unitStats(id)]).filter(([,s])=>s.atk*(s.castleMult||1)>=25000).sort((a,b)=>b[1].atk*(b[1].castleMult||1)-a[1].atk*(a[1].castleMult||1)).map(x=>x[0]).slice(0,60);
for(const [j,b]of big.entries()){if(j%n!==p)continue;
 for(const [d,list]of[['고기',['red','yellow','mintcyan','explorermintcyan','maple','clover','magenta','periwinkle','opal']],['고기적게',['red','yellow','mintcyan']]]){
  const deck=[...new Set([b,...list.filter(x=>e.roster.includes(x))])].slice(0,10);let w=0,o=[];for(const seed of [1,2])for(const pol of ['smart2','panic']){const r=e.simulate(i,1,deck,seed,240,pol);if(r.win)w++;o.push(Math.round(r.enemyHp/777.77)+'%');}
  if(w)console.log(w+'/4',__n[b],d,Math.round(e.unitStats(b).atk),o.join(' '));}}
process.exit(0);
