// 10.3 첫 화면: 새로고침하면 세계편·미래편·우주편·마계편·레전드(스페셜 포함) 중 하나를 먼저 고른다.
// 고른 종류의 장 탭만 보여 주고, '스테이지 종류' 버튼으로 언제든 다시 고른다. 전투·저장·해금 규칙은 그대로다.
(()=>{
 const tabs=document.getElementById('chapter1Tab')?.parentElement,battle=document.getElementById('lobbyBattle');if(!tabs||!battle)return;
 const GROUPS=[
  {id:'world',name:'세계편',icon:'🌏',text:'한국에서 달까지',views:[1,2,3],tabs:['chapter1Tab','chapter2Tab','chapter3Tab']},
  {id:'future',name:'미래편',icon:'🛸',text:'에이리언이 나오는 일본에서 달까지',views:[5,6,7],tabs:['futureTab','future2Tab','future3Tab'],need:'세계편 3장을 모두 깨면 열려요'},
  {id:'cosmos',name:'우주편',icon:'🌌',text:'지구에서 빅뱅까지',views:[8,9,10],tabs:['cosmosTab','cosmos2Tab','cosmos3Tab'],need:'미래편 3장을 모두 깨면 열려요'},
  {id:'aku',name:'마계편',icon:'🌋',text:'동료의 레벨이 묶이는 마계',views:[11],tabs:['akuTab'],need:'우주편 3장을 모두 깨면 열려요'},
  {id:'legend',name:'레전드 스테이지',icon:'👑',text:'레전드 스토리 · 스페셜 스테이지',views:['legend'],tabs:[]}
 ];
 const groupOf=v=>GROUPS.find(g=>g.views.includes(v))||GROUPS[0];
 const stagesOf=v=>STAGES.map((_,i)=>i).filter(i=>chapterOf(i)===v);
 const isOpen=g=>g.id==='world'||g.id==='legend'||g.views.some(v=>stagesOf(v).some(i=>isUnlocked(i)||cleared.includes(i)));
 // 들어가면 아직 덜 깬 장부터 보여 준다. 다 깼으면 마지막 장.
 const firstView=g=>{const open=g.views.filter(v=>stagesOf(v).some(i=>isUnlocked(i)||cleared.includes(i)));return open.find(v=>stagesOf(v).some(i=>!cleared.includes(i)))??open.at(-1)??g.views[0];};
 const count=g=>{if(g.id==='legend')return [legendProgress[1].length,LEGEND_STAGES.length];const all=g.views.flatMap(stagesOf);return [all.filter(i=>cleared.includes(i)).length,all.length];};

 const screen=document.createElement('section');screen.id='modeSelect';screen.className='overlay hidden';screen.setAttribute('aria-label','스테이지 종류 선택');
 screen.innerHTML='<div class="mode-panel"><h1>어디로 갈까요?</h1><div class="mode-grid"></div></div>';
 document.getElementById('stageMenu').after(screen);
 const grid=screen.querySelector('.mode-grid');
 function pick(g){
  stageChapterView=g.id==='legend'?'legend':firstView(g);if(g.id==='legend')legendSub=0;
  openStages();screen.classList.add('hidden');document.getElementById('stageMenu').scrollTop=0;document.getElementById('modeBackBtn').focus({preventScroll:true});
 }
 function showModes(){
  grid.replaceChildren();const here=groupOf(stageChapterView).id;
  for(const g of GROUPS){
   const open=isOpen(g),[done,all]=count(g),b=document.createElement('button');
   b.type='button';b.className='mode-card mode-'+g.id;b.dataset.mode=g.id;b.disabled=!open;
   b.innerHTML='<span class="mode-icon" aria-hidden="true">'+(open?g.icon:'🔒')+'</span><strong>'+g.name+'</strong><span>'+(open?g.text:g.need)+'</span><small>'+done.toLocaleString()+' / '+all.toLocaleString()+' 클리어</small>';
   b.onclick=()=>pick(g);grid.append(b);
  }
  screen.classList.remove('hidden');(grid.querySelector('[data-mode="'+here+'"]:not(:disabled)')||grid.querySelector('button:not(:disabled)')).focus({preventScroll:true});
 }
 globalThis.showStageModes=showModes;

 const back=document.createElement('button');back.type='button';back.id='modeBackBtn';back.textContent='‹ 스테이지 종류';back.onclick=showModes;
 document.querySelector('#stageMenu .lobby-shortcuts').prepend(back);
 // 스페셜 스테이지는 레전드 화면에서만, 스테이지 목록 바로 아래에 보인다.
 const special=document.getElementById('lobbySpecial');if(special)battle.after(special);
 function applyGroup(){
  const g=groupOf(stageChapterView);
  for(const o of GROUPS)for(const id of o.tabs)document.getElementById(id)?.classList.toggle('mode-hidden',o!==g);
  document.getElementById('legendArrow').classList.add('mode-hidden');
  tabs.classList.toggle('mode-hidden',g.tabs.length<2);
  special?.classList.toggle('mode-hidden',g.id!=='legend');
 }
 const before=renderStageMenu;renderStageMenu=function(){const r=before.apply(this,arguments);applyGroup();return r;};
 applyGroup();
 // 처음 하는 사람(클리어 기록 없음)은 지금처럼 한국 튜토리얼 전투로 바로 시작한다.
 if(cleared.length)showModes();
})();
