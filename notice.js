// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.3.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-18',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.3.0 · 앞길을 가로막는 자들</p>
<h3>신 레전드 34~36장</h3>
<ul><li>DNA 과수원, 고대 나무의 미궁, 앞길을 가로막는 자들의 성이 열립니다. 모두 18개 스테이지입니다. 33장을 ★1로 모두 클리어하면 순서대로 열립니다.</li></ul>
<h3>신 레전드 31~33장 변경</h3>
<ul><li>적 출현과 적 성 체력을 원작과 같게 바꾸었습니다. 장 이름도 공포 극장, 다이버 도시, 나시고・렝으로 바뀝니다. 이미 클리어한 기록은 그대로 유지됩니다.</li></ul>
<h3>신규 적</h3>
<ul><li><b>보이 보어</b>: 빠르게 달려와 5레벨 소파동을 냅니다.</li><li><b>폭시</b>: 아주 먼 곳까지 공격하고 열파를 만듭니다.</li><li><b>Mr.머</b>: 공격할 때마다 소파동을 냅니다. 잘 밀리지 않습니다.</li><li><b>분노의 블랙 고릴라저씨</b>: 빠르게 공격하며 움직임을 멈춘다를 무효로 합니다.</li><li><b>고대 화염신 드론</b>: 단 한 번 공격하고 사라집니다. 맞은 아군은 40초 동안 공격력이 1%가 됩니다.</li></ul>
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
