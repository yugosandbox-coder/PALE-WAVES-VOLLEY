window.PW_DATA={
  "game": "PALE WAVES TENNIS",
  "racketEquipmentForbidden": [],
  "levelPerformanceCurve": {
    "reachMultipliers": [
      0.7,
      0.775,
      0.85,
      0.925,
      1.0,
      1.075,
      1.15,
      1.225,
      1.3,
      1.375
    ],
    "multipliers": [
      0.6,
      0.7,
      0.8,
      0.9,
      1.0,
      1.1,
      1.2,
      1.3,
      1.4,
      1.5
    ],
    "powerMultipliers": [
      0.8,
      0.85,
      0.9,
      0.95,
      1.0,
      1.05,
      1.1,
      1.15,
      1.2,
      1.25
    ],
    "controlTrimDegrees": [
      8,
      7,
      6,
      5,
      4,
      3.2,
      2.4,
      1.6,
      0.8,
      0
    ],
    "sliceTurnDegrees": [
      0,
      5,
      10,
      15,
      20,
      25,
      30,
      35,
      40,
      45
    ]
  },
  "costumes": [],
  "rackets": [
    {
      "name": "ロックアーム",
      "type": "アタッカー"
    },
    {
      "name": "雷獣の拳",
      "type": "アタッカー"
    },
    {
      "name": "パワードフィスト",
      "type": "アタッカー"
    },
    {
      "name": "城門",
      "type": "ディフェンダー"
    },
    {
      "name": "広形銅剣",
      "type": "ディフェンダー"
    },
    {
      "name": "小型ナイフ",
      "type": "スピーダー"
    },
    {
      "name": "ソーラーシステム",
      "type": "スピーダー"
    },
    {
      "name": "鷹の爪",
      "type": "スピーダー"
    },
    {
      "name": "ビームブレード",
      "type": "テクニッカー"
    },
    {
      "name": "木の葉のブレード",
      "type": "テクニッカー"
    },
    {
      "name": "ギアエンジン",
      "type": "テクニッカー"
    },
    {
      "name": "アルミラケット",
      "type": "オールラウンド"
    },
    {
      "name": "ラケット",
      "type": "オールラウンド"
    },
    {
      "name": "とある配管工のラケット",
      "type": "オールラウンド"
    }
  ],
  "economy": {
    "cost": 10,
    "win": 2,
    "loss": 1,
    "starterCostume": "コモン",
    "starterRacket": "ラケット",
    "initialCoins": 0,
    "duplicates": "none; uniform among unowned"
  },
  "spin_physics_update": {
    "scope": "rally flat drive slice only",
    "gravity_game_units": 14,
    "magnus_vertical_acceleration_per_spin": 4.2,
    "spin_flat_drive_slice": [
      0,
      1,
      -0.65
    ],
    "charge_spin_multiplier": 1.25,
    "linear_drag": 0.12,
    "restitution": 0.76,
    "friction": 0.55,
    "spin_surface_speed": 12,
    "limitations": "constant vertical Magnus approximation, linear drag before first bounce only, prescribed slice arc, no persistent spin after bounce; game time scaling retained; not real-world calibrated; fixed drive bounce height superseded for these strokes; actual gameplay untested"
  },
  "distinct_spin_prototype": "基本3球種の回転個性試作：重力9.81、線形抵抗、球種別ネット目標1.28/1.14/1.02m、最高点目標1.60/1.35/1.15m（打点が高い場合を除く）。反発は共通摩擦0.55、反発0.75、残留回転による第1反発後の近似加速度。反発高1.6m安全制限あり。ネット失敗あり。通常/チャージ基準球速はドライブ100/150、フラット120/130、スライス85/105。実機未検証。",
  "heightReach": {
    "method": "Head body_core mesh top, model mount 1.6 × player 1.25 / court scale 2; origin ground; excludes decorations",
    "averageMeters": 1.72688,
    "extensionMeters": 0.35,
    "tankExtensionMeters": 0.35,
    "heightsMeters": {},
    "apexRatios": {
      "drive": 1,
      "flat": 0.85,
      "slice": 0.7
    },
    "note": "All current core heads identical. No invented height differences. Extension provisional. High contact may exceed target apex; smash unchanged."
  },
  "tactical_shot_update": {
    "chargedDriveLandingInsideBaselineM": 1,
    "flatExtraTrimEachSideDegrees": {
      "normal": 2.5,
      "charged": 5
    },
    "scope": "successful rally strokes, excludes forced weak lob, serve, volley, smash",
    "roles": {
      "drive": "depth",
      "slice": "width",
      "flat": "attack",
      "lob": "push back",
      "drop": "pull forward"
    },
    "verification": "syntax and archive integrity only; gameplay untested"
  },
  "smashHeight": {
    "minimumExclusiveMeters": 1.72688,
    "maximumInclusiveMeters": 2.78,
    "allRallyShots": true,
    "ascendingAndDescending": true,
    "beforeAndAfterBounce": true,
    "serveExcluded": true,
    "prediction": "first eligible sampled position on receiving side before second bounce; existing world bounds; not a guarantee of player arrival",
    "horizontalHitMeters": 0.8,
    "button": "flat"
  },
  "chargedDriveNetSmash": {
    "apexTargetMeters": 2.05,
    "targetHeightAtPointMeters": 1.76,
    "targetPointFromNetMeters": 0.8,
    "maxDistanceFromNetMeters": 4,
    "beforeBounceOnly": true,
    "note": "Height constraints may prevent smash window depending on contact; no artificial ring."
  },
  "naturalMerge": {
    "method": "piecewise concave quadratic in longitudinal distance; matching height and slope at net",
    "netHeights": {
      "drive": 1.65,
      "chargedDrive": 1.79,
      "flat": 1.4,
      "slice": 1.18,
      "drop": 1.7,
      "lob": "3/6"
    },
    "scope": "normal rally strokes; excludes serve, volley, smash, forced chance and net miss",
    "limitations": "high contact relaxes slope or falls back; target depth changes reference; pre-net apex may exceed target; full gameplay untested"
  },
  "lowNetRule": {
    "distanceMeters": 2,
    "heightMeters": 0.914,
    "blocked": [
      "drive",
      "slice",
      "flat"
    ],
    "allowed": [
      "lob",
      "drop"
    ],
    "chargeIndependent": true,
    "note": "Ball contact position, strict height below net; all rally hit types except smash. Existing lob/drop matchup and reach checks retained. No automatic short return."
  },
  "matchupUpdate": {
    "same": "neutral except flat counter",
    "counterSpeed": 1.1,
    "counterDriveBounceHeight": 1.2,
    "counterSliceExtraDegrees": 10,
    "wrongSpeed": 0.85,
    "knockbackMeters": [
      1,
      3
    ],
    "knockbackSeconds": [
      0.15,
      0.45
    ],
    "recoverySeconds": 0.5,
    "strongFloat": "drive reference net height 1.79m; netSmash restriction; fallback if merge infeasible",
    "smashIncoming": "flat counter; strong penalty"
  },
  "smashTimingUpdate": {
    "driveRangeTarget": [
      0.8,
      4
    ],
    "counterRangeTarget": [
      0.8,
      5
    ],
    "bufferSeconds": 0.15,
    "ringReachability": true,
    "powerSpeedPreserved": true,
    "counterFlight": "single quadratic in time; spin horizontal retained",
    "limitations": "targets not guaranteed for all contacts; no live gameplay test; apex may exceed previous cap; buffer on release"
  },
  "smashExpanded": {
    "driveApexTarget": 2.05,
    "counterApexTarget": 2.25,
    "driveRangeMax": 4,
    "counterRangeMax": 5,
    "minimumHeight": 1.72688,
    "horizontalReach": 0.8,
    "bufferSeconds": 0.15,
    "method": "single concave quadratic in flight time; apex derived from contact and target height; net clearance may raise apex; no additional speed reduction; apex location not independently forced",
    "verification": "syntax and ZIP integrity only; live gameplay not tested"
  },
  "smashAreaDisplay": {
    "display": "rounded capsule segments along remaining reachable predicted ball path",
    "radiusMeters": 0.8,
    "predictionStep": 0.02,
    "removesPassedSamples": true,
    "visualOnly": true,
    "limitations": "Approximate reachable corridor; rounded ends extend beyond sample centers; WebGL runtime untested."
  },
  "smashAreaIndependent": {
    "displayIndependentOfPlayer": true,
    "displayRadiusMeters": 0.8,
    "bandsSeconds": {
      "current": 0.02,
      "upcoming": 0.15,
      "future": "over .15"
    },
    "actualHitAndBufferUnchanged": true,
    "limitations": "Rounded segments overlap; per-frame geometry allocation retained; no live WebGL test. Current color is ball timing only, not personal eligibility."
  },
  "smashEndpointDisplay": {
    "gradient": "darkest at last predicted point",
    "finalCircleDiameterMeters": 1.6,
    "visualOnlyShrinkMs": 100,
    "playerIndependent": true,
    "verification": "syntax and archive only; curved segment joins and runtime untested"
  },
  "smashBracketDisplay": {
    "shape": "square",
    "length": 7,
    "width": 14,
    "hook": 4,
    "cut": 3,
    "thickness": 3.5,
    "gap": 5,
    "highlightIncrease": 50,
    "highlightColor": "#e01864",
    "waitingOpacity": 32,
    "metersPerUnit": 0.1,
    "visualScale": 0.3,
    "visualSubdivisions": 3,
    "visualRatios": {
      "early2": 0.8,
      "early1": 0.9,
      "just": 1,
      "late1": 0.9,
      "waiting": 0.8
    },
    "playerIndependent": true,
    "fixed": true,
    "passedRemoved": true,
    "glow": false,
    "gradient": false,
    "endpointCircle": false,
    "notes": "v19: fixed individual marker time cells; rolling bands of three per rank (just centered on current cell); equal longitudinal envelope for all ranks, nominal pitch 0.465m and gap 0.15m, terminal runs fitted, just thicker and wider only; 30% scale (v22, twice v21); isolated point one marker; no change to power or reach"
  },
  "smashInput": {
    "radiusMeters": 0.8,
    "legacyPredictionGate": false,
    "earlyMarkers": [
      {
        "rank": 1,
        "color": "#d75485",
        "speedMultiplier": 0.75
      },
      {
        "rank": 2,
        "color": "#d78da9",
        "speedMultiplier": 0.5
      }
    ],
    "reservation": "fixed marker time window; must remain within actual radius and eligible height; cancel on ball change, expiry or dive; knockback does not cancel, but blocks contact",
    "gradient": "discrete color steps, no within-marker gradient",
    "runtimeVerified": false
  },
  "smashTimingLate": {
    "early2": 0.5,
    "early1": 0.75,
    "just": 1,
    "late1": 0.5,
    "appliesTo": [
      "ballSpeed",
      "knockbackDistance"
    ],
    "lateWindow": "previous fixed cell, duration equal to its traversal time; current ball within 0.8m, player within 0.8m of previous center; above ground and <=2.78m, no second bounce; current cell takes priority",
    "lateColor": "#99536e",
    "lateOpacity": 0.42,
    "hardening": "unchanged",
    "runtimeVerified": false
  },
  "smashShotChoice": {
    "flat": "smash with existing timing",
    "driveSlice": "existing ordinary volley path",
    "lobDrop": "existing lob/drop path",
    "heightException": "non-flat uses current smashNow eligibility instead of normal vertical reach limit; outside it existing rules remain",
    "cancelBufferOnNonFlatPress": true,
    "validation": "syntax and archive only; real match untested"
  },
  "repeatShotPenalty": {
    "perPlayer": true,
    "angleTrimEachEndDegreesPerRepeat": 1,
    "speedKmhPerRepeat": 2,
    "centerBlendPerRepeat": 0.05,
    "centerBlendCap": 0.8,
    "minimumSpeedFraction": 0.35,
    "reset": "different successful shot or serve",
    "serveExcluded": true,
    "exceptions": "forced net miss and short chance lob keep target; dive resets to drive; normal volley counts selected shot; smash separate",
    "status": "syntax checked; runtime untested"
  },
  "volleyLanding": {
    "sideMargin": 1,
    "serviceMargin": 1,
    "netMargin": 0.5,
    "depthMeters": [
      0.5,
      5.4
    ],
    "serviceHalfWidth": 4.115,
    "targetWidthMeters": 6.23,
    "applies": "ordinary volley, normal and charged, human and CPU; lob/drop/smash excluded",
    "repeat": "shrink toward service-zone center, angle trim each side; speed penalty unchanged",
    "status": "syntax and geometry checked; runtime untested"
  },
  "naturalVolleyFallback": {
    "netClearanceMeters": 0.964,
    "minimumNetMargin": 0.5,
    "sideMargin": 1,
    "serviceMargin": 1,
    "method": "Search deeper landing targets using unchanged natural volley flight time; fallback to selected stroke if no safe target. Power time scaling preserves path. Lob/drop/smash and low-net rule unchanged.",
    "limitations": "Preflight target replaces random volley landing error; search uses 100 depth samples and 20 bisection steps; no full runtime test."
  },
  "shotLandingDepth": {
    "drive": [
      7,
      11
    ],
    "flat": [
      6.5,
      10
    ],
    "slice": [
      5.5,
      9
    ],
    "lob": [
      10,
      11.5
    ],
    "drop": [
      2.8,
      2
    ],
    "smash": [
      8,
      10.5
    ]
  },
  "volleyShotTypes": {
    "type": "selected shot retained for all volleys",
    "flightTimeBaseSeconds": {
      "drive": 0.75,
      "flat": 0.65,
      "slice": 0.85
    },
    "gravity": "9.81 + spin*4.2; charge spin x1.25",
    "slice": "existing angle, arc net crossing checked",
    "lobDrop": "existing special trajectory and depth",
    "bounce": "existing per-shot non-drag bounce profiles",
    "verification": "syntax and archive; gameplay untested"
  },
  "serveShotTypes": {
    "allowed": [
      "drive",
      "flat",
      "slice"
    ],
    "input": "existing shot buttons; first press toss, second press selects serve; lob/drop rejected",
    "baseFlightSeconds": {
      "drive": 1.3,
      "flat": 0.95,
      "slice": 1.15
    },
    "timing": "existing timing and random serve error retained",
    "slice": "existing control-dependent arc",
    "verification": "syntax only; gameplay untested",
    "legacyServePhysics": "unchanged, including existing serve net and service-box validation bypass"
  },
  "bounceDistanceUpdate": {
    "superseded": true,
    "replacement": "bounceFinal"
  },
  "bounceFinal": {
    "distance": {
      "drive": [
        11,
        11
      ],
      "flat": [
        8,
        8
      ],
      "slice": [
        5,
        5
      ],
      "lob": [
        2.63,
        5.05
      ],
      "drop": [
        0.69,
        0.44
      ]
    },
    "height": {
      "drive": [
        1.36,
        1.64
      ],
      "flat": [
        0.85,
        1.0625
      ],
      "slice": [
        0.5,
        0.5
      ]
    },
    "spinEffect": 0.6666666666666666,
    "peakCap": 0.8,
    "lobPeakRatio": 0.6666666666666666,
    "dropHeight": [
      0.4,
      0.25
    ],
    "lobHorizontalRetention": 0.72,
    "dropHorizontalRetention": 0.25,
    "note": "First bounce only, target distance fixed for each mode as in approved demo; retain legacy horizontal velocity except spin blend and lob/drop demo retention; vertical gravity and launch velocity fitted to distance and height. Serve launch unchanged."
  },
  "serveTiming": {
    "tossPeak": 3.175446428571429,
    "minimum": {
      "drive": 0.7,
      "flat": 0.85,
      "slice": 0.75
    },
    "speed": {
      "drive": 140,
      "flat": 165,
      "slice": 125
    },
    "positionDepth": 12.8,
    "trimDegrees": 2.5,
    "netClearance": 0.964,
    "faultOnlyToss": true,
    "sliceExponent": 3
  },
  "actionUpdate": {
    "reverseSeconds": 0.06,
    "whiffSwingSeconds": 0.5,
    "whiffRecoverySeconds": 0.12,
    "scope": "rally; both human and CPU; no queued input during whiff; auto dive retains contact checks"
  },
  "cpuRandomEquipment": {},
  "cpuTypes": {
    "appearance": [
      "コモン",
      "ラケット"
    ],
    "profiles": [
      {
        "name": "アタッカー",
        "weights": [
          45,
          40,
          8,
          4,
          3
        ],
        "charge": 0.65,
        "serve": [
          5,
          4,
          1
        ]
      },
      {
        "name": "ディフェンダー",
        "weights": [
          30,
          25,
          30,
          10,
          5
        ],
        "charge": 0.18,
        "serve": [
          5,
          2,
          3
        ]
      },
      {
        "name": "スピーダー",
        "weights": [
          12,
          8,
          15,
          35,
          30
        ],
        "charge": 0.05,
        "serve": [
          4,
          2,
          4
        ]
      },
      {
        "name": "テクニッカー",
        "weights": [
          12,
          10,
          40,
          10,
          28
        ],
        "charge": 0.22,
        "serve": [
          2,
          2,
          6
        ]
      },
      {
        "name": "オールラウンド",
        "weights": [
          20,
          20,
          20,
          20,
          20
        ],
        "charge": 0.3,
        "serve": [
          4,
          3,
          3
        ]
      }
    ],
    "role": "server/receiver back; partners front; fixed per point",
    "weightsOrder": [
      "drive",
      "flat",
      "slice",
      "lob",
      "drop"
    ],
    "serveOrder": [
      "drive",
      "flat",
      "slice"
    ],
    "difficultyChargeFactors": [
      0.6,
      0.8,
      1
    ],
    "defenderHome": {
      "back": 14,
      "front": 1.5
    },
    "status": "implemented; browser gameplay untested"
  }
};
/* ===== コスチュームの一覧（v236：12/27 18:50 に全部差し替え） =====
 足す時は、cos-番号.js（形）と cos-番号.png（絵）を入れて、ここに 1 行足すだけ。ガチャ・店・COSTUME の画面・実績の数は、この表の数に合わせて変わる
 [名前（| は、せまい所で折り返してよい所）, ファイルの番号, ランク：0 始めから持っている・1〜5 は下の PW_GACHA.rank] */
window.PW_COS=[
["コモン", "06", 1],
["スペース|シャトル", "01", 5],
["パワード|アーマー", "02", 3],
["ロック|モンスター", "03", 1],
["ブラウン管", "04", 1],
["キツネの|毛皮", "05", 3],
["エビフライ", "07", 2],
["ウミガメ", "08", 3],
["サンゴ|水槽", "09", 2],
["ミズ|クラゲ", "11", 2],
["アロハ|シャツ", "13", 1],
["シャチ・|モノクロ|ジャージ", "17", 3],
["レトロ|カジュアル", "19", 3],
["灯台", "15", 2],
["パール|ダウン", "16", 2],
["マンタ", "20", 4],
["オールド|ダイバー", "34", 4],
["ラムネ瓶", "47", 1],
["チョウチン|アンコウ", "59", 4],
["スノー|ボーダー", "76", 4],
["天守閣", "90", 5]];
PW_DATA.costumes=PW_COS.map(([n,f,r])=>({name:n.replace(/\|/g,""),f,rank:r,br:n,type:"オールラウンド",canEquipRacket:true,heightMeters:1.72688}));
/* ===== 能力値（PW-abilities-1、2026-12-29） =====
 仕様書「衣装・称号・特殊技の実装引き継ぎ」の data/abilities.json をそのまま写した物。直す時は w3/ab/abilities.json を差しかえて ab253.py を動かす（ここは手で直さない）。計算は equipment.js の PWStat。
 番号：衣装 1〜21＝PW_COS の並び、上の句 22〜124＝称号 a1〜a103、下の句 125〜224＝称号 b1〜b100
 数の並び（12 こ、もとの値からの差）：MAX Charge %・準備の速さ（＋1＝0.1 秒 短い）・WALL RUN 回・Reach（＋1＝0.1m）・BLOCK Hitbox %・Agility %・CURVE・SLOW・AERIAL・STRIKE・DOUBLE・DIVE（Lv）
 base もとの値（通常のコモン）、lim 下と上、cost 配点（大小くらべと移しかえに使う）、cos [通常, 6 Unlocked の覚醒]、tt [特殊型の記号か 0, 補正]、rule 特殊型の説明 */
window.PW_STAT={v:"PW-abilities-1",base:{charge:100,time:.5,wall:4,reach:2.1,block:100,agility:100,curve:0,slow:0,aerial:0,force:0,double:0,sdive:0},
lim:[[-50,100],[-15,2.5],[-4,4],[-11,21],[-50,100],[-50,100],[0,3],[0,3],[0,3],[0,3],[0,3],[0,3]],cost:[1,7,7,5,1,1,6,9,8,6,8,10],
cos:{1:[[0,0,0,0,0,0,0,0,0,0,0,0],[18,-1,2,-2,-13,21,0,0,0,0,0,0]],
2:[[17,0,0,0,18,-12,0,0,0,0,0,0],[35,0,2,-1,40,-35,0,0,0,0,0,0]],
3:[[43,-3,0,0,20,-14,0,0,0,0,0,0],[80,-5,-4,-1,42,-38,0,0,0,2,0,0]],
4:[[25,0,0,-2,-15,16,0,0,0,0,0,0],[-30,1.5,2,-3,-20,31,0,0,0,0,0,1]],
5:[[-13,1,0,-1,0,0,0,1,0,0,0,0],[-22,1.5,0,-2,-14,-6,0,3,0,0,1,0]],
6:[[-15,0,1,0,-17,32,1,0,0,0,0,0],[-34,0,2,-4,-35,55,3,0,1,0,1,0]],
7:[[10,0,0,-2,21,-14,0,0,1,0,0,0],[17,0,1,-2,28,-22,0,0,2,0,0,0]],
8:[[-16,0,0,5,17,-18,0,0,0,0,0,0],[-21,0,0,8,24,-25,0,0,0,0,0,0]],
9:[[-11,0,0,2,-14,0,0,0,0,1,0,0],[-26,1.5,0,4,-35,0,0,2,0,3,0,0]],
10:[[-20,0,1,4,5,-15,0,0,1,0,0,0],[-35,0,2,6,13,-22,0,0,3,0,0,0]],
11:[[0,-2,0,3,0,10,0,1,0,0,0,0],[-20,-3,0,3,-20,0,2,2,0,0,2,0]],
12:[[28,0,0,-3,-21,8,0,0,0,0,0,0],[70,1.5,-2,-7,-38,25,0,0,0,0,0,0]],
13:[[-13,0,0,0,-11,18,0,0,0,0,1,0],[-30,-1,2,-1,-20,14,1,1,1,1,1,1]],
14:[[0,0,-1,5,0,-17,0,1,0,0,0,0],[-8,0,-2,5,0,-24,0,2,0,0,0,2]],
15:[[-15,0,0,2,-15,29,0,0,0,0,1,0],[-22,0,0,-1,-12,43,0,0,0,0,3,0]],
16:[[0,-1,1,0,21,0,0,0,0,0,0,0],[-20,-1,2,1,32,0,0,0,0,0,0,2]],
17:[[6,-1,0,2,0,-5,0,0,0,0,0,1],[-4,-2,-1,0,0,-5,0,0,1,0,0,3]],
18:[[20,0,0,1,-28,0,0,0,0,0,0,0],[50,1,-1,0,-37,-6,0,0,0,0,0,0]],
19:[[0,1,0,-4,48,-11,0,0,0,0,0,0],[-25,0,0,-8,80,-10,0,0,0,0,0,0]],
20:[[0,0,2,0,0,-20,0,0,1,0,0,0],[0,0,3,0,0,-32,0,0,3,0,0,0]],
21:[[0,0,-2,1,36,-30,0,0,0,0,0,0],[10,1,-4,3,50,-39,0,0,0,0,0,0]]},
tt:{22:[0,[-1,1,0,0,-5,0,0,0,0,0,0,0]],
23:[0,[-3,0,0,1,-3,3,0,0,0,0,0,0]],
24:[0,[-1,0,0,0,0,2,0,0,0,0,0,0]],
25:[0,[0,0,0,0,4,-4,0,0,0,0,0,0]],
26:[0,[-2,0,1,0,-6,-5,0,0,0,1,0,0]],
27:[0,[8,0,0,-1,-2,0,0,0,0,0,0,0]],
28:[0,[-4,0,0,0,-4,0,0,0,1,0,0,0]],
29:["①A",[1,0,0,0,0,0,0,0,0,0,0,0]],
30:[0,[7,-1,0,0,0,0,0,0,0,0,0,0]],
31:["②B",[0,0,0,0,-1,1,0,0,0,0,0,0]],
32:[0,[0,0,0,-1,0,5,0,0,0,0,0,0]],
33:[0,[0,0,0,1,4,-9,0,0,0,0,0,0]],
34:[0,[-6,0,1,-1,-4,0,0,0,0,0,1,0]],
35:[0,[0,1,0,0,-4,-1,0,0,0,0,0,0]],
36:[0,[0,-1,0,0,0,7,0,0,0,0,0,0]],
37:[0,[0,0,0,1,-1,-4,0,0,0,0,0,0]],
38:[0,[0,0,0,1,-3,-2,0,0,0,0,0,0]],
39:[0,[-5,0,0,0,10,-5,0,0,0,0,0,0]],
40:[0,[-2,0,0,0,-4,0,1,0,0,0,0,0]],
41:[0,[0,0,0,2,-6,-2,0,0,0,0,0,0]],
42:[0,[-5,0,0,0,-1,0,1,0,0,0,0,0]],
43:[0,[-6,0,0,0,0,-3,0,1,0,0,0,0]],
44:["①E",[0,0,0,0,-1,0,0,0,0,0,0,0]],
45:[0,[0,0,2,0,-7,-7,0,0,0,0,0,0]],
46:[0,[-3,0,0,0,0,-5,0,0,1,0,0,0]],
47:["①C",[0,0,0,0,1,0,0,0,0,0,0,0]],
48:["④A",[-1,0,0,0,0,1,0,0,0,0,0,0]],
49:["②A",[0,0,0,0,0,1,0,0,0,0,0,0]],
50:[0,[0,0,1,0,-6,-1,0,0,0,0,0,0]],
51:[0,[4,0,0,0,-3,0,0,0,0,0,0,0]],
52:["②E",[0,0,0,0,1,0,0,0,0,0,0,0]],
53:[0,[3,0,0,0,0,-1,0,0,0,0,0,0]],
54:["④D",[0,0,0,0,0,1,0,0,0,0,0,0]],
55:["④B",[0,0,0,0,1,0,0,0,0,0,0,0]],
56:["新1",[0,0,0,0,-1,0,0,0,0,0,0,0]],
57:["②A",[0,0,0,0,1,0,0,0,0,0,0,0]],
58:["④E",[0,0,0,0,1,0,0,0,0,0,0,0]],
59:["④E",[0,0,0,0,0,1,0,0,0,0,0,0]],
60:[0,[-2,0,0,1,-3,0,0,0,0,0,0,0]],
61:["新2",[0,0,0,0,0,1,0,0,0,0,0,0]],
62:["②C",[0,0,0,0,1,-1,0,0,0,0,0,0]],
63:[0,[0,0,0,0,1,0,0,0,0,0,0,0]],
64:[0,[1,0,0,0,1,-1,0,0,0,0,0,0]],
65:[0,[10,-1,0,2,-6,-7,0,0,0,0,0,0]],
66:["③E",[0,0,0,0,1,0,0,0,0,0,0,0]],
67:["新3",[0,0,0,0,0,-1,0,0,0,0,0,0]],
68:[0,[0,0,0,0,5,-5,0,0,0,0,0,0]],
69:[0,[-6,0,0,1,2,0,0,0,0,0,0,0]],
70:["②D",[0,0,0,0,0,1,0,0,0,0,0,0]],
71:["③D",[0,0,0,0,0,1,0,0,0,0,0,0]],
72:["④C",[1,0,0,0,0,0,0,0,0,0,0,0]],
73:["③B",[0,0,0,0,1,-1,0,0,0,0,0,0]],
74:["③C",[0,0,0,0,1,0,0,0,0,0,0,0]],
75:[0,[7,0,0,0,-6,0,0,0,0,0,0,0]],
76:[0,[-6,0,0,0,-1,7,0,0,0,0,0,0]],
77:[0,[-1,1,0,-1,1,0,0,0,0,0,0,0]],
78:[0,[-4,0,0,2,-6,0,0,0,0,0,0,0]],
79:[0,[-1,1,0,0,-2,-4,0,0,0,0,0,0]],
80:["③E",[0,0,0,0,0,1,0,0,0,0,0,0]],
81:[0,[4,0,-1,0,0,4,0,0,-1,0,0,0]],
82:["新4",[0,0,0,0,1,0,0,0,0,0,0,0]],
83:["①A",[0,0,0,0,1,-1,0,0,0,0,0,0]],
84:["①D",[0,0,0,0,0,-1,0,0,0,0,0,0]],
85:[0,[2,0,0,0,-2,0,0,0,0,0,0,0]],
86:["④C",[0,0,0,0,1,0,0,0,0,0,0,0]],
87:[0,[6,0,0,-1,-6,5,0,0,0,0,0,0]],
88:[0,[1,0,0,0,-5,5,0,0,0,0,0,0]],
89:[0,[6,-1,0,0,3,0,0,0,0,0,0,0]],
90:[0,[-3,0,0,1,3,-5,0,0,0,0,0,0]],
91:["③A",[0,0,0,0,0,1,0,0,0,0,0,0]],
92:["①C",[-1,0,0,0,1,0,0,0,0,0,0,0]],
93:[0,[1,1,0,-1,-2,0,0,0,0,0,0,0]],
94:["②D",[-1,0,0,0,1,0,0,0,0,0,0,0]],
95:["④B",[-1,0,0,0,0,0,0,0,0,0,0,0]],
96:["新5",[1,0,0,0,0,0,0,0,0,0,0,0]],
97:[0,[-3,0,0,0,-5,0,0,0,0,0,1,0]],
98:[0,[0,0,1,0,-5,-2,0,0,0,0,0,0]],
99:[0,[6,-1,0,0,0,2,0,0,0,0,0,0]],
100:[0,[6,0,0,0,-5,0,0,0,0,0,0,0]],
101:[0,[-1,0,0,0,2,1,0,0,0,0,0,0]],
102:["③A",[-1,0,0,0,0,0,0,0,0,0,0,0]],
103:["③D",[0,0,0,0,1,0,0,0,0,0,0,0]],
104:["①A",[0,0,0,0,0,1,0,0,0,0,0,0]],
105:["①B",[-1,0,0,0,0,0,0,0,0,0,0,0]],
106:["①B",[0,0,0,0,-1,0,0,0,0,0,0,0]],
107:[0,[-6,0,0,1,0,3,0,0,0,0,0,0]],
108:[0,[9,0,0,-2,-6,0,0,0,0,1,0,0]],
109:[0,[-7,0,0,2,-1,-2,0,0,0,0,0,0]],
110:[0,[-2,0,0,0,7,-5,0,0,0,0,0,0]],
111:["新6",[0,0,0,0,0,1,0,0,0,0,0,0]],
112:[0,[-1,0,1,0,-6,1,0,0,0,0,0,0]],
113:[0,[5,0,0,-2,-3,8,0,0,0,0,0,0]],
114:[0,[-5,0,0,0,-5,0,0,0,0,0,0,1]],
115:[0,[-6,0,0,0,0,-2,0,0,0,0,1,0]],
116:["②B",[0,0,0,0,0,1,0,0,0,0,0,0]],
117:[0,[-7,0,0,2,-3,1,0,0,0,0,0,0]],
118:[0,[-1,0,0,0,-6,8,0,0,0,0,0,0]],
119:[0,[-2,0,1,0,-4,1,0,0,0,0,0,0]],
120:[0,[-4,0,1,0,-6,3,0,0,0,0,0,0]],
121:[0,[-4,0,0,0,-2,-3,0,1,0,0,0,0]],
122:["新7",[-1,0,0,0,0,0,0,0,0,0,0,0]],
123:[0,[-1,0,0,0,-1,3,0,0,0,0,0,0]],
124:[0,[-7,0,0,0,0,-3,0,0,0,0,0,1]],
125:[0,[0,0,1,-1,-1,1,0,0,0,0,0,0]],
126:[0,[6,0,0,0,-6,0,0,0,0,0,0,0]],
127:[0,[-5,0,0,0,-6,1,0,0,0,0,0,1]],
128:[0,[-5,0,0,0,-3,0,0,0,0,0,1,0]],
129:[0,[0,0,0,0,6,-5,0,0,0,0,0,0]],
130:[0,[8,0,0,0,-6,-1,0,0,0,0,0,0]],
131:[0,[0,0,0,2,-2,-6,0,0,0,0,0,0]],
132:[0,[-2,0,0,1,0,-3,0,0,0,0,0,0]],
133:[0,[10,0,0,0,-5,-5,0,0,0,0,0,0]],
134:["④B",[-1,0,0,0,1,0,0,0,0,0,0,0]],
135:["④D",[0,0,0,0,0,1,0,0,0,0,0,0]],
136:[0,[-1,0,0,2,-6,-2,0,0,0,0,0,0]],
137:[0,[8,0,0,0,0,-6,0,0,0,0,0,0]],
138:[0,[-1,0,0,0,7,-6,0,0,0,0,0,0]],
139:[0,[0,0,0,-2,0,10,0,0,0,0,0,0]],
140:[0,[-3,0,1,0,0,-4,0,0,0,0,0,0]],
141:["②A",[0,0,0,0,0,1,0,0,0,0,0,0]],
142:[0,[-3,0,1,0,-6,2,0,0,0,0,0,0]],
143:["②D",[0,0,0,0,1,0,0,0,0,0,0,0]],
144:[0,[-4,0,0,-1,0,9,0,0,0,0,0,0]],
145:["④C",[1,0,0,0,-1,0,0,0,0,0,0,0]],
146:[0,[5,0,0,-2,5,0,0,0,0,0,0,0]],
147:[0,[0,1,0,0,-5,-1,0,0,0,0,0,0]],
148:[0,[0,0,0,-1,6,0,0,0,0,0,0,0]],
149:["④B",[0,0,0,0,0,-1,0,0,0,0,0,0]],
150:["③B",[0,0,0,0,1,0,0,0,0,0,0,0]],
151:[0,[-3,0,0,2,-1,-6,0,0,0,0,0,0]],
152:[0,[-8,0,1,0,1,0,0,0,0,0,0,0]],
153:["新8",[0,0,0,0,1,0,0,0,0,0,0,0]],
154:["②C",[0,0,0,0,0,1,0,0,0,0,0,0]],
155:[0,[-4,1,0,0,-2,0,0,0,0,0,0,0]],
156:[0,[-2,0,1,-1,0,0,0,0,0,0,0,0]],
157:["④C",[0,0,0,0,1,-1,0,0,0,0,0,0]],
158:["④E",[0,0,0,0,0,1,0,0,0,0,0,0]],
159:["②A",[0,0,0,0,1,0,0,0,0,0,0,0]],
160:["②E",[0,0,0,0,1,0,0,0,0,0,0,0]],
161:["②B",[0,0,0,0,0,1,0,0,0,0,0,0]],
162:["②B",[0,0,0,0,1,-1,0,0,0,0,0,0]],
163:[0,[-8,0,1,0,-1,2,0,0,0,0,0,0]],
164:[0,[-6,1,0,0,-1,0,0,0,0,0,0,0]],
165:[0,[1,0,0,0,6,-6,0,0,0,0,0,0]],
166:[0,[-3,1,0,0,-1,-2,0,0,0,0,0,0]],
167:["③C",[0,0,0,0,0,1,0,0,0,0,0,0]],
168:[0,[1,0,0,0,-3,-4,0,0,0,1,0,0]],
169:[0,[-2,1,0,0,-4,-1,0,0,0,0,0,0]],
170:[0,[-1,0,0,1,2,-6,0,0,0,0,0,0]],
171:[0,[-3,0,0,-1,-1,0,0,1,0,0,0,0]],
172:["③A",[0,0,0,0,-1,0,0,0,0,0,0,0]],
173:["③B",[1,0,0,0,-1,0,0,0,0,0,0,0]],
174:[0,[-2,0,0,0,6,-4,0,0,0,0,0,0]],
175:[0,[-6,0,1,1,-6,0,0,0,0,0,0,0]],
176:["③E",[0,0,0,0,0,1,0,0,0,0,0,0]],
177:[0,[-6,1,0,-1,-5,0,0,1,0,0,0,0]],
178:[0,[2,0,0,0,5,-6,0,0,0,0,0,0]],
179:[0,[-2,1,0,-1,-1,0,0,0,0,0,0,0]],
180:[0,[7,0,0,0,-4,-3,0,0,0,0,0,0]],
181:[0,[2,1,0,-1,-3,0,0,0,0,0,0,0]],
182:["①C",[-1,0,0,0,1,0,0,0,0,0,0,0]],
183:["①B",[1,0,0,0,0,-1,0,0,0,0,0,0]],
184:[0,[-4,0,0,-1,2,0,0,0,0,0,1,0]],
185:[0,[-1,1,0,-1,-6,0,0,0,0,1,0,0]],
186:[0,[-6,1,0,0,0,-1,0,0,0,0,0,0]],
187:[0,[-8,0,0,2,-3,1,0,0,0,0,0,0]],
188:[0,[-5,0,1,0,-2,0,0,0,0,0,0,0]],
189:[0,[1,0,0,0,-2,2,0,0,0,0,0,0]],
190:[0,[10,0,0,0,-6,-3,0,0,0,0,0,0]],
191:["①A",[1,0,0,0,0,0,0,0,0,0,0,0]],
192:[0,[7,0,0,0,-2,-5,0,0,0,0,0,0]],
193:[0,[-5,0,0,2,1,-6,0,0,0,0,0,0]],
194:[0,[-8,0,0,1,0,3,0,0,0,0,0,0]],
195:[0,[2,0,-1,0,1,5,-1,0,0,0,0,0]],
196:[0,[7,0,0,0,-5,-1,0,0,0,0,0,0]],
197:[0,[-5,0,0,1,2,0,0,0,0,0,0,0]],
198:[0,[0,0,0,1,1,-6,0,0,0,0,0,0]],
199:[0,[-6,0,0,0,-4,0,0,0,0,0,0,1]],
200:[0,[-4,0,-1,-1,-1,-1,1,0,1,0,0,0]],
201:["④D",[0,0,0,0,-1,0,0,0,0,0,0,0]],
202:["④A",[0,0,0,0,0,-1,0,0,0,0,0,0]],
203:[0,[-7,1,0,0,-2,4,0,0,0,0,0,0]],
204:[0,[-1,0,0,0,-5,0,1,0,0,0,0,0]],
205:[0,[0,1,0,-1,-1,-1,0,0,0,0,0,0]],
206:[0,[6,0,0,-1,5,-6,0,0,0,0,0,0]],
207:[0,[0,0,0,0,-6,-2,0,0,1,0,0,0]],
208:[0,[-3,0,0,0,8,-4,0,0,0,0,0,0]],
209:["②D",[0,0,0,0,0,1,0,0,0,0,0,0]],
210:[0,[-3,1,0,0,-3,-1,0,0,0,0,0,0]],
211:[0,[-4,0,0,2,0,-6,0,0,0,0,0,0]],
212:[0,[-4,0,0,0,-5,9,0,0,0,0,0,0]],
213:[0,[8,0,0,-1,-4,0,0,0,0,0,0,0]],
214:["③E",[0,0,0,0,1,0,0,0,0,0,0,0]],
215:[0,[-7,0,0,0,-3,10,0,0,0,0,0,0]],
216:["③D",[0,0,0,0,0,1,0,0,0,0,0,0]],
217:[0,[1,0,0,-1,3,3,0,0,0,0,0,0]],
218:[0,[-5,0,0,0,5,0,0,0,0,0,0,0]],
219:["①A",[0,0,0,0,0,1,0,0,0,0,0,0]],
220:["①B",[0,0,0,0,1,-1,0,0,0,0,0,0]],
221:["①E",[0,0,0,0,-1,0,0,0,0,0,0,0]],
222:["①C",[1,0,0,0,0,-1,0,0,0,0,0,0]],
223:["①D",[0,0,0,0,0,-1,0,0,0,0,0,0]],
224:["③D",[0,0,0,0,-1,1,0,0,0,0,0,0]]},
rule:{"①A":"基礎の ± を 1.5倍","①B":"一番の長所を 2倍、一番の短所を 1.5倍","①C":"基礎の ＋ を 1.5倍、－ を 2倍","①D":"基礎の ± を 2倍","①E":"特殊技があれば 関係する能力 +2%、BLOCK Hitbox -1%。なければ 一番の長所を 1.5倍","②A":"基礎の ± を 半分","②B":"基礎の ＋ を 35% 残し、－ は なし","②C":"一番の長所と 一番の短所を なし","②D":"基礎の ＋ を 80%、－ を 50% 残す","②E":"特殊技と 基礎の － を なし。特殊技がなければ 基礎の ± を 80% 残す","③A":"基礎の ＋ と － を 反転","③B":"一番の長所と 一番の短所を 交換。片方だけなら 反転","③C":"MAX Charge と BLOCK Hitbox、Charge TIME と Reach、WALL RUN Limit と Agility を 交換","③D":"基礎の ± を 1つ 次の能力へ 移す","③E":"特殊技を 基礎の能力に 変える。特殊技がなければ 基礎の ± を 1つ 前の能力へ 移す","④A":"基礎の ± を 2倍。特殊技があれば 関係する能力 +2%","④B":"一番の長所と 一番の短所を 2倍","④C":"基礎の ± を 2倍","④D":"特殊技があれば 関係する能力 +2%、MAX Charge -1%。なければ 一番の長所と 短所を 1.5倍","④E":"一番の長所を 関係する能力にも 足し、一番の短所を 2倍","新1":"1 Unlocked なら 基礎の ± を 2.5倍","新2":"一番の長所だけ 1.2倍","新3":"Agility が +10% なら 2倍（合計 +15% まで）","新4":"一番の長所の 半分を、± のない能力 2つに 分ける","新5":"基礎の ± を 1.2倍","新6":"一番の長所と 一番の短所を、± のない能力へ 移す","新7":"一番の長所と 一番の短所を 足して、両方 同じにする。短所がなければ 長所を 2つに 分ける","新8":"基礎の ＋ だけ 1.25倍"}};

/* ガチャのランク 1〜5：名前と % は、割り当てシート（12/28）の答え。中身の無いランクは抜いて、合わせて 100% にする。コスチュームは PW_COS、称号は PW_TITLE.gacha の中 */
window.PW_RANK=Object.fromEntries(PW_DATA.costumes.map(c=>[c.name,c.rank]));
/* 勝ちポーズ：[名前, ランク, 形の名前（home1.js の HM_P）]。1 つ目の「棒立ち」は始めから持っている */
window.PW_POSE=[["棒立ち",0,"w0"],["ガッツポーズ",1,"w1"],["バンザイ",1,"w2"],["腕組み",2,"w3"],["腰に手",1,"w4"],["手をふる",1,"w5"],["おじぎ",1,"w6"],["敬礼",2,"w7"],["天をさす",2,"w8"],["力こぶ",2,"w9"],["片ひざ",3,"w10"],["大ジャンプ",4,"w11"],["ダンス",4,"w12"],["見返り",3,"w13"],["前宙",5,"w14"]];
/* 値段と、出やすさ（%）。cost ガチャ 1 回、back ダブった時に返る COIN、buy 店の値段。back.t は、称号の色が一番上の時だけ */
/* color ランクの色。ceil 天井：n 回つづけて r から上のランクが出ないと、n 回目は必ず r から上（出たら 0 から数え直す。COSTUME・TITLE・POSE は別々） */
window.PW_GACHA={color:["#00F0FF","#C79BFF","#FCEE0A","#FF71CE","#00FF9F"],ceil:{n:20,r:4},rate:[0,50,30,13,5.5,1.5],rank:["","I-MUTE","II-NOISE","III-PULSE","IV-RESONANCE","V-RADIANT"],cost:{c:10,t:2,p:5},back:{c:0,t:1,p:0},buy:{c:100,t:20,p:50}};
/* 勝ちポーズの影：本物のキャラクターを撮った物（白・すける PNG。pose_pics.py で作る） */
window.PW_POSE_PIC={"棒立ち": "data:image/png;base64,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", "ガッツポーズ": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACzFJREFUeNrtnW2IXFcZx//3zuw0iQbummSbKoZZiVDqSyZKIVGUafANW2ssSiGaOi1SQSJsg2ChJk1iQQSxUb/aZg3EL750ixEtgln9EAks7qTSLrQNu7FIsrSbHdYm7s7LffwwOzP35dx523PueU44z6eZO7szvznz3Oec87wdwIoVK1asWLFixYoVK1asWLFixYoVK1asWLFixYoVK7eHOHf/lIjqPxo3hfcINaXxa88I4BYvEV3MG8D7EQrIK/x5c8tBYHqZPfCzIV5qlJjz3kERuSX17V3pwE9GL2zmPcRZiglvLf5UHLjBGvhCHJgOMubNCHipzBh4lwj4JmMrcZ/wRmQMLFTXDF9gpyAELrAFdpUvziQDj8AwYNc0YFhgxcDbTAN+j2nAN0wDXlLvQpD7dluE65xG1loJWdIY4CoL4PoAV1kA+wuqb0XJwDQtuvpPxlOzEPg0X7OGrSsCFR5hPMIiO7zGebXmC37+X7I27O+PbfL9PGtgZzYK/G/mc+eHo8ATzIGd+TDvKowKcRCdYA8c1mL+IY5w0KCeNwAYX+qYtBMwIhJ6vAV80pR9wbFmrMAYXuCzMzMzF4uwYsWKFSvqNqH7jqJ6pGLOV72fiOhVc3jf11wsvGiMKrUWvUWzBpjoTUOAX2gB18xIpQukRZSMAN7SAb5sBHDAv/NfmBAy+Fjn4aZ0gYeM7xT7eYfcE1icZKISQddD0lDMElGtwASYegM/QkREc54pwHet57j+nR1wvXvCXY0d8GqPFMwJM4Df1X79X9xCt77w6mfaj+7mNsIrvXJGSyYAB7OI32SmEstCoxZ4PMYM+ILo4mPB0fYMSAMLMrqtBNJDV57hoMOlXjMhTaEdrDnPALjQE3ilEw6rezxVYkTwbFMeQOZn2kdYGEkOF580p5aPyskuz270v0JJMzsncOkFALmwD6M4DWCvnOzy4d4gIUd835881MYqwGhkfzLdNhw56A4drkW8bfQrAN8UxPNn5dR0uPISv+5v2qxDAAqCnNdyl6z+NEf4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", "バンザイ": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACrBJREFUeNrtnU2MHMUVgF93z+54CaDZXUdOEEa9EoEoCmT2wClSGEARByQ87DmIwcqFKMhWpESOkDHyCRQpdg45RJHwBqSckNgDEuIAu+ZKIg+WIqRF9u4CksHYnhFh2d3ZmSkOO/0z3a96+qf+xvPeaba7a/ubmlevXr16VQVAQkJCQkJCQkJCQkJCQkJym4iTs9yDv/vHdjP/a0/9a+Z/uwq/pnWCMcbeyF1Lq4wx9oxC4F8yxhhjjZzFzzHGGOu4yninWgfA3+UrXj4ozb5QBnzv4I05q/jMoPS+MuBLHvB2kQpmbFkRb8l/Yy9P8aN+8c9zlLZzlDkUlK7nKH7c/3REUQ0f86uI5THFraB4VU0NV4KP8zkUqlKotvIA14KPc8X61roa4Kow5XLVAIdkWkkRgcCWcm8tD/CmsLe31QCvCANeVq4SDtoAj/z3ypUr63/Eizyu3um/iyWafuulwb3uWaz0c0HhriLgOxOBrdPB3XcricAdRcDlROCfh+6yTypJwNsagM/HzGwrDMzeiZVeLQacp9Ht4X7FgUK8MHzlqVqCJ/Kpqo4jwXzeE63yf1eEmuF8wAnm87fRCz+uqzDoqUa9jDHGtiIazGISGWo6oVsnVQH/InjnN9w7vrGtcIE1OD9ReQXpDJXVI19+wKthmyHS5NVwR1kNM553ewh7+n6eO9xXBrzHu3E4eZAd8aA7+nX4MTMdeOjzRveozbV5Y8AP9OuwO3oYdbhYR5dTJc7nH9TNYv9Flw7brqE6DKucMXSmoE5vUx1wK/jYyFi0oUWHe3yHOL10QQtwfukpBBYyeryh0v3huDaXMOen7+LR4abK2Npaln5xEx/SKQVuCviVlAKvCGBYVgncxr3dtZHWYLqgGc4LfBN3Jtoj7a1V0AznBb6VwWG8KdSW5wQOZl2n8Mu8LzeV/Kw04D7+D/ZGNi4Lc6oViLWBx3jPIf0G4LHli0prOOimhn3gc6NGrItBr6h2FmkF94GvxZ9cH/proaAZzg28Aeg0434c4wSgk5Ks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", "腕組み": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACgJJREFUeNrtnV1sHFcVx/8zsx+po6JJnMYhlcqaBFoh0W7qp1QCNvAAPFBWplEeWtUr6HNJpaIgKpW0igQ8tLag4qUpXoFAyA+tkYKQ4CGmqkCpXLyiUkGlxukHKoFSrxJs2evdPTzsznhm586uSe7snBufvxRld7z2/vbumXvvnK8BRCKRSCQSiUQikUgkEolEIpFIJBKJRKJeWUn94ZMA/r1gzDhkXiAiav2maAjvIeqq/bQRvNkl8vUL1wDgWQroFf68nwryUnuGO6+zSmFi7mfeXurR6yZZMBFRu8Ca9xaK6M+sge+PAjd1niHa1/pfHoocsy3Ga3SOFHpb39+3dQMfVB0cYwz8BeVeiDFwWXmmMN5QkFKn2Y6wk/SA6AbOmAYcc8lVYgucNW2EY7RgGjAEeNfqVvXC4bId4Zb6cN0wYDLNhht8gRumzRJUN2yEUVUdXGI8r31ONauVGTu09/5XMXVwvkRavxw9tsF5aSaFES+yXpxvj1hwi7dP21oyy7UWHeIm96CBdTEM/DL7LeZHTbJgAMA3g8A/NWAXHzzv3jfiuiPvx2WaBTOulO7qEjfLMESHZomI/jpuTjQfpwrYehYikUgkEolEIpFoNyu5dAH7gckzW28YNBRPmuBWC+jTnaTAiim8XjbYlmsI8Fc9T8qMIcC+B/MdM3jzieRdJhi63c4PdMxwVgVyiH9vxHIU8A9vmGAS+eBj1wDgA8EnFQOATwSfFEyahYmIat2DT7zJbZ22nmme63xtoUqONX8zxGxnYT3qrcTZUNxrHQCwZ/shFx0mItoEgBFFjcH9mio6NJ503wKAXLF3koBT9M9D6yyjAc50xrMKYCocuy0BXub2u4xG+L7Of8XuP/VEfJBfSLwGYFVRxaEr8KxthA+XYmsKAiZtl9kAn4vPg3cAP/uyzK6ip9ydcnv3a9Odx9fALOOghWhKbhvw89k2uJxyK4F1OJJDDAD3BODZeCG6S/OUKt15JDgpp6+XgvkyU6rCHq+QcZ7FLJH3Tv5/1uNmAi/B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", "腰に手": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACspJREFUeNrtnV1sHFcVgM/M/thOCdokNCRUVGuJovBjsnlCUBG2EW+OXPehVEItWYoET9SVqEA8JG0qHhClJFUfAAkRq63ECwpJW36esFuh5IFI3kZ1pKJWSUPbKKWNLZc4sb27hwd7vXdm7p2Z3bk/Z5pzXhLfmd399u6ZO2fO3wVgYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYcm9eEbetfAYdJ7KzyRsfxoREf++Lye8xTlcl/azlTzw+n/ATTmTB+CHUJB5+rzDGJDz5FedY0FgbBAH/nKIF29ovvB8zcDfj6jIE3nSYETEZdIz/NXo0Eid8gwvRGcYZwnbEuUVyeD1T9BViSGpXhPWYam541fpAt8j1boKXeBJ6WiD8o1DJnRnuFCzYL3m7ZmOgT8OwItkv30BpVJjldAl7ebHQof1fo1bfJWYls4wYeBLssEW4d9rq2xVu0x4htdkg9cIA7dSKzYVmZGoBOlF594o7xpp4JEo8Eek73QrUcvsado3orHwBLeIhw38sLPqVer3+m8Eedvk4zKFmXyFDABGFnKkwQAAcFAAfjIPFqvXC9S9nA8b2zuRL14A7/ACIn748xw9yNx+/9n7q8DCwsLCwsLCwsLCApw/bOJtfwKrx3I0DbsQEa/kh3cjg/il3AA/sv6U36nnhLdgJn5kTu7c9KxBPmLN921O9WQ+NKLnvnw7F8BCYOZmLlTi273/DuVinbgo+IdP5YDXNxcYN6MSJfGPHTkALkNSQjEx4H3mcoc1Ahf+dK5bdzQqyx3eee7cs6TuFSd7IblgnO745r2k8xwh4COIiJ2aJHb7GgAATCAidhpkeO9eh5sGACjJkg/W7eM1KlHGoQXBctgSBL4pWhcXiDwWdisUlwK25YYRHzCQT5PgnUIReG8o/aASyHq9j44Cd4HD9XSPBoBXq87X4Z29+OxF1Tm4mVhTOkMpPWIaIFo+1eytEoiI+ByFFVhMPkEZ8FeEq9DtajwervTzwsBvAwAMiXlsNYe8e8TsnkYYDRERrwMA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", "手をふる": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACjtJREFUeNrtnU2MHFcRgKu7Z2d3cRb1emMH4YBmwUY+JMosiZQTZBYuSETx2JwAKR6BEDdilGsUW5Fy4JJ1LrlEio04JUiOuQDisktugeBdEgE5QGwLx5al2DMyxvbO7k7lsDM9r2f69d/066pnV13snnmz821tvXr1qt4PgIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIhx8fJ85unXvtjupGz89UMrRy7fvUf6O76LiJ81UrV1ftxGRHz/GCXwOURE3PTTtH0Zd6X3BzreA32GD1O0/T4Gcs0n4nXe7RPsJBPMtIfA+C8i4tmA4L2kpu4ZVOWfNMDPBQCJPf9xDMvvSICHWuvVErxJewR4u0EBrACcjm/5LRyVTwl4p5Tvvx3fdHUMeIeg300r37+VsneSWrEKjLE2+e0I4DvlA39B/f7zafx1SHxaDccZsRfFiydogbcymjDixsQAbsb22+pDJcaIH458daF8Iw6NBn/Xt3smUsP/L13DcEp9+Ia+XdOQwjIDnwtZdPl/4czA10O+K2uvr5QP3A05319m/HSvfGB4QX3YbwHwVfWh6rO3YdheUz/e4g8Mx9WHn2b77A0K4Gvqw+Fsn71JAbx1VvVTdU2rs5GvblAAw2vqQzZPTAP8sfrwXV3MEfnqJZqp/ooSznTTRPqBEGV/vqIy1FMEzsFEnwjYSzFPipxxkGVdT6aYWEbN6W4BcQYTEbGXYdZ8ngq4olK00ve6BhVwyE9chnSptaTMi1F5NIURHxkDvk0HXGknZ8zGJ/qniKpIANA7PHS/zuwfo+PQ2oiL3jlGWEyaS+GsZtscEtqDGETNokJith4RccunBA75CV0Owg0NHq+T8obiCW0FbB9tqlUbK2xqW30pMONNnxg4FE/o81KH+8TXG9S8oXjiz/pmh84hIr5dK+prnfxjhzLQbs7EfMPXfgbvXAAGssIiqskgX04OgHiJ26YYFNz8H+0pKaBK0wYVzxZaCyhDVmmrstlFLX+/ZwOwOgu6x3gZWCA4M/S/FWfNAhVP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", "おじぎ": "data:image/png;base64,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", "敬礼": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACJ9JREFUeNrtnV+IVHUUx8+9d2ZWV4S7uyqGJnfBouih2QwKIl19CoQclV6CdOghKBA36Cmi3KXCnpTeekkpCMoHFYSkFyUkKESnQpSg1qgwI52l/Lc7s/PrYWZn75/fvXN37u/3u+fYOS873jvOfDjzved3fv/OD4CNjY2NjY2NjY2NjY2NjY2NjY2NjY2NjY2NLWyOxs8u7J56fOgyHV+snRZCtC6PU+HdLtrWnKTB+6hYsNYUBd5CXdAifkf4rFVFz7tMBKzpYgc+FAQWfyDnHQjxilaFkIKFEEL8TsvBQgjU7ceDEuDfMAMfkQA3EAcKR8hMUSy2dUhYehVxnNgg9fC/eD28VXq1iNfDZ6QevofXw/J4YKEFjiEr4QX2dOpNA3DrqvTyHF4Ny01QAwZqwA2WhDI7LL16kZqHp6klPxW8Hq5LJVzT2o5my4dleU6ziNfDDY0NnRZgadv8N+bWaK/kmZvADLxeAoy6ab4+o03CeoAb+yOXruBOqQZpjVQBwNsh3rvYs9ZinVCMAACAZ3R08XWatd8/nF3GBzj8yNRokPjjReBP8PE+XReiGUwg7S7xN/h4H2vPFQVjl/1am/czfCPDpbo8eD18UIjTLyN8wroP2AEaQwUl1WPAunOJV7uvVpBw8Fr1ExlaPWx96fvHOAEHr/O3wTX8vFZgguAWMQeL2/gdfJEYcNDB+IGt0BTXr8QcbCBKZIvD1qnQhRoxBwuPloLFHDUH/0AqBuNfnhZx8NeAev2wdTL0iDWfCI0/rN6+b3DNVbwODneQnDoqmUQUfCn8hvbiqjsuUge3wjH42c6Nk0hj8Ifhd9RxBeewg6+F37DcYEcvjYUUHB3v29y99z2usYi2fQrx6xnvYADeEUoi3IQh7ZaHL6bthKSpr6OAbY37KUicXESwFHdLz6W20777s/n3OIJj169EJxLBkycsD3kIdhFc6hlFujFve/3GZO5RWJreDEpnvQai4/SGLJC2f7FpEyQvoznRubont6GAcGZ5/vx7L3jxKxD+6QTD6ey5RX9LaEqy5/7mzHe16wsh90zgh59d5v9vYzUUGzU6EWynLNWYDQh7Ivd2I9pIO9LlHYMKGr7+4nDCCqniSdnq5krvNfJagZOem6cAAEaSgIfMA8/OJOjblQCX826a9ybc69nBKOUA/NWScg2AjQAA0MrPw/eOLm1nhOVfMliCHGx5fGArR3t8nUDsKF7DtiSrx/E2ZE13MwA8nscI/PNxN67IPtVyVcWMvoHPvRWTFr0ka1hsDwBgvqY6yC0tb3rzl6gg2nuuB6TC7ko7S/JTyJBivv/BrsjF5nH5p1Zqipq6QhYfzx9LLbRAsrwK3S6D0RRXUAGPxVw5nP1ntanVOdEDXEnOoC0XG7CX3He0PfySaAPPJO4aBVRbxwEAYGX24UzeAAj9b9XOD1i2OX9CUTfUrIdF9oTALHAj+7dqAV7VT186T+Ch/ipQcFjLkEp0Ribms5fz0ALsxrXNzfhkA7kkkO1EmZaNdAemGmq4POz1TNqHqUhiwbMjqIClDW87aT+LMqxJu2zBblGBWpRwqAH33w3VASwfsJ7wP3T9d0NzihL0kp8qNWBUGt6V4qpLzcPbiADfpPbQ3TBRqBkyLsv07x4fzLyXnPt0mVrDnArEuSnynb7L9Wio8+M0479q8HbWL85Nw+M0gBuZ+822ueS8DCqWeNiGunQREZSpabjMDQeoHB2O5uzDeIDTTWCMsCQYWE32Y5sLWCNKkhiDwMO0JWGXiQFbHCVA5aRX5hVnOoG9dGlnlZokXNbw/wXYTtn934oFOHZTiu0BiJmsy2gMSyKmqD1rWIcVsQA7KdM4Cz/wOG1J2KxhjhLUgV0kwNvSLsKtIgF2M45hsYbvOw1n7qyyJO43YDftYM8IEuBq2uxhmCXBwKBgrM2mdtw5SwI0r81QDuyU9dSVYEmktKPogBNGz5qwuCsUAGZxAIv4ei/zEDhW7wYJSfy0+PICCeDZXicbYgMWO7roZ2mEtdMLLz4HbMefyI+YXjjNZw7N7vHNscDtkqiF9mrdSSy83e3sUes0GoULQvw8mUvJkdjmQW6dp6z55G44hqixL8Q5GEMJV0i/olxtfVHQWgy8Y4eByoEByB0M8ICM+K8DmJPs5w4Gi4U1D04hPzWAjY2N7T4yh0aJhgVbc0aIdyXt9YuLtYlxJRLT8jxnHa5u0aLtayc64dTXaacX55A6OFrua72v6igqWxFzosURrMcgb5EXs7fUHQdn65k/djz5UPYqbB6uy/tDKwOlczF52IXkCVwLGbClr+qBHuCe0y6Ox5MyDMzAZjfJVal52GVJMDBq4DEF7zAKPKrgHSwJBs4T2NW/UMk2XEWtyJJgYAYGI6sCla0OtInUEGBJMLAR4ILGsmV6ogToL/fNGmZgncCWgZEUpcAbQdcuOpYEAxsHHgUth70pBq7GDUmNLe3BRCUJizXMwIiBXWoargJo7zazhhmYgQkDlxSNvxkDtlgSDMzAZoELGqvlaAG2M5V2ZUkwMC5gW6VuTQAXlI4AagIeMrFyzTZ+zvU2fugYmIEZmAqwSw24qvegN5YEbeBC9Kxm3MCOmrODWRIMbBI45aNVRDPiGDy90kp1hyXBwAzMwJjjMMQtCi0qzPNtXQdslGO/pMqSYGAGZmAawJaR8Rbb7OphgKzzB6xhBjYFXElxqDcqYFf1gUgsCXrAFcXxWjuwa2TshjXMwAzMwMaAy9R8FCzyfct351CwoDZOSVisYQZmYAbu85OyTZXb5g+MzrYYgTXMwNSB1dmAiE1xQoeflFkSKmzO9/oESuD5UHbse3017RmBZi14Vk/Nd2dD4M5dLOraEHsuVjFwhs9ZNI/DcR/Vj4Fbe3x37uE5gWH1kS7VtVCl/cU7f5Yxdb2cN9p/v4387KXX238/mgE2NjY2Np/9B7Ky5TD3G2i2AAAAAElFTkSuQmCC", "天をさす": "data:image/png;base64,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", "力こぶ": "data:image/png;base64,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", "片ひざ": "data:image/png;base64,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", "大ジャンプ": "data:image/png;base64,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", "ダンス": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACj9JREFUeNrtnU2IXEUQgPu9mZ3ZJAReNmr8ZzZEDSo6MaAEESeKIBKSNSABFTN68CCBrF5yEbPJJerBLHjIRcyCEjGgbkRUFNxRJCfjrqIgmE02MSoB4wz+JDuzs1Medub9ds+bn37dVabrsm/fm2S+LepVV3dXVTNmxIgRI0aMGDFixIgRI0aMGDFixIgRI2KxNx09upES75sA0HidDvBLAADQKFLhHYQlqVIBPtgEhnEiFtzihUsavryHf7PCvcrSAN7uXlmjJEzisGsSMEOB1zrtAZ+lAJzyeOFfEjbs1zY14Aw1YGaAEwBejPNl1vopgIVnHDR/5LTnJeo83l1Lz447RIB3tR5+jQV4d1vgW92HDSzB3M52wJmy97SRx+ElKr7riJ2+4rtjvYNDwyt9Y3NYh1kIyCh64L1B4DoKT7FcDDwIIfkegw0vih8dCN+4DYOKs0IND0BEvkKt4fXRW5sQANeFT16I3kqPIbAJkUlwLALgbwTh5aR3GQBew/vwIALgOe+y4L//IO/D6SLeAL7AvYtgtLvTs9AJgW375Be0Gh7g3x5CC2yrmFn3BPyzxrULmRpOo53mNzQuGfT0JQve5bDvdq3r4E6DSWzoJ/RQZxJzXUUe+oGhwr0tMImTaL2EQJUzCIBL3dwuIQCe6QI4GG7gitYmu7BstXKjG4rN+2+v4AVrf2FY0C7HDiievIlBw8v4GvZviCW5INjPysS8aCEWUO34pz0FBu5fl/R8Q8JEP3A7VY4A53EAT7lAwYnn1sQtokc/PMNfmGAfh6OMQzgU7Js3h8axrRhfucDIMcPNX2q9kkUswMuFXsB60Qf8FhZe37JfNAHhEXcf7wiezVDb9V+c4Xjo5TIAwML+JL6510WDKdedbeDFmmuKrHaQYRJvc3GMkRDPTXxJAzibVLyb1IyjrivZrlfgRXf+lnFo2MT9QCxjdAWtZDt/ul2VRlaVl6o0kFOqqJ7/5eDDrcHS+pSETXjzt3NEjLjcLrUKoUnAYCv+sc+QSCNmN1BzbGnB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", "見返り": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAAB/ZJREFUeNrtnU1oXFUUx897b75MK7xIayNqnWBdlKKduFEUdCwKglgHtUIF6XPhVqfVkoVoW9CNIg1uBEWarsQqNK66URI3glKatCBFaZq2CGq1Tqltksl8HBfz5s3LvPuaxt77ck7m/DeZ3oGXX27PPffce889D0AkEolEIpFIJBKJRCKRSCQSiUQikUgkSkA7vj7+Q5EPbupzRMTGAS686yexJSbE9lGfF5slFsCvY6AqB95bMKRTDIAPhYGbBV4djHiaVwcjYplXByPOGfgljsZnfdZttClrgnIHpzGifw14en2PuiPatCZPuYfHoz2MU9p/i6Uv6qkpGuf66JpEVtWYy9MFflL5H1imC6yO2YfojrlJVOkK2UHn1JXN1RxdP5zQEsHw8x2ywDG2lSILHPMgJAvcUDcvgAw6s2rQNQl1YPY33R5WA4/TBZ5Yxp9BQg+oQomGSzeAX6tawNUydE1iXtX4J2G3VleZ63eU/bBq1I1QnoPuio65KumZ7o/LkaZjwGovkPyGayKbgT293Qq5CrMNbRgI89boHxkAbDgR8F7yeCwIdvobKr8a6l9L+xOdB/cCwC8fXQaRSCQSiUQikUgkEhlYdhl9+JbDFi48wqd7MxWzeZe6D6+t43kAgA20M9ZCeqy97cNlvAW5YCUmFmwwY82I7jaeoK35cHxP8Cmd59DBdmi39TAH4L4Q8DUOJrHD//nPl2fVqY1A85BjrgCws+IyAG5tZjcKAACPlunzOuH0RYsBcLYF7MH6E+9zMAhwZlpJHdZRxG9YTHRvICLOQgYRay4Ht5YHAEAYAIAUi+hnsjVjbOUycdjh+CHncgkur/kx2wgwCSXm/Z+NI0yi4TpYMy2HXKRuEePt1dG+1ofzxIGf8wPL72GjvxJ1aXuJNt5D7fw66r44yKBx2xeprgCD4BIR97eto0HaF7d9A+IFWON/GmEQDSNiDRw/Xekqjxz4VLEx6k8llBOVcp0V81iQ/jzGY40/F9DPETaJ28K3F6v+3lqWsE1sXZTEuAvJT8+Ph4DPB9nEVbomUVp0x7md/Z4usbjaky7UfMdm7eZxKbTj2Opkgbtu5Qfpzx4L4GYntLgK1EMJv1/bjq3ukt5Yizo23M8CuNo5UZql6dbsiGMbW1RR4L6XjtPa0ry164rBSHAqiqcAYKCCiBc9wsBXOuFbPUjnp1ReaWP33T+wg1sSIw+3P35MB3hX9z2ZUmu7GBGxHvLPdIGnQge5YdOm4iUiHmCz8r7iC3QLYjTzcFT/FTuDN8etMhxUBZ50r7q/CD/qz4rSBuxEe24AqhOsigk4nsomSjSjS3+PLRdtHKViEqAqtzU/Rfa2fp/qan4Z7o+0FSgDnwzFE5rWpGYreAxCczvoLemhDXhdTPtPXf++SAW4P2YkVrtWdM8Cwa3AQPMAkKpova1vugqNDfVFVvwJmWDtoLqHswWw3m337iT+BrSBEbJVAHh6enp6+C0Ah9Jd8jhgSqs4WKqIJCJksfke0N8K7ABbiHi6AADgDA+TumWgrlO2ewQBAD8AGAa4cA/9Hi6H2vVU1dblh2/gOb+PUQJOx30RxOuNLUB4s7WzS/zM9DQiIp4p0rrak51X14PafA7gKTfz8uhXxLzaWnUP3+wKzpwNW7EhPLOagUNSlbFXgbdxA3bZFZtdLcAy6HQBF7kBF5YbxdHdlxAb7k1gi9vf7WCc8txMoiQ2LMAsgDPLngLJurWCmIQAC3Cyg66fJvAmWO6RrpiEAAuwAIORFyMZB3ZoApe4mYQrg06AVy2w5TIDXlSGRExCgAXYPDByA25OiUn0JPAEN+Bzsd8s0AQ+E/vNJZrANW7AjcSs2zbtbalWddkec644C1SPQitqYI+sQ9+n5F2gW6zK+TSK2/yiQLlw/b2vdTUcqcyASCQSiRKaN96e3httzQxTnemccUT8uYvOegURD9AEfgcRI3Wz79R3AwnM3JNZUL2bowqEX0HvRTqY0N12UJQbOQmKUq7nCScyzqpu2M3SW9NlVOnN6aVTxFYM2FKd09pmTjnM7a1lzJxy2Nyyh22zGT8AoDk50JxJLJi5MiEb2iyAl3ADT5ADLv6PaiRiEr0MnCYHXEhwIrT0Hs9aqsvv1Rwzk7DFhnvNS6S4ATtLnTUWWZhE00xALDMdB60JVU5SVv6ZItbDtpjESgP3cwNeRwx4GzeTcFedDae4ATsy04Gu+oagevub1re0GBx0l69XX1tmOgEmBHwDFlqWHhZg5sDPkwJOc+thW2x45YEdAaayxEwEuF8G3coD29yA06SAPbFhARbgZIGLkGRpV9v4WT7oPfgSG2YMXCQKbCVV3lAXcEZsWIB7ATjPbdAVGfSwxc0kMjLoehV4iBvwoJiEADN3ay63HvbEhgV4lQIPEgWOTT4YYm0S/dyA18mg6x3gFDdgJ+HXk5kziYLYcI8CW9yAN4lJrBCw7trZxoEtV0xCD7Ang06AVylwhipw8Yam7CydoxOMeVzftXB7IyU2rEceN2CXPLCVdJxsm/Jem2TiEGABTnbQSQ+bBvakh3sUeIgb8OAqNQl92yp2MvvZ+jaujAEXiZqEy82GPfHDAgzXe0fWOfLAY5DwW5BuFvhbMPnmMTD0EoNAoZLvBxe9v6dGh/j2yQ5WoxT3KqqrhPKonQKk97Q+HjvUaU79FZ5TXh2lbywDZt7wZfjkNfUmAEDzQxCJRCKRWv8BV/wYkcz+B8IAAAAASUVORK5CYII=", "前宙": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWAAAAGQBAMAAABi3admAAAAMFBMVEX///////////////////////////////////////////////////////////////9Or7hAAAAAEHRSTlMAESIzRFVmd4iZqrvM3e7/dpUBFQAACXlJREFUeNrtnWtsHFcVx/+zs4mNQ6ShoSQKKlo2chv1QbeJVAQSZcWn8krcNlYfIGqRLwhVJKqKQKSJW9MIhAQxVHypIuoK0QgrxA4IVUKocZFIlCpk3ZYowcRxEAmNUNJdWXntenYOH9a7nrt7Z72v2TmXnN+33R17/nv3zH2ce865gCAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiAIgiBosML4n5vs54Aze8xoAXvwxN+IiMjbaYLc+O5zVOaqCXoztIRrgOBvkJ8U/yd4ThE8FMY9Yh39ZwnlZZq94J4u/IoxGMatLbhg2re3lU6C5vmbRM4wkyiel4cuZMFTpgmeVqdCppmEAeb2CaVbu8m/FbKm2TCZJnhBHfhMezDiBizzKXQfwq0+Hz5vmuBJsyc/O/kLnhIbll5C5Z9mt3Cav2BPeZXgL3hBHrqwTeK8YYJJcaXcZoBJKOvmNQYInpKHrpsL/WsGtHArC337e+noWng1NbtTZz1F5D4SmeCeZgX3HyIictOmCP5ytnTphagEx5sSbO8uX+pFZhNNCLY2ZpeuPcxBsFd3fmnv9197PSrBE41ujz+cUXyzRSeika7R6dquN9RvExuIqIX3NdTCdx6hat4JT9PHxsfHxzdv0n94fwOCY9+mWsIzYrvUOt7bgy0K7j+p0RvOBgMAYE/lHrM/qv10lV/EqPZpy+r0htcTf1y5y95PVn3c5/94rPbP1/yMAghrdN6h3sb9ofpxb7aeYOszc0F6aWdX4nqI6O2ypcYHB9PA5i8dChQc30/BhLRYWVl7pyvPAgDWzREVZwBYG36c0Qpem6mjl6bDEXy/7l6/cSrTnsUf9q5ds9V9a2wXUQSC92lvdtQpx6z997GyhQw+f9If4vHgEYpEsL5Pol+j8nO7R7eV23SpH449k6VIBNsBd5tXeo/ZA1V91PfPEXVGcLObf0HXH1JeJZNPuD995YMcnkhh5k6seJbJIlPpcWt7gJnX6/S6tYyG0sJfaOLa/v4nOz8xbXY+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"};

/* ===== 称号と実績（2026-12-27 作り直しシートの答え。元の表は w3/ach_table233.py） =====
 a＝前につける言葉、b＝後ろにつける言葉。番号は並びの順で a1〜・b1〜（保存と通信に使うので、途中には足さず、最後に足す）
 start＝はじめから持っている物（今は無し）。gacha＝称号のガチャで出る物：[称号, ランク]（1〜5、PW_GACHA.rank）
 hint＝ひみつの実績のヒント（クリアするまで、名前と説明の代わりに出す）
 ach＝実績：[番号, 分類, 名前, 説明, [[数, もらえる称号], …]] */
window.PW_TITLE={a:["ドパ","コート上の","オンラインの","オフラインの","必殺","脳筋","アゲな","スーパー","オーバーパワーな","多分、","小さな","超大型","手段を選ばない","熟練の","初めての","中堅の","練習の","鉄壁の","気まぐれな","儚い","変幻自在な","世界が止まって見える","伝説の","空中戦の","宇宙では強い","ザ・","私は","なんちゃって","新・","犯人は","いちおう","祝・","生きがいは","いわゆる","New!","なんとなく","通称","今日は","例えるなら","どちらかといえば","もう少しで","いつだって","そんなこんなで","理論上可能な","元・","【速報】","【悲報】","求む！","ほぼ","前世は","本業は","見た目は","戸籍上は","勝てば","負けたら","ネット際の","トスを呼び続ける","回線さえ良ければ","リプレイで見ると","厚生労働省の定めた基準によると","某・","控えめに言って","超・","公式発表では","本人の強い希望により","専門家の間では","厳正なる抽選の結果","来月から正式に","記憶が正しければ","※諸事情により","運営も認める","次のアプデで","それなりの","三代目","巷で噂の","ルール上は","操作に慣れれば","本気を出せば","加減を知らない","量産型","実は","説明書によると","生まれながらの","唯一無二の","一万人に一人の","名もなき","ゴリ押しの","取扱注意の","石の上にも","テキトーな","映える","暴走する","深淵の","終わらない","自称","奇跡を呼ぶ","何があたっても死ぬ","PALE WAVES","説明書読まないタイプの","TUTORIAL MASTER","謎の","朝に強い","九死に一生の"],
b:["ガキ","スパイカー","リベロ","セッター","ブロッカー","エース","司令塔","巨人","砲台","係","アルバイト","怪物","鬼","要塞","狂犬","宇宙戦士","もどき","残像","見習い","反復横とび","代表","筋肉","AI","メンタル","DNA","ウィークポイント","VIP","四天王","LOVE","オマケ","推し","アイツ","末裔","タイプ","途中","補欠","予備軍","説","おとり","声出し担当","回線落ち","セミプロ","何か","一発屋","点取り屋","最後の砦","チート疑惑","調整ミス","ナーフ対象","ラグ使い","グリッジャー","強化待ち","玄人","大物","小物","理論値","ランカー","国宝","全一","人海戦術","伏兵","一番星","拾い屋","開発者","一般市民","壁破り","マイスター","スロースターター","ヌシ","したっぱ","無課金勢","ギャンブラー","ソムリエ","ロボット","生き残り","特異点","後継者","ご本人","ツーアタック","ノータッチエース","起爆剤","重戦車","バックアタック","仁王立ち","自称エース","球出しマシン","運動不足","スペランカー","HP1","エアプ","はぐれメタル","初見","6V個体","性格:おだやか","lv.+","lv.++","lv.+++","Ver.2.0","DX",":Re"],
start:[],
gacha:[["a1",2],["a3",1],["a4",1],["a11",1],["a20",4],["a17",1],["a27",1],["a28",1],["a30",2],["a44",4],["a55",1],["a59",2],["a73",1],["a75",3],["a77",1],["a82",2],["a84",5],["a86",3],["a88",3],["a89",2],["b1",1],["b10",1],["b20",1],["b19",1],["b23",2],["b26",2],["b27",3],["b28",5],["b32",1],["b34",1],["b38",1],["b39",2],["b40",1],["b42",2],["b41",1],["b52",1],["b51",4],["b53",4],["b54",2],["b65",1],["b62",4],["b57",3],["b67",3],["b70",1],["b69",2],["b74",2],["b73",2],["b81",3],["b84",3],["b83",2],["b93",3],["b90",1]],
hint:{"om":"スパイクの 失敗も むだじゃない","be":"打っても 打っても はね返される","cx":"ネットの上の 力くらべに 負けても","ls":"負けが 続いても あきらめない","q1":"手も 足も 出なかった 試合","q2":"相手に ほとんど 点を あげない","q5":"打たなくても 勝てる","q7":"習うより 慣れろ","q9":"みんなが 寝ている 時間に","qa":"朝日と いっしょに","qb":"1日に どれだけ 遊べる？","qc":"ひさしぶりの コート","qd":"名札を 書きかえる","qe":"その 名前が 気に入った","ho":"部屋の 主になる","qt":"とちゅうで やめると……","q0":"1試合で 何でも やる","rm":"1試合 ひたすら ひろう","nk":"名札を 何度も 書きかえる","td":"いい トスを たくさん 上げる"},
ach:[
["n","試合","試合の数","試合を {g}回 する",[[1,"a15"],[10,"a31"],[25,"a16"],[50,"a14"],[100,"a42"],[200,"a94"],[300,"a33"],[500,"a23"]]],
["w","試合","勝った数","試合に {g}回 勝つ",[[1,"a32"],[5,"a54"],[10,"a8"],[30,"a63"],[60,"a9"],[100,"a71"],[200,"b58"],[300,"b59"]]],
["best","試合","連勝","{g}回 続けて 勝つ",[[3,"b61"],[5,"a7"],[7,"a92"],[10,"b15"],[15,"b12"]]],
["sh","攻撃","SPIKE","スパイクを {g}本 打つ",[[10,"b2"],[25,"a57"],[50,"a6"],[100,"b22"],[300,"b9"],[1000,"b82"]]],
["sp","攻撃","SPIKE の点","スパイクで {g}点 とる",[[10,"b80"],[20,"b6"],[50,"a87"],[100,"b45"],[300,"a79"],[500,"b13"]]],
["tw","攻撃","DUMP","DUMP を {g}本 打つ",[[3,"b79"],[10,"a13"]]],
["pm","攻撃","1試合の点","1試合に ひとりで {g}点 とる",[[5,"b85"],[15,"a65"]]],
["sa","攻撃","サービスエース","サービスエースを {g}本 とる",[[1,"b44"],[10,"a96"]]],
["wt","攻撃","WALL TOSS","トスを {g}回 壁に はねさせる",[[1,"a81"],[10,"a76"]]],
["rc","守り","RESERVE","レシーブを {g}本 上げる",[[1,"a41"],[10,"b63"],[50,"b3"],[200,"b46"]]],
["dv","守り","ダイビング","ダイビングで {g}本 ひろう",[[1,"b87"],[50,"b75"],[100,"a91"]]],
["ts","守り","TOSS","トスを {g}本 上げる",[[10,"b4"],[25,"a2"],[50,"b7"]]],
["ot","守り","BLOCK","ブロックで {g}本 さわる",[[10,"b5"],[20,"a56"],[50,"a18"],[100,"b14"]]],
["bs","守り","SHUT OUT","SHUT OUT を {g}本 決める",[[1,"a26"],[10,"a12"],[50,"b8"]]],
["mb","守り","ふたり以上の BLOCK","ふたり以上で とんで {g}本 さわる",[[5,"a80"],[50,"b60"]]],
["ks","守り","九死に一生","自分が ダイビングで ひろった ラリーで {g}回 点を とる",[[3,"b21"],[10,"a103"]]],
["wr","特別なプレー","WALL RUN","WALL RUN か RUN UP を {g}回 する",[[1,"a24"],[10,"b18"],[50,"a25"],[100,"b16"]]],
["cl","特別なプレー","CLASH","CLASH に {g}回 勝つ",[[1,"a83"],[10,"b24"],[30,"b76"]]],
["bb","特別なプレー","BREAK","相手の ブロックを {g}回 わる",[[1,"a78"],[10,"b66"],[50,"b49"]]],
["fk","特別なプレー","FREAK TOSS","FREAK TOSS を {g}回 上げる",[[1,"b48"],[10,"a62"],[30,"b47"]]],
["rl","特別なプレー","ラリー","1つの ラリーで みんなで 合わせて {g}回 さわる",[[20,"b43"],[40,"a22"]]],
["hs","特別なプレー","必殺","WALL RUN系の スパイクで {g}点 とる",[[10,"a5"],[30,"a21"]]],
["tu","成長","TUTORIAL","TUTORIAL を {g}回 クリアする",[[1,"a100"],[2,"a101"]]],
["lv","成長","レベル","レベルを {g} に する",[[2,"b92"],[5,"b35"],[10,"b37"],[20,"a49"],[30,"a68"],[50,"a72"],[75,"b98"],[99,"a29"],[100,"b95"],[199,"b96"],[298,"b97"]]],
["dy","成長","遊んだ日","{g}日 遊ぶ",[[1,"a38"],[3,"a90"],[5,"a36"],[10,"a43"],[25,"a69"],[50,"b29"]]],
["cc","集める","コスチューム","コスチュームを {g}つ 集める",[[2,"b55"],[4,"a52"],[6,"a50"],[8,"a74"],[10,"a85"],[12,"a66"],[15,"b99"]]],
["ga","集める","ガチャ","ガチャを {g}回 引く",[[1,"a35"],[5,"a67"],[10,"b72"]]],
["ms","集める","使いこむ","1つの コスチュームで {g}回 試合をする",[[10,"a51"],[30,"b78"],[100,"b77"]]],
["cv","集める","いろいろ着て勝つ","{g}種類の コスチュームで 勝つ",[[3,"b17"],[8,"b33"],[15,"b25"]]],
["co","集める","COIN","COIN を {g}枚 ためる",[[50,"b11"],[100,"b71"]]],
["tt","集める","称号","称号を {g}こ 集める",[[15,"b30"],[25,"a34"],[40,"a37"],[55,"a39"],[70,"a95"],[85,"a40"],[100,"a98"],[120,"b56"],[140,"a64"],[160,"b31"],[180,"b64"]]],
["om","ひみつ","SPIKE のアウト","スパイクを {g}回 アウトにする",[[20,"a70"]]],
["be","ひみつ","とめられた","1試合で スパイクを 5回 SHUT OUT される",[[1,"b36"]]],
["cx","ひみつ","CLASH の負け","CLASH に {g}回 負ける",[[10,"a97"]]],
["ls","ひみつ","連敗","{g}回 続けて 負ける",[[3,"a47"],[5,"b88"]]],
["q1","ひみつ","ぼろ負け","ダブルスコアか それより 点差が 開いて {g}回 負ける",[[1,"b89"],[5,"a58"]]],
["q2","ひみつ","圧勝","ダブルスコア以上で 勝つ",[[1,"a46"]]],
["q5","ひみつ","打たない","スパイクを 1本も 打たずに 勝つ",[[1,"b94"]]],
["q7","ひみつ","説明書","TUTORIAL を やらずに {g}回 試合をする",[[5,"a99"]]],
["q9","ひみつ","真夜中","夜の 0時から 4時に 試合をする",[[1,"a93"]]],
["qa","ひみつ","早起き","朝の 4時から 7時に 試合をする",[[1,"a102"]]],
["qb","ひみつ","運動の量","1日に {g}回 試合をする",[[10,"a60"]]],
["qc","ひみつ","おかえり","7日より 長く あけて また 遊ぶ",[[1,"b100"]]],
["qd","ひみつ","名前を変えた","名前を {g}回 変える",[[1,"a45"],[3,"a19"]]],
["qe","ひみつ","しっくりくる","名前を 変えずに {g}回 試合をする",[[10,"a61"]]],
["ho","ひみつ","ホスト","オンラインの 試合で ホストを {g}回 する",[[1,"a48"],[10,"b50"]]],
["qt","ひみつ","にげた","CPU との 試合を {g}回 とちゅうで やめる",[[3,"b91"]]],
["q0","ひみつ","全部のプレー","1試合の中で サーブ・レシーブ・トス・スパイク・ブロックを 全部 する",[[1,"b68"]]],
["rm","ひみつ","1試合の RESERVE","1試合に レシーブを {g}本 上げる",[[15,"a10"]]],
["nk","ひみつ","戸籍登録","名前を {g}回 変える",[[5,"a53"]]],
["td","ひみつ","球出しマシン","自分の トスで 1試合に 10回 スパイクが 打たれる",[[1,"b86"]]]
]};

/* 実績の称号は、1 回手に入れた後からガチャにも出る（v246）。そのランク {称号: ランク}。書いていない物は 1 */
PW_TITLE.late={"a5":4,"a6":2,"a7":2,"a8":2,"a9":3,"a12":3,"a13":3,"a14":3,"a18":3,"a19":2,"a21":4,"a22":5,"a23":5,"a24":3,"a25":3,"a33":2,"a35":2,"a42":2,"a46":2,"a47":2,"a50":3,"a51":2,"a52":2,"a56":2,"a57":2,"a58":2,"a60":2,"a62":2,"a63":2,"a65":2,"a66":2,"a67":2,"a70":3,"a71":3,"a74":3,"a76":2,"a78":2,"a79":3,"a80":2,"a81":2,"a83":4,"a85":4,"a87":3,"a91":2,"a92":4,"a93":5,"a94":4,"a96":4,"a97":2,"a98":5,"a99":2,"a100":3,"a101":3,"a103":4,"b3":2,"b4":2,"b6":3,"b7":3,"b8":2,"b9":3,"b12":4,"b13":4,"b14":4,"b15":4,"b16":3,"b18":4,"b21":2,"b22":2,"b25":2,"b29":2,"b31":2,"b33":3,"b44":2,"b45":2,"b46":4,"b47":3,"b48":2,"b49":2,"b56":3,"b58":5,"b59":5,"b60":3,"b61":3,"b63":2,"b64":3,"b66":3,"b68":2,"b72":2,"b75":3,"b76":5,"b77":3,"b78":2,"b79":2,"b80":3,"b82":4,"b88":2,"b89":2,"b91":4,"b94":2,"b96":2,"b97":3,"b98":2,"b99":2,"b100":3};

/* ガチャの結果のチケット（「チケット作り」の答え）。p 縦画面＝BD-5（横長）、l 横画面＝D-5（縦長）。描き方は equipment.js の TKE */
window.PW_TICKET={"p":{"w":560,"h":220,"tr":{"d":"x","p":404,"nt":1,"ln":1,"gl":"s"},"it":[{"t":"wave","x":0,"y":128,"w":560,"h":102,"am":8,"len":190,"ph":0.2,"c":"K","op":0.1},{"t":"wave","x":0,"y":149,"w":560,"h":81,"am":8,"len":160,"ph":2.4,"c":"K","op":0.2},{"t":"num","c":"auto","x":388,"y":18,"a":"r","W":108,"H":80},{"t":"pic","c":"auto","x":153.8,"y":6,"w":136.4,"h":208,"tz":28,"s":"sil","sc":"K","tb":[222,104,168]},{"t":"wave","x":0,"y":172,"w":560,"h":58,"am":8,"len":140,"ph":4.4,"c":"K"},{"t":"box","x":404,"y":0,"w":156,"h":220,"c":"S"},{"t":"rank","c":"auto","x":16,"y":110,"s":"2","g":8,"v":"m","r":90,"W":188,"H":92},{"t":"get","c":"auto","x":418,"y":22,"a":"l","z":20},{"t":"name","c":"auto","x":418,"y":72.8,"a":"l","v":"m","W":105,"z":21.9,"ln":"auto","h":49.3},{"t":"lv","c":"auto","x":418,"y":107.4,"k":"ty","w":105,"fl":6.4,"fv":8.5},{"t":"lv","c":"auto","x":418,"y":129.4,"k":"rl","w":128,"fl":6.4,"fv":10.4},{"t":"bar","c":"auto","x":530,"y":22,"w":16,"h":100.9,"vt":1},{"t":"ud","c":"auto","x":418,"y":156.3,"nw":1,"uc":"","nk":1,"a":"l","s":"lab","sp":1,"hU":8.7,"hN":29,"w":128,"h":43.7}],"e":"scal","pal":{"B":"k","S":"K","J":"k"},"co":"spot","A":1,"mv":"auto"},"l":{"w":180,"h":460,"tr":{"d":"y","p":277.07708517347436,"nt":0,"ln":1,"gl":"s"},"it":[{"t":"box","x":0,"y":477.1,"w":180,"h":182.9,"c":"S"},{"t":"num","c":"S","x":192,"y":-14,"a":"r","W":176,"H":166},{"t":"wave","x":0,"y":217.1,"w":180,"h":251.4,"am":6.5,"len":100,"ph":0.2,"c":"K","op":0.1},{"t":"wave","x":0,"y":249.1,"w":180,"h":219.4,"am":6.5,"len":87,"ph":2.4,"c":"K","op":0.2},{"t":"pic","c":"auto","x":33.5,"y":69.8,"w":158.9,"h":242.2,"tz":28,"s":"sil","sc":"K","ol":1,"tb":[116,184.55395962143206,112]},{"t":"wave","x":0,"y":289.1,"w":180,"h":179.4,"am":6.5,"len":80,"ph":4.4,"c":"K"},{"t":"rank","c":"auto","x":31,"y":440,"a":"m","v":"b","r":90,"W":338,"H":38},{"t":"get","c":"auto","x":62,"y":306.1,"a":"l","z":17},{"t":"name","c":"auto","x":62,"y":344.7,"a":"l","v":"m","W":87,"z":12.1,"ln":"br","h":33.5},{"t":"lv","c":"auto","x":62,"y":369.9,"k":"ty","w":87,"fl":5.2,"fv":7},{"t":"lv","c":"auto","x":62,"y":387.8,"k":"rl","w":106,"fl":5.2,"fv":8.6},{"t":"bar","c":"auto","x":155,"y":306.1,"w":13,"h":76.5,"vt":1},{"t":"ud","c":"auto","x":62,"y":410.2,"nw":1,"uc":"","nk":1,"a":"l","s":"lab","sp":1,"hU":7.2,"hN":23,"w":106,"h":34.8}],"e":"cut","pal":{"B":"k","S":"K","J":"k"},"co":"spot","A":1,"mv":"auto"}};
