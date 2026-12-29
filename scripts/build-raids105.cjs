// 초생명체 강습 6종 × 20단계(/stage/024)를 원작 출현표 그대로 raids-105.js 로 만든다. 900초 시간제한용 간판 아가씨(023)는 뺀다.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),ref=path.join(root,'reference-sheets/content105');
const map={};for(const d of fs.readdirSync(path.join(root,'reference-sheets'))){const f=path.join(root,'reference-sheets',d,'enemy-map.json');if(fs.existsSync(f)){const m=JSON.parse(fs.readFileSync(f,'utf8'));if(!Array.isArray(m))Object.assign(map,m);}}
Object.assign(map,{501:'baronseal',512:'legrim',517:'megamooth',527:'superhyppoh',595:'archexiel',596:'bigpengz',554:'devilwan',556:'cerberose',558:'hellgorilla'});
const RAIDS=[
 {id:'baronseal',map:'020',name:'거대 바・다레오파드 강습',word:'경계',flag:'🦭',sky:'#f0c4b4',land:'#b06a55'},
 {id:'legrim',map:'027',name:'자이언트 블랙 빠옹 강습',word:'폭주',flag:'🐘',sky:'#b9bccb',land:'#5b5d70'},
 {id:'megamooth',map:'034',name:'슈퍼 나나나난나방 강습',word:'비행',flag:'🦋',sky:'#cfe6d8',land:'#6f9a80'},
 {id:'superhyppoh',map:'035',name:'빅 하앜마양 강습',word:'침략',flag:'🦛',sky:'#bfe0ea',land:'#5e8fa3'},
 {id:'archexiel',map:'037',name:'대천사 엑스엘 강습',word:'축복',flag:'😇',sky:'#f6ecc4',land:'#c3ab6a'},
 {id:'bigpengz',map:'038',name:'빅펜 Z 강습',word:'배회',flag:'🐧',sky:'#cbbfdd',land:'#74628c'}];
const text=h=>h.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(),num=s=>Number(s.replace(/[^\d.]/g,'')),sec=s=>Math.round(num(s)*30)/30,out=[];
for(const [raid,r]of RAIDS.entries())for(let n=1;n<=20;n++){
 const at=r.map+'-'+String(n).padStart(3,'0'),h=fs.readFileSync(path.join(ref,'stage-024-'+at+'.html'),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),t=text(h);
 const head=t.match(/城体力 ([\d,]+) ステージ幅 ([\d,]+) 敵の最大出現数 ([\d,]+) 獲得XP ([\d,]+)/);if(!head)throw Error('head '+at);const rules=[];
 for(const row of h.match(/<tr[\s\S]*?<\/tr>/g)){
  const c=[...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>text(m[1])),id=c[0]?.match(/^0(\d{3})\b/)?.[1];if(!id||c.length<5||id==='023')continue;
  const type=map[id];if(!type)throw Error('적 없음 '+c[0]);const i=c.findIndex(x=>/％ [\d,]+％/.test(x)),m=c[i].match(/([\d,]+)％ ([\d,]+)％/).slice(1).map(num),[count,first,delay]=c.slice(i+1);
  const start=first.match(/^戦闘開始 ([\d.,]+)秒$/),castle=first.match(/^城体力 (\d+)％(?:後 ([\d.,]+)秒)?$/);if(!start&&!castle)throw Error('첫 출현 '+first);
  const rule={type,at:start?{t:sec(start[1])}:{hp:num(castle[1])},mag:m[0]};if(castle?.[2])rule.firstDelay=sec(castle[2]);
  if(m[0]!==m[1]){if(type!==r.id)throw Error('졸개 배율 다름 '+at+c[i]);rule.atkMag=m[1];}
  if(count!=='無制限')rule.count=num(count);else if(!/秒/.test(delay))throw Error('무제한 간격 없음 '+at);
  if(delay!=='－'){const d=delay.replace('秒','').split('～').map(sec);rule.delay=[d[0],d[1]??d[0]];}
  if(type===r.id)rule.boss=true;rules.push(rule);
 }
 if(rules.filter(x=>x.boss).length!==1)throw Error('보스 수 '+at);out.push({raid,n,hp:num(head[1]),width:num(head[2]),max:num(head[3]),xp:num(head[4]),rules});
}
const code=fs.readFileSync(path.join(__dirname,'raids105-registration.txt'),'utf8');
fs.writeFileSync(path.join(root,'raids-105.js'),'// 초생명체 강습 6종 120단계: scripts/build-raids105.cjs 가 만든다. 원작 성 체력·최대 출현 수·XP·출현표 그대로.\nconst RAIDS105='+JSON.stringify(RAIDS)+';\nconst RAIDS105_STAGES=[\n'+out.map(s=>' '+JSON.stringify(s)).join(',\n')+'\n];\n'+code);
console.log(out.length,'단계');for(const [a,r]of RAIDS.entries())console.log(r.name,out.filter(s=>s.raid===a).map(s=>{const b=s.rules.find(x=>x.boss);return b.mag+(b.atkMag?'/'+b.atkMag:'')}).join(' '));
