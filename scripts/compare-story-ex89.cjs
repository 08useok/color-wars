// Use the established benchmark unchanged except the candidate list and output location.
const fs=require('fs'),path=require('path');
const source=fs.readFileSync(path.join(__dirname,'compare-third88.cjs'),'utf8')
 .replaceAll('work/third88-compare-20261127','work/story-ex89-omni-20261127')
 .replace("IDS=['marchyellow','slate','sea','sky','monochromerainbow','sunset']","IDS=['onyx','selenite']")
 .replace('8.8.0 current working-tree snapshot','8.9 story EX current working-tree snapshot');
new Function('require','__filename','__dirname',source)(require,__filename,__dirname);
