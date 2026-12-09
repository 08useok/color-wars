// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='9.0.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-09',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v9.0.0 · 신규 울슈레와 상시 개다래 업데이트</p>
<h3>신규 울트라 슈퍼 레어 5명</h3>
<p>피스타·세이지·셀라·펄·오팔을 추가했습니다. 각자의 시리즈 전용 뽑기(스위츠·가든즈·인스톨 연합·워터즈·글라스 군단)와 울트라·하이퍼 고양이 축제에서 획득할 수 있습니다.</p>
<ul><li><b>피스타</b>: 무속성 적에게 초데미지를 주는 원거리 범위 딜러. 체력 30% 이하에서 공격력이 2배가 되고 파동·워프를 무시합니다.</li><li><b>세이지</b>: 무속성을 뺀 모든 속성의 적을 확정으로 느리게 하는 후방 지원. 히트백 10회로 오래 버팁니다.</li><li><b>셀라</b>: 특수 능력 없이 짧은 주기로 큰 피해를 주는 근접 개체 딜러.</li><li><b>펄</b>: 무속성 적에게 맷집이 좋고 확정 10레벨 파동을 쏘는 딜탱.</li><li><b>오팔</b>: 무속성을 뺀 모든 속성의 적에게 초데미지를 주는 원거리 범위 딜러. 파동·워프를 무시합니다.</li></ul>
<h3>새로운 3단 진화와 본능</h3>
<ul><li><b>철벽 철거대장 아이언</b>: 공격력 2배, 강화된 공격력을 그대로 싣는 2연타, 공격력 다운·정지 무효.</li><li><b>챔피언 카민</b>: 체력·공격력 2배, 빨간 적 확정 느리게 3.5초, 공격 주기 2.8초, 밀치기 무효.</li><li>크리스탈·코랄·베이비 블루 3진에 본능을 추가했습니다. 캐릭터 육성 화면에서 확인하세요.</li></ul>
<h3>신규 강림</h3>
<p><b>여왕의 비행</b>(허니 트랩)과 <b>죽은 뚱땡이 강림</b>(망자의 행진)을 추가했습니다. 미래편 1장 클리어 후 도전할 수 있고, 클리어하면 30% 확률로 각각 <b>야구 앰버</b>(슈퍼 레어)·<b>스톤 브라운</b>(레어)을 얻습니다.</p>
<h3>진화의 개다래 상시화</h3>
<p>초록·보라·빨강·파랑·노랑 개다래 맵을 날짜와 관계없이 상시로 열었습니다. 세계편 3장 클리어 후 원하는 색의 맵에 도전할 수 있으며, 기존 보유 개다래와 진화 상태는 그대로입니다.</p>
<h3>도감</h3>
<ul><li>신규 캐릭터·3진의 걷기·대기·공격·넉백 모션과 프로필, 역할과 약점을 담은 총평을 추가했습니다.</li><li>무속성을 뺀 모든 속성에 적용되는 능력은 도감에 한 줄로 표시합니다.</li></ul>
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
