// 10.1 워프·베리어·악마 실드·파동 스토퍼의 원작 그림. 규칙은 각 파일(zombie-completion·game·cannon·cannon-loadout·enemies-100·wave-blast-101)에 있다.
// 베리어와 실드는 맞을 때만 보인다. kind: hit(막음)·crack(깨짐)·pierce(브레이커로 부숨).
const GUARD101={hit:.25,broken:.45,warp:.5};
if(typeof Image==='function')GUARD101.images=['barrier','barrier-pierce','shield','shield-pierce','warp-blue','warp-orange','wave-stop'].map(n=>{const i=new Image();i.src='assets/guard101/'+n+'.webp?v=1';return i;});
function guardFx101(u,name,kind){
 if(!u.el)return;
 u.shieldFxEl?.remove();
 const el=u.shieldFxEl=document.createElement('span');el.className='guard101 guard101-'+name+(kind==='pierce'?'-pierce':'')+(kind==='hit'?'':' guard101-break');
 const a=NEW_ATLASES[u.type],f=a?.walk?.[0],size=f?Math.max(48,Math.min(150,Math.max(f[2],f[3])*a.scale*1.15)):60;
 el.style.width=el.style.height=size+'px';el.style.left=(f?a.left+(f[2]/2-(f[4]||0))*a.scale:21)+'px';u.el.append(el);
 u.shieldFxUntil=game.elapsed+(kind==='hit'?GUARD101.hit:GUARD101.broken);// 지우기는 enemies-100.js의 update가 한다
}
const barrierUp101=v=>!!v&&!v.ally&&!!v.stats?.barrier&&!v.barrierBroken;
const barrierFx101=(u,kind)=>guardFx101(u,'barrier',kind);
shieldFx100=(u,kind)=>guardFx101(u,'shield',kind);
// 워프 문: 사라지는 자리는 파랑, 나타나는 자리는 주황
function warpFx101(x,color){
 const el=document.createElement('span');el.className='warp101 warp101-'+color;el.style.left=x+'%';unitsEl.append(el);game.effects.push({el,time:GUARD101.warp});
}
waveBlockFx=function(b){
 const el=document.createElement('span');el.className='wave-stop101';el.style.left=b.x+'%';unitsEl.append(el);game.effects.push({el,time:.6});
};
