// 마계편 신규 적 9종: 원작 수치, 악마 실드, 실드 브레이커, 데스 열파, 기존 내용 유지.
const fs=require('fs'),assert=require('assert/strict'),make=require('./full-harness.cjs'),added=['enemies-100-atlases.js','enemies-100.js'],stages='aku-stages-100.js';
const before=make({addons:make.DEFAULT_ADDONS.filter(f=>f!==stages&&!/true-legend10[123]|-10[2-8]|zombie-cosmos2/.test(f)&&!added.includes(f))}),b={n:JSON.stringify(before.stageList),units:JSON.parse(JSON.stringify(before.units))};
const e=make({addons:make.DEFAULT_ADDONS.filter(f=>f!==stages&&!/true-legend10[123]|-10[2-8]|zombie-cosmos2/.test(f)),extraSetup:`globalThis.__t={fire,update,badges:codexTraitBadges,atlases:NEW_ATLASES,names:UNIT_NAMES,list:ENEMIES100,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,surge:updateSurges,cannon:fireCannon,max:shieldMax100};`}),h=globalThis.__t;
assert.equal(JSON.stringify(e.stageList),b.n);for(const id of Object.keys(b.units))assert.deepEqual(JSON.parse(JSON.stringify(e.units[id])),b.units[id],id);
// 원작 정보 쪽과 대조
const db={devilwan:554,infernyoro:555,guiltypeng:557,akubehemoth:559,akkuma:560,magaou:561,mamon:572,himamon:573,jagando:574},num=x=>Number(x.replace(/,/g,'')),near=(a,x,m)=>assert(Math.abs(a-x)<.006,m+' '+a+' '+x);
for(const [id,no]of Object.entries(db)){
 const t=fs.readFileSync('reference-sheets/content100/enemy-'+no+'.html','utf8').replace(/<(script|style)[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'|').replace(/\s+/g,' ').replace(/(\| ?)+/g,'|'),s=e.units[id],g=r=>t.match(r)?.slice(1);
 const i=t.lastIndexOf('倍率リセット'),p=t.slice(i),q=r=>p.match(r)?.slice(1);
 assert.equal(s.hp,num(q(/体力\|([\d,]+)/)[0]),id+' 체력');assert.equal(s.atk,num(q(/攻撃力\|([\d,]+)/)[0]),id+' 공격');assert.equal(s.knockbacks,num(q(/KB\|(\d+)/)[0]));near(s.interval,+q(/攻撃頻度\|([\d.]+)秒/)[0],id+' 간격');near(s.windup,+q(/攻撃発生\|([\d.]+)秒/)[0],id+' 선딜');
 near(s.speed,+q(/速度\|(\d+)/)[0]*.5367,id);near(s.range,+q(/射程\|(\d+)/)[0]*.034,id);assert.equal(!!s.area,q(/範囲\|(単体|範囲)/)[0]==='範囲');assert.equal(s.reward,Math.round(num(q(/お金\|([\d,]+)/)[0])/3.95),id+' 돈');
 const sh=q(/悪魔シールド HP\|([\d,]+)\|（KB時 HP\|([\d,]+)/);if(sh){assert.equal(s.shield.hp,num(sh[0]));assert.equal(s.shield.hp*s.shield.regen,num(sh[1]));}else assert(!s.shield);
 const ds=q(/(\d+)％の確率\|でLv(\d)デス烈波[\s\S]*?発生範囲(\d+)～(\d+)/);if(ds){const d=s.deathSurge;assert.deepEqual([d.chance*100,d.level],[+ds[0],+ds[1]]);near(d.start,ds[2]*.034,id);near(d.end,ds[3]*.034,id);}else assert(!s.deathSurge);
 const back=q(/範囲 ?-(\d+)～(\d+)/);if(back){near(s.backRange,back[0]*.034,id);near(s.zoneMax,back[1]*.034,id);}else assert(!s.backRange);
 assert(fs.existsSync(h.atlases[id].sheet.split('?')[0]));
}
const g=e.getGame();Object.assign(g,{running:true,ended:false,elapsed:1,spawnRules:[],surges:[],deathSurges:[]});h.random(.99);
const unit=(type,ally,x,o,hp)=>{const s={...e.units[type],...o};return {type,ally,x,stats:s,hp:hp??s.hp,max:hp??s.hp,kb:0,kbTime:0,hurtTime:0,atkCd:99,animTime:0,attackTime:0,flashTime:0,el:h.el()};},red=(x,o)=>unit('red',true,x,{knockbacks:1,...o},1e8);
const mez=red(30,{slowChance:1,slowDuration:5,freezeChance:1,freezeDuration:5,atkDownPct:.5,atkDownDuration:5,curseChance:1,curseDuration:5,blowChance:1});
// 실드: 흡수, 넘친 피해 버림, 상태이상·밀치기 막음
h.random(0);{const v=unit('devilwan',false,20);g.units=[v,mez];e.damage(v,4000,mez);assert.equal(v.hp,4500);assert.equal(v.shieldHp,500);assert(!v.freezeUntil&&!v.slowUntil&&!v.atkDownUntil&&!v.cursedUntil&&!(v.kbTime>0));
 e.damage(v,999999,mez);assert.equal(v.hp,4500,'넘친 피해');assert.equal(v.shieldHp,0);assert(!v.freezeUntil);
 const p=red(31);e.damage(v,1600,p);assert.equal(v.hp,2900);assert.equal(v.kb,1);assert.equal(v.shieldHp,2250,'KB 재생');
 v.kbTime=0;v.freezeUntil=9;e.damage(v,2250,p);assert.equal(v.freezeUntil,9,'걸린 상태이상 유지');v.kbTime=0;e.damage(v,99999,p);assert.equal(v.hp,0,'쓰러지면 재생 없음');assert.equal(v.shieldHp,0);}
// 배율
{const v=unit('akkuma',false,20,{hp:225000},225000);assert.equal(h.max(v),750000,'300%');}
// 100% 재생, 한 번도 밀려나지 않는 적
{const v=unit('magaou',false,20),p=red(31);g.units=[v,p];e.damage(v,322000,p);e.damage(v,230000,p);assert.equal(v.shieldHp,322000);const a=unit('akubehemoth',false,20);e.damage(a,800000,p);e.damage(a,379999,p);assert.equal(a.hp,1);assert.equal(a.shieldHp,0);}
// 실드 브레이커: 바로 깨고 피해·효과가 들어감, 확률 실패 시 일반 흡수
{const v=unit('mamon',false,20),s=red(30,{shieldBreak:1,slowChance:1,slowDuration:5});g.units=[v,s];e.damage(v,1000,s);assert.equal(v.shieldHp,0);assert.equal(v.hp,679000);assert(v.slowUntil>1);const w=unit('mamon',false,20);h.random(.6);s.stats.shieldBreak=.5;e.damage(w,1000,s);assert.equal(w.hp,680000);assert.equal(w.shieldHp,1199000);}
// 다른 적·아군은 그대로
{const v=unit('hellgorilla',false,20),p=red(31);h.random(.99);e.damage(v,1000,p);assert.equal(v.hp,84000);assert.equal(v.shieldHp,undefined);}
// 데스 열파: 확률, 늦은 발생, 레벨, 약화를 이어받지 않음, 느리게 부여, 열파 무효
{const n=()=>g.surges.length,kill=(t,r,o)=>{g.surges=[];g.deathSurges=[];const v=unit(t,false,20,o);v.atkDownUntil=99;v.atkDownMult=.5;g.units=[v];h.random(r);e.damage(v,1e9,red(31));assert.equal(v.hp,0,t);assert.equal(n(),0);return v;};
 kill('infernyoro',.6);assert.equal(g.deathSurges.length,0);kill('infernyoro',.4);assert.equal(g.deathSurges.length,1);
 kill('guiltypeng',.49);const a=red(20+700*.034,{speed:0}),i=red(20+700*.034,{speed:0,surgeImmune:true});a.ally=i.ally=true;g.units=[a,i];
 h.update(.01);assert.equal(n(),0);for(let k=0;k<48;k++)h.update(1/60);assert.equal(n(),1,'0.7초 뒤');const sg=g.surges[0];assert.equal(Math.round(sg.dur/sg.tick),3,'3레벨');assert.equal(sg.dmg,4200);
 for(let k=0;k<150;k++)h.update(1/60);assert.equal(Math.round(1e8-a.hp),12600,'3번 피해');assert(a.slowUntil>1);assert.equal(i.hp,1e8,'열파 무효');assert.equal(n(),0);}
// 실드 위에 쓰러지지 않은 적은 데스 열파 없음
{g.deathSurges=[];const v=unit('akkuma',false,20);g.units=[v];e.damage(v,1e9,red(31));assert.equal(v.hp,75000);assert.equal(g.deathSurges.length,0);}
// 자간드: 3연타 6,000·6,000·24,000, 열파는 3타에서만 30%
{g.deathSurges=[];const v=unit('jagando',false,40),p=red(50,{speed:0});const run=r=>{g.surges=[];g.units=[v,p];p.hp=1e8;const o=[];v.stats.hits.forEach(x=>{const b=p.hp,n=g.surges.length;h.random(r);v.currentHit=x;h.fire(v,undefined,x.share);v.currentHit=null;o.push([Math.round(b-p.hp),g.surges.length-n]);});return o;};assert.deepEqual(run(.29),[[6000,0],[6000,0],[24000,1]]);assert.equal(Math.round(g.surges[0].dmg),24000);assert.deepEqual(run(.31),[[6000,0],[6000,0],[24000,0]]);assert.deepEqual(v.stats.hits.map(x=>Math.round(x.at*30)),[20,35,108]);p.x=40-500*.034+.1;assert.equal(run(.9)[0][0],6000,'뒤 500');p.x=40-500*.034-.2;assert.equal(run(.9)[0][0],0,'뒤 500 밖');g.surges=[];}
console.log(Object.keys(db).map(id=>h.names[id]+': '+h.badges(e.units[id]).join(' · ')).join('\n'));
console.log('통과: 9종 원작 수치, 실드·재생·배율·브레이커, 데스 열파, 기존 적·맵 그대로');process.exit(0);
