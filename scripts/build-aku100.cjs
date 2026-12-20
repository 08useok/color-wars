// 마계편 49맵(/stage/030/000/001~049)을 원작 출현표 그대로 aku-stages-100.js 로 만든다. 900초 시간제한용 간판 아가씨(023)와 성(576) 줄은 뺀다.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..'),ref=path.join(root,'reference-sheets/content100');
const read=p=>require(path.join(root,'reference-sheets',p,'enemy-map.json')),map={};
for(const [k,v]of Object.entries(read('cosmos-2')))map[k.padStart(3,'0')]=v.game;
Object.assign(map,read('content89'),read('truelegend89b'),read('content93'),{554:'devilwan',555:'infernyoro',556:'cerberose',557:'guiltypeng',558:'hellgorilla',559:'akubehemoth',560:'akkuma',561:'magaou',572:'mamon',573:'himamon',574:'jagando'});
const COUNT=Number(process.argv[2]||49),text=h=>h.replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim(),num=s=>Number(s.replace(/[^\d.]/g,'')),sec=s=>Math.round(Number(s)*30)/30;
const out=[];
function parse(n,file){
 const h=fs.readFileSync(path.join(ref,file),'utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,''),t=text(h);
 const head=t.match(/消費統率力 ([\d,]+) 城体力 ([\d,]+) ステージ幅 ([\d,]+) 敵の最大出現数 ([\d,]+) 獲得XP ([\d,]+)/);if(!head)throw Error('head '+n);
 const rules=[];
 for(const row of h.match(/<tr[\s\S]*?<\/tr>/g)){
  const c=[...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/g)].map(m=>text(m[1])),id=c[0]?.match(/^0(\d{3})\b/)?.[1];if(!id||c.length<5||id==='023'||id==='576')continue;
  const type=map[id];if(!type)throw Error('적 없음 '+n+' '+c.join('|'));
  const i=c.findIndex(x=>/％ [\d,]+％/.test(x)),mags=c[i].match(/([\d,]+)％ ([\d,]+)％/).slice(1).map(num);if(mags[0]!==mags[1])throw Error('배율 다름 '+c[i]);
  const [count,first,delay]=c.slice(i+1),start=first.match(/^戦闘開始 ([\d.,]+)秒$/),castle=first.match(/^城体力 (\d+)％$/);if(!start&&!castle)throw Error('첫 출현 '+first);
  const rule={type,at:start?{t:sec(num(start[1]))}:{hp:num(castle[1])},mag:mags[0]};
  if(count!=='無制限')rule.count=num(count);else if(!/秒/.test(delay))throw Error('무제한 간격 없음');
  if(delay!=='－'){const d=delay.replace('秒','').split('～').map(sec);rule.delay=[d[0],d[1]??d[0]];}
  if(/BOSS/.test(c.slice(0,i).join(' ')))rule.boss=true;rules.push(rule);
 }
 if(!rules.length)throw Error('빈 맵 '+n);
 return {n,hp:num(head[2]),width:num(head[3]),max:num(head[4]),xp:num(head[5]),rules};
}
for(let n=1;n<=COUNT;n++)out.push(parse(n,'stage-030-000-'+String(n).padStart(3,'0')+'.html'));
const invasion=parse(50,'stage-004-042-001.html');// 49맵을 모두 깬 뒤 마계 화산에 나타나는 파괴신 자간드 습격(/stage/004/042/001)
const code=fs.readFileSync(path.join(__dirname,'aku100-registration.txt'),'utf8');
fs.writeFileSync(path.join(root,'aku-stages-100.js'),'// 마계편(chapter 11): scripts/build-aku100.cjs 가 만든다. 원작 성 체력·최대 출현 수·XP·출현표 그대로. 출처 https://battlecats-db.com/stage/030/000/\nconst AKU100=[\n'+out.map(s=>' '+JSON.stringify(s)).join(',\n')+'\n];\nconst AKU100_BOSS='+JSON.stringify(invasion)+';\n'+code);
console.log(out.map(s=>s.n+':'+s.rules.length).join(' '));
