// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.5.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-19',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.5.0 · 초수 토벌</p>
<h3>초수 토벌</h3>
<ul><li>초수 토벌 12맵이 추가됩니다. 특별 스테이지에서 언제든지 도전할 수 있습니다.</li><li><b>가푸라 밀림</b>: 세계편 3장을 클리어하면 열립니다.</li><li><b>비시니 사막</b>: 미래편 1장을 클리어하면 열립니다.</li><li><b>르웨이 화산</b>: 미래편 3장을 클리어하면 열립니다.</li></ul>
<h3>새로운 적</h3>
<ul><li>초수: <b>야생의 멍뭉이</b>, <b>초조수 오리쿡</b>, <b>초룡수 부엉소쩍</b>, <b>초갑수 시저렉스</b>.</li><li>악마: <b>케르베로즈</b>, <b>고릴아쿠마</b>.</li><li>빨간 적: <b>파워 엘리트래빗</b>.</li></ul>
<h3>초수 특효</h3>
<ul><li>초수에게 주는 피해가 2.5배가 되고, 받는 피해가 0.6배로 줄어듭니다. 초수의 공격을 5% 확률로 1초 동안 무효로 합니다.</li></ul>
<h3>새로운 3진</h3>
<ul><li><b>사냥꾼 카키</b>: 체력과 공격력이 오르고, 떠있는 적과 고대종에게 초데미지를 줍니다. 초수 특효가 있습니다.</li></ul>
<h3>새로운 본능</h3>
<ul><li><b>블랙</b>: 검은 적 맷집, 밀치기 무효, 체력·공격력·이동 속도 증가.</li><li><b>포레스트</b>: 초수 특효, 열파 무효, 공격력 다운 무효, 체력 증가.</li><li><b>루비</b>: 정지 대상에 악마 추가, 고대의 저주 시간 감소, 정지 시간 증가, 체력 증가.</li><li><b>라이트 크림·핫 핑크·인디고·코발트·크림</b>: 초수 특효.</li></ul>
<h3>변경과 수정</h3>
<ul><li>화면 크기를 바꾸면 성이 뒤로 밀려나던 문제를 고쳤습니다.</li></ul>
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
