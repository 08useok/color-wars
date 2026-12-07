const fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__combos150={all:ALLY_COMBOS,active:activeAllyCombos,apply:applyAllyComboStats,form:setForm,match:comboCatalogMatches,config(i,c,d){selectedStage=i;legendCrown=c;deck=d;}};`}),h=globalThis.__combos150;
e.setProfile({level:30,readvents:true,trueFormsAll:true});const stage=e.stageList.findIndex(s=>s.legend),all=h.all;
assert.equal(all.length,150);assert.equal(new Set(all.map(c=>c.id)).size,150);assert.equal(new Set(all.map(c=>[...c.members].sort().join(','))).size,150);
let four=0,third=0;
for(const c of all){h.config(stage,1,c.members);assert(h.active().includes(c),c.name+' activation');
 const fillers=e.roster.filter(id=>!c.members.includes(id)).slice(0,6-c.members.length);h.config(stage,1,[...c.members.slice(0,-1),...fillers,c.members.at(-1)]);assert(!h.active().includes(c),c.name+' second row must not activate');
 h.config(stage,4,c.members);const eligible=c.members.every(id=>['rare','ex'].includes(e.gradeOf(id)));assert.equal(h.active().includes(c),eligible,c.name+' four-star');if(eligible)four++;
 if(c.trueFormsOnly){third++;assert(h.form(c.members[0],2));assert(!h.active().includes(c),c.name+' requires third');assert(h.form(c.members[0],3));}
}
assert.equal(four,38);
const singleCrit=all.find(c=>c.id==='bee-sting');assert.equal(h.apply({hp:100,atk:100,cooldown:10,critChance:0},[singleCrit]).critChance,0,'do not grant a new critical ability');assert.equal(h.apply({hp:100,atk:100,cooldown:10,critChance:.999},[singleCrit]).critChance,1,'critical cap');
for(const c of all.filter(c=>c.cooldownCut))assert.equal(h.apply({hp:1,atk:1,cooldown:2.1},[c]).cooldown,2,c.name+' minimum cooldown');
const source=fs.readFileSync('combo-catalog-ui.js','utf8');
// Minimal DOM exercises the real UI handlers, CSS visibility and re-render state.
class El{constructor(tag){this.tagName=tag;this.style={};this.children=[];this.value='';this.textContent='';}setAttribute(k,v){this[k]=v;}append(...els){this.children.push(...els);for(const el of els)el.parent=this;}after(el){this.parent.append(el);}prepend(el){this.children.unshift(el);el.parent=this;}remove(){this.parent.children=this.parent.children.filter(e=>e!==this);}querySelector(q){if(q==='h2')return this.heading;if(q==='p')return this.intro;if(q==='.combo-catalog-controls')return this.children.find(e=>e.className==='combo-catalog-controls')||null;return null;}querySelectorAll(q){return q==='.deck-combo'?this.cards:[];}}
const box=new El('div'),active=[all[0]],sandbox={ALLY_COMBOS:all,UNIT_NAMES:e.names,gradeOf:e.gradeOf,activeAllyCombos:()=>active,$:()=>box,document:{createElement:t=>new El(t)},renderDeckEditor(){box.children=[];box.heading=new El('h2');box.intro=new El('p');box.append(box.heading,box.intro);box.cards=all.map(()=>new El('div'));}};
vm.runInNewContext(source,sandbox);let controls=box.querySelector('.combo-catalog-controls'),[input,select,count]=controls.children;assert(count.textContent.startsWith('150/150'));
input.value='연구력';input.oninput();assert.equal(box.cards.filter(c=>!c.hidden).length,all.filter(c=>c.effect.includes('연구력')).length);assert(box.cards.filter(c=>c.hidden).every(c=>c.style.display==='none'));
input.value='';input.oninput();select.value='four';select.onchange();assert.equal(box.cards.filter(c=>!c.hidden).length,38);
sandbox.renderDeckEditor();controls=box.querySelector('.combo-catalog-controls');[input,select,count]=controls.children;assert.equal(select.value,'four');assert(count.textContent.startsWith('38/150'));
select.value='active';select.onchange();assert.equal(box.cards.filter(c=>!c.hidden).length,1);input.value='없는콤보검색어';input.oninput();assert.equal(box.cards.filter(c=>!c.hidden).length,0);
const html=fs.readFileSync('red-battle-doge.html','utf8');assert(html.indexOf('ally-combos-810.js')<html.indexOf('ally-combos-810-catalog.js'));assert(html.indexOf('ally-combos-810-catalog.js')<html.indexOf('combo-catalog-ui.js'));
fs.mkdirSync('work/combos810',{recursive:true});fs.writeFileSync('work/combos810/catalog-check.json',JSON.stringify({total:all.length,fourStar:four,thirdOnly:third,checks:['every combo activates','every combo rejects second row','every combo obeys four-star restrictions','third-only combos reject second forms','critical cap and no new critical ability','minimum production time','real search and filter handlers','hidden CSS','filter survives re-render','HTML load order']},null,2));console.log('PASS: all 150 activation/slot/form/grade checks; search, filters and render persistence; caps preserved');
