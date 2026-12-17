// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.2.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-17',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.2.0 · 다시 울리는 종소리</p>
<h3>신규 울트라 슈퍼 레어</h3>
<ul><li>글라스 군단에 이리드가 합류합니다. 범위 공격에 적중한 무속성·검은 적의 공격력이 3.5초 동안 절반으로 감소합니다. 울트라·하이퍼 고양이 축제에도 등장합니다.</li></ul>
<h3>3단 진화와 본능</h3>
<ul><li>민들레는 사거리 400의 범위 공격으로 검은 적 무리를 늦춥니다. 출격 비용이 340원에서 270원, 생산 대기가 9초에서 6초로 줄어듭니다.</li><li>포레스트는 천사·고대종에게 엄청 강하고 두 속성을 50% 확률로 밀쳐냅니다. 고대의 저주를 무효화합니다.</li><li>카나리는 사거리 490에서 천사를 확정으로 정지시킵니다. 기본 정지 시간은 3초입니다.</li><li>그레이는 체력과 공격력이 두 배가 됩니다. 파동이 5레벨 확정 열파로 바뀌고, 직접 공격과 열파로 적을 밀쳐냅니다.</li><li>코발트는 워프 무효와 배리어 브레이커 100%를 배울 수 있습니다. 브라운은 파동·밀치기 무효를 배우고 공격 간격을 최대 90% 줄일 수 있습니다.</li></ul>
<h3>스테이지</h3>
<ul><li>꿈꾸는 맥 재강림 두 곳을 추가했습니다. 기존 강림을 클리어하면 열립니다. 최종 스테이지를 클리어하면 유모차 라임 미보유자는 확정으로 획득합니다.</li><li>신 레전드 31~33장 18개 스테이지를 추가했습니다. 30장 클리어 후 순서대로 열립니다.</li><li>스페셜 탭에 무속성 티어 시험 맵을 추가했습니다.</li></ul>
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
