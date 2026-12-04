/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 국립군산대학교 군산캠퍼스(OSM). start 는 정문 길 안쪽, 서쪽(캠퍼스 안)을 본다. shuttleStops 는 school-gta.js 셔틀 정류장, brand 는 셔틀 옆면 글자. */
window.SCHOOL = {
 "id": "kunsan",
 "short": [
  "군산대",
  "Kunsan"
 ],
 "full": [
  "국립군산대학교",
  "Kunsan National University"
 ],
 "campus": [
  "군산캠퍼스",
  "Gunsan campus"
 ],
 "start": [
  395,
  -12
 ],
 "yaw": -1.571,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "캠퍼스 산책러",
   "Campus Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "연못 벤치 단골",
   "Pond Bench Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "연구실 야행성",
   "Lab Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "캠퍼스 안내자",
   "Campus Guide"
  ],
  [
   30,
   "군산대 전설",
   "Kunsan Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "도서관 두 곳(중앙도서관, 황룡도서관)",
    "Both libraries (Central and Hwangryong)"
   ],
   "rx": "중앙도서관|황룡도서관",
   "goal": 2,
   "xp": 80
  },
  {
   "id": "union",
   "t": [
    "제1, 제2학생회관 들르기",
    "Drop by Student Centers 1 and 2"
   ],
   "rx": "학생회관",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "sea",
   "t": [
    "해양과학대학 쪽 세 곳(양어장, 기관실습실 포함)",
    "Three stops on the ocean science side (fish farm and engine lab count)"
   ],
   "rx": "해양과학대학|양어장|기관실습실|식품가공실습관",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "eng",
   "t": [
    "공과대학 건물 네 곳",
    "Four engineering buildings"
   ],
   "rx": "공과대학",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "sci",
   "t": [
    "자연과학대학 건물 세 곳",
    "Three natural sciences buildings"
   ],
   "rx": "자연과학대학",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "art",
   "t": [
    "예술대학, 음악관, 황룡문화관 둘러보기",
    "Tour the arts college, music hall and Hwangryong Cultural Center"
   ],
   "rx": "예술대학|음악관|황룡문화관",
   "goal": 3,
   "xp": 90
  },
  {
   "id": "dorm",
   "t": [
    "생활관 세 곳 둘러보기",
    "Tour three dorm buildings"
   ],
   "kind": "dorm",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "labs",
   "t": [
    "연구동 4곳 들여다보기",
    "Peek into 4 research buildings"
   ],
   "kind": "lab",
   "goal": 4,
   "xp": 120
  },
  {
   "id": "clubs",
   "t": [
    "동아리방과 체육 시설 4곳",
    "4 club rooms and sports spots"
   ],
   "kind": "club",
   "goal": 4,
   "xp": 100
  },
  {
   "id": "libs",
   "t": [
    "도서관 2곳 모두 들르기",
    "Stop by all 2 libraries"
   ],
   "kind": "library",
   "goal": 2,
   "xp": 80
  }
 ],
 "testBuilding": "대학본부",
 "shuttleStops": [
  [
   "gate",
   "정문",
   "Main Gate",
   null,
   [
    415,
    -10
   ],
   3.5
  ],
  [
   "lib",
   "중앙도서관",
   "Central Library",
   "중앙도서관",
   null,
   3.5
  ],
  [
   "eng",
   "공과대학4호관",
   "Engineering Bldg 4",
   "공과대학4호관",
   null,
   3.5
  ],
  [
   "academy",
   "아카데미홀",
   "Academy Hall",
   "아카데미홀",
   null,
   3.5
  ],
  [
   "sports",
   "스포츠과학관",
   "Sports Science Hall",
   "스포츠과학관",
   null,
   3.5
  ],
  [
   "hwang",
   "황룡도서관",
   "Hwangryong Library",
   "황룡도서관",
   null,
   3.5
  ]
 ],
 "brand": "KUNSAN"
};
document.documentElement.style.setProperty("--c1", "#00387c");
document.documentElement.style.setProperty("--c2", "#0094d8");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#004a99",
  "accent": "#ffcc33"
 },
 "mascot": {
  "kind": "dragon",
  "count": 8,
  "name": [
   "황룡 친구들",
   "Yellow Dragon team"
  ],
  "about": [
   "군산대 강린, 하루, 루노, 유루는 학교 상징 황룡에서 나온 네 마리 용이에요.",
   "Kangrin, Haru, Luno and Yuru are four dragons drawn from Kunsan's Yellow Dragon symbol."
  ],
  "source": "https://www.kunsan.ac.kr/index.kunsan?menuCd=DOM_000000102009004000",
  "cast": [
   {
    "kind": "dragon",
    "body": "#e0a92a",
    "accent": "#c0392b",
    "name": [
     "강린",
     "Kangrin"
    ]
   },
   {
    "kind": "dragon",
    "body": "#4f9a5e",
    "accent": "#ffd54a",
    "name": [
     "하루",
     "Haru"
    ]
   },
   {
    "kind": "dragon",
    "body": "#7a5aa8",
    "accent": "#ffd54a",
    "name": [
     "루노",
     "Luno"
    ]
   },
   {
    "kind": "dragon",
    "body": "#ef8fb0",
    "accent": "#ffffff",
    "name": [
     "유루",
     "Yuru"
    ]
   }
  ],
  "emoji": "🐉"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "parts", "at": [395, -12], "name": ["군산대학교 정문", "KSNU Main Gate"], "plate": ["국립군산대학교", "KUNSAN NATIONAL UNIVERSITY"], "about": ["청록빛 유리를 씌운 돛 모양 탑 두 개가 길 양쪽에 비스듬히 솟고, 흰 강철 트러스 보가 그 위로 길을 건너요.", "Two sail-shaped towers clad in teal glass rise at a slant on either side of the road, joined overhead by a white steel truss."], "w": 26, "parts": [{"t": "box", "s": [31, 0.35, 0.35], "p": [0, 8.7, 0], "c": "#f4f4f2"}, {"t": "box", "s": [31, 0.35, 0.35], "p": [0, 7.0, 0], "c": "#f4f4f2"}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-14.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-12.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-10.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-8.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-6.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-4.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-2.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [-0.25, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [1.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [3.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [5.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [7.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [9.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [11.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, 45]}, {"t": "box", "s": [0.22, 2.2, 0.22], "p": [13.75, 7.85, 0], "c": "#f0f0ee", "r": [0, 0, -45]}, {"t": "box", "s": [6, 1.5, 3.6], "p": [15.75, 0.75, 0], "c": "#f1f1ef", "m": 1}, {"t": "shape", "pts": [[13, 1.5], [18.5, 1.5], [18.5, 12], [13, 6.5]], "d": 3, "p": [0, 0, 0], "c": "#3fa6a7"}, {"t": "shape", "pts": [[-13, 6.5], [-18.5, 12], [-18.5, 1.5], [-13, 1.5]], "d": 3, "p": [0, 0, 0], "c": "#3fa6a7"}, {"t": "plate", "s": [12, 0.7], "p": [0, 7.85, 0.2], "bg": "#2f6f9a", "fg": "#ffffff"}]},
 {"id": "march1", "kind": "obelisk", "at": [726.1, -987.2], "name": ["3·1운동 기념탑", "March 1st Movement Monument"], "about": ["군산의 3·1 만세운동을 기리는 기념탑이에요.", "A monument to the March 1st independence protests in Gunsan."], "h": 12},
 {"id": "mascot", "kind": "animal", "at": [360, 30]}
];

/* 교내 셔틀 이름(공용 school-routes.js, vehicles.js). 정류장은 위 shuttleStops. 실제 교내 순환버스 노선은 공개 자료에서 확인되지 않아 게임용으로 고른 자리 */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["짬뽕", "Spicy seafood noodles", "🌶️", 1.17, 120], ["박대구이", "Grilled sole", "🐟", 1.13, 160]];
// school-facades: 건물 외벽 종류(campus-facades.js가 읽는다). 근거: 공개 자료(학교 누리집, 위키미디어 공용, 지역 신문)에서 건물별 외벽 근거를 찾지 못해 80~90년대 지방 국립대 일반형(콘크리트 띠창과 벽돌 반반)으로 두고, 본부와 도서관, 새 산학 건물만 이름으로 정함 로드뷰(2026-12-04): 공과대학 2호관은 밝은 황토빛 벽돌 5층에 흰 창틀, 계단실만 짙은 벽돌.
window.SCHOOL.facades = { mix: {brick:.6, ribbon:.25, stone:.08, glass:.07}, names: [["대학본부","stone"], ["중앙도서관|황룡도서관","stone"], ["산학협력관|창업보육센터","glass"], ["학생회관","ribbon"], ["부속공장|기관실습실|양어장|식품가공실습관","ribbon"], ["체육관|스포츠과학관","ribbon"], ["시설보수팀|흡연장","ribbon"]], tint: {brick:"#ffffff"}, brick: "#c98c62" };
