// 신레전드 41~43장 전투 시험. 인자: 맵 번호(0~17). 동료 레벨 30·2진, 수입은 실제처럼. 조건은 try-behemoth95와 같다.
const k=Number(process.argv[2]),e=require('./full-harness.cjs')({extraSetup:'globalThis.__m=TRUELEGEND108_DATA;globalThis.__p=legendProgress;'}),s=globalThis.__m[k];
for(let i=1;i<560+k;i++)globalThis.__p[1].push(i);
const decks={중간:['red','yellow','blue','purple','green','cyan','crystal','indigo','ivory','lavender'],저주무효:['red','yellow','blue','olive','aquamarine','pistachio','periwinkle','opal','wheat','cerulean'],후반:['red','yellow','blue','cherry','periwinkle','pistachio','iridescent','opal','wheat','cerulean'],악마대항:['red','yellow','blue','cherry','shadow','pistachio','iridescent','opal','wheat','cerulean']};
const o=[];for(const [d,list]of Object.entries(decks)){for(const t of list)if(!e.roster.includes(t))throw Error('없는 아군 '+t);
 for(const seed of [1,2]){e.setProfile({level:30,readvents:true});const r=e.simulate(e.legendIdx(560+k),1,list,seed,600,'smart2'),g=e.getGame();if(g.spawnRules.length!==s.rules.length)throw Error('다른 맵이 돌았음');o.push(d+' '+(r.win?'승':r.timeout?'시간':'패')+' '+Math.round(r.seconds)+'초'+(r.win?'':' 성'+Math.round(r.enemyHp/s.stage.hp*100)+'%')+' 안나온규칙'+g.spawnRules.filter(q=>!q.spawned).length);}}
console.log(k+1,s.stage.name,o.join(' | '));process.exit(0);
