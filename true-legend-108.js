// 신레전드 DB 41~43장, 키 560~577. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.
const TRUELEGEND108_DATA=[
 {
  "sub": 0,
  "stage": {
   "name": "끊임없는 우설수",
   "jp": "モノ言わぬ舌",
   "flag": "🗺️",
   "hp": 1040000,
   "max": 20,
   "xp": 7220,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5500,
   "source": "https://battlecats-db.com/stage/s13041-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "shibalien",
    "at": {
     "t": 10
    },
    "mag": 4000,
    "count": 20,
    "delay": [
     7.333333333333333,
     8.666666666666666
    ]
   },
   {
    "type": "spaceborg",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 2500,
    "count": 1,
    "boss": true
   },
   {
    "type": "captainmogu",
    "at": {
     "t": 30
    },
    "mag": 2500,
    "count": 1
   },
   {
    "type": "hyppoh",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 2400,
    "delay": [
     16.666666666666668,
     16.666666666666668
    ]
   },
   {
    "type": "zangroo",
    "at": {
     "t": 40
    },
    "mag": 300,
    "count": 3,
    "delay": [
     46.666666666666664,
     46.666666666666664
    ]
   },
   {
    "type": "shibalien",
    "at": {
     "t": 103.33333333333333
    },
    "mag": 4000,
    "count": 10,
    "delay": [
     1.3333333333333333,
     1.3333333333333333
    ]
   },
   {
    "type": "shibalien",
    "at": {
     "t": 110
    },
    "mag": 4000,
    "delay": [
     10,
     10.666666666666666
    ]
   },
   {
    "type": "zangroo",
    "at": {
     "t": 110
    },
    "mag": 300,
    "count": 5,
    "delay": [
     6.666666666666667,
     6.666666666666667
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "차돌을 든 군중",
   "jp": "ランプを手にした群衆",
   "flag": "🗺️",
   "hp": 940000,
   "max": 50,
   "xp": 7600,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4000,
   "source": "https://battlecats-db.com/stage/s13041-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "strayguy",
    "at": {
     "t": 4.666666666666667
    },
    "mag": 300,
    "delay": [
     6.666666666666667,
     13.333333333333334
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 100,
    "count": 10,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 100,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "inglis",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 10,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "ragingory",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 2,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "ragingory",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 2,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "ragingory",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 6,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "datemegane",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "henry",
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
   "name": "한 치 앞은 숯불",
   "jp": "一寸先は炭",
   "flag": "🗺️",
   "hp": 870000,
   "max": 8,
   "xp": 6840,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5400,
   "source": "https://battlecats-db.com/stage/s13041-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "redenerg",
    "at": {
     "t": 20
    },
    "mag": 200,
    "delay": [
     80,
     83.33333333333333
    ]
   },
   {
    "type": "redenerg",
    "at": {
     "t": 43.333333333333336
    },
    "mag": 200,
    "count": 4,
    "delay": [
     60,
     66.66666666666667
    ]
   },
   {
    "type": "redenerg",
    "at": {
     "t": 60
    },
    "mag": 200,
    "count": 3,
    "delay": [
     46.666666666666664,
     50
    ]
   },
   {
    "type": "assassinbear",
    "at": {
     "t": 80
    },
    "mag": 500,
    "delay": [
     80,
     83.33333333333333
    ]
   },
   {
    "type": "redenerg",
    "at": {
     "t": 96.66666666666667
    },
    "mag": 200,
    "count": 3,
    "delay": [
     36.666666666666664,
     43.333333333333336
    ]
   },
   {
    "type": "redenerg",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 200,
    "count": 2,
    "delay": [
     3.3333333333333335,
     3.3333333333333335
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "열광의 도가니",
   "jp": "権力者の隠れミノ",
   "flag": "🗺️",
   "hp": 999999,
   "max": 20,
   "xp": 6840,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4500,
   "source": "https://battlecats-db.com/stage/s13041-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "metaldoge",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "gobble",
    "at": {
     "t": 20
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "metaldoge",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 300,
    "count": 4,
    "delay": [
     8,
     10
    ]
   },
   {
    "type": "metaldoge",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "delay": [
     40,
     43.333333333333336
    ]
   },
   {
    "type": "metaldoge",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 8,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   },
   {
    "type": "metaldoge",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "metalhippo",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "metalseal",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "gobble",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 4,
    "delay": [
     33.333333333333336,
     40
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "이동하는 갈비",
   "jp": "晩餐の館",
   "flag": "🗺️",
   "hp": 1150000,
   "max": 50,
   "xp": 7600,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 6000,
   "source": "https://battlecats-db.com/stage/s13041-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "mrangel",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 200,
    "count": 3,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "pigeon",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "delay": [
     30,
     33.333333333333336
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 20
    },
    "mag": 200,
    "count": 3,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "zuche",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 200,
    "count": 3,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "firstDelay": 0.06666666666666667,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "firstDelay": 0.06666666666666667,
    "count": 15,
    "delay": [
     4,
     6
    ]
   },
   {
    "type": "mrangel",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 50,
    "delay": [
     0.6666666666666666,
     2
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 30,
    "delay": [
     2,
     4
    ]
   },
   {
    "type": "zuche",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 6,
    "delay": [
     16.666666666666668,
     23.333333333333332
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 15,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "hiyokoel",
    "at": {
     "hp": 99
    },
    "mag": 250,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "angelbutta",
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
   "name": "안심하긴 이르다",
   "jp": "焼肉焼いても街焼くな",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 3,
   "xp": 9880,
   "sky": "#7d4a4a",
   "land": "#7a4a3c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4600,
   "source": "https://battlecats-db.com/stage/s13041-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "surgecastle",
    "at": {
     "t": 0
    },
    "mag": 80000,
    "count": 1
   },
   {
    "type": "mastera",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 2000,
    "count": 1
   },
   {
    "type": "ursamajor",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 1600,
    "count": 1,
    "boss": true
   },
   {
    "type": "ostrich",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "count": 1,
    "boss": true
   },
   {
    "type": "alienbunbun",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 400,
    "count": 1,
    "boss": true
   },
   {
    "type": "capy",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 150,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "흐린 기억 속의 연못",
   "jp": "霧散した記憶の泉",
   "flag": "🗺️",
   "hp": 800000,
   "max": 30,
   "xp": 6840,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 6000,
   "source": "https://battlecats-db.com/stage/s13042-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "clione",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 1600,
    "count": 1,
    "boss": true
   },
   {
    "type": "mrmer",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 300,
    "count": 5,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 86.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     4,
     8
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 126.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 300,
    "count": 5,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "zroco",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "count": 8,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "zroco",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "count": 13,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "zroco",
    "at": {
     "t": 80
    },
    "mag": 300,
    "count": 4,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 600,
    "delay": [
     0.6666666666666666,
     3.3333333333333335
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 300,
    "delay": [
     2,
     4
    ]
   },
   {
    "type": "sisterdevil",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 300,
    "delay": [
     2,
     4.666666666666667
    ]
   },
   {
    "type": "cerberose",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 600,
    "delay": [
     4,
     6.666666666666667
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "불규칙한 심장 박동",
   "jp": "無秩序な鼓動",
   "flag": "🗺️",
   "hp": 1030000,
   "max": 50,
   "xp": 7980,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4000,
   "source": "https://battlecats-db.com/stage/s13042-02.html",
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
     8,
     9.333333333333334
    ]
   },
   {
    "type": "cerberose",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 600,
    "count": 7,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "akkuma",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 600,
    "count": 2,
    "delay": [
     5.333333333333333,
     8
    ]
   },
   {
    "type": "cerberose",
    "at": {
     "t": 53.333333333333336
    },
    "mag": 600,
    "count": 25,
    "delay": [
     12,
     13.333333333333334
    ]
   },
   {
    "type": "cerberose",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 53.333333333333336,
    "count": 8,
    "delay": [
     2,
     3.3333333333333335
    ]
   },
   {
    "type": "magaou",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 88,
    "count": 1,
    "boss": true
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 101.33333333333333,
    "count": 7,
    "delay": [
     3.3333333333333335,
     4
    ]
   },
   {
    "type": "akkuma",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 33.333333333333336,
    "count": 1
   },
   {
    "type": "cerberose",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "firstDelay": 53.333333333333336,
    "delay": [
     6.666666666666667,
     8.666666666666666
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "흐릿한 시야 저편",
   "jp": "霞む視界の先には",
   "flag": "🗺️",
   "hp": 950000,
   "max": 10,
   "xp": 6840,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5600,
   "source": "https://battlecats-db.com/stage/s13042-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "darkdog",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 1200,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 10
    },
    "mag": 500,
    "delay": [
     60,
     66.66666666666667
    ]
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 500,
    "count": 2,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "oldree",
    "at": {
     "t": 30
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 40
    },
    "mag": 500,
    "count": 2,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 60
    },
    "mag": 500,
    "count": 5,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "guiltypeng",
    "at": {
     "t": 100
    },
    "mag": 500,
    "count": 5,
    "delay": [
     10,
     16.666666666666668
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "저세상 문턱",
   "jp": "隣り合う冥土",
   "flag": "🗺️",
   "hp": 990000,
   "max": 30,
   "xp": 7220,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5500,
   "source": "https://battlecats-db.com/stage/s13042-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "strayguy",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 300,
    "delay": [
     6.666666666666667,
     13.333333333333334
    ]
   },
   {
    "type": "zroco",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "count": 3,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "zory",
    "at": {
     "t": 20
    },
    "mag": 300,
    "count": 2,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "zory",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 300,
    "count": 2,
    "delay": [
     53.333333333333336,
     60
    ]
   },
   {
    "type": "zroco",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "scissorman",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     43.333333333333336,
     46.666666666666664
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
     30,
     36.666666666666664
    ]
   },
   {
    "type": "gravey",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "은빛 맑은 물",
   "jp": "銀色清流",
   "flag": "🗺️",
   "hp": 1120000,
   "max": 30,
   "xp": 7220,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5000,
   "source": "https://battlecats-db.com/stage/s13042-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "guys",
    "at": {
     "t": 2.6666666666666665
    },
    "mag": 4000,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "koraino",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 100,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "ultrabaabaa",
    "at": {
     "t": 30
    },
    "mag": 1200,
    "count": 4,
    "delay": [
     53.333333333333336,
     60
    ]
   },
   {
    "type": "supermayor",
    "at": {
     "t": 53.333333333333336
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "inglis",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 100,
    "count": 3,
    "delay": [
     1,
     1
    ]
   },
   {
    "type": "twocan",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "count": 2,
    "delay": [
     73.33333333333333,
     73.33333333333333
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 126.66666666666667
    },
    "mag": 100,
    "count": 3,
    "delay": [
     1,
     1
    ]
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 126.66666666666667
    },
    "mag": 100,
    "delay": [
     40,
     43.333333333333336
    ]
   },
   {
    "type": "bigdream",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 1200,
    "count": 1
   },
   {
    "type": "inglis",
    "at": {
     "t": 200
    },
    "mag": 100,
    "count": 3,
    "delay": [
     1,
     1
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 100,
    "count": 3,
    "delay": [
     1,
     1
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "천수를 누리는 정상",
   "jp": "天寿を授ける頂コンテニュー不可",
   "flag": "🗺️",
   "hp": 1390000,
   "max": 50,
   "xp": 9880,
   "sky": "#8fa7a0",
   "land": "#6f7d5c",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5100,
   "source": "https://battlecats-db.com/stage/s13042-06.html",
   "noContinue": true
  },
  "rules": [
   {
    "type": "owlbrow",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 1200,
    "count": 5,
    "delay": [
     43.333333333333336,
     46.666666666666664
    ]
   },
   {
    "type": "redsnache",
    "at": {
     "t": 10
    },
    "mag": 500,
    "delay": [
     30,
     36.666666666666664
    ]
   },
   {
    "type": "naala",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "devilwan",
    "at": {
     "t": 30
    },
    "mag": 600,
    "count": 5,
    "delay": [
     40,
     46.666666666666664
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "t": 86.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     53.333333333333336,
     60
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 333.3333333333333
    },
    "mag": 600,
    "delay": [
     40,
     46.666666666666664
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "t": 366.6666666666667
    },
    "mag": 300,
    "delay": [
     53.333333333333336,
     60
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "hp": 75
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 2,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "별이 쏟아지는 위스키 잔",
   "jp": "星降るウイスキーグラス",
   "flag": "🗺️",
   "hp": 420000,
   "max": 20,
   "xp": 7980,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4500,
   "source": "https://battlecats-db.com/stage/s13043-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "shibalienelite",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 2500,
    "count": 3,
    "delay": [
     26.666666666666668,
     26.666666666666668
    ]
   },
   {
    "type": "starpeng",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 2500,
    "count": 1
   },
   {
    "type": "gregory",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 2500,
    "count": 1
   },
   {
    "type": "shibalienelite",
    "at": {
     "hp": 99
    },
    "mag": 2500,
    "firstDelay": 0.06666666666666667,
    "count": 10,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "gregory",
    "at": {
     "hp": 99
    },
    "mag": 2500,
    "count": 1
   },
   {
    "type": "starpeng",
    "at": {
     "hp": 99
    },
    "mag": 2500,
    "count": 1
   },
   {
    "type": "ribbo",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "count": 1
   },
   {
    "type": "ribbo",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "count": 1
   },
   {
    "type": "shibalienelite",
    "at": {
     "hp": 99
    },
    "mag": 2500,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "angeldober",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "angeldober",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "gardeneels",
    "at": {
     "hp": 99
    },
    "mag": 1000,
    "count": 1
   },
   {
    "type": "gardeneels",
    "at": {
     "hp": 99
    },
    "mag": 1000,
    "count": 1
   },
   {
    "type": "gardeneels",
    "at": {
     "hp": 99
    },
    "mag": 1000,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "바가지 요금에 흐느끼는 밤",
   "jp": "ボッタクリにむせぶ夜",
   "flag": "🗺️",
   "hp": 360000,
   "max": 15,
   "xp": 6080,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5400,
   "source": "https://battlecats-db.com/stage/s13043-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "face",
    "at": {
     "t": 0.06666666666666667
    },
    "mag": 500,
    "count": 1,
    "boss": true
   },
   {
    "type": "squirrel",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 4000,
    "count": 6,
    "delay": [
     2,
     5.333333333333333
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 200,
    "count": 5,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 200,
    "count": 8,
    "delay": [
     16.666666666666668,
     16.666666666666668
    ]
   },
   {
    "type": "cyberface",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 48
    },
    "mag": 150,
    "count": 7,
    "delay": [
     16.666666666666668,
     16.666666666666668
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 4000,
    "count": 15,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 90
    },
    "mag": 200,
    "count": 6,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 4000,
    "count": 10,
    "delay": [
     2,
     5.333333333333333
    ]
   },
   {
    "type": "alienbunbun",
    "at": {
     "t": 160
    },
    "mag": 400,
    "count": 20,
    "delay": [
     0.6666666666666666,
     1.3333333333333333
    ]
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "영원히 곁에 있어줘",
   "jp": "急がないで傍にいて～慕情～",
   "flag": "🗺️",
   "hp": 940000,
   "max": 3,
   "xp": 7980,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4000,
   "source": "https://battlecats-db.com/stage/s13043-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "bunbunblack",
    "at": {
     "t": 14
    },
    "mag": 400,
    "count": 1
   },
   {
    "type": "jkbunbun",
    "at": {
     "t": 14
    },
    "mag": 500,
    "count": 1
   },
   {
    "type": "bunbun",
    "at": {
     "t": 14
    },
    "mag": 2000,
    "count": 1,
    "boss": true
   },
   {
    "type": "zapy",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 150,
    "count": 1
   },
   {
    "type": "coffinzoge",
    "at": {
     "t": 0
    },
    "mag": 400,
    "count": 2,
    "delay": [
     2,
     2
    ]
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "눈물 젖은 강아지",
   "jp": "涙にぬれた子犬よ",
   "flag": "🗺️",
   "hp": 77777,
   "max": 30,
   "xp": 6080,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5000,
   "source": "https://battlecats-db.com/stage/s13043-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "squirrel",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "delay": [
     1,
     1.6666666666666667
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "t": 0.6666666666666666
    },
    "mag": 4000,
    "delay": [
     1.3333333333333333,
     2
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "t": 1.3333333333333333
    },
    "mag": 4000,
    "delay": [
     2,
     3
    ]
   },
   {
    "type": "lildoge",
    "at": {
     "t": 2
    },
    "mag": 500,
    "count": 25,
    "delay": [
     1,
     2
    ]
   },
   {
    "type": "cerberose",
    "at": {
     "t": 2.6666666666666665
    },
    "mag": 600,
    "delay": [
     3.3333333333333335,
     6.666666666666667
    ]
   },
   {
    "type": "guys",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 4000,
    "delay": [
     1.6666666666666667,
     5
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 200,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 150,
    "count": 3,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 80
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 80.66666666666667
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 81.33333333333333
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "hp": 85
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "hp": 85
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "hp": 85
    },
    "mag": 4000,
    "delay": [
     0.06666666666666667,
     0.6666666666666666
    ]
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "밀회",
   "jp": "忍び遭い",
   "flag": "🗺️",
   "hp": 999999,
   "max": 30,
   "xp": 3800,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5500,
   "source": "https://battlecats-db.com/stage/s13043-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "darkdog",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 1200,
    "count": 25,
    "delay": [
     2,
     4
    ]
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 150,
    "count": 7,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "celeboodle",
    "at": {
     "t": 20
    },
    "mag": 1000,
    "count": 5,
    "delay": [
     13.333333333333334,
     13.333333333333334
    ]
   },
   {
    "type": "inglis",
    "at": {
     "t": 20
    },
    "mag": 150,
    "count": 6,
    "delay": [
     13.333333333333334,
     13.333333333333334
    ]
   },
   {
    "type": "dog",
    "at": {
     "t": 96.66666666666667
    },
    "mag": 4000,
    "count": 1
   },
   {
    "type": "assassinbear",
    "at": {
     "t": 100
    },
    "mag": 5000,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "고대의 심해 블루스",
   "jp": "いにしえ深海ブルース",
   "flag": "🗺️",
   "hp": 1450000,
   "max": 20,
   "xp": 10640,
   "sky": "#3f4a78",
   "land": "#8f805f",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 3500,
   "source": "https://battlecats-db.com/stage/s13043-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "golemsunfish",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "giantbunny",
    "at": {
     "t": 10
    },
    "mag": 200,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "lildoge",
    "at": {
     "t": 20
    },
    "mag": 500,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "giantbunny",
    "at": {
     "t": 40
    },
    "mag": 200,
    "count": 5,
    "delay": [
     23.333333333333332,
     30
    ]
   },
   {
    "type": "eldersloth",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 300,
    "count": 1
   }
  ]
 }
];
const TRUELEGEND108_SUBS=[{"name":"아롱사태 선포","en":"Rose-Colored Road","jp":"バラ色の袋小路","start":560,"len":6,"crowns":[1,1.3,1.5,1]},{"name":"천년수 명산","en":"Behemoth's Peak","jp":"千年獣の霊峰","start":566,"len":6,"crowns":[1,1.3,1.5,1]},{"name":"무드 비치","en":"Moodist Beach","jp":"ムーディストビーチ","start":572,"len":6,"crowns":[1,1.2,1.4,1]}];
// 등록: 다른 모든 스테이지 모듈 뒤에 붙인다(저장된 절대 번호 유지). 레전드 키 324~396, 서브챕터 49~61.
// 열림: 구레전드 49장(고대 연구소)을 ★1로 깨면 0장이 열리고, 이후 앞 장 ★1 완주로 다음 장이 열린다(game.js legendSubOpen의 순차 규칙 그대로, 사용자 10-31).
const TRUELEGEND108_START=STAGES.length,TRUELEGEND108_K0=560,TRUELEGEND108_SUB0=LEGEND_SUBS.length,TRUELEGEND108_KN=TRUELEGEND108_K0+TRUELEGEND108_DATA.length;
for(const [j,sc]of TRUELEGEND108_SUBS.entries()){
 LEGEND_SUBS.push({name:sc.name,en:sc.en,jp:sc.jp,start:sc.start,len:sc.len});
 LEGEND_SUB_CROWN[TRUELEGEND108_SUB0+j]=sc.crowns;
}
for(const [j,{stage,rules}]of TRUELEGEND108_DATA.entries()){
 const t={...stage,desc:[...new Set(rules.map(r=>UNIT_NAMES[r.type]||r.type))].join(' · ')};
 LEGEND_STAGES.push(t);STAGES.push({...t,gap:4,wave:0,chapter:4,legend:{k:TRUELEGEND108_K0+j},maxEnemies:t.max});
 STAGE_SPAWNS[TRUELEGEND108_START+j]=rules;
}
const legendIdxBeforeTrue108=legendIdx;
legendIdx=function(k){return k>=TRUELEGEND108_K0&&k<TRUELEGEND108_KN?TRUELEGEND108_START+k-TRUELEGEND108_K0:legendIdxBeforeTrue108(k)};
// 왕관 배율: 원작 값 그대로(★4는 1배).
const legendCrownMultBeforeTrue108=legendCrownMult;
legendCrownMult=function(c,sub){return sub>=TRUELEGEND108_SUB0&&sub<TRUELEGEND108_SUB0+TRUELEGEND108_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:legendCrownMultBeforeTrue108(c,sub)};
// 별 난이도: 원작 값을 구하지 못해, 각 장 스테이지의 적 구성 점수(stageStars와 같은 식)로 범위를 정한다.
for(const [j,sc]of TRUELEGEND108_SUBS.entries()){
 const v=[];for(let k=sc.start;k<sc.start+sc.len;k++)v.push(Math.max(1,Math.min(12,Math.round(STAR_FIT.a*stageScore(legendIdx(k),1)+STAR_FIT.b))));
 LEGEND_STAR_RANGES[TRUELEGEND108_SUB0+j]=[Math.min(...v),Math.max(...v)];
}
// 저장 복원: game.js가 레전드 진행도를 먼저 읽을 때는 이 범위를 몰라 걸러낸다. 추가된 키만 다시 합친다.
try{
 const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
 for(const c of [1,2,3,4])if(Array.isArray(saved[c]))for(const k of saved[c])
  if(Number.isInteger(k)&&k>=TRUELEGEND108_K0&&k<TRUELEGEND108_KN&&!legendProgress[c].includes(k))legendProgress[c].push(k);
}catch{}
