const fs=require('fs'),make=require('./full-harness.cjs'),e=make({extraSetup:`globalThis.__smoke810={events:READVENT810_EVENTS,select:i=>selectedStage=i,allowed:allyStageAllowed,clears:cycloneClears};`}),h=globalThis.__smoke810;
e.setProfile({level:30,trueFormsAll:true,readvents:true,maxIncome:true});
const normal=['garnet','lapis','selenite','topaz','ribbonorange','obsidian','cornflower','khaki','henna','expressblue'];
const rare=['white','ash','mintcyan','slate','smoke','tan','olive','flame','cooper','herbmint'];
const red=['obsidian','cornflower','rainbow','prism','azure','aquamarine','sapphire','heliotrope','wisteria','blossom'];
for(const event of h.events)if(!h.clears.includes(event.after))h.clears.push(event.after);
const rows=[];for(const event of h.events){h.select(event.index);const deck=(event.id==='re-red-1'?red:event.id==='re-black-1'?rare:normal).filter(id=>h.allowed(id));const r=e.simulate(event.index,1,deck,17,300,'smart2');rows.push({group:'readvent',id:event.id,name:event.stage,deck,...r});console.log(event.id,r.win?'win':r.timeout?'timeout':'loss',r.seconds,deck.length+' allies');}
if(!process.env.READVENT_ONLY)for(let k=487;k<=504;k++){const i=e.legendIdx(k),r=e.simulate(i,1,normal,17,300,'smart2');rows.push({group:'legend',k,name:e.stageList[i].name,deck:normal,...r});console.log(k,e.stageList[i].name,r.win?'win':r.timeout?'timeout':'loss',r.seconds);}
if(process.env.READVENT_ONLY)rows.push(...JSON.parse(fs.readFileSync('work/content810/battle-smoke.json','utf8')).rows.filter(r=>r.group==='legend'));
fs.writeFileSync('work/content810/battle-smoke.json',JSON.stringify({date:'2026-12-06',profile:{level:30,trueFormsAll:true,readvents:true,maxIncome:true},seed:17,policy:'smart2',rows},null,2));console.log('DONE',rows.filter(r=>r.win).length+'/'+rows.length+' wins');process.exit(0);
