// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='8.10.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-07',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v8.10.0 · 진화와 재강림 업데이트</p>
<h3>새로운 3단 진화</h3>
<p>탠·올리브·메이플·플레임·스칼렛·쿠퍼·민트시안·미드나이트·다크 라일락·허브 민트·검도 네이비·연금 퍼플·스모크·애쉬와 크리스프의 3단 진화를 추가했습니다. 전용 외형과 전투 모션, 진화 조건을 확인하세요.</p>
<h3>본능과 전투 개선</h3>
<ul><li>베이지와 골드에 본능을 추가했습니다.</li><li>퓨전 크림 3진의 공격 간격을 0.1초로, 다크 라일락 3진을 1초와 확정 크리티컬로 강화했습니다.</li><li>아군이 같은 적을 공격할 때 서로 공격을 기다리던 문제와 짧은 공격 간격에서 타격이 지연되던 문제를 수정했습니다.</li></ul>
<h3>신규 스테이지</h3>
<p>사이클론 재강림 6개 스테이지와 신레전드 스토리 3개 장·18개 스테이지를 추가했습니다. 재강림 보상으로 허브 민트·검도 네이비·연금 퍼플의 3단 진화 권한을 얻을 수 있습니다.</p>
<h3>덱과 도감</h3>
<ul><li>덱 1·덱 2처럼 여러 덱을 저장하고 전환할 수 있습니다.</li><li>아군 콤보를 총 150개로 확장하고 검색·필터 기능을 추가했습니다.</li><li>모든 아군의 총평을 역할·장점·단점·활용 상황 중심으로 정리했습니다.</li></ul>
<h3>오류 수정</h3>
<ul><li>업데이트 후 일부 캐릭터의 추가 레벨·캣츠아이·덱이 복원되지 않던 문제를 수정했습니다.</li><li>스타 에이리언 보물의 장별 누적 억제 효과와 일부 우주편 출격 제한을 수정했습니다.</li><li>일부 기믹 스테이지의 출현 수 제한과 보스 대기 판정을 수정했습니다.</li></ul>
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
