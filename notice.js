// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.1.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-15',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.1.0 · 한밤의 꿈시계</p>
<h3>새로운 강림 ‘한밤의 꿈시계’</h3>
<ul><li>미래편 1장을 클리어하면 ‘잠들지 않는 종소리’에 도전할 수 있습니다. 적 성 체력이 99% 이하로 떨어지면 꿈꾸는 맥이 등장합니다. 긴 사거리의 정지 공격을 준비하는 동안 밀쳐내세요.</li><li>클리어 시 XP 3,800을 받고, 30% 확률로 레어 유모차 라임을 획득합니다. 이미 보유한 캐릭터는 다시 지급되지 않습니다.</li><li>유모차 라임은 무속성 적의 공격에 강합니다. 범위 안의 무속성 적을 밀치고 1초간 멈춥니다. 2단 진화하면 음료 카트 라임이 됩니다.</li></ul>
<h3>3단 진화 4종 추가</h3>
<ul><li>마룬은 공격력이 3배가 되고 파동을 무효화합니다. 빨간 적을 확정으로 느리게 하고 50% 확률로 공격력을 낮춥니다.</li><li>실버는 체력이 1.5배, 공격력이 2배가 됩니다. 공격을 시작하는 거리는 같고 타격 범위가 앞으로 30 늘어납니다.</li><li>플럼은 사거리가 50 늘어나고 범위 안의 천사에게 확정으로 공격력 다운을 겁니다. 안쪽 사각지대는 유지됩니다.</li><li>차콜은 체력과 공격력이 각각 1.5배가 됩니다. 검은 적과 고대종의 공격 간격을 늘리고 50% 확률로 밀쳐냅니다.</li></ul>
<h3>본능 추가</h3>
<ul><li>바이올은 고대종을 느리게 할 수 있습니다. 최대 강화 시 공격 간격과 가격이 각각 20% 줄고 공격력은 100%, 이동 속도는 20% 증가합니다.</li><li>하시엔다는 고대의 저주 무효를 배우고 떠 있는 적에게도 초데미지를 줄 수 있습니다. 공격력은 최대 20% 증가하며 밀치기 본능을 배우면 초데미지 대상에게 확정으로 발동합니다.</li></ul>
`};
function showNotice(){
 document.querySelector('.notice-overlay')?.remove();
 const o=document.createElement('div');o.className='notice-overlay';
 o.innerHTML=`<div class="notice-box" role="dialog" aria-label="업데이트 공지"><div class="notice-head"><b>${NOTICE.title}</b><small>${NOTICE.date}</small></div><div class="notice-body">${NOTICE.html}</div><button class="notice-ok">확인</button></div>`;
 const close=()=>{o.remove();try{localStorage.setItem('red-battle-notice-v1',NOTICE.version)}catch{}};
 o.querySelector('.notice-ok').onclick=close;o.onclick=e=>{if(e.target===o)close()};
 document.body.append(o)}
(function initVersion(){
 const badge=document.querySelector('.game-version');
 if(badge){badge.textContent=`v${GAME_VERSION}`;badge.title=`게임 버전 v${GAME_VERSION}`}
 const actions=document.querySelector('.stage-heading-actions');
 if(actions&&!document.getElementById('noticeBtn')){const b=document.createElement('button');b.id='noticeBtn';b.textContent='공지';b.onclick=showNotice;actions.prepend(b)}
 let seen=null;try{seen=localStorage.getItem('red-battle-notice-v1')}catch{}
 // 처음 접속한 계정(클리어 기록 없음)에게는 업데이트 공지를 띄우지 않고 최신 버전으로 읽은 것으로 처리한다(튜토리얼이 가려지지 않도록). 공지 버튼으로는 계속 볼 수 있다.
 if(seen!==NOTICE.version){if(cleared.length)showNotice();else{try{localStorage.setItem('red-battle-notice-v1',NOTICE.version)}catch{}}}
})();
