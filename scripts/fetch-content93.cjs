// 신규 적 540·543·549·551·553의 원작 수치·모션 자료를 reference-sheets/content93/ 에 받는다.
// 2026-12 현재 DB 주소: /enemy/0NNN.html (예전 s130NN.html 주소는 없어짐. /stage/013/<장>/?crown=N 은 왕관을 바꿔도 같은 표라서 배율은 나무위키 값을 쓴다)
const fs=require('fs'),https=require('https'),dir='reference-sheets/content93';fs.mkdirSync(dir+'/raw',{recursive:true});
function get(url){return new Promise((resolve,reject)=>{const req=https.get(url,{headers:{'User-Agent':'Mozilla/5.0'}},r=>{if(r.statusCode!==200){r.resume();reject(Error(url+' '+r.statusCode));return;}const b=[];r.on('data',d=>b.push(d));r.on('end',()=>resolve(Buffer.concat(b)));});req.setTimeout(30000,()=>req.destroy(Error('timeout '+url)));req.on('error',reject);});}
async function save(file,url){if(!fs.existsSync(file))fs.writeFileSync(file,await get(url));}
(async()=>{
 await Promise.all([540,543,549,551,553].map(async db=>{await save(`${dir}/enemy-${db}.html`,`https://battlecats-db.com/enemy/0${db}.html`);await Promise.all(['a','c.png'].map(s=>save(`${dir}/raw/${db-2}-${s}`,`https://battlecatsinfo.github.io/img/e/${db-2}/${s}`)));}));
 console.log('완료');
})().catch(e=>{console.error(e);process.exitCode=1});
