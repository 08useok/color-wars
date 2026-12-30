// 우주편 3장 좀비 침공 신규 적 2종 원작 모션 굽기(DB 656·725, 모션 번호는 -2).
const fs=require('fs'),path=require('path'),only=process.argv.slice(2),all={megabaabaa:654,commanderostromeda:723};
const pick=only.length?Object.fromEntries(only.map(k=>[k,all[k]])):all,g=Object.keys(all).map(k=>k+':{w:2600,h:2200,ox:1200,oy:1600}').join(',');
const source=fs.readFileSync(path.join(__dirname,'bake-enemies86.cjs'),'utf8').replaceAll('reference-sheets/true-legend86','reference-sheets/zombie-cosmos3').replace('const specs={fenrirurs:496,waninator:497,gobble:498};','const specs='+JSON.stringify(pick).replace(/:(\d+)/g,':"$1"')+';').replace('const geom={','const geom={'+g+',').replaceAll('/影|かげ/','/影|かげ|shadow/');new Function('require','__dirname',source)(require,__dirname);
