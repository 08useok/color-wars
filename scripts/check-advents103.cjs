// 10.3 강림 5맵: 보스 5종 수치와 출현표·맵 정보가 원작 페이지와 1:1인지, 기존 맵·적이 그대로인지, 열림·출격 제한·저장을 검사한다.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),isNew=f=>/enemies-103b|advents-103/.test(f),R='reference-sheets/content104/';
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)&&!isNew(f)),extraSetup:'globalThis.__b=JSON.stringify(STAGE_SPAWNS);'}),b={n:before.stageList.length,stages:JSON.parse(JSON.stringify(before.stageList)),units:JSON.parse(JSON.stringify(before.units)),spawns:JSON.parse(globalThis.__b)};
const setup='globalThis.__t={adv:ADVENTS103,open:cycloneStageOpen,allow:allyStageAllowed,cleared,clears:cycloneClears,spawns:STAGE_SPAWNS,names:UNIT_NAMES,atlases:NEW_ATLASES,order:ENEMY_ORDER,grade:gradeOf,ch1:CHAPTER1_LEN,f3:CYCLONE_EVENTS.find(e=>e.id==="cosmic").requires,c2:COSMOS2_END-1,stages:STAGES,ax:ALLIES};',e=make({addons:make.DEFAULT_ADDONS.filter(f=>!/-10[5-8]/.test(f)),extraSetup:setup}),h=globalThis.__t;
const plain=x=>JSON.parse(JSON.stringify(x)),num=x=>Number(x.replace(/,/g,'')),near=(a,x,m)=>assert(Math.abs(a-x)<.006,m+' '+a+' '+x),clean=t=>t.replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|');
assert.equal(e.stageList.length,b.n+5);assert.deepEqual(plain(e.stageList.slice(0,b.n)),b.stages,'기존 맵');for(const k in b.spawns)assert.deepEqual(plain(h.spawns[k]),b.spawns[k],'출현표 '+k);for(const id in b.units)assert.deepEqual(plain(e.units[id]),b.units[id],id);
for(const [id,no]of Object.entries({countchi:259,tesser:481,okame:493,saintpopo:494,ancientbee:495})){
 const t=clean(fs.readFileSync(R+'enemy-'+no+'.html','utf8')),p=t.slice(t.lastIndexOf('倍率リセット')),q=r=>p.match(r)?.slice(1),s=e.units[id];
 assert.equal(s.hp,num(q(/体力\|([\d,]+)/)[0]),id);assert.equal(s.atk,num(q(/攻撃力\|([\d,]+)/)[0]),id);assert.equal(s.knockbacks,num(q(/KB\|([\d,]+)/)[0]));near(s.interval,+q(/攻撃頻度\|([\d.]+)秒/)[0],id+' 간격');near(s.windup,+q(/攻撃発生\|([\d.]+)秒/)[0],id+' 선딜');
 near(s.speed,+q(/速度\|(\d+)/)[0]*.5367,id);near(s.range,+q(/射程\|(\d+)/)[0]*.034,id);assert(s.area&&/範囲\|範囲\|/.test(p));assert.equal(s.reward,Math.round(num(q(/お金\|([\d,]+)/)[0])/3.95),id+' 돈');
 const z=q(/攻撃（範囲 ?(-?\d+)～(\d+)/).map(Number);near(s.zoneMax,z[1]*.034,id);if(z[0]<0){near(s.backRange,-z[0]*.034,id);assert.equal(s.zoneMin,0);}else near(s.zoneMin,z[0]*.034,id);
 assert.equal(!!s.blowChance,/100％の確率\|でふっとばす/.test(p),id);assert.equal(!!s.curseChance,/呪う（/.test(p),id);assert.equal(!!s.poisonPct,/毒撃（/.test(p),id);assert.equal(!!s.immune?.freeze,/無効\|（[^）]*止める/.test(p),id);
 if(s.hits){const a=q(/攻発 \|([\d.]+)秒\|([\d.]+)秒\|([\d.]+)秒/).map(Number);s.hits.forEach((x,i)=>{near(x.at,a[i],id);near(x.share*s.atk,8000,id);});}
 assert(s.attackDuration<=s.interval+1e-9&&s.attackDuration>=(s.hits?.at(-1).at??s.windup));assert(fs.existsSync(h.atlases[id].sheet.split('?')[0]));assert.equal(h.order.filter(x=>x===id).length,1);
}
const KEY={'0013':'rhino','0017':'squirrel','0035':'otta','0043':'dagshund','0048':'darkdog','0053':'gorydark','0054':'shadowboxer','0119':'walldoge','0120':'redsnache','0169':'shibalien','0184':'scissorman','0187':'professor','0286':'zoge','0293':'zangroo','0363':'starpeng','0366':'painter','0367':'captainmogu','0409':'ancientdog','0414':'inglis','0259':'countchi','0481':'tesser','0493':'okame','0494':'saintpopo','0495':'ancientbee'};
let rules=0;for(const [id,no]of [['countchi',158],['blueimpact',215],['narakumon',217],['saintpopo',219],['queenflight',220]]){
 const ev=h.adv.find(x=>x.id===id),s=e.stageList[ev.index],t=clean(fs.readFileSync(R+'stage-001-'+no+'-001.html','utf8')).replace(/\|/g,' ').replace(/ +/g,' '),g=r=>num(t.match(r)[1]);
 assert.equal(s.hp,g(/城体力 ([\d,]+)/));assert.equal(s.maxEnemies,g(/最大出現数 ([\d,]+)/));assert.equal(s.xp,g(/獲得XP ([\d,]+)/));assert.equal(s.originalWidth,g(/ステージ幅 ([\d,]+)/));assert(s.noContinue&&/コンティニュー 不可/.test(t));
 // 줄마다 '번호 … 배율 배율 수 시작 첫등장 재등장' 순서로 읽는다. 시간 알림용 간판 아가씨(0023)는 빼고 비교한다.
 const T=t.slice(t.indexOf('出現する敵 No.')),rows=T.split(/ (?=\d{4} \D)/).slice(1).map(x=>x.match(/^(\d{4}) (.*?) ([\d,]+)％ ([\d,]+)％ (無制限|\d+体) 戦闘開始 ([\d.]+)秒 (?:－|([\d.]+)(?:～([\d.]+))?秒)/)).filter(m=>m&&m[1]!=='0023');
 assert.equal(rows.length,ev.rules.length,id);for(const [i,m]of rows.entries()){rules++;const q=ev.rules[i],w=id+' '+i;assert.equal(q.type,KEY[m[1]],w);assert.equal(!!q.boss,/BOSS/.test(m[2]),w);assert.equal(q.mag,num(m[3]),w);assert.equal(m[3],m[4],w);assert.equal(q.count,m[5]==='無制限'?undefined:parseInt(m[5]),w);near(q.at.t,+m[6],w+' 첫 등장');near(q.delay[0],+(m[7]||0),w);near(q.delay[1],+(m[8]||m[7]||0),w);}
 assert(ev.reward&&s.special&&s.desc.includes('30%'),'보상 30%');
}
const ev=id=>h.adv.find(x=>x.id===id),open=()=>h.adv.filter(x=>h.open(x)).map(x=>x.id).join();
h.cleared.length=0;h.clears.length=0;assert.equal(open(),'');h.cleared.push(h.f3);assert.equal(open(),'countchi');h.cleared.push(h.c2);assert.equal(open(),'countchi,blueimpact');h.clears.push('hannya');assert.equal(open(),'countchi,blueimpact,narakumon');h.clears.push('daboo','queenbee');assert.equal(open(),'countchi,blueimpact,narakumon,saintpopo,queenflight');
for(const id of h.ax){const g=h.grade(id);assert.equal(h.allow(id,ev('countchi').index),['basic','uber'].includes(g),id+' '+g);assert(h.allow(id,ev('blueimpact').index),id);}
console.log(`통과: 보스 5종, 출현 규칙 ${rules}개 원작 일치, 기존 ${b.n}맵 그대로, 열림·출격 제한`);process.exit(0);
