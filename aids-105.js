// 에이드 A·B·C (원작 고양이 드링크). A: 초생명체 강습 도전 횟수 1회 회복. A·B·C: 닫혀 있는 요일 스테이지를 단계에 따라 1번 연다.
// 얻는 곳: 강습 Lv.1·6·11 첫 클리어(3개씩), 아이템 구매. 가격은 원작 통조림 30·80·150개를 스피드업(통조림 50 = 1,000 XP) 기준으로 바꿨다.
const AID_KEY='red-battle-aids-v1',AID_PACK={A:{count:3,xp:600},B:{count:3,xp:1600},C:{count:3,xp:3000}};
let aids={A:0,B:0,C:0};
try{const v=JSON.parse(localStorage.getItem(AID_KEY)||'{}');for(const k in aids)if(Number.isSafeInteger(v?.[k])&&v[k]>0)aids[k]=v[k];}catch{}
function saveAids(){try{localStorage.setItem(AID_KEY,JSON.stringify(aids));}catch{}}
function addAid(k,n){if(!(k in aids)||!Number.isSafeInteger(n)||n<=0)return;aids[k]+=n;saveAids();}
function useAid(k){if(!(aids[k]>0))return false;aids[k]--;saveAids();return true;}
function buyAid(k){const p=AID_PACK[k];if(!p||training.xp<p.xp)return false;training.xp-=p.xp;addAid(k,p.count);saveTraining();renderStageMenu();render();return true;}
// 요일 스테이지 목록: 1단계 A, 2단계 B, 3단계부터 C
const AID_DAYS=[
 {title:'광속 전사',open:isTuesday,start:MAIN_STAGE_COUNT,len:TUESDAY_STAGES.length},
 {title:'가시밭길',open:isFriday,start:FRIDAY_START,len:FRIDAY_STAGES.length},
 ...WEEKDAY_SETS.map((set,si)=>({title:set.title,open:()=>isWeekdayOpen(set),start:weekdayIdx(si,0),len:WEEKDAY_TIERS.length}))
];
function aidDayOf(i){const d=AID_DAYS.find(x=>i>=x.start&&i<x.start+x.len);return d?{...d,k:i-d.start,aid:'ABC'[Math.min(2,i-d.start)]}:null;}
// 닫힌 요일 스테이지는 들어갈 때마다(다시 도전 포함) 에이드를 1개 쓴다.
{const before=reset;reset=function(){const d=aidDayOf(selectedStage);if(d&&!d.open()&&!useAid(d.aid)){openStages();return;}return before.apply(this,arguments);};}
{const before=renderSpecialStages;renderSpecialStages=function(){const r=before.apply(this,arguments),grid=$('#specialGrid');if(!grid)return r;
 const open=cleared.includes(CHAPTER1_LEN-1),last=cleared.includes(CH2_HAWAII);
 for(const row of grid.querySelectorAll('.special-other .special-row')){
  const title=row.querySelector('.special-label strong')?.textContent||'',d=AID_DAYS.find(x=>title.includes(x.title));if(!d||d.open())continue;
  [...row.querySelectorAll('.stage-card')].forEach((b,k)=>{const aid='ABC'[Math.min(2,k)],locked=k===d.len-1&&!last;
   b.disabled=!open||locked||!(aids[aid]>0);b.querySelector('small').textContent=locked?'세계편 2장 후':'에이드 '+aid+' 1개';b.onclick=()=>{selectedStage=d.start+k;reset();};});
 }
 const sum=grid.querySelector('.special-other summary');if(sum)sum.textContent+=' · 에이드로 열 수 있어요 (A '+aids.A+' · B '+aids.B+' · C '+aids.C+')';
 const shop=grid.querySelector('.special-shop');if(shop)for(const k in AID_PACK){const p=AID_PACK[k],b=document.createElement('button');b.className='stage-card';b.disabled=training.xp<p.xp;b.title=k==='A'?'강습 도전 횟수 1회 회복, 또는 닫힌 요일 스테이지 1단계 열기':k==='B'?'닫힌 요일 스테이지 2단계 열기':'닫힌 요일 스테이지 3단계 이상 열기';
  b.innerHTML='<strong>🥤 에이드 '+k+' '+p.count+'개</strong><small>'+p.xp.toLocaleString()+' XP · 보유 '+aids[k]+'개</small>';b.onclick=()=>buyAid(k);shop.append(b);}
 return r;};}
