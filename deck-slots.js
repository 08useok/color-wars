// Load after all allies and legacy-save recovery have registered.
const DECK_SLOTS_KEY='red-battle-deck-slots-v1';
function cleanSavedDeckSlot(list){return [...new Set((Array.isArray(list)?list:[]).filter(id=>typeof id==='string'&&ALLIES.includes(id)))].slice(0,DECK_SIZE);}
let savedDeckSlots={active:0,decks:[cleanSavedDeckSlot(deck)]};
try{
 const saved=JSON.parse(localStorage.getItem(DECK_SLOTS_KEY));
 if(saved&&Array.isArray(saved.decks)&&saved.decks.length&&saved.decks.every(Array.isArray)){
  savedDeckSlots.decks=saved.decks.map(cleanSavedDeckSlot);
  savedDeckSlots.active=Number.isInteger(saved.active)&&saved.active>=0&&saved.active<saved.decks.length?saved.active:0;
  deck=[...savedDeckSlots.decks[savedDeckSlots.active]];
 }
}catch{}
const saveSingleDeckBeforeSlots=saveDeck;
saveDeck=function(){
 savedDeckSlots.decks[savedDeckSlots.active]=cleanSavedDeckSlot(deck);
 try{localStorage.setItem(DECK_SLOTS_KEY,JSON.stringify(savedDeckSlots));}catch{}
 saveSingleDeckBeforeSlots();
};
function canChangeSavedDeck(){return !game?.running||game.ended||game.paused;}
function refreshSavedDeck(){saveDeck();renderTraining();render();if(typeof renderDeckEditor==='function')renderDeckEditor();}
function selectSavedDeck(index){
 if(!canChangeSavedDeck()||!Number.isInteger(index)||index<0||index>=savedDeckSlots.decks.length)return false;
 saveDeck();savedDeckSlots.active=index;deck=[...savedDeckSlots.decks[index]];refreshSavedDeck();return true;
}
function addSavedDeck(){
 if(!canChangeSavedDeck())return false;
 saveDeck();savedDeckSlots.decks.push([]);savedDeckSlots.active=savedDeckSlots.decks.length-1;deck=[];refreshSavedDeck();return true;
}
function deleteSavedDeck(){
 if(!canChangeSavedDeck()||savedDeckSlots.decks.length<=1)return false;
 const index=savedDeckSlots.active;
 if(!confirm(`덱 ${index+1}을 삭제할까요? 다른 덱은 유지됩니다.`))return false;
 savedDeckSlots.decks.splice(index,1);savedDeckSlots.active=Math.min(index,savedDeckSlots.decks.length-1);
 deck=[...savedDeckSlots.decks[savedDeckSlots.active]];refreshSavedDeck();return true;
}
function renderSavedDeckSlots(){
 const host=$('#savedDeckSlots');host.innerHTML='';
 const title=document.createElement('h2');title.textContent='저장된 덱';host.append(title);
 const tabs=document.createElement('div');tabs.className='saved-deck-tabs';tabs.setAttribute('role','group');tabs.setAttribute('aria-label','저장된 덱 선택');
 savedDeckSlots.decks.forEach((_,index)=>{const b=document.createElement('button');b.type='button';b.textContent=`덱 ${index+1}`;b.className='codex-tab'+(index===savedDeckSlots.active?' active':'');b.setAttribute('aria-pressed',String(index===savedDeckSlots.active));b.disabled=!canChangeSavedDeck();b.onclick=()=>selectSavedDeck(index);tabs.append(b);});
 host.append(tabs);
 const actions=document.createElement('div');actions.className='saved-deck-actions';
 for(const[label,handler,disabled]of [['+ 덱 추가',addSavedDeck,!canChangeSavedDeck()],['현재 덱 삭제',deleteSavedDeck,!canChangeSavedDeck()||savedDeckSlots.decks.length<=1]]){const b=document.createElement('button');b.type='button';b.textContent=label;b.disabled=disabled;b.onclick=handler;actions.append(b);}host.append(actions);
 const note=document.createElement('p');note.textContent=`덱 ${savedDeckSlots.active+1} 편집 중 · 변경 내용은 이 덱에 자동 저장됩니다.`;if(!canChangeSavedDeck())note.textContent+=' 전투를 일시정지하거나 종료한 뒤 덱을 전환하세요.';host.append(note);
}
if(typeof renderDeckEditor==='function'){
 const section=document.createElement('section');section.id='savedDeckSlots';section.className='saved-deck-slots';section.setAttribute('aria-label','덱 저장 및 전환');$('#deckEditorInfo').before(section);
 const before=renderDeckEditor;renderDeckEditor=function(){const result=before.apply(this,arguments);renderSavedDeckSlots();return result;};
}
saveDeck();renderTraining();renderDeckButtons();
