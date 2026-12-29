// 풍운 냥코탑(/stage/007/000) 1~20층을 원작 출현표 그대로 tower-106.js 로 만든다. 900초 시간제한용 간판 아가씨(023)는 뺀다.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),ref=path.join(root,'reference-sheets/content106'),FLOORS=20;
const map={};for(const d of fs.readdirSync(path.join(root,'reference-sheets'))){const f=path.join(root,'reference-sheets',d,'enemy-map.json');if(fs.existsSync(f)){const m=JSON.parse(fs.readFileSync(f,'utf8'));if(!Array.isArray(m))Object.assign(map,m);}}
Object.assign(map,{'065':'devilsanta','068':'luckysloth','087':'samuraidoge','089':'gorygroom',101:'summerdoodle',103:'enma',104:'dashingface',110:'mightybear',111:'hermitpeng',112:'masterdachs',113:'piggeback',130:'catdancer',131:'hypermr',136:'unicyclecat',140:'riceballcat',141:'catamigo',158:'marchkory',200:'owlcount',201:'batpigeon',215:'santaraind'});
const text=h=>h.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(),num=s=>Number(s.replace(/[^\d.]/g,'')),sec=s=>Math.round(num(s)*30)/30,out=[];
for(let n=1;n<=FLOORS;n++){
 const h=fs.readFileSync(path.join(ref,'stage-007-000-'+String(n).padStart(3,'0')+'.html'),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),t=text(h);
 const head=t.match(/城体力 ([\d,]+) ステージ幅 ([\d,]+) 敵の最大出現数 ([\d,]+) 獲得XP ([\d,]+)/);if(!head)throw Error('head '+n);const rules=[];
 for(const row of h.match(/<tr[\s\S]*?<\/tr>/g)){
  const c=[...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>text(m[1])),id=c[0]?.match(/^0(\d{3})\b/)?.[1];if(!id||c.length<5||id==='023')continue;
  const type=map[id];if(!type)throw Error('적 없음 '+n+'층 '+c[0]);const i=c.findIndex(x=>/％ [\d,]+％/.test(x)),m=c[i].match(/([\d,]+)％ ([\d,]+)％/).slice(1).map(num),[count,first,delay]=c.slice(i+1);
  if(m[0]!==m[1])throw Error('배율 다름 '+n+c[i]);
  const start=first.match(/^戦闘開始 ([\d.,]+)秒$/),castle=first.match(/^城体力 (\d+)％(?:後 ([\d.,]+)秒)?$/);if(!start&&!castle)throw Error('첫 출현 '+first);
  const rule={type,at:start?{t:sec(start[1])}:{hp:num(castle[1])},mag:m[0]};if(castle?.[2])rule.firstDelay=sec(castle[2]);
  if(count!=='無制限')rule.count=num(count);else if(!/秒/.test(delay))throw Error('무제한 간격 없음 '+n);
  if(delay!=='－'){const d=delay.replace('秒','').split('～').map(sec);rule.delay=[d[0],d[1]??d[0]];}
  if(/\bBOSS\b/.test(c[0]))rule.boss=true;rules.push(rule);
 }
 out.push({n,hp:num(head[1]),width:num(head[2]),max:num(head[3]),xp:num(head[4]),rules});
}
fs.writeFileSync(path.join(root,'tower-106.js'),'// 풍운 냥코탑 1~'+FLOORS+'층: scripts/build-tower106.cjs 가 만든다. 원작 성 체력·최대 출현 수·XP·출현표 그대로.\nconst TOWER106_STAGES=[\n'+out.map(s=>' '+JSON.stringify(s)).join(',\n')+'\n];\n'+fs.readFileSync(path.join(__dirname,'tower106-registration.txt'),'utf8'));
for(const s of out)console.log(s.n,s.rules.map(r=>r.type+(r.boss?'★':'')+'@'+r.mag+'×'+(r.count??'∞')+(r.at.hp?'h'+r.at.hp:'t'+r.at.t)).join(' '));
