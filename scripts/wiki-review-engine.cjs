const make=require('./full-harness.cjs');
module.exports=function(extraSetup='',options={}){
 const {progression=false,...engineOptions}=options;
 const addons=[...make.DEFAULT_ADDONS],at=addons.indexOf('story-ex-third89.js');
 if(at<0)throw Error('Review metrics insertion point missing');
 addons.splice(at,0,...(progression?['progression.js']:[]),'ally-comparison.js','codex-review.js','true-form-reviews.js','codex-high-stats.js','codex-trait-dps-records.js','codex-review-consistency.js');
 addons.push('wiki-review-notes.js','wiki-character-reviews.js');
 return make({...engineOptions,addons,extraSetup:`var gachaRoll=()=>({}),grantEx=()=>false;globalThis.__wikiReview={review:allyReview,stats:codexReviewStats,metrics:codexDirectMetrics,notes:WIKI_REVIEW_NOTES,formStats:wikiReviewFormStats,talents:talent81,spec:TALENT81_SPEC,setWiki(value){codexWiki=value},hidden(type,value){data.units[type].hiddenAbility=value},complete(value){cleared=value?STAGES.map((_,i)=>i):[]},setStage(i){selectedStage=i},plus(type,n){if(typeof progression!=='undefined')progression.plus[type]=n},snapshot:()=>JSON.stringify({selectedStage,trueForms,choice:ALLY_FORM_CHOICE,training,cleared,talent81,progression:typeof progression==='undefined'?null:progression}),element:()=>document.createElement('div')};`+extraSetup});
};
