# HANDOFF: 군산대 RPG

국립군산대학교(Kunsan National University) 군산캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/kunsan-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 지도(2026-12-03): `tools/site.json` 원점 126.6805E 35.9455N, 범위 126.669~126.693E, 35.934~35.956N, 캠퍼스 경계 OSM way 345733566. 건물 1304(캠퍼스 안 93, 이름 있는 것 약 50), 길 470, 면 217(은파호수공원 포함). 건물 영어 이름은 site.json `overrides`.
- 시작: 정문 길 안쪽(395, -12), 서쪽을 본다(`school.js` start, yaw).
- 게임 놀이는 KAIST RPG(yj-yu/kaist-rpg)를 시립대 판(yj-yu/UOS-rpg 59a6cd9)과 같은 방법으로 통째로 옮겼다: 사람 캐릭터 모델, 점프, 주먹(F, 왼쪽 클릭), 차 타기와 차 뺏기(E), 운전, 경차 세단 SUV 셔틀과 로드스터, 경찰차와 수배 별, 보행자 싸움, 교내 셔틀 운전 알바. 지거국 공용 엔진의 `gta.js`는 뺐다.
- 학교 고유 내용: `school.js`(이름, 색, 칭호, 퀘스트 7개, 셔틀 정류장 `shuttleStops`, 셔틀 글자 `brand`), `content/roles.json`(명소: 정문, 캠퍼스 연못, 대운동장, 은파호수공원), `content/facts.json`(출처 `docs/CONTENT.md`).

## 파일(지거국 공용 엔진과 다른 곳)
| 파일 | 내용 |
| --- | --- |
| `index.html` | 스크립트 순서: three, config, school, i18n, world, school-gta, school-traffic, player, combat, fleet-*, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `school-gta.js` | KAIST 모듈이 기대하는 고리를 campus.json으로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 관련 빈 값, `K.createShuttleRoute`(east 고리 + `SCHOOL.shuttleStops`). 학교 이름이 없어 다른 학교에도 그대로 쓸 수 있다 |
| `school-traffic.js` | `window.CampusTraffic`(차 고리 east/west/north/research/clinic/southwest/forecourt, 건널목, 택시 자리, 세워 둔 차)와 `window.CampusPeople`(보행자 모이는 건물 이름). 고리 점은 같은 길 다각선 위 꼭짓점이어야 한다. 후보는 `python3 tools/traffic_loops.py residential,unclassified,service,tertiary,living_street` |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | KAIST RPG(시립대 판 경유)에서 복사. 바꾼 곳: 시작 자리와 저장 키를 `window.SCHOOL`에서 읽기, 셔틀 이름 글자, 카메라 yaw(yaw + π), vehicles.js 순환로가 tertiary 길(정문 앞 대학로)도 받기 |
| `roles.js` | 지거국 공용판. 역할 퀘스트 상자만 `#quest` 바로 뒤에 붙인다(KAIST HUD) |
| `tests/gta.js` | 차종 넷, 차 뺏기, 운전 |

## 다음 할 일
- 캠퍼스 연못 이름, 건물 공식 영문명, 층수 확인(OSM에 없음. 공개 자료로 확인되면 site.json overrides)
- 해양 특색 놀이(실습선, 서해), 학식 메뉴, 함께 걷기(시립대 net.js) 옮기기
- 원래 KAIST 판이 고쳐지면 같은 파일을 다시 복사하고 위 차이만 다시 넣는다

## 생활 기능

| 파일 | 학교마다? | 내용 |
| --- | --- | --- |
| `campus-audio.js`, `campus-food.js`, `campus-critters.js`, `campus-daily.js`, `campus-photo.js`, `campus-lamps.js` | 같음 | 생활 기능. 파일 없는 Web Audio 소리(🔊), 식당 카드의 학식 버프(K.speedMul, 체력 회복, 하루 세 끼), 고양이와 비둘기(InstancedMesh, E로 쓰다듬기), 오늘의 도전 3개(🎯, K.clock.day마다), 사진(P, 사진첩 Shift+P, 📷), 큰길 가로등(InstancedMesh 2개, 밤에 발광). ui.js가 카드를 열 때 `K.emit("card", {B, res, row})`를 내서 카드에 단추를 단다. 저장 키는 `SCHOOL.id + ".food"` 처럼 학교별. 테스트 `tests/featurestest.js`, 다른 저장소에는 `gen/add_features.py` |
| `campus-talk.js`, `campus-encounters.js` | 같음 | 걷는 사람(K.combat.pedestrians)에게 E로 말 걸기, 가끔 심부름 부탁(K.errand: 목적지 빛기둥, 남은 거리와 시간). 돌발 사건(K.encounters.spawn: 잃어버린 지갑, 버스킹, 소나기)이 몇 분마다, 자동 테스트에서는 꺼짐. 걷는 사람이 붙을 건물은 school-routes.js가 `window.CampusPeople`로 정한다(학교 파일에 있으면 그것). 테스트 `tests/talktest.js` |
| `campus-travel.js` | 같음 | 캠퍼스 여권과 여행. 허브(yj-yu/univ-rpg)의 passport.js(localStorage `univ.passport.v1`, 같은 출처라 모든 게임이 공유)를 불러 쓰고, 못 불러오면 같은 형식의 대체판. 시작 때 stamp(SCHOOL.id), 학교 XP를 Passport.xp로. 🧭 창은 허브 games.json의 캠퍼스를 가나다 순으로 보여 주고 Passport.travel로 이동(멀티 방에 있으면 ?room=&autojoin=1). ?from=으로 오면 환영과 첫 방문 30 XP. 멀티 이름과 여권 이름을 서로 채운다. SCHOOL.id는 games.json id와 같아야 한다. 테스트 `tests/traveltest.js` |
| `campus-chat.js`, `server/chat.js` | 같음 | 쉬운 온라인과 전체 채팅. 시작 2.5초 뒤 이 학교 광장 방(plaza)에 여권 이름으로 자동 접속(localStorage `univ.online`=off면 안 함, 자동 테스트에서도 안 함). 같은 서버 `/ws?chat=1`(Cloudflare ChatHub DO 하나, 로컬은 index.js)로 모든 캠퍼스 한 채널, 최근 80개 기록, 200자, 1.5초에 한 번. 탭: 전체, 우리 학교, 우리 방. T 키, 💬. 테스트 `node tests/chattest.js`, `node --test server/chat.test.js` |

- `campus-clock.js`: 게임 시계(K.clock: hour, day, night, setTime)와 아침 저녁 하늘빛. 키 `SCHOOL.id + ".worldclock.v1"`. HUD에 시각과 빠르기 단추. 오늘의 도전, 가로등이 이 시계를 읽는다.
## 상징물과 로딩 화면
- `mascot.js`: `SCHOOL.mascot`(kind, name, about, 색, cast)을 읽어 상징물을 낮은 폴리곤 도형으로 만들어 캠퍼스에 풀어 놓는다(캐릭터마다 InstancedMesh 하나). 다가가면 인사하고 처음 만날 때 경험치, 모두 만나면 보너스.
- `loading.js`: 학교 색(`SCHOOL.colors`), 이름, 상징물 3D 미리 보기, `content/facts.json` 상식과 꿀팁. API `window.KaistLoading`.
- 학교별 값은 `school.js` 끝의 `school-mascot` 블록. kind 목록은 mascot.js 머리말. 공식 마스코트가 없는 학교는 이름에 "(게임 창작)"을 붙인다.

## 휴대폰 성능과 살아 있는 사람(2026-12-03)
- `campus-perf.js`: 휴대폰이나 `?gfx=low`면 도는 차를 220m 안에서만 그린다(`K.trafficRange`, vehicles.js `displayTraffic`가 읽음). 차와 사람 수는 줄이지 않는다. 멀티플레이(campus-session.js)가 번호로 맞추므로 모든 기기에서 같아야 한다. 걷는 사람은 InstancedMesh라 그리기 호출이 거의 늘지 않는다. 노는 동안 3초마다 rAF로 fps를 재서 목표(휴대폰 30, 그 밖 45)보다 낮으면 해상도, 그림자, 차 범위 순으로 한 단계씩 내리고 넉넉하면 되돌린다. `?perf=off` 끄기, `?perf=full` 휴대폰도 처음 범위 그대로, 자동 테스트에서는 런타임 조절을 쉰다(`?perf=auto`로 강제). `K.perf.calls()`로 그리기 호출 수.
- `campus-mind.js`: 관악 RPG `npc-mind.js`를 학교 공용으로 줄여 옮긴 것. 걷는 사람(번호와 SCHOOL.id로 이름, 말투, 취미, 고민 고정)이 호감 4단계, 기분, 기억, 대화 기록을 갖는다. 날마다 학교 건물 이름으로 소문 3개(+레벨 5 이상이면 플레이어 소문). 카드 단추: 요즘 어때요, 들은 소문, 직접 말하기, ⚙️ AI 대화 설정. campus-talk.js의 `K.emit("talk", {offer, person})`에 붙는다(부탁 카드는 그대로).
- Claude 대화는 선택: 플레이어가 자기 API 키를 넣는다(localStorage `campus.claudeKey`, 같은 github.io라 다른 학교 판과 공유, 관악판 `gwanak.claudeKey`도 읽음). SDK `vendor/anthropic-sdk.js`(관악판과 같은 번들)는 키가 있을 때 처음 말할 때만 받는다. 기본 모델 claude-opus-5-5, effort low, JSON 스키마 출력, Opus는 `fallbacks:"default"`. 키가 없거나 실패하면 미리 쓴 대답. 저장소 어디에도 키를 넣지 않는다.
- 테스트 `tests/mindtest.js`.

## 건물 이름 덧붙이기 (2026-12-03)
- OSM에 이름이 없는 건물은 카카오맵 건물 표기와 대조해 `tools/site.json`의 `overrides_osm`(OSM way id → {n, en, k, d})에 적었다. `tools/apply_names.py`가 campus.json에 바로 적용하고 build_campus.py도 끝에서 부른다(건물 순서는 그대로).
- 대조 방법: 카카오맵 JS 지도(map.kakao.com 페이지의 kakao.maps)에 campus.json 건물 중심을 번호로 찍고 지도 위 건물 이름과 맞춘다. 표기가 없거나 애매한 건물은 비워 둔다. 층수는 공개 지도에 없어 기본값 그대로다.

## 캠퍼스 랜드마크
- `campus-landmarks.js` + `SCHOOL.landmarks`: 정문, 시계탑, 석탑, 조형물 등 대표 랜드마크를 실제 OSM 자리에. 자세한 것은 `docs/LANDMARKS.md`.


## 2026-12-09 RIG-004 — 승차 관절 회전 누적 수정
- 공주대 검증판 `a33a4bd1b0a575424073a71b99a67f9f999a6fdf` (자체 PC/mobile QA 48258662487, Pages 48258662307 success)에서 캐릭터 및 회귀 코드 세 파일만 재사용. 기준 main `5e5e4d303e3fbac668749fbd22ff5e5db0b94568`, 열린 PR 0, 이전 QA 47761695046 및 Pages 47761695077 success. 군산대 기존 campus-tales QA 경로 및 starter-entry, 학교 데이터, 서버는 보존.
- 군산대 실제 남녀 GLB 및 Three mixer 격리 V8 실행: 원본 repeat 0 UpperLegL quaternion drift 0.5366223274177674 실패, 후보 7200 단언 통과; 변경 JS 3개 구문 통과. 기존 avatar/browser test와 donor 이전 blob 일치, Three/loader/남녀 anims GLB 및 player/net blob 일치. 군산대 자체 신규 브라우저/Pages, 공개 URL, 실기기 FPS 및 실서버 멀티는 아직 미검증.
