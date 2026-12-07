const assert=require('assert/strict'),make=require('./full-harness.cjs');
const e=make({extraSetup:`globalThis.__limits810={config(i,d){selectedStage=i;deck=d;},allowed:allyStageAllowed,full:allyDeployFull};`}),h=globalThis.__limits810;
e.setProfile({level:30,trueFormsAll:true,readvents:true,maxIncome:true});
const deck=['white','mintcyan','peach','indigo','magenta','obsidian','topaz','lapis','darklilac','slate'];
function start(i){h.config(i,deck);e.reset();const g=e.getGame();Object.assign(g,{running:true,paused:false,assetsLoading:false,tutorial:6,money:1e6});return g;}
let g=start(804);assert(h.allowed('white'));assert(!h.allowed('obsidian'));e.addUnit('obsidian');assert(!g.units.some(u=>u.ally),'rear deployment blocked');e.addUnit('white');assert(g.units.some(u=>u.ally),'front deployment allowed');g.paused=true;assert(h.allowed('obsidian'),'editing remains possible');
g=start(805);assert(!h.allowed('red'));assert(h.allowed('white'));assert(h.allowed('obsidian'));const uber=e.roster.find(id=>e.gradeOf(id)==='uber');assert(h.allowed(uber));const sr=e.roster.find(id=>e.gradeOf(id)==='sr'||e.gradeOf(id)==='super');if(sr)assert(!h.allowed(sr));
g.units=Array.from({length:9},()=>({ally:true,hp:1}));assert(!h.full());g.warped=[{ally:true,hp:1}];assert(h.full(),'warped units count toward ten');g.warped=[];g.units.push({ally:true,hp:1});assert(h.full());
g=start(803);assert(h.allowed('red'));assert(h.allowed('obsidian'));g.units=Array.from({length:10},()=>({ally:true,hp:1}));assert(!h.full(),'other maps retain normal cap');
console.log('PASS: front five actual deployment, paused editing, rarity restriction, ten-unit cap with warped allies, other stages unchanged');
