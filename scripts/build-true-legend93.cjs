// 신레전드 DB 34~36장(게임·나무위키 기준 35~37번째) 18맵 → true-legend93.js. 8.9 변환기의 규칙을 그대로 쓴다(원작 출현표 1:1).
// 장·맵 이름은 나무위키의 한국판 이름. 왕관 배율도 나무위키 표(35·36번째 1.3/1.7, 37번째 1.3/1.6).
const fs=require('fs'),path=require('path'),dir='reference-sheets/content93';fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(dir+'/crowns.json',JSON.stringify({34:[1,1.3,1.7,1],35:[1,1.3,1.7,1],36:[1,1.3,1.6,1]},null,2));
const ko=[
 ['DNA 과수원','DNA Plantation',['게놈 바나나 서리','가짜 딸기 하우스','무농약으로 만든 염색체','제철 나노 포도','클론 농부','유전자 정보 직판장']],
 ['고대 나무의 미궁','Ancient Tree Labyrinth',['담쟁이 덩굴에 잠겨진 문','윤회를 나타내는 연륜','조각의 쌍탑','나뭇가지 제단','수액이 솟아나는 지하도','신의 가면을 하사받은 자']],
 ['앞길을 가로막는 자들의 성','Castle of Those Who Stand in the Way',['도도한 폭군과의 대결','천재지변의 국면','극악무도한 삼형제와의 결투','타격 직전까지의 대전','저 세상과의 경계선','네 황제의 궁전']]
];
const swap=(s,a,b)=>{if(!s.includes(a))throw Error('치환 대상 없음: '+a);return s.replaceAll(a,b)};
let s=fs.readFileSync(path.join(__dirname,'build-true-legend89.cjs'),'utf8');
s=swap(s,'reference-sheets/content89',dir);
s=swap(s,'const chapters=',"Object.assign(map,{'523':'johnleon','524':'cursecastle','526':'surgecastle','529':'zbrollow','543':'raynard','549':'mrmer','551':'ragingory','553':'elderdoron'});\nconst chapters=");
s=swap(s,'.slice(22,25)','.slice(34,37)').replace(/const ko=\[[\s\S]*?\n\];/,()=>'const ko='+JSON.stringify(ko)+';');
s=swap(s,'let key=451','let key=523');s=swap(s,'crowns[j+22]','crowns[j+34]');
s=swap(s,"if(r[0]==='BOSS')rule.boss=true;","if(r[0]==='BOSS'&&!['524','526'].includes(db))rule.boss=true;");
s=swap(s,'TRUELEGEND89_','TRUELEGEND93_');s=swap(s,'BeforeTrue89','BeforeTrue93');s=swap(s,'K0=451','K0=523');s=swap(s,'true-legend89.js','true-legend93.js');
s=swap(s,'8.9: original Uncanny Legend chapters 22–24, keys 451–468. Korean names are provisional translations.','신레전드 DB 34~36장, 키 523~540. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.');
s=swap(s,"'#b9cad4',land:'#9c998b'","['#cfe3c0','#a9c3a0','#b7b2c4'][j],land:['#8f9a5c','#6f7d52','#77707f'][j]");
new Function('require','__dirname',s)(require,__dirname);
