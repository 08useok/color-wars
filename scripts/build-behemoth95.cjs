// 초수 토벌 12맵(/stage/031/000~002, 각 1~4구역)을 원작 출현표 그대로 behemoth-stages-95.js 로 만든다. 900초 시간제한용 간판 아가씨(023)는 다른 맵처럼 뺀다.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),ref=path.join(root,'reference-sheets/content95');
const map={...require(path.join(root,'reference-sheets/content89/enemy-map.json')),...require(path.join(root,'reference-sheets/truelegend89b/enemy-map.json')),556:'cerberose',558:'hellgorilla',605:'wilddoge',606:'duckjaw',607:'owlhazuku',608:'scissorrex',609:'giantbunny'};
const AREAS=[{id:'jungle',name:'가푸라 밀림',zone:'다습 수해 지역',flag:'🌴',sky:'#cfe3c4',land:'#6f8f5a'},{id:'desert',name:'비시니 사막',zone:'건조 황야 지역',flag:'🏜️',sky:'#f3dfb4',land:'#c9a66a'},{id:'volcano',name:'르웨이 화산',zone:'작열 갱도 지역',flag:'🌋',sky:'#e7bda6',land:'#7d5a52'}];
const text=h=>h.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(),num=s=>Number(s.replace(/[^\d.]/g,'')),sec=s=>Math.round(Number(s)*30)/30;
const out=[];
for(const [a,area]of AREAS.entries())for(let n=1;n<=4;n++){
 const h=fs.readFileSync(path.join(ref,`stage-031-00${a}-00${n}.html`),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),t=text(h);
 const head=t.match(/消費統率力 ([\d,]+) 城体力 ([\d,]+) ステージ幅 ([\d,]+) 敵の最大出現数 ([\d,]+) 獲得XP ([\d,]+)/);if(!head)throw Error('head '+a+'-'+n);
 const rules=[];
 for(const row of h.match(/<tr[\s\S]*?<\/tr>/g)){
  const c=[...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>text(m[1]));const id=c[0]?.match(/^0(\d{3})\b/)?.[1];if(!id||c.length<5)continue;
  if(id==='023')continue;const type=map[id];if(!type)throw Error('적 없음 '+c[0]);
  const i=c.findIndex(x=>/％ [\d,]+％/.test(x)),mags=c[i].match(/([\d,]+)％ ([\d,]+)％/).slice(1).map(num);if(mags[0]!==mags[1])throw Error('배율 다름 '+c[i]);
  const [count,first,delay]=c.slice(i+1),start=first.match(/^戦闘開始 ([\d.,]+)秒$/),castle=first.match(/^城体力 (\d+)％$/);if(!start&&!castle)throw Error('첫 출현 '+first);
  const rule={type,at:start?{t:sec(num(start[1]))}:{hp:num(castle[1])},mag:mags[0]};
  if(count!=='無制限')rule.count=num(count);else if(!/秒/.test(delay))throw Error('무제한 간격 없음');
  if(delay!=='－'){const d=delay.replace('秒','').split('～').map(sec);rule.delay=[d[0],d[1]??d[0]];}
  if(/BOSS/.test(c.slice(0,i).join(' ')))rule.boss=true;rules.push(rule);
 }
 out.push({area:a,n,name:area.zone+' '+n,hp:num(head[2]),width:num(head[3]),max:num(head[4]),xp:num(head[5]),source:`https://battlecats-db.com/stage/031/00${a}/00${n}.html`,rules});
}
const code=fs.readFileSync(path.join(__dirname,'behemoth95-registration.txt'),'utf8');
fs.writeFileSync(path.join(root,'behemoth-stages-95.js'),'// 초수 토벌 12맵: scripts/build-behemoth95.cjs 가 만든다. 원작 성 체력·최대 출현 수·XP·출현표 그대로.\nconst BEHEMOTH95_AREAS='+JSON.stringify(AREAS)+';\nconst BEHEMOTH95=[\n'+out.map(s=>' '+JSON.stringify(s)).join(',\n')+'\n];\n'+code);
console.log(out.map(s=>s.name+' '+s.rules.length).join(', '));
