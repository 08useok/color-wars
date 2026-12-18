// 신레전드 DB 31~33장, 키 505~522. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.
const TRUELEGEND92_DATA=[
 {
  "sub": 0,
  "stage": {
   "name": "스파이럴 링",
   "jp": "らせん状リング",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 10,
   "xp": 7980,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4100,
   "source": "https://battlecats-db.com/stage/s13031-01.html",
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
    "type": "rabbit",
    "at": {
     "t": 10
    },
    "mag": 4000,
    "delay": [
     16.666666666666668,
     23.333333333333332
    ]
   },
   {
    "type": "stpigge",
    "at": {
     "t": 20
    },
    "mag": 2000,
    "count": 1
   },
   {
    "type": "redsnache",
    "at": {
     "t": 80
    },
    "mag": 500,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "nyandam",
    "at": {
     "hp": 99
    },
    "mag": 2200,
    "count": 1,
    "boss": true
   },
   {
    "type": "professor",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "bore",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "count": 2,
    "delay": [
     40,
     43.333333333333336
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "13일의 월급날",
   "jp": "13日の給料日",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 10,
   "xp": 7220,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4500,
   "source": "https://battlecats-db.com/stage/s13031-02.html",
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
    "type": "darkdog",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 1200,
    "delay": [
     36.666666666666664,
     40
    ]
   },
   {
    "type": "blackotta",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 250,
    "count": 4,
    "delay": [
     40,
     46.666666666666664
    ]
   },
   {
    "type": "bunbunblack",
    "at": {
     "t": 40
    },
    "mag": 300,
    "count": 1,
    "boss": true
   },
   {
    "type": "tackey",
    "at": {
     "t": 40
    },
    "mag": 200,
    "count": 3,
    "delay": [
     33.333333333333336,
     33.333333333333336
    ]
   },
   {
    "type": "darkdog",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 1200,
    "delay": [
     30,
     33.333333333333336
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "고양이 전기톱 연쇄침략사건",
   "jp": "ノーマル・アクティビティ",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 10,
   "xp": 6840,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4800,
   "source": "https://battlecats-db.com/stage/s13031-03.html",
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
    "type": "pigeon",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "alienbunbun",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 400,
    "count": 1
   },
   {
    "type": "supermayor",
    "at": {
     "t": 50
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "pigeon",
    "at": {
     "t": 60
    },
    "mag": 300,
    "count": 3,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 80
    },
    "mag": 200,
    "count": 5,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "pigeon",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "pigeon",
    "at": {
     "t": 166.66666666666666
    },
    "mag": 300,
    "count": 3,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 216.66666666666666
    },
    "mag": 200,
    "count": 6,
    "delay": [
     1,
     2
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "극성",
   "jp": "ほんのり黒い家",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 15,
   "xp": 7220,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4000,
   "source": "https://battlecats-db.com/stage/s13031-04.html",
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
    "type": "gabriel",
    "at": {
     "t": 10
    },
    "mag": 500,
    "count": 2,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "t": 10
    },
    "mag": 500,
    "count": 2,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "t": 10
    },
    "mag": 500,
    "count": 2,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "t": 20
    },
    "mag": 300,
    "count": 2,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "mrangel",
    "at": {
     "t": 20
    },
    "mag": 200,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "calamaria",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "sleipnir",
    "at": {
     "hp": 99
    },
    "mag": 250,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "gonzales",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     30,
     33.333333333333336
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "firstDelay": 0.06666666666666667,
    "count": 10,
    "delay": [
     16.666666666666668,
     20
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "냉정 스크림",
   "jp": "冷静スクリーム",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 25,
   "xp": 6840,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4500,
   "source": "https://battlecats-db.com/stage/s13031-05.html",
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
    "type": "coffinzoge",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 400,
    "count": 3,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zory",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "count": 2,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 200,
    "count": 5,
    "delay": [
     0.6666666666666666,
     1
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 200,
    "count": 5,
    "delay": [
     0.6666666666666666,
     1
    ]
   },
   {
    "type": "miniundeadcyclone",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     30,
     33.333333333333336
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
     20
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "zory",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 6,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   },
   {
    "type": "coffinzoge",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "firstDelay": 0.06666666666666667,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "coffinzoge",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "coffinzoge",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "zangroo",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "zcamelle",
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
  "sub": 0,
  "stage": {
   "name": "세븐 센스",
   "jp": "はらわたの史料室",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 10,
   "xp": 9880,
   "sky": "#544e70",
   "land": "#6f5964",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4200,
   "source": "https://battlecats-db.com/stage/s13031-06.html",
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
    "type": "borejr",
    "at": {
     "t": 10
    },
    "mag": 100,
    "count": 3,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "celeboodle",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 1000,
    "count": 5,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "borejr",
    "at": {
     "t": 56.666666666666664
    },
    "mag": 100,
    "count": 4,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "sloth",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 400,
    "count": 1,
    "boss": true
   },
   {
    "type": "ostrich",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "borejr",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 100,
    "count": 7,
    "delay": [
     15,
     20
    ]
   },
   {
    "type": "borejr",
    "at": {
     "t": 233.33333333333334
    },
    "mag": 100,
    "delay": [
     50,
     55
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "다양성과 알카리성",
   "jp": "多様性とアルカリ性",
   "flag": "🗺️",
   "hp": 860000,
   "max": 15,
   "xp": 7220,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5000,
   "source": "https://battlecats-db.com/stage/s13032-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "metaldoge",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "metaldoge",
    "at": {
     "t": 60
    },
    "mag": 300,
    "delay": [
     30,
     33.333333333333336
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "t": 10
    },
    "mag": 500,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "metalcyborg",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 300,
    "count": 3,
    "delay": [
     16.666666666666668,
     16.666666666666668
    ]
   },
   {
    "type": "angeldober",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 100,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "아이언 샌드 해변 공원",
   "jp": "砂鉄海浜公園",
   "flag": "🗺️",
   "hp": 777777,
   "max": 20,
   "xp": 7220,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 6000,
   "source": "https://battlecats-db.com/stage/s13032-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "guys",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 4000,
    "count": 15,
    "delay": [
     0.3333333333333333,
     0.3333333333333333
    ]
   },
   {
    "type": "guys",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 4000,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "metalseal",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 300,
    "count": 2,
    "delay": [
     63.333333333333336,
     66.66666666666667
    ]
   },
   {
    "type": "hackey",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 200,
    "count": 2,
    "delay": [
     63.333333333333336,
     66.66666666666667
    ]
   },
   {
    "type": "gorydark",
    "at": {
     "t": 40
    },
    "mag": 300,
    "count": 3,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "blackotta",
    "at": {
     "t": 40
    },
    "mag": 250,
    "count": 2,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "mrangel",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 200,
    "count": 5,
    "delay": [
     0.6666666666666666,
     1
    ]
   },
   {
    "type": "gonzales",
    "at": {
     "t": 106.66666666666667
    },
    "mag": 300,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "metalseal",
    "at": {
     "t": 166.66666666666666
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "hackey",
    "at": {
     "t": 166.66666666666666
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 173.33333333333334
    },
    "mag": 200,
    "count": 4,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "zthrillerz",
    "at": {
     "t": 173.33333333333334
    },
    "mag": 200,
    "count": 2,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "zory",
    "at": {
     "t": 173.33333333333334
    },
    "mag": 300,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "기름 무지개",
   "jp": "油の虹",
   "flag": "🗺️",
   "hp": 1100000,
   "max": 10,
   "xp": 6840,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4700,
   "source": "https://battlecats-db.com/stage/s13032-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "zackiepeng",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 300,
    "delay": [
     40,
     43.333333333333336
    ]
   },
   {
    "type": "zuche",
    "at": {
     "t": 10
    },
    "mag": 200,
    "count": 2,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "metalhippo",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 300,
    "count": 2,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 3,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "supermetalhippo",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 2,
    "delay": [
     33.333333333333336,
     36.666666666666664
    ]
   },
   {
    "type": "metalhippo",
    "at": {
     "hp": 99
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 5,
    "delay": [
     26.666666666666668,
     30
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
   },
   {
    "type": "zuche",
    "at": {
     "hp": 99
    },
    "mag": 200,
    "firstDelay": 10,
    "count": 5,
    "delay": [
     53.333333333333336,
     56.666666666666664
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 26.666666666666668,
    "count": 8,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "zbrollow",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 26.666666666666668,
    "count": 2,
    "delay": [
     6.666666666666667,
     10
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "연애 콤비나트",
   "jp": "恋愛コンビナート",
   "flag": "🗺️",
   "hp": 990000,
   "max": 10,
   "xp": 7980,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5400,
   "source": "https://battlecats-db.com/stage/s13032-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "croco",
    "at": {
     "t": 10
    },
    "mag": 4000,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "borejr",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 100,
    "count": 10,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "metalkoala",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "leboin",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 8000,
    "count": 1
   },
   {
    "type": "seal",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 4000,
    "count": 6,
    "delay": [
     26.666666666666668,
     33.333333333333336
    ]
   },
   {
    "type": "leboin",
    "at": {
     "t": 113.33333333333333
    },
    "mag": 8000,
    "count": 1
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "야경 잔업 문제",
   "jp": "夜景残業問題",
   "flag": "🗺️",
   "hp": 820000,
   "max": 50,
   "xp": 6840,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 3400,
   "source": "https://battlecats-db.com/stage/s13032-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "waninator",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 100,
    "delay": [
     13.333333333333334,
     16.666666666666668
    ]
   },
   {
    "type": "waninator",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 100,
    "count": 30,
    "delay": [
     1,
     2
    ]
   },
   {
    "type": "kurosawah",
    "at": {
     "hp": 99
    },
    "mag": 400,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   },
   {
    "type": "cyberface",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "waninator",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 6.666666666666667,
    "count": 50,
    "delay": [
     4,
     5
    ]
   },
   {
    "type": "waninator",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 6.666666666666667,
    "count": 30,
    "delay": [
     2,
     3
    ]
   },
   {
    "type": "waninator",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 6.666666666666667,
    "count": 30,
    "delay": [
     1,
     2
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "브라운관의 인플루언서",
   "jp": "ブラウン管のインフルエンサー",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 20,
   "xp": 9880,
   "sky": "#708d9b",
   "land": "#6b8088",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5200,
   "source": "https://battlecats-db.com/stage/s13032-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "metaldoge",
    "at": {
     "t": 10
    },
    "mag": 300,
    "delay": [
     20,
     26.666666666666668
    ]
   },
   {
    "type": "metalhippo",
    "at": {
     "t": 23.333333333333332
    },
    "mag": 300,
    "count": 3,
    "delay": [
     26.666666666666668,
     30
    ]
   },
   {
    "type": "raynard",
    "at": {
     "t": 0
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "앙코르 S.W.A.T",
   "jp": "アンコールS.W.A.T",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 4,
   "xp": 7220,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4800,
   "source": "https://battlecats-db.com/stage/s13033-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "surgecastle",
    "at": {
     "t": 0.06666666666666667
    },
    "mag": 80000,
    "count": 1
   },
   {
    "type": "puffington",
    "at": {
     "t": 10
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "bigsal",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 250,
    "count": 1
   },
   {
    "type": "puffington",
    "at": {
     "t": 40
    },
    "mag": 100,
    "count": 3,
    "delay": [
     43.333333333333336,
     46.666666666666664
    ]
   },
   {
    "type": "bigsal",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 250,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "열대 초코 바나나 공원",
   "jp": "熱帯チョコバナナ園",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 20,
   "xp": 6840,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 3600,
   "source": "https://battlecats-db.com/stage/s13033-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "dogebase",
    "at": {
     "t": 0.06666666666666667
    },
    "mag": 80000,
    "count": 1,
    "boss": true
   },
   {
    "type": "razorback",
    "at": {
     "t": 500
    },
    "mag": 150,
    "count": 1
   },
   {
    "type": "razorback",
    "at": {
     "hp": 99
    },
    "mag": 150,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "supermayor",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "풋팟퐁커리 VS 팟타이",
   "jp": "クアラルン池",
   "flag": "🗺️",
   "hp": 999999,
   "max": 7,
   "xp": 7220,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4200,
   "source": "https://battlecats-db.com/stage/s13033-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "inglis",
    "at": {
     "t": 10
    },
    "mag": 100,
    "count": 3,
    "delay": [
     6.666666666666667,
     6.666666666666667
    ]
   },
   {
    "type": "raynard",
    "at": {
     "t": 20
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "inglis",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 100,
    "count": 3,
    "delay": [
     6.666666666666667,
     10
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
     10,
     16.666666666666668
    ]
   },
   {
    "type": "inglis",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "firstDelay": 0.06666666666666667,
    "count": 35,
    "delay": [
     2,
     2
    ]
   },
   {
    "type": "camelle",
    "at": {
     "hp": 99
    },
    "mag": 400,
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
    "count": 3,
    "delay": [
     53.333333333333336,
     53.333333333333336
    ]
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "포이즌 치킨라이스",
   "jp": "ポイズンチキンライス",
   "flag": "🗺️",
   "hp": 1230000,
   "max": 15,
   "xp": 6840,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4700,
   "source": "https://battlecats-db.com/stage/s13033-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "koraino",
    "at": {
     "t": 20
    },
    "mag": 200,
    "count": 1,
    "boss": true
   },
   {
    "type": "gobble",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "gobble",
    "at": {
     "t": 73.33333333333333
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "gobble",
    "at": {
     "t": 113.33333333333333
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "gobble",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "gobble",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "불타는 카오만까이",
   "jp": "燃えるカオマンガイ",
   "flag": "🗺️",
   "hp": 960000,
   "max": 7,
   "xp": 7980,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5500,
   "source": "https://battlecats-db.com/stage/s13033-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "mooth",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 4000,
    "delay": [
     20,
     23.333333333333332
    ]
   },
   {
    "type": "mooth",
    "at": {
     "t": 4.333333333333333
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     1,
     1
    ]
   },
   {
    "type": "truebunbun",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "mooth",
    "at": {
     "t": 100
    },
    "mag": 4000,
    "count": 1
   },
   {
    "type": "truebunbun",
    "at": {
     "t": 100
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "mooth",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 4000,
    "count": 1
   },
   {
    "type": "truebunbun",
    "at": {
     "t": 146.66666666666666
    },
    "mag": 100,
    "count": 1
   }
  ]
 },
 {
  "sub": 2,
  "stage": {
   "name": "미식가 머메이드",
   "jp": "魚足魅惑のマーメイド",
   "flag": "🗺️",
   "hp": 1222222,
   "max": 10,
   "xp": 9880,
   "sky": "#719782",
   "land": "#a18961",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4300,
   "source": "https://battlecats-db.com/stage/s13033-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "mrmer",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "darkdog",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 1200,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "calamaria",
    "at": {
     "t": 40
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "spaceborg",
    "at": {
     "t": 40
    },
    "mag": 2500,
    "count": 1,
    "boss": true
   }
  ]
 }
];
const TRUELEGEND92_SUBS=[{"name":"공포 극장","en":"Horror Theater","jp":"キネマ怪館","start":505,"len":6,"crowns":[1,1.3,1.7,1]},{"name":"다이버 도시","en":"Diver City","jp":"ダイバー都市","start":511,"len":6,"crowns":[1,1.3,1.7,1]},{"name":"나시고・렝","en":"Nasi Goreng","jp":"ナシゴ・レン","start":517,"len":6,"crowns":[1,1.3,1.7,1]}];
// 등록: 다른 모든 스테이지 모듈 뒤에 붙인다(저장된 절대 번호 유지). 레전드 키 324~396, 서브챕터 49~61.
// 열림: 구레전드 49장(고대 연구소)을 ★1로 깨면 0장이 열리고, 이후 앞 장 ★1 완주로 다음 장이 열린다(game.js legendSubOpen의 순차 규칙 그대로, 사용자 10-31).
const TRUELEGEND92_START=STAGES.length,TRUELEGEND92_K0=505,TRUELEGEND92_SUB0=LEGEND_SUBS.length,TRUELEGEND92_KN=TRUELEGEND92_K0+TRUELEGEND92_DATA.length;
for(const [j,sc]of TRUELEGEND92_SUBS.entries()){
 LEGEND_SUBS.push({name:sc.name,en:sc.en,jp:sc.jp,start:sc.start,len:sc.len});
 LEGEND_SUB_CROWN[TRUELEGEND92_SUB0+j]=sc.crowns;
}
for(const [j,{stage,rules}]of TRUELEGEND92_DATA.entries()){
 const t={...stage,desc:[...new Set(rules.map(r=>UNIT_NAMES[r.type]||r.type))].join(' · ')};
 LEGEND_STAGES.push(t);STAGES.push({...t,gap:4,wave:0,chapter:4,legend:{k:TRUELEGEND92_K0+j},maxEnemies:t.max});
 STAGE_SPAWNS[TRUELEGEND92_START+j]=rules;
}
const legendIdxBeforeTrue92=legendIdx;
legendIdx=function(k){return k>=TRUELEGEND92_K0&&k<TRUELEGEND92_KN?TRUELEGEND92_START+k-TRUELEGEND92_K0:legendIdxBeforeTrue92(k)};
// 왕관 배율: 원작 값 그대로(★4는 1배).
const legendCrownMultBeforeTrue92=legendCrownMult;
legendCrownMult=function(c,sub){return sub>=TRUELEGEND92_SUB0&&sub<TRUELEGEND92_SUB0+TRUELEGEND92_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:legendCrownMultBeforeTrue92(c,sub)};
// 별 난이도: 원작 값을 구하지 못해, 각 장 스테이지의 적 구성 점수(stageStars와 같은 식)로 범위를 정한다.
for(const [j,sc]of TRUELEGEND92_SUBS.entries()){
 const v=[];for(let k=sc.start;k<sc.start+sc.len;k++)v.push(Math.max(1,Math.min(12,Math.round(STAR_FIT.a*stageScore(legendIdx(k),1)+STAR_FIT.b))));
 LEGEND_STAR_RANGES[TRUELEGEND92_SUB0+j]=[Math.min(...v),Math.max(...v)];
}
// 저장 복원: game.js가 레전드 진행도를 먼저 읽을 때는 이 범위를 몰라 걸러낸다. 추가된 키만 다시 합친다.
try{
 const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
 for(const c of [1,2,3,4])if(Array.isArray(saved[c]))for(const k of saved[c])
  if(Number.isInteger(k)&&k>=TRUELEGEND92_K0&&k<TRUELEGEND92_KN&&!legendProgress[c].includes(k))legendProgress[c].push(k);
}catch{}
