// 키 505~540을 자동 플레이로 훑는다. 인자: 레전드 키. 결과 한 줄(JSON).
const k=+process.argv[2],make=require('./full-harness.cjs'),e=make();e.setProfile({level:30,trueFormsAll:true,maxIncome:true});
const i=e.legendIdx(k),r=e.simulate(i,1,['garnet','lapis','selenite','topaz','ribbonorange','obsidian','cornflower','khaki','henna','expressblue'],17,300,'smart2');
console.log(JSON.stringify({k,name:e.stageList[i].name,result:r.win?'win':r.timeout?'timeout':'loss',seconds:r.seconds}));process.exit(0);
