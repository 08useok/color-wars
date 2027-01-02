// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.5.0';
const NOTICE={version:GAME_VERSION,date:'2027-01-02',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.5.0 · 신레전드 41~43장, 우주편 3장 좀비 침공과 그래스</p>
<h3>신레전드 41~43장</h3>
<ul><li><b>아롱사태 선포</b>, <b>천년수 명산</b>, <b>무드 비치</b> 18맵이 열립니다.</li><li>새로운 적 <b>초 고대수 나라</b>, <b>꼬맹이 멍뭉이</b>, <b>고대 병기 개복치</b>가 나타납니다.</li><li>각 장의 마지막 맵에서 고대 개다래와 고대 개다래 씨앗을 얻을 수 있습니다.</li></ul>
<h3>우주편 3장 좀비 침공</h3>
<ul><li>우주편 3장을 모두 클리어하면 48맵에 좀비가 침공합니다. <b>빅뱅</b>은 나머지 47맵을 깨야 열립니다.</li><li>새로운 적 <b>메가 메에메에</b>, <b>안드로메 타조</b>가 나타납니다.</li></ul>
<h3>새로운 동료</h3>
<ul><li><b>그래스</b> (EX): 신레전드 42장 마지막 맵 <b>천수를 누리는 정상</b>을 처음 클리어하면 반드시 얻습니다. 고대종에게 강하고 고대종의 공격력을 낮춥니다. 저주, 파동, 열파를 막습니다.</li></ul>
<h3>새로운 3진 2명</h3>
<ul><li><b>푸른 챔피언 사파이어</b>: 맞은 적을 속성과 상관없이 반드시 날려버립니다. 준비 동작이 없어지고, 공격과 이동이 빨라집니다.</li><li><b>장미 정원의 여주인 로즈</b>: 세 번 연속 공격하며, 맞은 적을 속성과 상관없이 반드시 느리게 하고 공격력을 낮춥니다. 50% 확률로 저주를 걸고, 30% 확률로 베리어와 실드를 부숩니다. 저주를 막습니다.</li><li>진화에는 고대 개다래 3개와 고대 씨앗 5개가 추가로 필요합니다.</li></ul>
<h3>바뀐 점</h3>
<ul><li>레전드와 신레전드에서 적 성이 공격받으면 나오는 적과 보스가 원작보다 늦게 나오던 문제를 고쳤습니다. 이제 바로 나옵니다.</li><li>레전드 12맵에 빠져 있던 적을 원작대로 넣었습니다. <b>미스터리 서클</b>, <b>낙원의 생물들</b>, <b>링링 방풍림</b>, <b>크림슨 광장</b>, <b>폴터가이스트리트</b>, <b>섹시 스캔들</b>에는 보스도 나옵니다.</li><li>위 두 가지 때문에 일부 맵이 전보다 어려워질 수 있습니다.</li></ul>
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
