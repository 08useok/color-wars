// 초생명체 강습 보스 6종 원작 모션 굽기(DB 501·512·517·527·595·596, 모션 번호는 -2).
const fs=require('fs'),path=require('path'),one=process.argv[2],all={baronseal:499,legrim:510,megamooth:515,superhyppoh:525,archexiel:593,bigpengz:594},pick=one?{[one]:all[one]}:all;
const g=['baronseal','legrim','megamooth','superhyppoh','archexiel','bigpengz'].map(k=>k+':{w:3000,h:2600,ox:1300,oy:1900}').join(',');
const source=fs.readFileSync(path.join(__dirname,'bake-enemies86.cjs'),'utf8').replaceAll('reference-sheets/true-legend86','reference-sheets/content105').replace('const specs={fenrirurs:496,waninator:497,gobble:498};','const specs='+JSON.stringify(pick)+';').replace('const geom={','const geom={'+g+',').replaceAll('/影|かげ/','/影|かげ|shadow/');new Function('require','__dirname',source)(require,__dirname);
