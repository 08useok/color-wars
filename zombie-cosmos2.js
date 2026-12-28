// 10.3 우주편 2장 좀비 침공: 앞 장들과 같은 규칙(장 클리어 뒤 열림, 빅뱅은 나머지 47맵을 깨면 열림)으로 ZOMBIE_OUTBREAK_ORIGINAL에 얹는다.
ZOMBIE_CHAPTERS[9]={final:COSMOS2_END-1,strength:1,chapMag:1,label:'우주편 2장'};
{const list=STAGES.map((s,i)=>i).filter(i=>chapterOf(i)===9&&isStoryStage(i));
 if(list.length!==48||list[47]!==COSMOS2_END-1)throw Error('우주편 2장 맵 번호가 맞지 않음');
 for(const e of ZOMBIE_COSMOS2_DATA){const i=list[e.order-1];
  if(STAGES[i].name!==e.name)throw Error('우주편 2장 침공 이름 불일치 '+e.order+' '+e.name);
  for(const r of e.rules)if(!data.units[r.type])throw Error('모르는 침공 적 '+r.type);
  ZOMBIE_OUTBREAK_ORIGINAL.set(i,e);
 }
}
// 제비족은 이제 침공에도 나오므로 도감에 올린다.
if(!ENEMY_TEXT.zbrollow)ENEMY_TEXT.zbrollow='좀비·떠 있는 적. 체력은 적지만 아주 빠르게 날아와 앞뒤로 공격하고, 맞은 아군의 최대 체력 80%를 깎는 독을 쓴다. 독 무효가 없으면 두 번을 못 버틴다. 쓰러져도 6.7초 뒤 체력 100%로 한 번 되살아나니 좀비 킬러로 마무리하자.';
if(!ENEMY_ORDER.includes('zbrollow'))ENEMY_ORDER.push('zbrollow');
zombieCodexIndex=null;
renderStageMenu();
