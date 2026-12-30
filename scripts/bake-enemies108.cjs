// 신레전드 41~43장 신규 적 3종 원작 모션 굽기(DB 601·610·611, 모션 번호는 -2).
const fs=require('fs'),path=require('path'),only=process.argv.slice(2),all={naala:599,lildoge:608,golemsunfish:609};
const pick=only.length?Object.fromEntries(only.map(k=>[k,all[k]])):all,g=Object.keys(all).map(k=>k+':{w:2600,h:2200,ox:1200,oy:1600}').join(',');
const source=fs.readFileSync(path.join(__dirname,'bake-enemies86.cjs'),'utf8').replaceAll('reference-sheets/true-legend86','reference-sheets/content108').replace('const specs={fenrirurs:496,waninator:497,gobble:498};','const specs='+JSON.stringify(pick).replace(/:(\d+)/g,':"$1"')+';').replace('const geom={','const geom={'+g+',').replaceAll('/影|かげ/','/影|かげ|shadow/');new Function('require','__dirname',source)(require,__dirname);
