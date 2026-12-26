// 신레전드 DB 37~38장, 키 541~547. 원작 출현표·성 체력 그대로, 이름은 한국판(나무위키). scripts/build-true-legend93.cjs가 만든다.
const TRUELEGEND101_DATA=[
 {
  "sub": 0,
  "stage": {
   "name": "대탈옥",
   "jp": "大脱獄",
   "flag": "🗺️",
   "hp": 750000,
   "max": 8,
   "xp": 6840,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 5800,
   "source": "https://battlecats-db.com/stage/s13037-01.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "guys",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "delay": [
     2,
     10
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "count": 100,
    "delay": [
     2,
     6
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 20
    },
    "mag": 600,
    "count": 3,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 36000,
    "delay": [
     2,
     6
    ]
   },
   {
    "type": "ostrich",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "shadowboxer",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 1
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 24000,
    "count": 5,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 24000,
    "count": 5,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "shadowboxer",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "delay": [
     40,
     40
    ]
   },
   {
    "type": "shadowboxer",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "delay": [
     56.666666666666664,
     56.666666666666664
    ]
   },
   {
    "type": "bore",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 24000,
    "count": 8,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 24000,
    "count": 8,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "shadowboxer",
    "at": {
     "hp": 90
    },
    "mag": 300,
    "firstDelay": 0.06666666666666667,
    "count": 3,
    "delay": [
     0.6666666666666666,
     0.6666666666666666
    ]
   },
   {
    "type": "squirrel",
    "at": {
     "hp": 90
    },
    "mag": 24000,
    "count": 5,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 90
    },
    "mag": 600,
    "count": 5,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 90
    },
    "mag": 600,
    "count": 10,
    "delay": [
     6.666666666666667,
     10
    ]
   },
   {
    "type": "wolfururun",
    "at": {
     "hp": 90
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "assassinbear",
    "at": {
     "t": 933.3333333333334
    },
    "mag": 100,
    "delay": [
     133.33333333333334,
     133.33333333333334
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "빨간 여우의 어리석은 자",
   "jp": "赤いきつねの愚者",
   "flag": "🗺️",
   "hp": 840000,
   "max": 15,
   "xp": 7030,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {
    "nyan": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 6000,
   "source": "https://battlecats-db.com/stage/s13037-02.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "bunbun",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 800,
    "count": 1
   },
   {
    "type": "metaldoge",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 200,
    "count": 5,
    "delay": [
     22,
     40
    ]
   },
   {
    "type": "metaldoge",
    "at": {
     "t": 3.3333333333333335
    },
    "mag": 200,
    "count": 1
   },
   {
    "type": "heavenlyhippoe",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 400,
    "count": 3,
    "delay": [
     2,
     4
    ]
   },
   {
    "type": "blackleboin",
    "at": {
     "t": 366.6666666666667
    },
    "mag": 200,
    "delay": [
     166.66666666666666,
     166.66666666666666
    ]
   },
   {
    "type": "blackleboin",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 200,
    "count": 3,
    "delay": [
     106.66666666666667,
     120
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 93.33333333333333
    },
    "mag": 300,
    "delay": [
     80,
     80
    ]
   },
   {
    "type": "shyboy",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 1600,
    "delay": [
     133.33333333333334,
     133.33333333333334
    ]
   },
   {
    "type": "shyboy",
    "at": {
     "t": 136.66666666666666
    },
    "mag": 1600,
    "delay": [
     133.33333333333334,
     133.33333333333334
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 600,
    "count": 10,
    "delay": [
     6.666666666666667,
     8.333333333333334
    ]
   },
   {
    "type": "lilnyandam",
    "at": {
     "t": 70
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "walldoge",
    "at": {
     "t": 63.333333333333336
    },
    "mag": 300,
    "delay": [
     10,
     23.333333333333332
    ]
   },
   {
    "type": "walldoge",
    "at": {
     "t": 63.333333333333336
    },
    "mag": 300,
    "count": 5,
    "delay": [
     0.6666666666666666,
     1.3333333333333333
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 600,
    "delay": [
     16.666666666666668,
     33.333333333333336
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "방금 외운 악",
   "jp": "おぼえたての悪",
   "flag": "🗺️",
   "hp": 900000,
   "max": 15,
   "xp": 7220,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 6000,
   "source": "https://battlecats-db.com/stage/s13037-03.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "devilwan",
    "at": {
     "t": 10
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "guys",
    "at": {
     "t": 11.666666666666666
    },
    "mag": 4000,
    "count": 5,
    "delay": [
     3.3333333333333335,
     5
    ]
   },
   {
    "type": "redriding",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "hienergy",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "hienergy",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 50
    },
    "mag": 600,
    "count": 5,
    "delay": [
     20,
     40
    ]
   },
   {
    "type": "guys",
    "at": {
     "t": 30
    },
    "mag": 4000,
    "count": 30,
    "delay": [
     10,
     20
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 60
    },
    "mag": 300,
    "delay": [
     40,
     60
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 120
    },
    "mag": 300,
    "delay": [
     40,
     60
    ]
   },
   {
    "type": "strayguy",
    "at": {
     "t": 180
    },
    "mag": 300,
    "delay": [
     40,
     60
    ]
   },
   {
    "type": "sunfish",
    "at": {
     "t": 46.666666666666664
    },
    "mag": 150,
    "count": 1
   },
   {
    "type": "darkdog",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 1200,
    "delay": [
     33.333333333333336,
     66.66666666666667
    ]
   },
   {
    "type": "blackleboin",
    "at": {
     "t": 80
    },
    "mag": 200,
    "count": 3,
    "delay": [
     40,
     40
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 200,
    "delay": [
     82.33333333333333,
     83.33333333333333
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 134.33333333333334
    },
    "mag": 200,
    "delay": [
     82.33333333333333,
     83.33333333333333
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 134.66666666666666
    },
    "mag": 200,
    "delay": [
     82.33333333333333,
     83.33333333333333
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 136.66666666666666
    },
    "mag": 200,
    "delay": [
     164.66666666666666,
     166.66666666666666
    ]
   },
   {
    "type": "brollow",
    "at": {
     "t": 137.66666666666666
    },
    "mag": 200,
    "delay": [
     164.66666666666666,
     166.66666666666666
    ]
   },
   {
    "type": "assassinbear",
    "at": {
     "t": 900
    },
    "mag": 200,
    "delay": [
     900,
     900
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "데몬 스튜디오",
   "jp": "ウニデーモンスタジオ",
   "flag": "🗺️",
   "hp": 900000,
   "max": 10,
   "xp": 7410,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {
    "speed": 0.01
   },
   "originalSchedule": true,
   "originalWidth": 4500,
   "source": "https://battlecats-db.com/stage/s13037-04.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "dogebase",
    "at": {
     "t": 0.06666666666666667
    },
    "mag": 60000,
    "count": 1
   },
   {
    "type": "inumusha",
    "at": {
     "t": 30
    },
    "mag": 100,
    "count": 1,
    "boss": true
   },
   {
    "type": "zoge",
    "at": {
     "t": 16.666666666666668
    },
    "mag": 300,
    "count": 5,
    "delay": [
     6.666666666666667,
     13.333333333333334
    ]
   },
   {
    "type": "zoge",
    "at": {
     "t": 60
    },
    "mag": 300,
    "delay": [
     33.333333333333336,
     50
    ]
   },
   {
    "type": "zroco",
    "at": {
     "t": 100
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
     "t": 200
    },
    "mag": 300,
    "count": 5,
    "delay": [
     33.333333333333336,
     50
    ]
   },
   {
    "type": "croco",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 4000,
    "delay": [
     20,
     30
    ]
   },
   {
    "type": "guys",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 4000,
    "delay": [
     20,
     30
    ]
   },
   {
    "type": "zory",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "zirzeal",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "zangroo",
    "at": {
     "t": 200
    },
    "mag": 300,
    "count": 1
   },
   {
    "type": "zory",
    "at": {
     "t": 266.6666666666667
    },
    "mag": 300,
    "count": 2,
    "delay": [
     3.3333333333333335,
     5
    ]
   },
   {
    "type": "zirzeal",
    "at": {
     "t": 400
    },
    "mag": 300,
    "count": 2,
    "delay": [
     1.6666666666666667,
     3.3333333333333335
    ]
   },
   {
    "type": "zangroo",
    "at": {
     "t": 533.3333333333334
    },
    "mag": 300,
    "count": 2,
    "delay": [
     1.6666666666666667,
     3.3333333333333335
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 40
    },
    "mag": 600,
    "delay": [
     119.33333333333333,
     120
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 40.666666666666664
    },
    "mag": 600,
    "count": 2,
    "delay": [
     119.33333333333333,
     120
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 41.666666666666664
    },
    "mag": 600,
    "count": 2,
    "delay": [
     119.33333333333333,
     120
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 80
    },
    "mag": 600,
    "delay": [
     119.33333333333333,
     120
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 80.66666666666667
    },
    "mag": 600,
    "count": 2,
    "delay": [
     119.33333333333333,
     120
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 120
    },
    "mag": 600,
    "delay": [
     119.33333333333333,
     120
    ]
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "태고의 마력",
   "jp": "太古の魔力",
   "flag": "🗺️",
   "hp": 1500000,
   "max": 9,
   "xp": 7600,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 5000,
   "source": "https://battlecats-db.com/stage/s13037-05.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "lilbunbun",
    "at": {
     "t": 20
    },
    "mag": 1500,
    "count": 1,
    "boss": true
   },
   {
    "type": "dog",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "delay": [
     6.666666666666667,
     13.333333333333334
    ]
   },
   {
    "type": "snache",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "delay": [
     10,
     16.666666666666668
    ]
   },
   {
    "type": "guys",
    "at": {
     "t": 0
    },
    "mag": 4000,
    "delay": [
     13.333333333333334,
     20
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "darkdog",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "croco",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "redsnache",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "croco",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "delay": [
     8.333333333333334,
     10
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "gabriel",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "croco",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "darkdog",
    "at": {
     "hp": 99
    },
    "mag": 1200,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "croco",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "redsnache",
    "at": {
     "hp": 99
    },
    "mag": 500,
    "delay": [
     33.333333333333336,
     40
    ]
   },
   {
    "type": "croco",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 2,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "guys",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 3,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "snache",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 3,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "dog",
    "at": {
     "hp": 99
    },
    "mag": 4000,
    "count": 3,
    "delay": [
     0.06666666666666667,
     0.06666666666666667
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "delay": [
     8.333333333333334,
     10
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "mechabun",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "count": 1,
    "boss": true
   }
  ]
 },
 {
  "sub": 0,
  "stage": {
   "name": "사탄 올 스타즈",
   "jp": "サタンオールスターズ",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 15,
   "xp": 9880,
   "sky": "#5b4a72",
   "land": "#6d5a78",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 6200,
   "source": "https://battlecats-db.com/stage/s13037-06.html",
   "noContinue": false
  },
  "rules": [
   {
    "type": "wolfururun",
    "at": {
     "t": 20
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "lilnyandam",
    "at": {
     "t": 40
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "redriding",
    "at": {
     "t": 60
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "inumusha",
    "at": {
     "t": 100
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "mechabun",
    "at": {
     "t": 150
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 600,
    "count": 10,
    "delay": [
     10,
     13.333333333333334
    ]
   },
   {
    "type": "rabbit",
    "at": {
     "t": 66.66666666666667
    },
    "mag": 4000,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "peng",
    "at": {
     "t": 133.33333333333334
    },
    "mag": 4000,
    "delay": [
     23.333333333333332,
     26.666666666666668
    ]
   }
  ]
 },
 {
  "sub": 1,
  "stage": {
   "name": "악마성의 봉인",
   "jp": "悪魔城の封印コンテニュー不可",
   "flag": "🗺️",
   "hp": 1200000,
   "max": 20,
   "xp": 7600,
   "sky": "#4a2b38",
   "land": "#6b4650",
   "drop": {},
   "originalSchedule": true,
   "originalWidth": 4000,
   "source": "https://battlecats-db.com/stage/s13038-01.html",
   "noContinue": true
  },
  "rules": [
   {
    "type": "ancientdog",
    "at": {
     "t": 6.666666666666667
    },
    "mag": 100,
    "delay": [
     60,
     80
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "t": 13.333333333333334
    },
    "mag": 600,
    "delay": [
     60,
     80
    ]
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 26.666666666666668
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 30
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "ancientdog",
    "at": {
     "t": 33.333333333333336
    },
    "mag": 100,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 53.333333333333336
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 56.666666666666664
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "devilwan",
    "at": {
     "t": 60
    },
    "mag": 600,
    "count": 1
   },
   {
    "type": "ancientdog",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "delay": [
     50,
     60
    ]
   },
   {
    "type": "ancientdog",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "count": 15,
    "delay": [
     20,
     20
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "delay": [
     16.666666666666668,
     20
    ]
   },
   {
    "type": "devilwan",
    "at": {
     "hp": 99
    },
    "mag": 600,
    "count": 15,
    "delay": [
     6.666666666666667,
     6.666666666666667
    ]
   },
   {
    "type": "truebunbun",
    "at": {
     "hp": 99
    },
    "mag": 100,
    "count": 1,
    "boss": true
   }
  ]
 }
];
const TRUELEGEND101_SUBS=[{"name":"비틀어진 시공간","en":"Spacetime Distortion","jp":"時空のゆがみ","start":541,"len":6,"crowns":[1,1.3,1.5,1]},{"name":"대재앙의 시작","en":"Imminent Disaster","jp":"大厄災のはじまり","start":547,"len":1,"crowns":[1,1.3,1.5,1]}];
// 등록: 다른 모든 스테이지 모듈 뒤에 붙인다(저장된 절대 번호 유지). 레전드 키 324~396, 서브챕터 49~61.
// 열림: 구레전드 49장(고대 연구소)을 ★1로 깨면 0장이 열리고, 이후 앞 장 ★1 완주로 다음 장이 열린다(game.js legendSubOpen의 순차 규칙 그대로, 사용자 10-31).
const TRUELEGEND101_START=STAGES.length,TRUELEGEND101_K0=541,TRUELEGEND101_SUB0=LEGEND_SUBS.length,TRUELEGEND101_KN=TRUELEGEND101_K0+TRUELEGEND101_DATA.length;
for(const [j,sc]of TRUELEGEND101_SUBS.entries()){
 LEGEND_SUBS.push({name:sc.name,en:sc.en,jp:sc.jp,start:sc.start,len:sc.len});
 LEGEND_SUB_CROWN[TRUELEGEND101_SUB0+j]=sc.crowns;
}
for(const [j,{stage,rules}]of TRUELEGEND101_DATA.entries()){
 const t={...stage,desc:[...new Set(rules.map(r=>UNIT_NAMES[r.type]||r.type))].join(' · ')};
 LEGEND_STAGES.push(t);STAGES.push({...t,gap:4,wave:0,chapter:4,legend:{k:TRUELEGEND101_K0+j},maxEnemies:t.max});
 STAGE_SPAWNS[TRUELEGEND101_START+j]=rules;
}
const legendIdxBeforeTrue101=legendIdx;
legendIdx=function(k){return k>=TRUELEGEND101_K0&&k<TRUELEGEND101_KN?TRUELEGEND101_START+k-TRUELEGEND101_K0:legendIdxBeforeTrue101(k)};
// 왕관 배율: 원작 값 그대로(★4는 1배).
const legendCrownMultBeforeTrue101=legendCrownMult;
legendCrownMult=function(c,sub){return sub>=TRUELEGEND101_SUB0&&sub<TRUELEGEND101_SUB0+TRUELEGEND101_SUBS.length?LEGEND_SUB_CROWN[sub][c-1]:legendCrownMultBeforeTrue101(c,sub)};
// 별 난이도: 원작 값을 구하지 못해, 각 장 스테이지의 적 구성 점수(stageStars와 같은 식)로 범위를 정한다.
for(const [j,sc]of TRUELEGEND101_SUBS.entries()){
 const v=[];for(let k=sc.start;k<sc.start+sc.len;k++)v.push(Math.max(1,Math.min(12,Math.round(STAR_FIT.a*stageScore(legendIdx(k),1)+STAR_FIT.b))));
 LEGEND_STAR_RANGES[TRUELEGEND101_SUB0+j]=[Math.min(...v),Math.max(...v)];
}
// 저장 복원: game.js가 레전드 진행도를 먼저 읽을 때는 이 범위를 몰라 걸러낸다. 추가된 키만 다시 합친다.
try{
 const saved=JSON.parse(localStorage.getItem('red-battle-legend-v1')||'{}');
 for(const c of [1,2,3,4])if(Array.isArray(saved[c]))for(const k of saved[c])
  if(Number.isInteger(k)&&k>=TRUELEGEND101_K0&&k<TRUELEGEND101_KN&&!legendProgress[c].includes(k))legendProgress[c].push(k);
}catch{}
