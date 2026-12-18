// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.4.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-18',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.4.0 · 하늘 탐사대와 푸드 러쉬</p>
<h3>하늘 탐사대</h3>
<ul><li><b>세룰</b>: 에이리언을 먼 거리에서 공격합니다. 워프와 열파를 무효로 하고 베리어를 깹니다. 2진은 크리티컬이 나옵니다.</li><li><b>페리</b>: 메탈 적에게 맷집이 좋습니다. 메탈 적을 느리게 하고 크리티컬로 공격합니다.</li><li><b>문스</b>: 긴 사거리로 고대종을 공격하고 확률로 3초 동안 멈춥니다. 고대의 저주를 무효로 합니다.</li></ul>
<h3>푸드 러쉬</h3>
<ul><li>세 명 모두 에이리언에게 맷집이 좋고 베리어를 깹니다.</li><li><b>캔디</b>: 에이리언을 밀어내고 느리게 합니다.</li><li><b>애플 블로섬</b>: 에이리언에게 초데미지를 주고 소파동을 냅니다.</li><li><b>위트</b>: 에이리언과 고대종을 멈추고 고대의 저주를 겁니다.</li></ul>
<h3>뽑기</h3>
<ul><li>하늘 탐사대와 푸드 러쉬 시리즈가 추가됩니다. 여섯 명은 울트라·하이퍼 고양이 축제에도 나옵니다. 시리즈는 12일 주기로 바뀝니다.</li></ul>
<h3>새로운 3진</h3>
<ul><li><b>벚꽃 검성 체리</b>: 범위 공격으로 바뀌고 크리티컬이 나옵니다. 밀치기와 공격력 다운을 무효로 합니다.</li><li><b>비취 가마 명장 셀라</b>: 두 번 연속으로 공격합니다. 밀치기와 공격력 다운을 무효로 합니다.</li></ul>
<h3>새로운 본능</h3>
<ul><li><b>애쉬</b>: 체력 증가, 정지 시간 감소, 에이리언 맷집.</li><li><b>라이트 크림</b>: 크리티컬 확률 증가, 이동 속도 증가, 생산 시간 감소.</li><li><b>베르디그리</b>: 공격력 증가, 열파 무효, 세 번째 공격의 밀치기 확률 증가.</li></ul>
<h3>변경과 수정</h3>
<ul><li>군악 스칼렛 2진의 공격력이 오르고 10% 확률로 크리티컬이 나옵니다.</li><li>게임을 다시 열 때 일부 캐릭터의 3진이 사라질 수 있던 문제를 고쳤습니다.</li></ul>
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
