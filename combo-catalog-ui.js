// Filtering only changes the list; activation still uses the existing first-row rules.
function comboCatalogMatches(combo,query,mode,active=activeAllyCombos()){
 if(mode==='active'&&!active.includes(combo))return false;
 const four=combo.members.every(id=>['rare','ex'].includes(gradeOf(id)));
 if(mode==='four'&&!four)return false;
 const normalize=s=>String(s).normalize('NFKC').toLocaleLowerCase();
 const text=normalize([combo.name,combo.effect,...combo.members.map(id=>UNIT_NAMES[id]),combo.trueFormsOnly?'3진 전용':'진화 제한 없음',four?'4성':''].join(' '));
 return normalize(query).trim().split(/\s+/).filter(Boolean).every(word=>text.includes(word));
}
let comboCatalogQuery='',comboCatalogMode='all';
if(typeof renderDeckEditor==='function'){
 const before=renderDeckEditor;
 renderDeckEditor=function(){
  const result=before.apply(this,arguments),box=$('#deckEditorCombos');if(!box?.querySelector('h2'))return result;
  box.querySelector('.combo-catalog-controls')?.remove();
  const controls=document.createElement('div');controls.className='combo-catalog-controls';Object.assign(controls.style,{display:'flex',gap:'8px',flexWrap:'wrap',alignItems:'center',margin:'10px 0'});
  const input=document.createElement('input');input.type='search';input.value=comboCatalogQuery;input.placeholder='콤보명·캐릭터·효과 검색';input.setAttribute('aria-label','아군 콤보 검색');Object.assign(input.style,{flex:'1 1 210px',minWidth:'120px'});
  const select=document.createElement('select');select.setAttribute('aria-label','아군 콤보 필터');for(const[value,label]of [['all','전체'],['active','발동 준비'],['four','4성 멤버']]){const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option);}select.value=comboCatalogMode;
  const count=document.createElement('small');count.setAttribute('aria-live','polite');controls.append(input,select,count);
  const cards=[...box.querySelectorAll('.deck-combo')];
  const filter=()=>{const active=activeAllyCombos();let shown=0;cards.forEach((card,i)=>{const visible=comboCatalogMatches(ALLY_COMBOS[i],comboCatalogQuery,comboCatalogMode,active);card.hidden=!visible;card.style.display=visible?'':'none';if(visible)shown++;});count.textContent=shown+'/'+ALLY_COMBOS.length+'개 · 발동 준비 '+active.length+'개';};
  input.oninput=()=>{comboCatalogQuery=input.value;filter();};select.onchange=()=>{comboCatalogMode=select.value;filter();};
  const intro=box.querySelector('p');if(intro)intro.after(controls);else box.prepend(controls);filter();return result;
 };
 renderDeckEditor();
}
