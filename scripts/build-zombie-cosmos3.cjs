// 위키 원문을 읽은 parsed-3.json → zombie-cosmos3-107-data.js. 배율·시간·성 체력·상한은 원작 그대로.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),R=path.join(root,'reference-sheets');
const src=JSON.parse(fs.readFileSync(path.join(R,'zombie-cosmos2/parsed-3.json'),'utf8')),names=JSON.parse(fs.readFileSync(path.join(R,'zombie-outbreak-original/sources.json'),'utf8')).stages.filter(s=>s.chapter===8).sort((a,b)=>a.order-b.order).map(s=>s.name);
if(src.length!==48||names.length!==48)throw Error('48맵이 아님');
const out=src.map(s=>({chapter:10,order:s.order,name:names[s.order-1],hp:s.hp,max:s.max,limit:s.limit,width:s.width,source:'https://battlecats.miraheze.org/wiki/'+encodeURIComponent(s.en.replace(/ /g,'_')+'_(Cats_of_the_Cosmos)')+'/Outbreak',rules:s.rows.map(r=>({type:r.type,mag:r.mag,at:r.hp===100?{t:r.first/30}:{hp:r.hp},...(r.hp!==100&&r.first?{firstDelay:r.first/30}:{}),...(r.count!==undefined?{count:r.count}:{}),...(r.delay?{delay:r.delay.map(f=>f/30)}:{}),...(r.boss?{boss:true}:{})}))}));
fs.writeFileSync(path.join(root,'zombie-cosmos3-107-data.js'),'// 우주편 3장 좀비 침공 48맵 원작 출현표(원문: reference-sheets/zombie-cosmos2)\nconst ZOMBIE_COSMOS3_DATA='+JSON.stringify(out)+';\n');
console.log(out.length,'맵',out.reduce((n,s)=>n+s.rules.length,0),'줄, 줄이 없는 맵',out.filter(s=>!s.rules.length).length);
