// 우주편 좀비 침공을 덱 여러 개로 끝까지 돌려 난이도를 잰다. 게임 파일은 바꾸지 않는다.
// node scripts/measure-outbreak-cosmos2.cjs [장,장] [덱,덱] [시드 수] [레벨] [맵번호,맵번호]  → work/outbreak-cosmos2/results.json에 쌓인다.
const {Worker,isMainThread,parentPort,workerData}=require('worker_threads'),fs=require('fs'),path=require('path'),os=require('os');
const DECKS={
 레어:'peach,mintcyan,ivory,azure,mint,darklilac,fusioncream,magenta,clover,korn',
 만능:'peach,mintcyan,black,maple,fusioncream,darklilac,obsidian,babyblue,magenta,babypink',
 울슈레:'peach,mintcyan,ivory,azure,darklilac,fusioncream,iron,apricot,blossom,night',
 좀비:'peach,mintcyan,cobalt,ivory,azure,grey,apricot,iron,fuchsia,platinum',
 고급:'peach,mintcyan,ivory,mint,fusioncream,apricot,lime,night,prism,wisteria'};
if(!isMainThread){
 const e=require('./full-harness.cjs')({extraSetup:'globalThis.__o={start:startOutbreak,slot:ZOMBIE_SLOT,of:zombieStagesOf,save:zombieSave,all:STAGES.map((_,i)=>i)};'}),q=globalThis.__o;let lv=0;
 parentPort.on('message',j=>{try{if(lv!==j.lv){e.setProfile({level:j.lv,trueFormsAll:true,readvents:true});lv=j.lv}
  e.setCleared(q.all);q.save.clear.length=0;q.save.clear.push(...q.of(j.c).slice(0,47));q.start(q.of(j.c)[j.m-1]);if(e.stageList[q.slot].zombieOf!==q.of(j.c)[j.m-1])throw Error('시작 안 됨');
  const hp=e.stageList[q.slot].hp,r=e.simulate(q.slot,1,j.deck.split(','),j.seed,600,j.policy);
  parentPort.postMessage({w:r.win?1:0,t:r.timeout?1:0,s:Math.round(r.seconds),h:+(Math.max(0,r.enemyHp)/hp).toFixed(3)})}catch(x){parentPort.postMessage({e:String(x.stack).slice(0,300)})}});
}else(async()=>{
 const [cs='8,9',ds=Object.keys(DECKS).join(','),seeds='2',lv='30',ms]=process.argv.slice(2),F=path.join(__dirname,'../work/outbreak-cosmos2/'+(process.env.TAG||'results')+'.json');fs.mkdirSync(path.dirname(F),{recursive:true});
 const C=fs.existsSync(F)?JSON.parse(fs.readFileSync(F)):{},jobs=[],maps=ms?ms.split(',').map(Number):Array.from({length:48},(_,i)=>i+1);
 const deckOf=d=>DECKS[d]||d.replaceAll('+',',');
 for(const m of maps)for(const c of cs.split(',').map(Number))for(const d of ds.split(','))for(let seed=1;seed<=+seeds;seed++)for(const policy of ['smart2','auto']){const j={c,m,d,deck:deckOf(d),seed,policy,lv:+lv};j.k=[c,m,j.deck,seed,policy,lv].join('|');jobs.push(j)}
 const todo=jobs.filter(j=>!C[j.k]);console.log('전투',todo.length);const T=Date.now();let n=0,done=0;
 await Promise.all(Array.from({length:Math.min(12,os.cpus().length-4)},async()=>{const w=new Worker(__filename);while(n<todo.length){const j=todo[n++];const r=await new Promise((ok,no)=>{w.once('message',ok);w.once('error',no);w.postMessage(j)});if(r.e)throw Error(j.k+r.e);C[j.k]=r;if(++done%200===0){fs.writeFileSync(F,JSON.stringify(C));console.log(done,Math.round((Date.now()-T)/1000)+'초')}}await w.terminate()}));
 fs.writeFileSync(F,JSON.stringify(C));
 for(const c of cs.split(',')){console.log('== 장',c,'이긴 판/전체 덱별',ds.split(',').map(d=>{const a=jobs.filter(j=>j.c==c&&j.d===d);return d+' '+a.filter(j=>C[j.k].w).length+'/'+a.length+' 맵 '+new Set(a.filter(j=>C[j.k].w).map(j=>j.m)).size}).join(' · '));
  for(const m of maps){const a=jobs.filter(j=>j.c==c&&j.m===m);const w=a.filter(j=>C[j.k].w).length;if(w<a.length*.5)console.log(' ',m,w+'/'+a.length,ds.split(',').map(d=>{const b=a.filter(j=>j.d===d).map(j=>C[j.k]),v=b.filter(x=>x.w).length;return d+':'+(v?v+'승':(b.every(x=>x.t)?'시간':'패'+Math.max(...b.map(x=>x.s))+'초')+' 성'+Math.round(Math.min(...b.map(x=>x.h))*100)+'%')}).join(' '))}}
 console.log('끝',Math.round((Date.now()-T)/1000)+'초');process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
