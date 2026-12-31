// 타이리언 퍼플·오커 실전 비교: node scripts/try-allies104.cjs raid <보스 키> | arena <지도 id>. Lv.30, 보물 완성.
// raid: 2진 기본 다섯 명(레드·옐로·퍼플·아이보리·민트)에 한 자리만 바꿔 초생명체 강습 10·15·20단계를 돈다. arena: 티어 시험 지도에서 1진과 2진을 시드 8개로 비교한다.
const make=require('./full-harness.cjs'),[mode,key]=process.argv.slice(2);
if(mode==='raid'){
 const e=make({extraSetup:'globalThis.__r={R:RAIDS105,S:RAIDS105_STAGES,st:raid105};'}),q=globalThis.__r;e.setProfile({level:30,readvents:true});q.st.clears.push(...q.S.keys());
 const base='red,yellow,purple,ivory,mint'.split(','),a=q.R.findIndex(r=>r.id===key);
 for(const x of ['ochre','tyrianpurple','iron','platinum','carmine']){const o=[];for(const n of [10,15,20])for(const seed of [1,2]){q.st.tries={};const r=e.simulate(q.S[a*20+n-1].index,1,[...base,x],seed,400,'smart2');o.push((r.win?'승':'패')+Math.round(r.seconds));}console.log(key,x,o.join(' '));}
}else{
 const {engine:e,hooks:h}=require('./tier-attack-engine.cjs')(process.cwd()),m=h.maps.find(m=>m.id===key);if(!m){console.log(h.maps.map(m=>m.id+':'+m.name).join(', '));process.exit(0);}
 for(const id of ['tyrianpurple','ochre'])for(const f of [1,2]){e.setProfile({level:30,readvents:true,maxIncome:true,forms:f===1?{[id]:1}:{}});const r=[1,2,3,4,5,6,7,8].map(s=>e.simulate(m.i,1,['benchred','benchyellow','benchblue','benchpurple',id],s,300,'smart2'));console.log(key,id,f+'진 승',r.filter(x=>x.win).length+'/8','평균',(r.reduce((a,x)=>a+x.seconds,0)/8).toFixed(1)+'초');}
}
process.exit(0);
