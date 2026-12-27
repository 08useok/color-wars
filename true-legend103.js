// 신레전드 DB 40~40장, 키 554~559. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.
const TRUELEGEND103_DATA=[
 {
  "sub": 0,
  "stage": {
   "name": "마그마 샤프트",
   "jp": "マグマシャフト",
   "flag": "🗺️",
   "hp": 888888,
   "max": 20,
   "xp": 6840,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5500,
   "source": "https://battlecats-db.com/stage/s13040-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "magaou",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 200,
    "count": 1,
    "boss": true
   },
   {
    "type": "ultrabaabaa",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 1200,
    "count": 5,
    "delay": [
     53.333333333333336,
     66.66666666666667
    ]
   },
   {
    "type": "pigge",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 4000,
    "count": 5,
    "delay": [
     33.333333333333336,
     33.333333333333336
    ]
   },
   {
    "type": "ultrabaabaa",
    "at": {
     "t": 200
    },
    "mag": 1200,
    "count": 2,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 313.3333333333333
    },
    "mag": 300,
    "delay": [
     36.666666666666664,
     40
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 313.3333333333333
    },
    "mag": 300,
    "count": 30,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 313.3333333333333
    },
    "mag": 300,
    "count": 20,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 313.3333333333333
    },
    "mag": 300,
    "count": 10,
    "delay": [
     6.666666666666667,
     13.333333333333334
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 313.3333333333333
    },
    "mag": 300,
    "count": 10,
    "delay": [
     2,
     6
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "불타는 붉은 흙",
   "jp": "焼ける赤土",
   "flag": "🗺️",
   "hp": 990000,
   "max": 20,
   "xp": 7220,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5800,
   "source": "https://battlecats-db.com/stage/s13040-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "infernyoro",
    "at": {
     "t": 10
    },
    "mag": 600,
    "count": 5,
    "delay": [
     6,
     8
    ]
   },
   {
    "type": "heavenlyhippoe",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 400,
    "count": 1
   },
   {
    "type": "infernyoro",
    "at": {
     "t": 40
    },
    "mag": 600,
    "delay": [
     30,
     33.333333333333336
    ]
   },
   {
    "type": "heavenlyhippoe",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "firstDelay": 33.333333333333336,
    "count": 3,
    "delay": [
     36.666666666666664,
     40
    ]
   },
   {
    "type": "deathkory",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "boraphim",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "뒤끓는 피의 연못",
   "jp": "血の池沸騰",
   "flag": "🗺️",
   "hp": 940000,
   "max": 7,
   "xp": 7600,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4600,
   "source": "https://battlecats-db.com/stage/s13040-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "devilkatsuya",
    "at": {
     "t": 10
    },
    "mag": 100,
    "delay": [
     80,
     86.66666666666667
    ]
   },
   {
    "type": "camelle",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 400,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 600,
    "count": 10,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "devilkatsuya",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 2,
    "delay": [
     43.333333333333336,
     46.666666666666664
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 600,
    "count": 3,
    "delay": [
     40,
     43.333333333333336
    ]
   },
   {
    "type": "devilkatsuya",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 2,
    "delay": [
     36.666666666666664,
     40
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "지옥의 크레이터",
   "jp": "ヘルズクレーター",
   "flag": "🗺️",
   "hp": 1111111,
   "max": 6,
   "xp": 7600,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4900,
   "source": "https://battlecats-db.com/stage/s13040-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "cerberose",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 4
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "t": 4.666666666666667
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "t": 14
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 14.666666666666666
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "zory",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 24
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "t": 24.666666666666668
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "t": 40
    },
    "mag": 600,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zory",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     30,
     36.666666666666664
    ]
   },
   {
    "type": "zbore",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 2,
    "delay": [
     53.333333333333336,
     60
    ]
   },
   {
    "type": "madew",
    "at": {
     "hp": 99
    },
    "mag": 150,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "불의 나라 다이 = 너마이트",
   "jp": "火の国ダイ=ナマイト",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 6,
   "xp": 6840,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4900,
   "source": "https://battlecats-db.com/stage/s13040-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "cursecastle",
    "at": {
     "t": 0
    },
    "mag": 40000,
    "count": 1
   },
   {
    "type": "nyandam",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 2200,
    "count": 1
   },
   {
    "type": "midnightdeer",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 100,
    "count": 2,
    "delay": [
     120,
     126.66666666666667
    ]
   },
   {
    "type": "darkdog",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 1200,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "midnightdeer",
    "at": {
     "t": 73.33333333333333
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "kurosawah",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 400,
    "count": 1
   },
   {
    "type": "midnightdeer",
    "at": {
     "t": 120
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "황혼에 불타는 언덕",
   "jp": "たそがれに燃える丘",
   "flag": "🗺️",
   "hp": 1280000,
   "max": 20,
   "xp": 9880,
   "sky": "#7a3f35",
   "land": "#8a4a33",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5200,
   "source": "https://battlecats-db.com/stage/s13040-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "devilwan",
    "at": {
     "t": 10
    },
    "mag": 600,
    "count": 2,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "akkuma",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 53.333333333333336
    },
    "mag": 600,
    "count": 2,
    "delay": [
     2,
     4
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 0.06666666666666667,
    "delay": [
     23.333333333333332,
     30
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 0.06666666666666667,
    "count": 8,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "redenerg",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 2,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "hackey",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "akubehemoth",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   }
  ]
 }
];
const TRUELEGEND103_SUBS=[{"name":"데드 히트 랜드","en":"Dead Heat Land","jp":"デッドヒートランド","start":554,"len":6,"crowns":[1,1.3,1.5,1]}];
// 등록: 다른 모든 스테이지 모듈 뒤에 붙인다(저장된 절대 번호 유지). 레전드 키 324~396, 서브챕터 49~61.
// 열림: 구레전드 49장(고대 연구소)을 ★1로 깨면 0장이 열리고, 이후 앞 장 ★1 완주로 다음 장이 열린다(game.js legendSubOpen의 순차 규칙 그대로, 사용자 10-31).
const TRUELEGEND103_START=STAGES.length,TRUELEGEND103_K0=554,TRUELEGEND103_SUB0=LEGEND_SUBS.length,TRUELEGEND103_KN=TRUELEGEND103_K0+TRUELEGEND103_DATA.length;
for(const [j,sc]of TRUELEGEND103_SUBS.entries()){
 LEGEND_SUBS.push({name:sc.name,en:sc.en,jp:sc.jp,start:sc.start,len:sc.len});
 LEGEND_SUB_CROWN[TRUELEGEND103_SUB0+j]=sc.crowns;
}
for(const [j,{stage,rules}]of TRUELEGEND103_DATA.entries()){
 const t={...stage,desc:[...new Set(rules.map(r=>UNIT_NAMES[r.type]||r.type))].join(' · ')};
 LEGEND_STAGES.push(t);STAGES.push({...t,gap:4,wave:0,chapter:4,legend:{k:TRUELEGEND103_K0+j},maxEnemies:t.max});
 STAGE_SPAWNS[TRUELEGEND103_START+j]=rules;
}
const legendIdxBeforeTrue103=legendIdx;
legendIdx=function(k){return k>=TRUELEGEND103_K0&&k<TRUELEGEND103_KN?TRUELEGEND103_START+k-TRUELEGEND103_K0:legendIdxBeforeTrue103(k)};
// 왕관 배율: 원작 값 그대로(★4는 1배).
const legendCrownMultBeforeTrue103=legendCrownMult;
legendCrownMult=function(c,sub){return sub>=TRUELEGEND103_SUB0&&sub<TRUELEGEND103_SUB0+TRUELEGEND103_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:legendCrownMultBeforeTrue103(c,sub)};
// 별 난이도: 원작 값을 구하지 못해, 각 장 스테이지의 적 구성 점수(stageStars와 같은 식)로 범위를 정한다.
for(const [j,sc]of TRUELEGEND103_SUBS.entries()){
 const v=[];for(let k=sc.start;k<sc.start+sc.len;k++)v.push(Math.max(1,Math.min(12,Math.round(STAR_FIT.a*stageScore(legendIdx(k),1)+STAR_FIT.b))));
 LEGEND_STAR_RANGES[TRUELEGEND103_SUB0+j]=[Math.min(...v),Math.max(...v)];
}
// 저장 복원: game.js가 레전드 진행도를 먼저 읽을 때는 이 범위를 몰라 걸러낸다. 추가된 키만 다시 합친다.
try{
 const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
 for(const c of [1,2,3,4])if(Array.isArray(saved[c]))for(const k of saved[c])
  if(Number.isInteger(k)&&k>=TRUELEGEND103_K0&&k<TRUELEGEND103_KN&&!legendProgress[c].includes(k))legendProgress[c].push(k);
}catch{}
