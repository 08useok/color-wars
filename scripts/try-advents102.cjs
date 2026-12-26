// 10.2 강림 2맵 전투 시험. 인자: megasatan|temptation. 동료 레벨 30, 다시 도전 3진 포함. 실드 브레이커가 없는 덱과 있는 덱을 함께 본다.
const id=process.argv[2],e=require('./full-harness.cjs')({extraSetup:'globalThis.__t={adv:ADVENTS102,cleared,n:STAGES.length};'}),ev=globalThis.__t.adv.find(x=>x.id===id);
for(let i=0;i<ev.index;i++)if(!globalThis.__t.cleared.includes(i))globalThis.__t.cleared.push(i);
const base=['red','yellow','blue','cherry'],decks={브레이커없음:[...base,'periwinkle','pistachio','iridescent','opal','wheat','cerulean'],네이비:[...base,'navy','pistachio','iridescent','opal','wheat','cerulean'],섀도:[...base,'shadow','navy','pistachio','iridescent','opal','wheat'],고대방어:['red','brown','smoke','slate','shadow','navy','bronze','iridescent','opal','wheat']},o=[];
for(const [d,list]of Object.entries(decks)){for(const t of list)if(!e.roster.includes(t))throw Error('없는 아군 '+t);
 for(const seed of [1,2]){e.setProfile({level:30,trueForms:e.roster,readvents:true});const r=e.simulate(ev.index,1,list,seed,600,'smart2'),g=e.getGame();if(g.spawnRules.length!==ev.rules.length)throw Error('다른 맵이 돌았음 '+g.spawnRules.length);const boss=g.units.find(u=>u.type===ev.boss);o.push(d+' '+(r.win?'승':r.timeout?'시간':'패')+' '+Math.round(r.seconds)+'초'+(r.win?'':' 성'+Math.round(r.enemyHp/ev.hp*100)+'%'+(boss?' 보스'+Math.round(boss.hp/boss.max*100)+'%':'')));}}
console.log(ev.stage,o.join(' | '));process.exit(0);
