// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.2.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-27',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.2.0 · 신레전드 39장과 새로운 동료</p>
<h3>신레전드 39장</h3>
<ul><li><b>마해역의 빅쿠라항</b> 6맵이 열립니다. 38장까지 ★1로 클리어하면 도전할 수 있습니다.</li><li>새로운 악마 <b>마두군</b>, <b>미스터 데빌</b>, <b>데빌 해마</b>가 나타납니다.</li></ul>
<h3>새로운 강림</h3>
<ul><li><b>메가 사탄</b>: 보스는 <b>데빌 사이클론</b>입니다. 세계편 3장을 클리어하면 열리고, 이기면 30% 확률로 <b>러스트</b>를 얻습니다.</li><li><b>유혹의 교향곡</b>: 보스는 <b>조종당하는 고양이 여왕</b>입니다. 마계편 49맵을 모두 클리어하면 열리고, 이기면 30% 확률로 <b>인디아 잉크</b>를 얻습니다.</li></ul>
<h3>새로운 동료</h3>
<ul><li><b>테라코타</b> (EX): 한 번 공격하고 사라집니다. 고대종을 반드시 멈추고 열파를 일으킵니다. 신레전드 35장 '신의 가면을 하사받은 자'를 처음 클리어하면 얻고, 이미 클리어했다면 바로 받습니다.</li><li><b>러스트</b> (레어): 값싸고 빨리 나오며, 악마의 공격을 잘 버팁니다.</li><li><b>인디아 잉크</b> (슈퍼 레어): 60% 확률로 검은 적과 악마의 공격력을 낮춥니다. 2진이 되면 40% 확률로 악마 실드를 바로 깹니다.</li></ul>
<h3>새로운 3진</h3>
<ul><li><b>설원의 투수 화이트</b>: 파동과 느리게를 막습니다.</li><li><b>물러서지 않는 검성 버건디</b>: 저주, 밀치기, 공격력 다운을 막습니다.</li><li><b>강철 광맥의 광부 머스터드</b>: 독, 공격력 다운, 정지를 막습니다.</li><li><b>지옥불 진압대장 탠저린</b>: 열파, 독, 저주를 막습니다.</li><li><b>만능 약학 박사 틸</b>: 독, 저주, 정지, 느리게를 막습니다.</li><li><b>대함대의 총수 로열 블루</b>: 파동, 열파, 밀치기, 워프까지 막습니다.</li><li>6명 모두 체력과 공격력도 크게 오릅니다.</li></ul>
<h3>고친 문제</h3>
<ul><li><b>좀비 보스</b>: <b>롤링 데드</b>와 <b>망자의 행진</b>에서 되살아나는 보스를 쓰러뜨려도 적 성이 부서지지 않던 문제를 고쳤습니다. 이제 보스를 한 번 쓰러뜨리면 성을 부술 수 있습니다.</li><li><b>세계편 3장 달 좀비 습격</b>: 첫 보스를 쓰러뜨린 뒤 다음 보스가 나올 때까지 성이 부서지지 않던 문제를 고쳤습니다.</li></ul>
<h3>위키</h3>
<ul><li>공략에 <b>레전드 ★4 만능 덱</b> 장이 생겼습니다.</li></ul>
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
