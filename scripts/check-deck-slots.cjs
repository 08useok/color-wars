const assert=require('assert/strict'),make=require('./full-harness.cjs');
const KEY='red-battle-deck-slots-v1',LEGACY='red-battle-deck-v1';
const hook=`globalThis.__deckSlotsTest={get:()=>[...deck],state:()=>JSON.parse(JSON.stringify(savedDeckSlots)),edit(list){deck=[...list];saveDeck()},add:addSavedDeck,select:selectSavedDeck,remove:deleteSavedDeck,read:key=>localStorage.getItem(key),ui(){const nodes=[];$('#savedDeckSlots').append=(...xs)=>nodes.push(...xs);renderDeckEditor();return nodes},running(value,paused=false){game.running=value;game.ended=false;game.paused=paused;}};`;
function boot(savedStorage={},ui=false){const addons=[...make.DEFAULT_ADDONS];if(ui)addons.splice(addons.indexOf('cyclone-motion-atlases.js'),0,'deck.js');make({savedStorage,addons,extraSetup:(ui?`function levelText(t){return String(training.levels[t])}const oldCreate=document.createElement;document.createElement=function(...args){const el=oldCreate(...args);el.append=function(...xs){this.children.push(...xs)};return el;};`:'')+hook});return globalThis.__deckSlotsTest;}
let h=boot({[LEGACY]:JSON.stringify(['garnet','apricot','slate'])});
assert.deepEqual(h.get(),['garnet','apricot','slate'],'legacy deck and late allies preserved');
assert(h.add());assert.deepEqual(h.get(),[]);h.edit(['white','indigo']);assert(h.add());h.edit(['magenta','topaz']);
assert(h.select(0));assert.deepEqual(h.get(),['garnet','apricot','slate']);assert(h.select(1));assert.deepEqual(h.get(),['white','indigo']);
const snapshot={[KEY]:h.read(KEY),[LEGACY]:h.read(LEGACY)};
h=boot(snapshot);assert.equal(h.state().active,1);assert.deepEqual(h.get(),['white','indigo'],'selected deck survives reload');assert(h.select(2));assert.deepEqual(h.get(),['magenta','topaz']);
h.running(true);assert.equal(h.add(),false);assert.equal(h.select(0),false);assert.equal(h.remove(),false);h.running(true,true);assert(h.select(0));h.running(false);
assert(h.remove());assert.deepEqual(h.get(),['white','indigo']);assert(h.remove());assert.deepEqual(h.get(),['magenta','topaz']);assert.equal(h.remove(),false,'last slot retained');assert.equal(h.select(-1),false);assert.equal(h.select(99),false);
h=boot({[KEY]:'{broken',[LEGACY]:'["garnet"]'});assert.deepEqual(h.get(),['garnet'],'bad bank falls back to legacy');
h=boot({[KEY]:JSON.stringify({active:99,decks:[['garnet','garnet','missing-id'],[]]})});assert.equal(h.state().active,0);assert.deepEqual(h.get(),['garnet']);assert(h.select(1));assert.deepEqual(h.get(),[],'empty saved deck remains empty');
// Exercise the real editor and its click handlers with the harness DOM surface.
h=boot({},true);let nodes=h.ui(),tabs=nodes.find(n=>n.className==='saved-deck-tabs'),actions=nodes.find(n=>n.className==='saved-deck-actions');assert.equal(tabs.children[0].textContent,'덱 1');assert(actions.children[1].disabled);assert(actions.children[0].onclick());assert.equal(h.state().active,1);h.edit(['garnet']);nodes=h.ui();tabs=nodes.find(n=>n.className==='saved-deck-tabs');assert.equal(tabs.children[1].textContent,'덱 2');assert(tabs.children[0].onclick());assert.equal(h.state().active,0);assert(!h.get().includes('garnet'));assert(tabs.children[1].onclick());assert.deepEqual(h.get(),['garnet']);
const fs=require('fs');assert(!fs.readFileSync('deck.js','utf8').includes('CUBISM_DECK'));assert(fs.readFileSync('red-battle-doge.html','utf8').includes('deck-slots.js?v=1'));
console.log('PASS: legacy migration, three independent decks, ordering/late allies, selected deck reload, empty deck, deletion/last-slot guard, battle guard, malformed saves and HTML loading');
