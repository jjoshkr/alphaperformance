# 브랜드 사이트 v3 구조 (2026-12-01, 다크 리디자인)

배포: `site/` 폴더 전체를 zip으로 Netlify `alpha-performance`에 드롭 (`dist/5_SITE-v3-dark-redesign.zip`).

디자인 시스템 v3: 다크 베이스(#0A0F0C) + 볼트 라임(#E6FF3F) 액센트, 대문자 컨덴스드 대형 타이포, 알약형 플로팅 내비, 풀블리드 히어로(영상 자리 + 움직이는 메시 그라디언트), 벤토 그리드, 4:5 제품 카드(타이포 플레이스홀더, 사진·영상 넣으면 자동 교체), 모바일 가로 스냅 레일, 모바일 하단 고정 CTA. `/programs/`는 아직 이전(라이트) 스타일 — 다음 단계에서 통일.

| 경로 | 역할 | 벤치마크에서 가져온 것 |
|---|---|---|
| `/` | 홈: 움직이는 히어로(단어 플립, 스프린트 레인 애니메이션, 전광판 마퀴), "나는 선수 / 코치" 선택 → 추천 순서 변경, 3개 입구(프로그램·재활 가이드·용품), 메커니즘 설명 + 드릴 미리보기(움직이는 타일), 주간 Lab 안내 | OTA식 프로그램 랜딩의 동적 히어로, BlazePod식 "누구를 위한 것인가" 세분화 |
| `/programs/` | 6주 프로그램 판매(기존) + Return-to-Sprint 가이드 예고(`#rehab`) | 그대로 |
| `/shop/` | 용품: 카테고리 타일 6개 → 고정 필터바(전체/선수/코치/프로그램 사용) → 카드 그리드(배지·태그·가격·코치 노트·파트너 구매) → 키트 2종 → 선택 기준 | **스마트몰식** 직관적 카테고리·그리드, Ultimate Instability식 제품별 시연 영상 자리 |
| `/lab/` | 구독 안내: 요일별 혜택, 단품 vs 구독 비교표, FAQ, 인스타 구독 버튼 | — |
| `/about/` | 코치 소개, 경력 타임라인, 연락 | — |
| `assets/` | `site.css`(공통), `site.js`(내비·스크롤 리빌·세그먼트 기억·Hotjar), `config.js`(**여기서 링크·ID 수정**), `products.json`(**상품 목록**) | |

## 상품 수정
`site/assets/products.json` — 제품 하나 = 한 덩어리. `segment: player|pro`, `category`, `price`, `buy_url`(파트너 링크, REPLACE 남아 있으면 'Coming soon'), `video`(mp4/릴스/유튜브), `image`, `coach_note`(카드 안 '코치 노트'), `program: true`면 배지.
키트는 `kits`에 제품 id 묶음.

## 세그먼트 로직
홈·용품 페이지의 "선수 / 코치·프로" 선택은 브라우저에 기억되고 `?for=pro` 링크로도 전달된다. 선수: 양말·매트·밸런스볼·헤어밴드·무릎밴드 / 코치·프로: 아쿠아백·메디신볼·바이퍼·TRX.

## 아직 비어 있는 것 (채우면 바로 반영)
- `img/coach.jpg` 원우 님 사진, 제품 사진 `img/*.jpg`, 시연 영상 `videos/*.mp4`
- `config.js`: HOTJAR_ID, CONTACT_EMAIL, PARTNER_NAME
- `products.json`: 파트너 링크·가격
- 자체 도메인 연결 (Netlify → Domain management)

## 벤치마크 미열람
이 세션 네트워크에서 7개 사이트가 차단되고 허용 목록 변경이 거부되어 실제 페이지는 보지 못했다. 사용자가 환경 설정에서 도메인을 허용하거나 캡처를 주면 레이아웃·폰트·애니메이션을 그에 맞춰 다듬는다.

## v3.1 — 벤치마크 7곳 실측 후 반영 (2026-12-01)

네트워크를 전체 허용으로 바꾼 뒤 Playwright로 7개 사이트를 데스크톱·모바일 전부 캡처해 구조를 뽑았다. (스크린샷은 세션 스크래치패드, 커밋 안 함)

| 사이트 | 프레임워크 | 글꼴 | 톤 | 구조에서 가져온 것 |
|---|---|---|---|---|
| Overtime Athletes (overtimeathletes.co) | ClickFunnels(세일 페이지) + WordPress(개별 세일즈 레터) | Anton·Oswald(제목) / Lato | 검정+노랑, 제품 목업 이미지 | 프로그램 가격 그리드(4열, 가격·"Buy now"), 긴 세일즈 레터 구조(신화 깨기 → 구성품 → 보너스 → 가격 → 보증 → 코치) |
| CC Athletics (ccathletics.dk) | 커스텀 쇼핑몰 | Open Sans·Montserrat | 흰 배경, 하드웨어(포스플레이트) | 참고만. 우리 톤과 반대 |
| Sérgio Martinho (sergiomartinho.com.br) | 세일즈 랜딩(pt-BR 브라우저에서만 열림) | Sora·Manrope | 주황+검정, 영상 히어로 | "누구를 위한가" 2분할, 3단계(1-2개월/3-4/5-6) 페이즈 카드, 세로 큰 글자 타일(CRONOGRAMA/RESISTÊNCIA…), "안에 뭐가 들었나" 아이콘 리스트, 가격 앵커, 왓츠앱 후기, FAQ |
| bovrbon.com | WordPress/Elementor | Poppins | 노랑 pill 버튼 | 마케팅 에이전시 사이트라 구조상 참고 가치 낮음 |
| BlazePod | Shopify | Inter계열 | 다크 네이비+시안·라임 | 히어로 아래 신뢰 띠(판매수·보증·반품), 로고 스트립, 종목 타일(Soccer/Physio… 재생 아이콘), 큰 퍼센트 숫자, 번들 카드(가격+FIND YOURS), 대상별 네비(Athletes/Trainers/Therapists) |
| Smartmall (smartmall.co.kr) | Cafe24 | Comfortaa | 흰 배경, 그린 포인트 | 브랜드 원형 아이콘 행, BEST ITEMS 탭, 4열 상품 그리드(이미지·이름·가격·태그), VIDEO CLIP 섹션, 쿠폰 배너 |
| Ultimate Instability | Shopify | Open Sans | 흰 배경, 파란 블롭 | Sports/Therapy/Vitality 세그먼트 버튼, 제품 3종 카드, 뉴스레터 e-book 미끼 |

### 우리 사이트에 넣은 것
- **홈**: 종목/목표 타일 6개(BlazePod 식, 재생 아이콘+회전 광택 애니메이션) → 각 프로그램/샵/랩으로 분기. OTA 식 "Pick your program" 가격 그리드(4열, 종이 목업 CSS).
- **/programs/ (전면 재작성, v3 다크)**: 히어로+스프린트 레인 애니메이션 → 신뢰 띠 → 세로 큰 글자 4타일(ACCELERATION/TOP SPEED/DIRECTION/RESILIENCE, 호버 시 라임) → 3페이즈 카드(주차·진행 바 애니메이션) + 6주 미니 카드 → "What you get" 아이콘 6개 → 적합/부적합 → 오퍼 박스($20, 환불불가 고지) → 가이드 가격 그리드(햄스트링/사타구니/발목 $15 Coming soon, "REHAB" DM) → 코치 증명 타일 → 기어 → FAQ → CTA. 모바일 스티키 CTA 유지.
- **/shop/**: 카테고리 원형 아이콘 행(스마트몰 브랜드 원형), BEST ITEMS 탭(프로그램 사용/선수/코치, 상위 4개), 전체 그리드 데스크톱 4열·폰 2열(스마트몰·쿠팡식 밀도), VIDEO CLIP 4칸(릴스 링크·썸네일 자리).
- 모든 애니메이션은 `prefers-reduced-motion`에서 꺼짐.

### 아직 비어 있는 자리 (원우 님/혜성 님이 채우면 바로 살아남)
- `site/videos/` 히어로 루프, 타일 클립(`<video data-lazy data-src=…>` 주석 위치), `site/img/coach.jpg`, 상품 사진(`products.json`의 `image`), 릴스 썸네일+URL(홈 From the reels, 샵 Video clip), 파트너 구매 링크(`buy_url`의 REPLACE), 가격(`price`).

## v3.2 — 단계 시스템 네이밍 (2026-12-24)
GDWEB 벤치마크(연세오케이정형외과 "6단계 OK CHANGE 시스템", 티케이병원 "수술→재활→일상 복귀")에서 가져온 원칙: 과정에 이름을 붙여 고정 섹션으로 보여준다.

| 이름 | 뜻 | 사이트 위치 |
|---|---|---|
| **The 0·21·42 Method** | 스피드 프로그램 전체 시스템. 같은 테스트 3종(First 3 Steps Test 10 m · 30 m · 외발 홉)을 day 0·21·42에 반복 | `/programs/#plan` 섹션 제목 + `.gates` 타임라인(Gate 0 Baseline · Gate 21 Mid-check · Gate 42 Retest), 히어로 facts, trust 스트립, What you get, 마지막 CTA |
| **Push → Cut → Fly** | 6주를 3페이즈로. Push(1–2주 가속·접지) · Cut(3–4주 감속·방향전환) · Fly(5–6주 최고속도) | 페이즈 카드 h3 + `.sub` 부제, 주차 카드 라벨(`Push · Week 1`), 홈 STEP 01·프로그램 카드·드릴 타일 |
| **Return-to-Sprint Ladder** | 재활 가이드 공통 프레임. Load → Build → Sprint, 단계 사이 pass/fail gate | `/programs/#rehab` 리드 문장 + 3개 카드, 홈 재활 타일·STEP 02·드릴 타일(“Ladder rung 2 · Build”), about 원칙 02 |

규칙: 새 콘텐츠·PDF·릴스 캡션에서도 같은 이름을 쓴다. "Phase 1/2/3"만 단독으로 쓰지 말고 Push/Cut/Fly 또는 Load/Build/Sprint를 붙인다. CSS는 `site.css` 맨 아래 "v3.2" 블록(`.gates`, `.gate`, `.ladder`, `.phase .sub`).

## 언어 (v4.0, 2026-12-24)
- EN + KO. 이후 DE·ES·JA·ZH는 같은 방식으로 사전 파일만 추가.
- 구조: 페이지 HTML은 영어 원문 하나. `assets/i18n.js`가 `?lang=` → 저장된 선택(localStorage `ap:lang`) → 브라우저 언어 순으로 언어를 고르고, `assets/i18n/<lang>.js` 사전을 불러 텍스트·`alt`·`title`·meta·`<title>`을 바꾼다. `products.json`·`stories.json`의 문자열도 같은 사전으로 바뀐다(`apI18n.data()`).
- 사전 편집: `site/assets/i18n/ko.strings.json`(영어 원문 → 한국어). 고친 뒤 `python3 tools/i18n/build.py`로 `.js` 생성, `--check ko`로 누락 확인.
- 전환 버튼: 내비와 푸터의 `[data-lang-switch]`(EN / KO). 선택은 저장되고 새로고침.
- 규칙: 브랜드 용어는 번역하지 않는다 — Alpha Performance, Lab, The 0·21·42 Method, Gate 0/21/42, Push → Cut → Fly, Return-to-Sprint Ladder(Load → Build → Sprint), Case Files, First 3 Steps Test. 가격은 $ 그대로.
- 한계: 검색엔진은 영어 원문만 본다. 한국어 SEO가 필요해지면 빌드 스크립트로 `/ko/` 정적 복사본을 만든다(사전은 그대로 재사용).


## 가이드(PDF) 페이지 (site v4.5)
- `/guides/` 라이브러리: 히어로 → 신뢰 스트립 → 가이드 카드 4장(`assets/guides.json`) → 무료 Gate 0 시트 콜아웃 → Program/Guide/Lab 비교표 → FAQ → CTA.
- `/guides/item/?id=` 상세 템플릿: 커버 · 제목 · 팩트 · 구매박스(available이면 Payhip, soon이면 "출시 예정 · 알림 받기" → DM 템플릿) · 대상 · 탭(안에 든 것 / 무료 샘플 / 테스트 / FAQ) · Case Files(stories.json, type=가이드 id) · 쓰는 용품(products.json) · CTA.
- `/guides/gate0/` 무료 Gate 0 테스트 시트: 3개 테스트 방법, 기록표(localStorage `ap:gate0`, 입력 즉시 저장, Gate 0 대비 증감 색상, `.bars` 비교), 인쇄(@media print), "코치에게 수치 DM" 템플릿.
- `/start/` 구매 후 페이지(noindex): PDF 저장 → 월요일 Gate 0 체크리스트(`data-check="start"`) → 6주 구조 → 도움(DM/Lab/용품). **Payhip 상품 설정에서 결제 후 리디렉션 URL을 `https://<도메인>/start/`로 지정**해야 작동.
- 데이터 규칙: `guides.json`의 가격은 `$20`(프로그램)·`$15`(가이드)만. 번들 가격은 세 번째 가이드가 나올 때까지 적지 않음. inside/sample/tests 문구는 원우 확인 전까지 구성 예시(`docs/content/2026-12-24_wonwoo-check-request.md`).
- 네비 `Guides` → `/guides/` (이전 `programs/#guides`). 홈·프로그램 페이지의 가이드 카드 버튼은 `guides/item/?id=…`로 연결.


## 언어 추가 절차 (v4.7 독일어 → v5.0 중국어까지 같은 방식)
- 사전 `site/assets/i18n/de.strings.json` → `python3 tools/i18n/build.py` → `de.js`. 스위치는 EN · KO · DE 3버튼(`i18n.js`의 `LANGS`).
- 번역 원칙(`tools/i18n/GLOSSARY-de.md`): 코치가 선수 한 명에게 말하는 톤, **du**(비격식). 브랜드 용어·Gate·Load/Build/Sprint·Case Files·My Kit·$ 가격은 그대로. 햄스트링은 "Hamstring", 서혜부 "Leiste", 발목 "Sprunggelenk".
- 새 언어 추가 절차: ① `ko.strings.json`을 복사해 `<lang>.strings.json`을 만들고 값만 번역 ② `i18n.js` `LANGS`에 `['<lang>','이름']` 추가 ③ `build.py` 실행 후 `--check <lang>`이 15(의도적 누락)인지 확인 ④ 필요하면 `site.css`에 `html[lang="<lang>"]` 글꼴·제목 크기 보정 ⑤ `node decheck.js <shots> <lang>`로 10페이지 렌더(JS 오류 0, 가로 스크롤 없음, 영어 잔여 없음).

- 현재 언어: EN(원문) · KO · DE · ES · JA · ZH. 사전 크기 ~984개. 브리프: `tools/i18n/GLOSSARY-{de,es,ja,zh}.md`.
- 헤더 언어 버튼이 6개라 축소 헤더 전환점은 1080px(`site.css` `.top nav{display:none}` 미디어 쿼리와 `.icon-btn` 노출이 같은 값).
