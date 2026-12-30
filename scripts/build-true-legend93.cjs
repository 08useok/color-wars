// 신레전드 DB 31~33장(키 505~522) → true-legend92.js, 34~36장(키 523~540) → true-legend93.js, 37~38장(키 541~547) → true-legend101.js, 39장(키 548~553) → true-legend102.js, 40장(키 554~559) → true-legend103.js, 41~43장(키 560~577) → true-legend-108.js. 8.9 변환기의 규칙을 그대로 쓴다(원작 출현표 1:1).
// 장·맵 이름은 나무위키의 한국판 이름. 왕관 배율도 나무위키 표(★3은 36장 1.6, 37~42장 1.5, 43장은 ★2 1.2·★3 1.4).
const fs=require('fs'),path=require('path'),dir='reference-sheets/content93';fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(dir+'/crowns.json',JSON.stringify({31:[1,1.3,1.7,1],32:[1,1.3,1.7,1],33:[1,1.3,1.7,1],34:[1,1.3,1.7,1],35:[1,1.3,1.7,1],36:[1,1.3,1.6,1],37:[1,1.3,1.5,1],38:[1,1.3,1.5,1],39:[1,1.3,1.5,1],40:[1,1.3,1.5,1],41:[1,1.3,1.5,1],42:[1,1.3,1.5,1],43:[1,1.2,1.4,1]},null,2));
const SETS=[
{tag:'92',from:31,key:505,sky:['#544e70','#708d9b','#719782'],land:['#6f5964','#6b8088','#a18961'],ko:[
 ['공포 극장','Horror Theater',['스파이럴 링','13일의 월급날','고양이 전기톱 연쇄침략사건','극성','냉정 스크림','세븐 센스']],
 ['다이버 도시','Diver City',['다양성과 알카리성','아이언 샌드 해변 공원','기름 무지개','연애 콤비나트','야경 잔업 문제','브라운관의 인플루언서']],
 ['나시고・렝','Nasi Goreng',['앙코르 S.W.A.T','열대 초코 바나나 공원','풋팟퐁커리 VS 팟타이','포이즌 치킨라이스','불타는 카오만까이','미식가 머메이드']]
]},
{tag:'93',from:34,key:523,sky:['#cfe3c0','#a9c3a0','#b7b2c4'],land:['#8f9a5c','#6f7d52','#77707f'],ko:[
 ['DNA 과수원','DNA Plantation',['게놈 바나나 서리','가짜 딸기 하우스','무농약으로 만든 염색체','제철 나노 포도','클론 농부','유전자 정보 직판장']],
 ['고대 나무의 미궁','Ancient Tree Labyrinth',['담쟁이 덩굴에 잠겨진 문','윤회를 나타내는 연륜','조각의 쌍탑','나뭇가지 제단','수액이 솟아나는 지하도','신의 가면을 하사받은 자']],
 ['앞길을 가로막는 자들의 성','Castle of Those Who Stand in the Way',['도도한 폭군과의 대결','천재지변의 국면','극악무도한 삼형제와의 결투','타격 직전까지의 대전','저 세상과의 경계선','네 황제의 궁전']]
]},
{tag:'101',from:37,key:541,sky:['#5b4a72','#4a2b38'],land:['#6d5a78','#6b4650'],ko:[
 ['비틀어진 시공간','Spacetime Distortion',['대탈옥','빨간 여우의 어리석은 자','방금 외운 악','데몬 스튜디오','태고의 마력','사탄 올 스타즈']],
 ['대재앙의 시작','Imminent Disaster',['악마성의 봉인']]
]},
{tag:'102',from:39,key:548,sky:['#4d6076'],land:['#6b6a78'],ko:[
 ['마해역의 빅쿠라항','마해역의 빅쿠라항',['퐁퐁배의 묘지','장렬한 파도','싱싱한 수산시장','방파제의 혈전','어업조합의 반란','그물에 걸린 해마']]
]},
{tag:'103',from:40,key:554,sky:['#7a3f35'],land:['#8a4a33'],ko:[
 ['데드 히트 랜드','Dead Heat Land',['마그마 샤프트','불타는 붉은 흙','뒤끓는 피의 연못','지옥의 크레이터','불의 나라 다이 = 너마이트','황혼에 불타는 언덕']]
]},
{tag:'108',file:'-108',from:41,key:560,sky:['#7d4a4a','#8fa7a0','#3f4a78'],land:['#7a4a3c','#6f7d5c','#8f805f'],ko:[
 ['아롱사태 선포','Rose-Colored Road',['끊임없는 우설수','차돌을 든 군중','한 치 앞은 숯불','열광의 도가니','이동하는 갈비','안심하긴 이르다']],
 ['천년수 명산',"Behemoth's Peak",['흐린 기억 속의 연못','불규칙한 심장 박동','흐릿한 시야 저편','저세상 문턱','은빛 맑은 물','천수를 누리는 정상']],
 ['무드 비치','Moodist Beach',['별이 쏟아지는 위스키 잔','바가지 요금에 흐느끼는 밤','영원히 곁에 있어줘','눈물 젖은 강아지','밀회','고대의 심해 블루스']]
]}
];
const swap=(s,a,b)=>{if(!s.includes(a))throw Error('치환 대상 없음: '+a);return s.replaceAll(a,b)};
for(const {tag,file=tag,from,key,sky,land,ko}of SETS){
let s=fs.readFileSync(path.join(__dirname,'build-true-legend89.cjs'),'utf8');
s=swap(s,'reference-sheets/content89',dir);
s=swap(s,'const chapters=',"Object.assign(map,{'523':'johnleon','524':'cursecastle','526':'surgecastle','529':'zbrollow','540':'borejr','543':'raynard','549':'mrmer','551':'ragingory','553':'elderdoron','554':'devilwan','555':'infernyoro','556':'cerberose','557':'guiltypeng','558':'hellgorilla','559':'akubehemoth','560':'akkuma','585':'madew','586':'sisterdevil','589':'devilkatsuya','561':'magaou','588':'midnightdeer','590':'deathkory','594':'redenerg','551':'ragingory','601':'naala','602':'zapy','609':'giantbunny','610':'lildoge','611':'golemsunfish'});\nconst chapters=");
s=swap(s,'.slice(22,25)',`.slice(${from},${from+ko.length})`).replace(/const ko=\[[\s\S]*?\n\];/,()=>'const ko='+JSON.stringify(ko)+';');
s=swap(s,"if(db==='023')return [];","if(db==='023'||db==='576')return [];");// 576은 마계 성 유닛(성 체력과 같음): 게임의 성이 대신한다
s=swap(s,'let key=451','let key='+key);s=swap(s,'crowns[j+22]',`crowns[j+${from}]`);
s=swap(s,"if(r[0]==='BOSS')rule.boss=true;","if(r[0]==='BOSS'&&!['524','526'].includes(db))rule.boss=true;");
s=swap(s,'TRUELEGEND89_','TRUELEGEND'+tag+'_');s=swap(s,'BeforeTrue89','BeforeTrue'+tag);s=swap(s,'K0=451','K0='+key);s=swap(s,'true-legend89.js','true-legend'+file+'.js');
s=swap(s,'8.9: original Uncanny Legend chapters 22–24, keys 451–468. Korean names are provisional translations.',`신레전드 DB ${from}~${from+ko.length-1}장, 키 ${key}~${key+ko.reduce((n,c)=>n+c[2].length,0)-1}.`+' 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.');
s=swap(s,"'#b9cad4',land:'#9c998b'",`${JSON.stringify(sky)}[j],land:${JSON.stringify(land)}[j]`);
// 성이 유닛(멍뭉이 성·열파 신호기)인 맵은 성 유닛의 체력이 실제 성 체력이다. '세븐 센스'만 원작 표(100만)와 유닛(120만)이 다르다.
s=swap(s,'hp:s.castleHp','hp:castleHp(s)')+'\nfunction castleHp(s){const c=s.enemies.find(r=>/#52[46]$/.test(r[2]));return c?parseInt(c[3])/100*(c[2].endsWith("#524")?3000:1500):s.castleHp;}';
new Function('require','__dirname',s)(require,__dirname);
}
