// 풍운 냥코탑 모의전투: node scripts/try-tower106.cjs <레벨> <층,...> [3진 0/1]. 보물 완성, 덱 3개.
const lv=Number(process.argv[2]),floors=process.argv[3].split(',').map(Number),tf=process.argv[4]!=='0';
const e=require('./full-harness.cjs')({extraSetup:`globalThis.__r={S:TOWER106_STAGES,st:tower106};`}),q=globalThis.__r;e.setProfile({level:lv,trueFormsAll:tf,readvents:true});
q.st.clears.push(...q.S.keys());const D={울슈레:'yellow,purple,ivory,azure,mint,iron,apricot,blossom,lime,night',섞음:'peach,mintcyan,ivory,azure,darklilac,fusioncream,iron,apricot,blossom,night',기본:'red,yellow,purple,orange,green,blue,pink,cyan,silver,black'};
for(const n of floors){const o=[];for(const [k,d]of Object.entries(D)){const r=e.simulate(q.S[n-1].index,1,d.split(','),7919,300,'smart2');o.push(k+' '+(r.win?'승':'패')+Math.round(r.seconds));}console.log('Lv'+lv,String(n).padStart(2,'0')+'층',o.join(' | '));}process.exit(0);
