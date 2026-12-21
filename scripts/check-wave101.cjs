// 10.1 파동·폭파: 레벨별 거리, 차례로 닿는 시각, 한 번만 맞기, 소파동 2배 속도, 스토퍼·무효, 폭파 3단계 배율과 시각, 능력 유지.
const assert=require('assert/strict'),e=require('./full-harness.cjs')({extraSetup:`globalThis.__t={u:unitStats,wave:launchWave,blast:launchBlast101,fx:updateWaveFx,el:()=>document.createElement('div'),random:v=>Math.random=()=>v,resolve:resolveAttack,W:WAVE101,rev:typeof codexReviewAbilities==='function'?codexReviewAbilities:null};`}),h=globalThis.__t,K=.034;
e.reset();const g=e.getGame();Object.assign(g,{running:true,ended:false,elapsed:1,spawnRules:[]});h.random(.999);
const unit=(type,ally,x,s,m={})=>({type,ally,x,stats:{...s,knockbacks:1,...m},hp:1e9,max:1e9,kb:0,kbTime:0,atkCd:9,animTime:0,attackTime:0,hurtTime:0,flashTime:0,el:h.el()}),lost=u=>1e9-u.hp,F=1/60;
// 아군 거리: 모든 형태가 레벨 공식과 같다
const want={magenta:[4,5,6],grey:[5,6,0],selenite:[3,4,4],night:[4,5,5],pearl:[10,10,10],appleblossom:[3,3,3],azure:[0,0,10],lilac:[0,0,1]};
[{level:1},{level:30},{level:30,trueForms:e.roster}].forEach((p,i)=>{e.setProfile(p);for(const id in want){const w=h.u(id).wave;if(!want[id][i]){assert(!w,id);continue;}assert.equal(w.level,want[id][i],id+(i+1)+'진');assert(Math.abs(w.reach/K-(132.5+200*w.level))<1e-6,id);}});
const D=(ally,wave)=>({...e.units[ally?'red':'gory'],atk:1000,surge:null,wave:{chance:1,mult:1,...wave}});
// 거리와 시각
for(const [ally,level,mini]of [[true,3,false],[true,10,false],[false,3,false],[false,4,true]]){
 const first=ally?332.5:467.5,max=first+200*(level-1),dir=ally?-1:1,x=ally?95:5,d=D(ally,{level,mini,reach:ally?undefined:max*K,mult:mini?.2:1}),u=unit(ally?'red':'gory',ally,x,d),near=ally?1:69;
 const at=[near,first-2,first+2,max-2,max+2],foes=at.map(r=>unit(ally?'gory':'red',!ally,x+dir*r*K,e.units[ally?'gory':'red']));g.units=[u,...foes];h.wave(u,d);for(const f of foes)assert.equal(lost(f),0,'즉시 피해 없음');
 const when=at.map(()=>null);for(let t=1;t<=180;t++){h.fx(F);foes.forEach((f,i)=>{if(when[i]===null&&lost(f))when[i]=t*F;});}
 const gap=mini?.05:.1,seg=r=>Math.max(0,Math.ceil((r-first)/200)),amt=mini?200:1000;
 foes.forEach((f,i)=>{if(at[i]>max){assert.equal(lost(f),0,'사거리 밖');return;}assert(Math.abs(lost(f)-amt)<1,'한 번만 '+lost(f));assert(Math.abs(when[i]-gap*(seg(at[i])+1))<=F+1e-6,`시각 ${at[i]} ${when[i]}`);});
 assert.equal(g.waves101.length,0);assert.equal(g.waveFx.length,0,'그림 정리');console.log(ally?'아군':'적',level+'레벨',mini?'소파동':'파동','거리',max,'시각',when.map(v=>v?.toFixed(2)).join(' '));
}
// 적 첫 파동은 67.5부터
{const d=D(false,{level:1,reach:467.5*K}),u=unit('gory',false,20,d),a=unit('red',true,20+60*K,e.units.red),b=unit('red',true,20+75*K,e.units.red);g.units=[u,a,b];h.wave(u,d);for(let i=0;i<60;i++)h.fx(F);assert.equal(lost(a),0);assert(lost(b)>0);}
// 스토퍼·파동 무효·넉백 중
{const d=D(false,{level:5,reach:1267.5*K}),u=unit('gory',false,10,d),r=e.units.red,a=unit('red',true,20,r),imm=unit('red',true,22,r,{waveImmune:true}),st=unit('red',true,30,r,{waveBlock:true}),z=unit('red',true,40,r),z2=unit('red',true,31,r);g.units=[u,a,imm,st,z,z2];h.wave(u,d);for(let i=0;i<120;i++)h.fx(F);assert(lost(a)>0);for(const v of [imm,st,z,z2])assert.equal(lost(v),0);assert(!g.inWave);}
// 만든 타격의 능력을 가진다: 나중에 stats가 바뀌어도 그 타격의 느리게가 걸린다
{const d={...D(true,{level:2}),slowChance:1,slowDuration:3},u=unit('red',true,60,d),v=unit('gory',false,50,e.units.gory);u.stats={...d,slowChance:0};u.hp=0;g.units=[u,v];h.wave(u,d);for(let i=0;i<60;i++)h.fx(F);assert(v.slowUntil>g.elapsed);assert.equal(u.stats.slowChance,0,'능력치 복구');}
// 폭파
{const d=D(true,null),u=unit('red',true,60,d);const at=[-277,-273,-178,-172,-78,-72,0,72,78,172,178,273,277],mult=r=>{r=Math.abs(r);return r<75?1:r<175?.7:r<275?.4:0;},foes=at.map(r=>unit('gory',false,50+r*K,e.units.gory)),when=at.map(()=>null);g.units=[u,...foes];h.blast(u,d,50);for(let t=1;t<=150;t++){h.fx(F);foes.forEach((f,i)=>{if(when[i]===null&&lost(f))when[i]=t*F;});}
 foes.forEach((f,i)=>{const m=mult(at[i]);assert(Math.abs(lost(f)-1000*m)<1,at[i]+' '+lost(f));if(m)assert(Math.abs(when[i]-({1:1,.7:2,.4:3})[m]/3)<=F+1e-6);});assert.equal(g.blasts101.length,0);console.log('폭파',foes.map(f=>Math.round(lost(f))).join(' '));}
// 라임: 직접 타격 뒤 폭파가 한 번 더, 빗나가면 폭파도 없다
{e.setProfile({level:30});const s=h.u('lime'),u=unit('lime',true,60,{...s,atkDownChance:0}),a=unit('gory',false,55,e.units.gory);g.units=[u,a];h.resolve(u,a);const one=lost(a);assert(one>0);for(let i=0;i<150;i++)h.fx(F);assert(Math.abs(lost(a)-one*2)<=1);a.x=30;g.blasts101=[];h.resolve(u,a);assert.equal(g.blasts101.length,0);if(h.rev)assert(h.rev(s).some(x=>x.startsWith('폭파 공격')));}
console.log('통과');process.exit(0);
