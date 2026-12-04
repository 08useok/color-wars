const fs=require('fs'),path=require('path');
const defs=[...['obsidian','topaz','lapis','peach'].flatMap(id=>[2,3].map(form=>({id,form}))),{id:'slate',form:3},{id:'slate',form:3,talents:true},{id:'expressblue',form:1},{id:'expressblue',form:2},{id:'henna',form:2}];
let source=fs.readFileSync(path.join(__dirname,'compare-third88.cjs'),'utf8')
 .replaceAll('work/third88-compare-20261127','work/finish89-compare-20261128')
 .replaceAll('2026-11-27','2026-11-28').replace('8.8.0 current working-tree snapshot','8.9 remaining true forms/full talents and corrected Express Blue snapshot')
 .replace('h.talents[id][key]=0;e.setProfile','h.talents[id][key]=0;if(j.talents)for(const [key,[max]]of Object.entries(h.spec[j.unit]))h.talents[j.unit][key]=max;e.setProfile')
 .replace(/ for\(const id of IDS\)for\(const form[\s\S]*?\r?\n const jobs=/,` for(const c of ${JSON.stringify(defs)}){const{id,form,talents=false}=c;for(const t of Object.keys(h.spec))for(const key of Object.keys(h.spec[t]))h.talents[t][key]=0;if(talents)for(const [key,[max]]of Object.entries(h.spec[id]))h.talents[id][key]=max;e.setProfile({level:30,readvents:true,maxIncome:true,trueForms:form===3?[id]:[],forms:form===1?{[id]:1}:{}});const stats=e.unitStats(id,30,form===1?1:2);if(form===3&&!stats.trueForm)throw Error('Missing true form '+id);if(talents&&stats.critChance!==.25)throw Error('Slate max talents not applied');candidates.push({id,form,talents,grade:e.gradeOf(id),key:id+':'+form+(talents?':max':''),name:e.names[id]+' '+form+'진'+(talents?' (풀본능)':''),stats});}\n const jobs=`)
 .replace('unit:c.id,form:c.form,deck:','unit:c.id,form:c.form,key:c.key,talents:c.talents,deck:');
new Function('require','__filename','__dirname',source)(require,__filename,__dirname);
