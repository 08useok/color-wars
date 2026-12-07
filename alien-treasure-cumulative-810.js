// Starred-alien crystals are cumulative across all three Cosmos chapters.
// Base 1600% - five complete sets per chapter: 1600% -> 1100% -> 600% -> 100%.
function cosmosSuppressionTotal810(){return [8,9,10].reduce((sum,ch)=>sum+Math.max(0,Math.min(5,alienSuppressed(ch))),0);}
{const before=alienMagnification;alienMagnification=function(ch,starred){
 const chapter=ch===undefined?chapterOf(selectedStage):ch;
 const isStarred=starred===undefined?[8,9,10].includes(chapter):starred;
 if(!isStarred)return before.apply(this,arguments);
 return Math.max(1,16-cosmosSuppressionTotal810());
};}
if(typeof renderStageMenu==='function'){const before=renderStageMenu;renderStageMenu=function(){
 const r=before.apply(this,arguments);
 if([8,9,10].includes(stageChapterView)){
  const note=$('#chapterNote');if(note){note.textContent=note.textContent.replace(/억제기 \d+\/\d+/,'억제기 '+alienSuppressed(stageChapterView)+'/5')+' · 우주편 누적 억제 '+cosmosSuppressionTotal810()+'/15';}
 }
 return r;
};}
