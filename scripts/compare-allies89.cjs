const fs=require('fs'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'compare-third88.cjs'),'utf8')
 .replaceAll('work/third88-compare-20261127','work/allies89-compare-20261128')
 .replace("IDS=['marchyellow','slate','sea','sky','monochromerainbow','sunset']","IDS=['expressblue','henna','onyx']")
 .replace("(['monochromerainbow','sunset'].includes(id)?[1,2]:[2,3])","(id==='onyx'?[2]:[1,2])")
 .replaceAll('2026-11-27','2026-11-28')
 .replace('8.8.0 current working-tree snapshot','8.9 new allies current working-tree snapshot');
new Function('require','__filename','__dirname',source)(require,__filename,__dirname);
