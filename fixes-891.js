// Late-registered allies must recover their valid records after the roster is complete.
if(typeof progression!=='undefined'&&SAVE_BOOT89.progression&&typeof SAVE_BOOT89.progression==='object'){
 let restored=false;
 for(const id of ALLIES)for(const key of ['plus','used']){const source=SAVE_BOOT89.progression[key],n=source?.[id];if(source&&Object.hasOwn(source,id)&&Number.isInteger(n)&&!Object.hasOwn(progression[key],id)){progression[key][id]=Math.max(0,Math.min(10,n));restored=true;}}
 if(restored)saveProgression();
}
if(Array.isArray(SAVE_BOOT89.deck)){
 const saved=[...new Set(SAVE_BOOT89.deck.filter(id=>typeof id==='string'&&ALLIES.includes(id)))].slice(0,DECK_SIZE);
 if(saved.some(id=>!deck.includes(id))){deck=saved;saveDeck();}
}
// Existing global immunity handlers apply to allies; the new enemy castles need their own guard.
{const before=damage;damage=function(v,amount,from){const castle=typeof CASTLES89B!=='undefined'&&CASTLES89B.includes(v?.type),immune=castle&&v.stats?.immune;if(castle&&game.inWave&&v.stats?.waveImmune)return;const result=before.apply(this,arguments);if(immune){if(immune.freeze)v.freezeUntil=0;if(immune.slow)v.slowUntil=0;if(immune.weaken){v.atkDownUntil=0;v.atkDownMult=1;}}return result;};}
renderTraining();renderDeckButtons();
