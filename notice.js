// Game version and the in-game update notice. Like the original, MAJOR goes up when a big story opens:
// v1 세계편 (first push, 2026-09-24) · v2 레전드 스토리 (09-30) · v3 미래편 1장 (10-03) · v4 미래편 2장 + 3진 (10-06) · v5 미래편 3장 (10-08) · v6 우주편 1장 (10-09) · v7 우주편 2장 (10-22) · v8 우주편 3장 (11-01) · v10 마계편 (12-21).
// User release rule (2026-10-18): bump PATCH for every commit-and-push release unless an explicit version is requested; do not bump twice when already prepared.
// A new NOTICE.version shows the notice once on load; the 공지 button on the stage screen reopens it.
const GAME_VERSION='10.3.0';
const NOTICE={version:GAME_VERSION,date:'2026-12-28',title:`v${GAME_VERSION} 업데이트`,html:`
<p class="notice-lead">v10.3.0 · 신레전드 40장, 강림 5맵과 새로운 동료</p>
<h3>신레전드 40장</h3>
<ul><li><b>데드 히트 랜드</b> 6맵이 열립니다. 39장까지 ★1로 클리어하면 도전할 수 있습니다.</li><li>새로운 적 <b>미드나이트 순록</b>, <b>데스 코알락교</b>, <b>레드 에나 G</b>가 나타납니다.</li></ul>
<h3>새로운 강림 5맵</h3>
<ul><li><b>치와와 백작 강림</b>: 미래편 3장을 클리어하면 열리고, 이기면 30% 확률로 <b>셔벗</b>을 얻습니다. 기본과 울트라 슈퍼 레어 캐릭터만 출격할 수 있습니다.</li><li><b>블루 임팩트</b>: 우주편 2장을 클리어하면 열리고, 이기면 30% 확률로 <b>네온 블루</b>를 얻습니다.</li><li><b>나락문</b>: 지옥문을 클리어하면 열리고, 이기면 30% 확률로 <b>시슬</b>을 얻습니다.</li><li><b>성자 뚱땡이 강림</b>: 죽은 뚱땡이 강림을 클리어하면 열리고, 이기면 30% 확률로 <b>엄버</b>를 얻습니다.</li><li><b>왕비의 비행</b>: 여왕의 비행을 클리어하면 열리고, 이기면 30% 확률로 <b>슬라임</b>을 얻습니다.</li></ul>
<h3>새로운 동료 6명</h3>
<ul><li><b>샌드</b> (울트라 슈퍼 레어, 워터즈): 악마와 빨간 적을 50% 확률로 멈추고, 악마 실드를 반드시 깹니다. 파동을 막습니다.</li><li><b>셔벗</b> (레어): 메탈 몸으로 달려가 한 번 공격하고, 무속성 적을 반드시 느리게 합니다.</li><li><b>네온 블루</b> (레어): 파동을 멈추고, 무속성 적의 공격력을 반드시 낮춥니다.</li><li><b>시슬</b> (레어): 멀리서 여러 적을 때리고, 20% 확률로 고대종을 멈춥니다.</li><li><b>엄버</b> (레어): 두 번 연달아 때리고, 고대종에게 초데미지를 줍니다.</li><li><b>슬라임</b> (레어): 때릴 때마다 반드시 5레벨 파동을 일으킵니다.</li></ul>
<h3>새로운 3진 9명</h3>
<ul><li><b>팝콘 축제 사장 콘</b>: 멀리 있는 적을 쏘고, 좀비가 되살아나지 못하게 합니다. 쓰러뜨리면 돈을 두 배로 받습니다.</li><li><b>고대 행성의 탐사대장 길리먼 블루</b>: 에이리언과 고대종에게 초데미지를 주고 멈춥니다.</li><li><b>고대 화덕의 요리왕 그레이프프루트 펄프</b>: 고대종의 공격을 잘 버티고, 크리티컬로 여러 적을 때립니다.</li><li><b>고대 보물선의 대선장 아틀라스 레드</b>: 고대종에게 초데미지를 세 번 연달아 줍니다.</li><li><b>스무디 제국의 사장 바나나</b>: 공격력이 2배가 되고, 에이리언의 공격을 잘 버팁니다. 파동, 워프, 정지를 막습니다.</li><li><b>천년 묘목원의 주인 스프링</b>: 공격력이 2배가 되고, 악마의 공격을 잘 버팁니다. 열파, 저주, 공격력 다운을 막습니다.</li><li><b>모든 빛의 화가 레인보우</b>: 고대종과 악마에게도 초데미지를 주고, 저주를 막습니다.</li><li><b>빛의 총지휘자 프리즘</b>: 체력이 1.3배가 되고, 파동과 정지를 막습니다.</li><li><b>해상 구조대장 제이드</b>: 빨간 적과 검은 적의 공격을 잘 버티고 70% 확률로 멈춥니다. 밀치기를 막습니다.</li></ul>
<h3>고대 개다래</h3>
<ul><li>신레전드 각 장의 마지막 맵을 처음 클리어하면 1개, 다시 클리어하면 10% 확률로 1개를 얻습니다.</li><li>길리먼 블루, 그레이프프루트 펄프, 아틀라스 레드의 3진 진화에 2개씩 필요합니다.</li></ul>
<h3>새로운 본능</h3>
<ul><li><b>아쿠아마린</b>: 울트라 슈퍼 레어의 첫 본능입니다. 악마 맷집, 열파 무효, 날려버림 확률 증가, 체력 증가.</li><li><b>올리브</b>: 악마 공격력 다운, 저주 무효, 체력·공격력 증가.</li></ul>
<h3>우주편 2장 좀비 침공</h3>
<ul><li>우주편 2장을 모두 클리어하면 48맵에 좀비가 침공합니다. <b>빅뱅</b>은 나머지 47맵을 깨야 열립니다.</li><li>새로운 적 <b>초폭수 아리앤트</b>, <b>대천사 꼬마넬</b>, <b>초돈수 피기</b>, <b>초어수 아귀가블</b>이 나타납니다.</li></ul>
<h3>냥코 대포와 성</h3>
<ul><li><b>물 대포</b>가 생겼습니다. 맞은 메탈 적의 남은 체력을 45% 깎습니다.</li><li>특수 대포가 모두 원작 최대 레벨의 위력과 범위를 가집니다.</li><li>충전 시간이 바뀌었습니다. 처음에는 60초이고, 강화와 보물을 모두 모으면 50초입니다.</li><li>충전 강화에 드는 XP가 절반이 되었습니다. 이미 강화했다면 더 낸 XP를 한 번 돌려받습니다.</li><li>아군 성이 냥코 성으로 바뀌었고, 장착한 대포에 따라 모습이 달라집니다.</li></ul>
<h3>새로운 콤보</h3>
<ul><li><b>메탈 사냥 준비</b> (다크 라일락, 실버): 대포 충전 시간이 15초 줄어듭니다.</li><li><b>그림자 해안 조사</b> (샌드, 섀도): 생산 대기시간이 2.63초 줄어듭니다.</li></ul>
<h3>바뀐 점</h3>
<ul><li>새로고침하면 세계편, 미래편, 우주편, 마계편, 레전드 스테이지 중에서 먼저 고릅니다. 스페셜 스테이지는 레전드 스테이지 안에 있습니다.</li><li>좀비 침공에서 적 성을 다 부쉈을 때 보스가 나오려면 5초 넘게 남았으면, 기다리지 않고 바로 승리합니다.</li><li>적 이름 50개를 한국판 이름으로 고쳤습니다.</li><li><b>좀비 제비</b>와 <b>좀비 낙타</b>의 능력을 원작과 같게 맞췄습니다. 좀비 제비는 이제 독 공격을 합니다.</li><li>적 도감에서 이름이 겹치는 적과 만날 수 없는 적을 정리했습니다.</li></ul>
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
