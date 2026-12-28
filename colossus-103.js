// 10.3 초생명체와 초생명체 특효. 원작처럼 기존 속성 위에 덧붙는 꼬리표(colossus)라 속성 특효는 그대로 통한다.
// 특효(stats.colossusSlayer): 초생명체에게 1.6배, 초생명체에게 받는 피해 0.7배. 속성 특효와 곱해지고 저주로 봉인되지 않는다.
// 아직 이 특효를 가진 아군은 없다. 줄 때는 능력치나 TRUE_FORM_BONUS에 colossusSlayer:true만 넣으면 된다.
const COLOSSUS_SLAYER={deal:1.6,take:.7},COLOSSUS_ENEMIES=['giantbunny','chibinel'];
for(const id of COLOSSUS_ENEMIES)data.units[id].colossus=true;
ENEMY_TEXT.giantbunny=ENEMY_TEXT.giantbunny.replace(/^빨간 적\./,'빨간 적 초생명체.');
const isColossus=u=>!!u&&!u.ally&&!!data.units[u.type]?.colossus;
{const before=damage;damage=function(v,amount,from){
 if(from?.ally&&from.stats?.colossusSlayer&&isColossus(v))amount*=COLOSSUS_SLAYER.deal;
 if(v?.ally&&v.stats?.colossusSlayer&&isColossus(from))amount*=COLOSSUS_SLAYER.take;
 return before.call(this,v,amount,from);
};}
{const before=codexTraitBadges;codexTraitBadges=function(d){
 const b=before.apply(this,arguments);
 if(d.colossus)b.splice(1+traitsOf(d).filter(t=>TRAIT_NAMES[t]).length,0,'초생명체');
 if(d.colossusSlayer)b.push('초생명체 특효(피해 ×1.6 · 받는 피해 ×0.7)');
 return b;
};}
if(typeof codexReviewAbilities==='function'){const before=codexReviewAbilities;codexReviewAbilities=function(s){const a=before.apply(this,arguments);if(s.colossusSlayer)a.push('초생명체 특효: 초생명체에게 피해 1.6배, 초생명체에게 받는 피해 0.7배. 속성 특효와 곱해지고 고대의 저주로 막히지 않습니다.');return a;};}
