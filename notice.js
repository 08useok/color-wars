// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.1.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-26',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.1.0 · 신레전드 37·38장과 울트라 슈퍼 레어 3진</p>
<h3>신레전드 37·38장</h3>
<ul><li><b>비틀어진 시공간</b> 6맵과 <b>대재앙의 시작</b> 1맵이 열립니다. 36장까지 ★1로 클리어하면 도전할 수 있습니다.</li><li>신레전드에 악마 <b>데빌 멍뭉이</b>가 나타납니다.</li></ul>
<h3>새로운 울트라 슈퍼 레어 3진</h3>
<ul><li><b>철거왕 브론즈</b>: 무속성·떠있는 적·악마에게 초데미지를 주고, 베리어와 악마 실드를 바로 깹니다. 에이리언도 공격하고, 워프당하지 않습니다.</li><li><b>전장의 수간호사 터콰이즈</b>: 50% 확률로 공격을 피합니다. 악마와 떠있는 적의 공격을 잘 버티고, 정지·느리게·독에 걸리지 않습니다.</li><li><b>버터 성의 주인 버터</b>: 모든 적을 반드시 느리게 하고, 파동과 열파를 맞지 않습니다.</li></ul>
<h3>새로운 본능</h3>
<ul><li><b>브릭</b>: 실드 브레이커, 악마 맷집, 열파 무효, 체력 증가.</li><li><b>탐사 민트시안</b>: 폭파 공격, 열파 피해 감소, 열파 카운터, 전방위 공격.</li><li><b>행진 옐로</b>: 공격력 다운 확률 증가, 정지 무효, 체력·공격력 증가.</li></ul>
<h3>능력을 원작 규칙과 그림으로</h3>
<ul><li><b>열파·폭파·파동·소파동</b>: 새 그림이 생겼고, 퍼지는 방식과 거리가 원작과 같아졌습니다.</li><li><b>저주·정지·워프·베리어·악마 실드·파동 스토퍼</b>: 새 그림이 생겼고 규칙이 원작과 같아졌습니다.</li><li><b>느리게</b>: 느려진 캐릭터가 전보다 더 천천히 움직입니다.</li><li><b>살아남는다</b>: 한 번 출격에 한 번만 버티고, 버티면 뒤로 밀려납니다.</li><li><b>메탈 킬러</b>: 크리티컬이 나와도 체력 비례 피해가 함께 들어갑니다.</li><li><b>영혼 공격</b>: 좀비 시체의 체력을 다 깎아야 되살아나지 못합니다.</li><li><b>회피</b>: 특정 속성의 공격을 피하는 시간이 보물로 최대 20% 길어집니다.</li><li>피해로 밀려날 때는 날려버림보다 먼저 적용됩니다.</li><li>공격력 업과 살아남는다 아이콘이 생겼습니다.</li></ul>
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
