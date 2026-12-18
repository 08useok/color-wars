// 초수 토벌 전투 시험. 인자: 맵 번호(0~11) 덱(mid|late). 레벨 30·2진·수입은 실제처럼.
const [k,d]=process.argv.slice(2),e=require('./full-harness.cjs')({extraSetup:'globalThis.__m=BEHEMOTH95;behemoth95Clears.push(...BEHEMOTH95.keys());'});
const decks={mid:['red','yellow','blue','purple','green','cyan','crystal','indigo','ivory','lavender'],late:['red','yellow','blue','cherry','periwinkle','pistachio','iridescent','opal','wheat','cerulean']};
for(const t of decks[d])if(!e.roster.includes(t))throw Error('없는 아군 '+t);
e.setProfile({level:30,readvents:true});const s=globalThis.__m[k],o=[];
for(const seed of[1,2]){const r=e.simulate(s.index,1,decks[d],seed,600,'smart2');if(e.getGame().spawnRules.length!==s.rules.length)throw Error('다른 맵이 돌았음');o.push((r.win?'승':r.timeout?'시간':'패')+' '+Math.round(r.seconds)+'초'+(r.win?'':' 성'+Math.round(r.enemyHp/s.hp*100)+'%'));}
console.log([String(k).padStart(2,'0'),d,s.name,o.join(' / ')].join('\t'));process.exit(0);
