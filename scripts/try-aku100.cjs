// 마계편 전투 시험. 인자: 시작맵 끝맵(50 = 자간드 습격). 동료 레벨 30·2진, 제단 제한은 '앞 맵을 모두 깬 상태'(맵 n = 레벨 n). 덱은 섀도 없이/있이.
const [a,b]=process.argv.slice(2).map(Number),e=require('./full-harness.cjs')({extraSetup:'globalThis.__a={S:AKU100_START,A:AKU100,B:AKU100_BOSS,set:n=>{cleared=cleared.filter(i=>!inAku100(i));cleared.push(COSMOS3_END-1);for(let k=1;k<n;k++)cleared.push(AKU100_START+k-1)},cap:akuLevelCap100};'}),h=globalThis.__a;
const decks={중간:['red','yellow','blue','purple','green','cyan','crystal','indigo','ivory','lavender'],섀도없음:['red','yellow','blue','cherry','periwinkle','pistachio','iridescent','opal','wheat','cerulean'],섀도:['red','yellow','blue','cherry','shadow','pistachio','iridescent','opal','wheat','cerulean']};
for(const d of Object.values(decks))for(const t of d)if(!e.roster.includes(t))throw Error('없는 아군 '+t);
for(let n=a;n<=b;n++){const s=h.A[n-1]||h.B,o=[];
 for(const [d,list]of Object.entries(decks)){e.setProfile({level:30,readvents:true});h.set(n);const r=e.simulate(h.S+n-1,1,list,1,600,'smart2');if(h.cap()!==n||e.getGame().spawnRules.length!==s.rules.length)throw Error('다른 조건 '+n+' '+h.cap());o.push(d+' '+(r.win?'승':r.timeout?'시간':'패')+' '+Math.round(r.seconds)+'초'+(r.win?'':' 성'+Math.round(r.enemyHp/s.hp*100)+'%'));}
 console.log(String(n).padStart(2,'0')+'\t'+e.stageList[h.S+n-1].name+'\t'+o.join('\t'));}
process.exit(0);
