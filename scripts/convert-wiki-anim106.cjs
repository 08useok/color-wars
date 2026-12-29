// 위키 AnimationViewer JSON(raw/NNN_e.json)을 bake-enemies86 이 읽는 줄 목록(raw/NNN-a)으로 바꾼다.
const fs=require('fs'),path=require('path'),R=path.resolve(__dirname,'../reference-sheets/content106/raw');
const read=f=>JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')),text=v=>v.map(r=>[].concat(r).join(',')).join('\n').replace(/\uFEFF/g,'');
const conv=o=>[text(o.imgcut),text(o.mamodel),...o.maanim.map(m=>text(m.data))];
if(require.main===module)for(const f of fs.readdirSync(R))if(f.endsWith('_e.json')){const n=f.slice(0,3),a=conv(read(path.join(R,f)));if(a.length<5)throw Error(n+' '+a.length);fs.writeFileSync(path.join(R,n+'-a'),JSON.stringify(a));fs.copyFileSync(path.join(R,n+'_e.png'),path.join(R,n+'-c.png'));}
module.exports={read,conv};
