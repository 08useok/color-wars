const fs=require('fs'),assert=require('assert/strict'),make=require('./wiki-review-engine.cjs');
const e=make('',{progression:true}),h=globalThis.__wikiReview;h.setWiki(true);
assert.deepEqual(Object.keys(h.notes).sort(),[...e.roster].sort());assert.equal(new Set(Object.values(h.notes)).size,140);
let cases=0,completeForms=0;const records=[];
for(const treasure of [false,true])for(const id of e.roster)for(const form of [1,2,3]){
 e.setProfile({level:30,readvents:true,trueForms:form===3?[id]:[],forms:form===1?{[id]:1}:{}});h.complete(treasure);h.setStage(e.stageList.length-1);h.plus(id,0);
 const s=h.stats(id,form!==1);if(form===3&&!s.trueForm)continue;
 const before=h.snapshot(),html=h.review(id,form!==1);assert.equal(h.snapshot(),before,id+' render changed state');
 assert(html.includes('wiki-character-review'));assert(html.includes('data-form="'+form+'"'));assert(html.includes(h.notes[id]),id+' missing authored note');
 assert(!/undefined|NaN|Infinity|\(x%\)|codex-verdict|최하위권|기본 캐릭터 중 1등/.test(html),id+' stale or invalid prose');
 assert(html.includes('<dd>'+String(Math.round(s.range/.034))+'</dd>'),id+' range not in cat units');
 h.plus(id,10);const plus=h.stats(id,form!==1);h.plus(id,0);for(const key of ['hp','atk','range','cost','interval','cooldown'])assert.equal(plus[key],s[key],id+' total level differs '+key);
 if(form===3){assert(html.includes('3단 진화'));assert(!html.includes('2진 대비'));const base=h.formStats(id,2,true),current=h.formStats(id,3,true);assert(html.includes(Math.round(current.hp/base.hp*100)+'%</b>'));assert(html.includes(Math.round(current.atk/base.atk*100)+'%</b>'));}
 if(s.waveBlock)assert(html.includes('<b>파동 스토퍼</b>'));
 if(treasure){completeForms++;records.push({id,form,name:e.names[id],characters:html.replace(/<[^>]*>/g,'').length});}cases++;
}
assert.equal(completeForms,353);
let full=0;for(const id of Object.keys(h.spec)){e.setProfile({level:30,readvents:true,trueForms:[id]});h.complete(true);for(const[key,[max]]of Object.entries(h.spec[id]))h.talents[id][key]=max;const before=h.snapshot(),html=h.review(id,true);assert.equal(h.snapshot(),before);assert(html.includes('풀본능 기준'));for(const[,label]of Object.values(h.spec[id]))assert(html.includes(label.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')));for(const key of Object.keys(h.spec[id]))h.talents[id][key]=0;full++;}
assert.equal(full,7);
e.setProfile({level:30,trueForms:['azure','raspberry','salmon','lapis'],readvents:true});h.complete(true);
assert(h.review('azure',true).includes('300%</b>'));assert(h.review('raspberry',true).includes('wiki-review-emphasis'));assert(h.review('salmon',true).includes('<b>파동 스토퍼</b>'));
const l=h.stats('lapis',true);assert(Math.abs(h.metrics(l).expectedDps-l.atk*5*(1+l.critChance)/l.interval)<1e-6,'Lapis scheduled hits counted twice');
h.setWiki(false);h.complete(false);h.hidden('rainbow',true);const hidden=h.review('rainbow',true);assert(hidden.includes('미래편 진입 후'));assert(!hidden.includes('여러 속성에 초데미지'));h.setWiki(true);assert(h.review('rainbow',true).includes('여러 속성에 초데미지'));
const html=fs.readFileSync('red-battle-doge.html','utf8');assert(html.indexOf('wiki-character-reviews.js?v=3')>html.indexOf('crisp-third810.js'));assert(html.indexOf('wiki-review-notes.js?v=2')<html.indexOf('wiki-character-reviews.js?v=3'));
fs.writeFileSync('work/wiki-review-20261207/check.json',JSON.stringify({allies:140,completeForms,cases,fullTalents:full,checks:['unique authored notes for every ally','current form stats','cat range units','state and save preservation','total level plus invariance','live evolution ratios','full-talent state restoration','hidden abilities','markup highlights','late HTML connection'],records},null,2));
console.log('PASS: 140 authored reviews, 353 forms, '+cases+' treasure/form cases, seven full talents; level/state preservation, evolution, hidden abilities and HTML loading');
