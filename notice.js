// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.4.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-31',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.4.0 · 초생명체 강습, 풍운 냥코탑과 새로운 동료</p>
<h3>초생명체 강습</h3>
<ul><li>거대한 초생명체와 싸우는 강습 6종이 열립니다. 하나에 20단계씩, 모두 120단계입니다. 미래편 3장을 클리어하면 도전할 수 있습니다.</li><li>보스는 <b>거대 바・다레오파드</b>, <b>자이언트 블랙 빠옹</b>, <b>슈퍼 나나나난나방</b>, <b>빅 하앜마양</b>, <b>대천사 엑스엘</b>, <b>빅펜 Z</b>입니다.</li><li>강습마다 도전 횟수가 3번 있고, 30분마다 1번씩 돌아옵니다. 지면 횟수가 줄지 않습니다.</li><li>정해진 단계를 처음 클리어하면 에이드, XP, 야옹컴, 확정권, 울슈레 캣츠아이 같은 보상을 얻습니다.</li></ul>
<h3>에이드 A·B·C</h3>
<ul><li><b>에이드 A</b>는 강습 도전 횟수를 1번 회복합니다.</li><li>에이드로 닫혀 있는 요일 스테이지도 열 수 있습니다. 1단계는 A, 2단계는 B, 3단계부터는 C가 필요합니다.</li><li>강습 보상으로 얻거나 XP로 살 수 있습니다.</li></ul>
<h3>풍운 냥코탑</h3>
<ul><li>한 층씩 올라가는 탑 1~20층이 열립니다. 세계편 1장을 클리어하면 시작할 수 있고, 11층은 세계편 3장, 16층은 미래편 2장을 클리어해야 합니다.</li><li>층마다 처음 클리어할 때 보상을 얻습니다.</li><li><b>염마대왕</b>, <b>배틀 쿠마쵸</b>, <b>펭 선인</b>, <b>부엉큘라</b> 등 새로운 적 20종이 나타납니다.</li></ul>
<h3>새로운 동료 2명</h3>
<ul><li><b>타이리언 퍼플</b> (울트라 슈퍼 레어, 복싱즈): 악마와 빨간 적의 공격을 잘 버티고, 자주 날려버립니다.</li><li><b>오커</b> (울트라 슈퍼 레어, 아이언즈): 초생명체에게 강하고, 에이리언과 빨간 적을 느리게 합니다. 느리게, 공격력 다운, 날려버리기를 막습니다.</li></ul>
<h3>새로운 3진 3명</h3>
<ul><li><b>고대 향료의 조향장 바닐라</b>: 고대종에게도 엄청 강하고, 에이리언과 고대종을 반드시 3초 멈춥니다. 저주와 정지를 막습니다.</li><li><b>고대 보석의 명장 에메랄드</b>: 고대종에게 엄청 강하고, 30% 확률로 세 배 피해를 줍니다. 저주를 막습니다.</li><li><b>고대 호박의 수호자 앰버</b>: 고대종과 좀비에게도 초데미지를 주고, 좀비가 되살아나지 못하게 합니다.</li></ul>
<h3>고대 개다래 씨앗</h3>
<ul><li>신레전드 각 장의 마지막 맵을 처음 클리어하면 1개, 다시 클리어하면 30% 확률로 1개를 얻습니다. 이미 클리어한 장의 씨앗은 접속하면 받습니다.</li><li>바닐라, 에메랄드, 앰버의 3진 진화에 고대 개다래 3개와 고대 씨앗 5개가 필요합니다.</li></ul>
<h3>정규 레어 본능 21명</h3>
<ul><li>한 명당 4~5개의 본능이 생겼습니다. 이제 정규 레어 41명 모두 본능이 있습니다.</li><li>스모크, 미드나잇, 쿠퍼, 모스, 탄, 민트시안, 스칼렛, 플레임, 라일락, 실버, 마룬, 네이비, 베이비 핑크, 화이트, 메이플, 라바, 퓨전 크림, 민들레, 마젠타, 클로버, 콘</li></ul>
<h3>새로운 콤보 7개</h3>
<ul><li><b>흙을 빚는 사람들</b> (셀라, 테라코타): 공격력 +20%</li><li><b>유적 조사단</b> (오커, 엄버): 체력 +20%</li><li><b>보랏빛 염료</b> (타이리언 퍼플, 시슬): 생산 대기시간 -1.73초</li><li><b>차가운 디저트</b> (셔벗, 피스타): 느려지는 시간 +20%</li><li><b>먹과 고철의 방어선</b> (인디아 잉크, 러스트, 네온 블루): 체력 +30%</li><li><b>진주 포탄</b> (펄): 대포 충전 시간 -20초</li><li><b>푸드 러쉬 장날</b> (캔디, 애플 블로섬, 위트): 새 효과 <b>회계력 업</b>. 적을 쓰러뜨려 받는 돈 +20%</li></ul>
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
