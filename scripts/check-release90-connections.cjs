const fs=require('fs'),assert=require('assert/strict'),vm=require('vm');
const html=fs.readFileSync('red-battle-doge.html','utf8'),refs=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1].split('?')[0]);
for(const f of refs){assert(fs.existsSync(f),'HTML reference '+f);new vm.Script(fs.readFileSync(f,'utf8'),{filename:f});}
const order=['assets/release90-motion/atlas.js','allies-90.js','third-forms-90.js','talents-90.js','catfruit90-data.js','catfruit-90.js','deck-slots.js','wiki-review-notes.js','wiki-character-reviews.js'];for(let i=0;i<order.length;i++){assert.equal(refs.filter(f=>f===order[i]).length,1,order[i]+' one load');if(i)assert(refs.indexOf(order[i])>refs.indexOf(order[i-1]),order[i]+' load order');}
const preview=fs.readFileSync('work/release90/preview.html','utf8');for(const m of preview.matchAll(/<script src="([^"]+)"/g))assert(fs.existsSync(require('path').resolve('work/release90',m[1].split('?')[0])));
const selected=require('../assets/release90-motion/selected-art.json');for(const m of selected)assert(fs.existsSync(m.selected));assert.equal(selected.length,7);
console.log('PASS: '+refs.length+' production scripts parse and exist; 9.0 load order; preview imports; 7 selected image sheets');
