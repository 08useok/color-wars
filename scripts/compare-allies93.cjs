// 9.3 울슈레 6명: 기준 덱에 한 명을 더해 시드 3개 × 방식 2개. 인자: 캐릭터(없으면 base) 형태 시험맵 [추가 아군...]
const [id,form,arena,...extra]=process.argv.slice(2),{engine:e,hooks:h}=require('./tier-attack-engine.cjs')(),map=h.maps.find(m=>m.id===arena),add=id==='base'?[]:[id];
e.setProfile({level:30,forms:{...(add.length?{[id]:+form}:{}),...Object.fromEntries(extra.map(x=>[x,2]))},readvents:true,maxIncome:true});
let win=0,sec=0,hp=0;for(const seed of[1,2,3])for(const policy of['auto','smart2']){const r=e.simulate(map.i,1,[...Object.keys(h.support),...extra,...add],seed,300,policy);win+=!!r.win;sec+=r.win?r.seconds:300;hp+=r.win?0:(r.enemyHp||0);}
console.log([arena,extra.join('+')||'-',id,form,win+'/6',(sec/6).toFixed(1)+'초'].join('\t'));process.exit(0);
