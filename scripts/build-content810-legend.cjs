const fs=require('fs'),path=require('path'),dir='reference-sheets/content810';fs.mkdirSync(dir,{recursive:true});
// Original ★2/★3 tables show 1.3/1.7; ★4 follows the existing EX/rare 1x rule.
fs.writeFileSync(dir+'/crowns.json',JSON.stringify({28:[1,1.3,1.7,1],29:[1,1.3,1.7,1],30:[1,1.3,1.7,1]},null,2));
const ko=[
 ['잊힌 묘소','Forgotten Graves',['잠든 동굴','아담한 고인','사자의 세컨드 라이프','훼손된 묘비','보태니컬 매장','뼛속까지 스미는 물']],
 ['시작을 알리는 아침','Dawn of the Beginning',['충성의 기도','탄생의 딜레마','백색의 신탁','페르소나의 싹','리비도의 해방','심층에 잠든 위선']],
 ['해피 럭키 사원','Happy Lucky Temple',['도발하는 순례자','대지각 프리스트','코러스 랩 배틀','모험의 서에 기록','전송형 예배당','사신님의 계시']]
];
let s=fs.readFileSync(path.join(__dirname,'build-true-legend89.cjs'),'utf8')
 .replaceAll('reference-sheets/content89','reference-sheets/content810')
 .replace('const chapters=',"Object.assign(map,{'523':'johnleon','524':'cursecastle','526':'surgecastle','529':'zbrollow'});\nconst chapters=")
 .replace('.slice(22,25)','.slice(28,31)').replace(/const ko=\[[\s\S]*?\n\];/,'const ko='+JSON.stringify(ko)+';')
 .replace('let key=451','let key=487').replace('crowns[j+22]','crowns[j+28]')
 .replaceAll('TRUELEGEND89_','TRUELEGEND810_').replaceAll('BeforeTrue89','BeforeTrue810').replaceAll('K0=451','K0=487')
 .replaceAll('true-legend89.js','true-legend810.js').replaceAll('8.9: original Uncanny Legend chapters 22–24, keys 451–468','8.10: original Uncanny Legend DB chapters 28–30, keys 487–504');
new Function('require','__dirname',s)(require,__dirname);
