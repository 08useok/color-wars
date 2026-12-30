// 10.5 우주편 3장 좀비 침공: 앞 장들과 같은 규칙(장 클리어 뒤 열림, 빅뱅은 나머지 47맵을 깨면 열림)과 보상.
ZOMBIE_CHAPTERS[10]={final:COSMOS3_END-1,strength:1,chapMag:1,label:'우주편 3장'};
{const list=STAGES.map((s,i)=>i).filter(i=>chapterOf(i)===10&&isStoryStage(i));
 if(list.length!==48||list[47]!==COSMOS3_END-1)throw Error('우주편 3장 맵 번호가 맞지 않음');
 for(const e of ZOMBIE_COSMOS3_DATA){const i=list[e.order-1];
  if(STAGES[i].name!==e.name)throw Error('우주편 3장 침공 이름 불일치 '+e.order+' '+STAGES[i].name+' / '+e.name);
  for(const r of e.rules)if(!data.units[r.type])throw Error('모르는 침공 적 '+r.type);
  ZOMBIE_OUTBREAK_ORIGINAL.set(i,e);
 }
}
zombieCodexIndex=null;
renderStageMenu();
