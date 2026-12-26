// 신레전드 DB 39~39장, 키 548~553. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.
const TRUELEGEND102_DATA=[
 {
  "sub": 0,
  "stage": {
   "name": "퐁퐁배의 묘지",
   "jp": "ポンポン船の墓場",
   "flag": "🗺️",
   "hp": 930000,
   "max": 15,
   "xp": 6840,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4600,
   "source": "https://battlecats-db.com/stage/s13039-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "sisterdevil",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "count": 3,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 14.666666666666666
    },
    "mag": 300,
    "count": 3,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 16
    },
    "mag": 300,
    "count": 3,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "bigsal",
    "at": {
     "hp": 99
    },
    "mag": 250,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "sisterdevil",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "delay": [
     30,
     33.333333333333336
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 30,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 20,
    "delay": [
     6,
     8
    ]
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
 },
 {
  "sub": 0,
  "stage": {
   "name": "장렬한 파도",
   "jp": "壮絶な荒波",
   "flag": "🗺️",
   "hp": 1050000,
   "max": 12,
   "xp": 7410,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4600,
   "source": "https://battlecats-db.com/stage/s13039-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "infernyoro",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 600,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "rabbit",
    "at": {
     "t": 10
    },
    "mag": 4000,
    "delay": [
     10,
     16.666666666666668
    ]
   },
   {
    "type": "infernyoro",
    "at": {
     "t": 20
    },
    "mag": 600,
    "count": 3,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "owlbrow",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 1200,
    "count": 1
   },
   {
    "type": "infernyoro",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 36.666666666666664,
    "count": 10,
    "delay": [
     10,
     16.666666666666668
    ]
   },
   {
    "type": "owlbrow",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     33.333333333333336,
     36.666666666666664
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
   },
   {
    "type": "raynard",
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
   "name": "싱싱한 수산시장",
   "jp": "とれたて干物市",
   "flag": "🗺️",
   "hp": 960000,
   "max": 12,
   "xp": 7030,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5600,
   "source": "https://battlecats-db.com/stage/s13039-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "kogaou",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 10
    },
    "mag": 500,
    "count": 5,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 100,
    "count": 8,
    "delay": [
     30,
     36.666666666666664
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "t": 20
    },
    "mag": 500,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "darkdog",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 1200,
    "count": 7,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 53.333333333333336
    },
    "mag": 100,
    "count": 2,
    "delay": [
     2,
     2
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 100
    },
    "mag": 100,
    "count": 3,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 100
    },
    "mag": 500,
    "count": 2,
    "delay": [
     3.3333333333333335,
     3.3333333333333335
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "방파제의 혈전",
   "jp": "防波堤の血戦",
   "flag": "🗺️",
   "hp": 1000000,
   "max": 12,
   "xp": 7600,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4900,
   "source": "https://battlecats-db.com/stage/s13039-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "nyandam",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 2200,
    "count": 1,
    "boss": true
   },
   {
    "type": "cerberose",
    "at": {
     "t": 10
    },
    "mag": 600,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 600,
    "count": 6,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 300,
    "count": 2,
    "delay": [
     50,
     56.666666666666664
    ]
   },
   {
    "type": "bigdream",
    "at": {
     "t": 60
    },
    "mag": 1200,
    "count": 2,
    "delay": [
     66.66666666666667,
     80
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "datemegane",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "어업조합의 반란",
   "jp": "漁業組合の反乱",
   "flag": "🗺️",
   "hp": 1000000,
   "max": 8,
   "xp": 7220,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5000,
   "source": "https://battlecats-db.com/stage/s13039-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "sisterdevil",
    "at": {
     "t": 10
    },
    "mag": 300,
    "delay": [
     23.333333333333332,
     30
    ]
   },
   {
    "type": "celeboodle",
    "at": {
     "t": 20
    },
    "mag": 1000,
    "count": 10,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "puffington",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 2,
    "delay": [
     96.66666666666667,
     100
    ]
   },
   {
    "type": "akkuma",
    "at": {
     "t": 30
    },
    "mag": 200,
    "count": 3,
    "delay": [
     53.333333333333336,
     63.333333333333336
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 100
    },
    "mag": 300,
    "count": 3,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "그물에 걸린 해마",
   "jp": "網にかかりしオトシゴ",
   "flag": "🗺️",
   "hp": 1300000,
   "max": 12,
   "xp": 9880,
   "sky": "#4d6076",
   "land": "#6b6a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4200,
   "source": "https://battlecats-db.com/stage/s13039-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "devilwan",
    "at": {
     "t": 10
    },
    "mag": 600,
    "count": 3,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "t": 30
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 86.66666666666667
    },
    "mag": 600,
    "count": 3,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 600,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "hellgorilla",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 4,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "johnleon",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "devilkatsuya",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1
   }
  ]
 }
];
const TRUELEGEND102_SUBS=[{"name":"마해역의 빅쿠라항","en":"마해역의 빅쿠라항","jp":"魔海域ビックラ港","start":548,"len":6,"crowns":[1,1.3,1.5,1]}];
// 등록: 다른 모든 스테이지 모듈 뒤에 붙인다(저장된 절대 번호 유지). 레전드 키 324~396, 서브챕터 49~61.
// 열림: 구레전드 49장(고대 연구소)을 ★1로 깨면 0장이 열리고, 이후 앞 장 ★1 완주로 다음 장이 열린다(game.js legendSubOpen의 순차 규칙 그대로, 사용자 10-31).
const TRUELEGEND102_START=STAGES.length,TRUELEGEND102_K0=548,TRUELEGEND102_SUB0=LEGEND_SUBS.length,TRUELEGEND102_KN=TRUELEGEND102_K0+TRUELEGEND102_DATA.length;
for(const [j,sc]of TRUELEGEND102_SUBS.entries()){
 LEGEND_SUBS.push({name:sc.name,en:sc.en,jp:sc.jp,start:sc.start,len:sc.len});
 LEGEND_SUB_CROWN[TRUELEGEND102_SUB0+j]=sc.crowns;
}
for(const [j,{stage,rules}]of TRUELEGEND102_DATA.entries()){
 const t={...stage,desc:[...new Set(rules.map(r=>UNIT_NAMES[r.type]||r.type))].join(' · ')};
 LEGEND_STAGES.push(t);STAGES.push({...t,gap:4,wave:0,chapter:4,legend:{k:TRUELEGEND102_K0+j},maxEnemies:t.max});
 STAGE_SPAWNS[TRUELEGEND102_START+j]=rules;
}
const legendIdxBeforeTrue102=legendIdx;
legendIdx=function(k){return k>=TRUELEGEND102_K0&&k<TRUELEGEND102_KN?TRUELEGEND102_START+k-TRUELEGEND102_K0:legendIdxBeforeTrue102(k)};
// 왕관 배율: 원작 값 그대로(★4는 1배).
const legendCrownMultBeforeTrue102=legendCrownMult;
legendCrownMult=function(c,sub){return sub>=TRUELEGEND102_SUB0&&sub<TRUELEGEND102_SUB0+TRUELEGEND102_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:legendCrownMultBeforeTrue102(c,sub)};
// 별 난이도: 원작 값을 구하지 못해, 각 장 스테이지의 적 구성 점수(stageStars와 같은 식)로 범위를 정한다.
for(const [j,sc]of TRUELEGEND102_SUBS.entries()){
 const v=[];for(let k=sc.start;k<sc.start+sc.len;k++)v.push(Math.max(1,Math.min(12,Math.round(STAR_FIT.a*stageScore(legendIdx(k),1)+STAR_FIT.b))));
 LEGEND_STAR_RANGES[TRUELEGEND102_SUB0+j]=[Math.min(...v),Math.max(...v)];
}
// 저장 복원: game.js가 레전드 진행도를 먼저 읽을 때는 이 범위를 몰라 걸러낸다. 추가된 키만 다시 합친다.
try{
 const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
 for(const c of [1,2,3,4])if(Array.isArray(saved[c]))for(const k of saved[c])
  if(Number.isInteger(k)&&k>=TRUELEGEND102_K0&&k<TRUELEGEND102_KN&&!legendProgress[c].includes(k))legendProgress[c].push(k);
}catch{}
