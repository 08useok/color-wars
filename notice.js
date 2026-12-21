// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.0.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-21',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.0.0 · 마계편</p>
<h3>마계편</h3>
<ul><li>우주편 3장을 클리어하면 새로운 이야기 <b>마계편</b>이 열립니다. 모두 49맵입니다.</li><li>30번째 <b>마계 화산</b>에는 <b>신관 마몬</b>, 마지막 <b>달</b>에는 <b>대신관 마몬</b>이 기다립니다.</li><li><b>마계의 제단</b>: 마계편에서는 동료 레벨이 낮게 제한되고 플러스 레벨이 적용되지 않습니다. 맵을 처음 클리어할 때마다 제한이 1씩 올라갑니다.</li><li>마지막 맵을 처음 클리어하면 확정권 10장과 에픽 개다래 1개를 받습니다.</li></ul>
<h3>파괴신 자간드 습격</h3>
<ul><li>마계편 49맵을 모두 클리어하면 마계 화산에 <b>파괴신 자간드</b>가 나타납니다.</li><li>승리하면 제단의 봉인이 풀려 레벨 제한이 사라지고, 확정권 10장을 받습니다.</li></ul>
<h3>새로운 적</h3>
<ul><li>악마: <b>데빌 멍뭉이</b>, <b>인페르 낼름이</b>, <b>길티 펭</b>, <b>악마 베헤모스</b>, <b>악마 각하</b>, <b>마아왕</b>, <b>신관 마몬</b>, <b>대신관 마몬</b>, <b>파괴신 자간드</b>.</li><li><b>악마 실드</b>: 실드가 남아 있는 동안 피해와 정지·느리게 같은 효과를 막습니다. 밀려나면 다시 생기기도 합니다.</li><li><b>데스 열파</b>: 일부 악마는 쓰러질 때 열파를 남깁니다.</li></ul>
<h3>새로운 울트라 슈퍼 레어</h3>
<ul><li><b>섀도</b> (인스톨 연합): 먼 거리의 악마에게 초데미지를 주고, 열파를 맞지 않습니다. 2진이 되면 악마 실드를 바로 깹니다.</li></ul>
<h3>새로운 3진</h3>
<ul><li><b>퇴마 탐정 데님</b>: 검은 적과 악마에게 엄청 강하고, 열파를 맞지 않습니다.</li><li><b>거미 왕 모브</b>: 떠있는 적과 악마를 반드시 멈춥니다.</li><li><b>실드 파괴자 네이비</b>: 에이리언과 악마에게 초데미지를 주고, 50% 확률로 악마 실드를 바로 깹니다.</li></ul>
<h3>새로운 본능</h3>
<ul><li><b>피치</b>: 악마 맷집, 열파 무효, 체력 증가, 생산 시간 감소.</li><li><b>다크 라일락</b>: 파동 무효, 공격력 증가, 생산 시간 감소, 가격 감소.</li><li><b>살몬</b>: 열파 무효, 정지 확률 증가, 체력·공격력 증가.</li></ul>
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
