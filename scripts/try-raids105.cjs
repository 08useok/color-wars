// 강습 모의전투: node scripts/try-raids105.cjs <보스 키> [단계,...]. Lv.30·3진·보물 완성 덱 3개.
const id=process.argv[2],levels=(process.argv[3]||'1,5,10,15,20').split(',').map(Number);
const e=require('./full-harness.cjs')({extraSetup:`globalThis.__r={R:RAIDS105,S:RAIDS105_STAGES,st:raid105,tr:raid105Tries};`}),q=globalThis.__r;e.setProfile({level:30,trueFormsAll:true,readvents:true});
q.st.clears.push(...q.S.keys());const D={울슈레:'yellow,purple,ivory,azure,mint,iron,apricot,blossom,lime,night',섞음:'peach,mintcyan,ivory,azure,darklilac,fusioncream,iron,apricot,blossom,night',방패:'red,yellow,purple,ivory,mint,azure,jade,royalblue,lime,spring'};
const a=q.R.findIndex(r=>r.id===id);for(const n of levels){const s=q.S[a*20+n-1],o=[];for(const [k,d]of Object.entries(D)){q.st.tries={};const r=e.simulate(s.index,1,d.split(','),7919,400,'smart2');o.push(k+' '+(r.win?'승':'패')+Math.round(r.seconds));}console.log(id,'Lv'+n,o.join(' | '));}process.exit(0);
