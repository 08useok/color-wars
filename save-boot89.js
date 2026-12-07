// Capture these saves before early module loaders normalize and rewrite them.
const SAVE_BOOT89={};
for(const [key,name]of [['red-battle-progression-v1','progression'],['red-battle-deck-v1','deck']])try{SAVE_BOOT89[name]=JSON.parse(localStorage.getItem(key)||'null');}catch{}
