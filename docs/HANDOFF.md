# 작업 인계 메모

최신 항목을 맨 위에 추가합니다.

## 2026-12-28 (Claude Code) — 3D 히어로 시안 2개
- 혜성 님 질문(Supahero·Webzibition·GDWEB·Refero 3D 레퍼런스로 무료 제작 가능?) → 가능. 레퍼런스 사이트는 차단이라 캡처·녹화 필요. 레퍼런스 전에 시안 방향 2개를 Three.js로 제작: **A Track & Gates**(트랙 달려 Gate 0·21·42 통과), **B The Ball Opens**(공이 조각으로 열리며 숫자). 비교표 `docs/playbooks/site-3d-directions.md`, 소스 `tools/site/3d/`, 미리보기 https://claude.ai/artifact/Q347SZLoVNAiTjUgCXDy97
- 모델 파일·유료 도구 0. 저사양·데이터 절약은 정지 배경. 다음: 혜성 님이 A/B 선택(또는 레퍼런스 캡처 전달) → 홈 히어로에 이식 + 모바일 성능 측정.

## 2026-12-28 (Claude Code) — 사업자등록 착수: 주소 확정, 홈택스 입력값, 승낙서 양식
- 혜성 님 결정(같은 날 수정): 사업장 주소 = **부산 비상주 사무실**. 처음엔 부모님 집이었으나 집·상가 모두 부모님이 임차인이라 전대 동의가 필요해 비상주로 변경. 승낙서 양식은 보관만.
- 작성: `docs/playbooks/hometax-application.md`(홈택스 화면 순서 입력값: 상호 알파퍼포먼스, 업종 4개, 개업일=신청일, 타인 소유 무상, 간이과세, 첨부서류, 제출 후 순서), `docs/playbooks/forms/무상사용승낙서.docx`(빈칸 양식), `docs/playbooks/business-setup.md`에 주소 선택지·전입신고·업종코드 표 추가.
- 혜성 님 할 일: ① 정부24 전입신고 ② 부산 비상주 사무실 2~3곳 견적·7가지 확인 후 계약(`hometax-application.md` 0절) ③ 계약서 PDF로 홈택스 신청 → 등록증은 `docs/legal/`(git 제외)에만 보관.
- 사이트 준비: `config.js`에 `BIZ`(상호·대표·사업자등록번호·통신판매업신고·주소·전화) 추가. **REG_NO를 채우는 순간** 모든 페이지 footer에 한·영 사업자 정보 줄이 뜬다(비어 있으면 아무것도 안 보임). 아티팩트에는 아직 반영 안 함(표시 변화 없음).
- 대기 지점: **등록증이 나오면 이어서**(혜성 님). 그때 순서: ① config.js BIZ 채우기 ② 현금영수증 가맹 ③ 사업용 계좌·카드 홈택스 등록 ④ 스마트스토어 사업자 가입 → 구매안전서비스 이용확인증 ⑤ 정부24 통신판매업 신고 → ECOM_NO 채우기 ⑥ Payhip 명의 이전 ⑦ 세무사 상담(첫 정산월). 원우 님 자료·도메인 대기는 그대로.

## 2026-12-25 (Claude Code) — 중국어(간체) 추가, 6개 언어 완성 (사이트 v5.0)
- 혜성 님 지시 "중국어 추가 시작". 사전 `site/assets/i18n/zh.strings.json`(984개), 스위치 EN · KO · DE · ES · JA · ZH. 원칙 `tools/i18n/GLOSSARY-zh.md`(你 톤, 간체, 브랜드 용어·Gate·Load/Build/Sprint·$ 가격 그대로, 腘绳肌/腹股沟/脚踝, 用途=job, 할인은 "减 30%"로 통일).
- 레이아웃: 언어 버튼이 6개가 되면서 1000px 안팎 데스크톱에서 헤더가 넘쳐, 축소 헤더(메뉴 버튼) 전환점을 980 → **1080px**로 올림(DM 아이콘 노출도 같이). 주차 라벨은 JA·ZH 모두 "Push · 第 1" 형식.
- 검증: 10페이지 × ZH 렌더 JS 오류 0(about coach.jpg 404 제외), 가로 스크롤 없음, 영어 잔여 없음, 다른 5개 언어 회귀 없음(각 9페이지 오류 0 + about 404), Gear 플로우 테스트 통과. 아티팩트 업데이트, 번들 `dist/16_SITE-v5.0-six-languages.zip`.
- 중국어 검수 포인트: "Resilience" → "抗伤能力", "Knee compression band" → "膝盖加压带", "Flying 20s" → "行进间 20 m 冲刺", "DM \"REHAB\"" → "私信 \"REHAB\"".
- **언어 작업 상태**: 2026-12-24 결정(EN+KO → DE·ES·JA·ZH) 전부 반영. 모든 언어는 영어 원문 → 사전 치환이므로, 영어 문구를 바꾸면 6개 사전 키도 같이 바꿔야 함(`python3 tools/i18n/build.py --check <lang>`이 15 이상이면 누락). 검색엔진은 여전히 영어만 봄 → 다음 단계 후보: 언어별 정적 프리렌더(`/ko/`, `/de/` …).
- 다음 할 일: ① 원우 님 자료 수신(PDF 일치, 사진, Case File, 가격·링크) ② 도메인 구매 → Netlify → Payhip 리디렉션 `/start/` ③ 언어별 프리렌더(SEO) ④ 라이브 카운터 백엔드(키 필요).

## 2026-12-25 (Claude Code) — 일본어 추가 (사이트 v4.9)
- 혜성 님 지시 "일본어 추가 시작". 사전 `site/assets/i18n/ja.strings.json`(984개), 스위치 EN · KO · DE · ES · JA. 원칙 `tools/i18n/GLOSSARY-ja.md`(です/ます体, 브랜드 용어·Gate·Load/Build/Sprint·$ 가격 그대로, ハムストリング/鼠径部/足首, 용도=job, 숫자 단어는 반각 숫자).
- CSS: `html[lang="ja"]` 일본어 글꼴(Hiragino/Noto Sans JP) + 제목 줄 간격·크기 보정, 360px 폰에서 헤더 메뉴 버튼이 두 줄로 꺾이던 것 수정(모든 언어 적용).
- 검증: 10페이지 × JA 렌더 JS 오류 0(about coach.jpg 404 제외), 가로 스크롤 없음, 영어 잔여 없음, 5버튼 스위치 360px OK, Gear 플로우 테스트 통과. 아티팩트 업데이트, 번들 `dist/15_SITE-v4.9-ja.zip`.
- 일본어 검수 포인트: 주차 라벨 "Push · Week 1"은 영어 유지(일본어로 자연스러운 배치가 안 됨), "Resilience" → "ケガ予防", "I coach / go pro" → "コーチ / プロを目指す", 히어로 "勝つのは 最初の3歩". 선수 이름은 가타카나(ドゥエ·ケイン·ラヤ).
- 다음 할 일: 중국어(간체, `zh`)가 마지막. 그다음 `/ko/` 등 언어별 프리렌더(SEO) 검토. 원우 님 자료·도메인·Payhip 리디렉션 대기는 그대로.

## 2026-12-25 (Claude Code) — 스페인어 추가 (사이트 v4.8)
- 혜성 님 지시 "스페인어 추가 시작". 사전 `site/assets/i18n/es.strings.json`(974개), 스위치 EN · KO · DE · ES. 원칙 `tools/i18n/GLOSSARY-es.md`(tú 톤, 스페인·중남미 중립 표현, 브랜드 용어·Gate·Load/Build/Sprint·$ 가격 그대로, isquiotibiales/ingle/tobillo, colchoneta, ficha de sesión, Gear의 job은 "Tarea").
- 검증: 10페이지 × ES 렌더 JS 오류 0(about coach.jpg 404 제외), 가로 스크롤 없음, 영어 잔여 없음(브랜드 용어 오탐 3건), 4버튼 스위치가 360px에서도 한 줄. Gear 플로우 테스트 통과. 아티팩트 업데이트, 번들 `dist/14_SITE-v4.8-es.zip`.
- 스페인어 검수 포인트(스페인어권 지인 있으면): "I coach / go pro" → "Coach / quiero ser pro", "Resilience" → "Resistencia a lesiones", 히어로 플립 "3 pasos|cambio|caída|vuelta", "a medio gas"(스페인식 구어).
- 다음 할 일: 일본어 → 중국어(같은 절차). 원우 님 자료·도메인·Payhip 리디렉션 대기는 그대로.

## 2026-12-25 (Claude Code) — 독일어 추가 (사이트 v4.7)
- 혜성 님 지시 "독일어 추가 시작". 사전 `site/assets/i18n/de.strings.json`(974개) 작성 → `de.js` 빌드, 스위치 EN · KO · DE. 번역 원칙은 `tools/i18n/GLOSSARY-de.md`(du 톤, 브랜드 용어·Gate·Load/Build/Sprint·$ 가격 그대로, Hamstring/Leiste/Sprunggelenk, Balance-Pad, Trainingskarte, 30 % 띄어쓰기).
- 같이 고친 버그 2개: ① 인라인 링크 앞뒤 공백이 번역 후 사라지던 문제(`i18n.js` textNode, KO에도 있었음) ② 사라진 토스트가 투명한 채로 탭을 가로채던 문제(`site.js` toast pointer-events).
- Gear 상세의 코치 노트는 KO는 `coach_note`, 그 외 언어는 `coach_note_en`을 사전으로 번역(독일어 9개 추가).
- 검증: 10페이지 × EN/KO/DE 렌더, JS 오류 0(about의 coach.jpg 404 제외), 가로 스크롤 없음, 영어 잔여 없음(브랜드 용어 오탐만), Gear 플로우·가이드 상호작용 테스트 통과. 아티팩트 업데이트, 번들 `dist/13_SITE-v4.7-de.zip`.
- 독일어 검수 필요(원우 님 독일 거주): 특히 `I coach / go pro` → "Coach / ambitioniert", 히어로 플립 단어 "3 Schritte|Cuts|Landungen|Comebacks", "Patellaband", "Vom NLZ bis zum Amateurbereich". 사전에서 값만 고치고 `python3 tools/i18n/build.py`.
- 다음 할 일: 스페인어(`es.strings.json`, 같은 절차 `docs/playbooks/site-structure.md` "독일어 추가" 절) → 일본어 → 중국어. 그 전에 원우 님 자료(PDF 일치·사진·Case File)와 도메인·Payhip 리디렉션은 그대로 대기.

## 2026-12-24 (Claude Code) — 사이트 v4 (EN/KO + 디자인 시스템 + Gear 상세·플로우 + Guides + 마감)
- 혜성 님 결정: 언어는 **EN + 한국어** 먼저, 이후 DE·ES·JA·ZH 확장. 제안한 순서(`docs/playbooks/site-v4-plan.md`) ①~⑥ 전부 구현, 커밋 v4.0~v4.6, 브랜치 `claude/practical-cray-ezhcif`.
- **v4.0 언어 레이어**: `assets/i18n.js`(헤더에서 `?lang=` > localStorage > 브라우저 언어 판정, `assets/i18n/ko.js` 사전으로 텍스트·속성·메타·JSON 데이터 치환) + EN/KO 스위치(헤더·메뉴·푸터). 사전 원본 `assets/i18n/ko.strings.json`(965개) → `python3 tools/i18n/build.py`로 `ko.js` 생성, `--check ko`로 누락 확인(현재 누락 15 = 저작권 표기·'Title'·viewport 등 의도적). 브랜드 용어(Alpha Performance, Lab, 0·21·42 Method, Push → Cut → Fly, Load → Build → Sprint, Case Files, First 3 Steps Test)와 $ 가격은 번역하지 않음. 한계: 검색엔진은 영어만 봄(나중에 `/ko/` 프리렌더).
- **v4.1 디자인 시스템**: 탭·모달(영상 포함)·드로어·표·체크리스트(로컬 저장)·막대·토스트·스켈레톤·필드·노트 공용 컴포넌트(`site.css` v4 블록, `window.apUI`), 내부 UI 키트 `/ui/`(noindex). 문서 `docs/playbooks/design-system.md`.
- **v4.2 헤더/푸터**: `tools/site/chrome.py`로 전 페이지 생성(메뉴 Program / Gear / Guides / Lab / Coach, 언어 스위치, DM·My Kit 아이콘, 모바일 Menu 드로어, 축소 헤더, 푸터 4열). 헤더/푸터 바꿀 땐 이 스크립트 수정 후 실행.
- **v4.3 Gear 상세 v2**: `/shop/item/?id=` 9개 섹션(경로·Job 태그·갤러리/클립·구매박스+My Kit·코치 노트·탭 How I use it/Choose/Reviews/Details·구매 전 체크리스트·Used in·Pairs with·FAQ). `products.json`에 `coach_note_en`, `before[]`, `faq_gear` 추가.
- **v4.4 Gear 플로우**: 숍 "Find my pick" 3문항(`#find`), **My Kit**(장바구니 대신, localStorage `ap:kit`, 모든 페이지 드로어, 합계는 가격이 전부 있을 때만), "Ask the coach" DM 템플릿 모달.
- **v4.5 Guides(PDF)**: `/guides/` 라이브러리, `/guides/item/?id=` 상세(available이면 Payhip 구매, soon이면 DM 알림 신청; 탭 안에 든 것/무료 샘플/테스트/FAQ), 무료 `/guides/gate0/` Gate 0 테스트 시트(기록은 폰에만 저장, 인쇄, 코치에게 DM), 구매 후 `/start/`(noindex, 첫 주 체크리스트). 데이터 `assets/guides.json`(가격 $20·$15만, 번들 가격은 세 번째 가이드 뒤에). **Payhip 상품 설정에서 결제 후 리디렉션을 `/start/`로 지정해야 함.**
- **v4.6 마감**: Case File 카드에 게이트 비교 막대(`stories.json`의 `gates` 숫자만 있으면 자동), 홈 "New this month" 스트립(`assets/latest.json`, 실제 날짜만), JSON 로딩 스켈레톤.
- 검증: 10페이지 EN/KO, 데스크톱 1366·폰 390, JS 오류 0, 가로 스크롤 없음, 상호작용(탭·모달·드로어·체크리스트·My Kit·파인더·기록표) Playwright로 확인. 미리보기 아티팩트 업데이트(https://claude.ai/artifact/SDJkiPWX6msRvD5FYbTKop), 번들 `dist/12_SITE-v4.6-en-ko-guides.zip`(이전 v3.x 번들은 v3 다크 리디자인만 남기고 정리).
- 새 문자열을 추가하면: 영어로 쓰고 → `ko.strings.json`에 한국어 추가 → `python3 tools/i18n/build.py` → `--check ko`가 15(의도적 누락)인지 확인. 새 언어 추가: `ko.strings.json`을 복사해 `de.strings.json`처럼 만들고 `i18n.js`의 `langs`에 코드 추가, build.py 실행.
- 원우 님 확인 필요(그대로): PDF 사양·네이밍 일치, U-20 동의, 첫 Case File(가능하면 gates 수치), 실제 용품 사진·릴스 링크·가격, 정확한 팔로워 수, 코치 사진(`site/img/coach.jpg`), **가이드 상세의 "안에 든 것"·샘플 챕터·테스트 표 문구는 구성 예시이므로 실제 PDF와 맞추기**.
- 다음 할 일: ① 원우 님 자료 수신 → guides.json·products.json·stories.json 채우기 ② 도메인 구매 → Netlify 연결 → Payhip 리디렉션 `/start/` ③ 3번째 언어(독일어) 사전 작성 ④ `/ko/` 프리렌더(SEO) 검토 ⑤ 라이브 카운터 백엔드(키 필요).

## 2026-12-24 (Claude Code) — 검증 가능한 숫자 (사이트 v3.5)
- 혜성 님 선택 4번째(마지막): 사이트 숫자 전수 점검 → `docs/playbooks/numbers.md` 대장. 팔로워 "21K+" 3곳을 `config.js` FOLLOWERS/FOLLOWERS_CHECKED 한 곳으로, 숍 "9 pieces · 4 jobs"는 JSON에서 자동 계산, 키트 합계는 가격이 전부 있을 때만 표시. 제거: "Under $60 total", 랩 표의 "$15–49"(→ $15–20), "30–60 pages".
- 원우 님 확인 필요: PDF가 24세션·6주·day 0/21/42 테스트·테스트 3종과 일치하는지. U-20 선수 문구 동의.
- 번들 `dist/11_SITE-v3.5-numbers.zip`. GDWEB 적용 포인트 5개 모두 반영 완료(네이밍 → Gear 압축 → 리뷰 형식 → 숫자).
- 원우 님께 보낼 확인 요청 초안: `docs/content/2026-12-24_wonwoo-check-request.md` (6개 항목, 급한 순서 1→2→3).
- 다음 할 일: 원우 님 자료(PDF 확인, 실제 사진, 가격·파트너 링크, 첫 Case File 동의) 수신 → 도메인 구매·Netlify 연결 → 네이버 벤치마크(API 키/캡처 대기).

## 2026-12-24 (Claude Code) — 리뷰 서사 형식 (사이트 v3.4)
- 혜성 님 선택 3번째: 리뷰 서사 형식. 별점·Before/After 대신 **기간 · 과정 · 결과** 3단 카드(`window.apStory`, `site.js`). 제품 상세 Reviews와 프로그램 페이지 새 섹션 "07 — CASE FILES"(`#cases`, `site/assets/stories.json`)가 같은 렌더러를 씀. 실제 사례만, `consent: true`만 표시. 비어 있으면 형식 안내 + DM 질문 3개 + 버튼.
- 수집 방법·DM 템플릿(EN/DE/ES)·추가 방법·법적 메모: `docs/playbooks/reviews.md`.
- 렌더 확인(데스크톱·폰, 빈 상태와 채운 상태), JS 오류 없음. 번들 `dist/10_SITE-v3.4-story-format.zip`.
- 다음 할 일: 마지막 포인트 "검증 가능한 숫자"(사이트의 숫자를 전부 검증 가능한 것으로만 남기기) 또는 원우 님께 첫 Case File 후보(코칭 중인 선수, 동의) 요청.

## 2026-12-24 (Claude Code) — Gear 큐레이션 압축 (사이트 v3.3)
- 혜성 님 선택 2번째: Gear 큐레이션 압축. 필터·탭·카테고리·전체 그리드를 걷어내고 "Start with three"(두 키트) + "One pick per job"(4 jobs × 대표 1 + 대안 1~2)로 재구성. 제품 9개는 그대로. 규칙에 "Used, or gone" 추가. 자세한 구조는 `docs/playbooks/gear-shop.md` "큐레이션 압축" 절.
- 데스크톱·폰(코치 세그먼트) 렌더 확인, 상세 페이지 정상, JS 오류 없음. 번들 `dist/9_SITE-v3.3-gear-curation.zip`.
- 다음 할 일: 남은 포인트 2개(검증 가능한 숫자, 기간·과정·결과형 리뷰 서사) 중 선택. 제품 가격·파트너 링크·원우 님 실제 사진은 여전히 대기.

## 2026-12-24 (Claude Code) — 단계 시스템 네이밍 적용 (사이트 v3.2)
- 혜성 님 선택: GDWEB 적용 포인트 중 "단계 시스템 네이밍"부터. 이름 고정: **The 0·21·42 Method**(Gate 0·21·42) + **Push → Cut → Fly**(스피드 6주), **Return-to-Sprint Ladder: Load → Build → Sprint**(재활 가이드). `docs/playbooks/site-structure.md` v3.2 절, PROJECT_CONTEXT 결정 기록, 2027 IP 표에 반영.
- 사이트: `/programs/` plan 섹션 제목·Gate 타임라인(`.gates`)·페이즈 카드·주차 라벨·What you get·가이드 카드·CTA, 홈 STEP/카드/드릴 타일, about 원칙 02. 데스크톱·폰 렌더 확인, JS 오류 없음. 번들 `dist/8_SITE-v3.2-method-naming.zip`.
- 다음 할 일: 나머지 4개 포인트(검증 가능한 숫자, Gear 큐레이션 압축, 코치 레슨 상품화, 기간·과정·결과형 리뷰) 중 다음 선택. PDF 본문도 같은 이름으로 맞춰야 함(원우 님 PDF 수정).

## 2026-12-24 (Claude Code) — GDWEB 유사 섹터 리스트업
- 혜성 님이 준 GDWEB 링크는 「생활」 카테고리였음. 생활 + 건강/의학 + 레져/여행 + 쇼핑 + 패션 + 뷰티 6개 카테고리(68페이지, 3,169개)를 전부 수집해 스포츠·재활·피트니스·기어 관련 56개를 4그룹으로 정리 → `docs/research/gdweb-sector-benchmark.md` (CSV 동봉).
- 핵심 참고 대상: 스포애니·어반블루(피트니스), 더원정형외과·연세오케이·참포도나무(재활 단계 브랜드화), 더 기어샵(큐레이션 스토어), 콕뭉치(코치 레슨+커뮤니티), 웰킨(성공사례 섹션).
- 다음 할 일: 문서 끝 "바로 쓸 포인트 5개" 중 적용할 것 고르기 → 사이트 반영. 네이버 스토어 벤치마크는 여전히 API 키/브라우저 연결/캡처 대기.

## 2026-12-10 (Claude Code) — 네이버 스토어 접근 차단, 사업자등록 절차, 2027 롱폼·IP 초안
- 네이버 brand/smartstore는 자동 접근 차단(429)과 도구 정책 차단으로 열 수 없음. 우회 안 함. 정식 경로는 네이버 쇼핑 검색 API(NAVER API HUB 키), 혜성 님 브라우저 연결, 또는 캡처.
- `docs/playbooks/business-setup.md`에 스마트스토어용 사업자등록 5단계 추가.
- `docs/content/2027-longform-ip-plan.md` 초안(IP 후보명, 롱폼 4포맷, 분기 로드맵, 열린 질문 3개).

## 2026-12-03 (Claude Code) — 상품 상세 페이지 + 카운터 설계
- `/shop/item/?id=…` 상세 템플릿 추가(왜·사용법·고르는 기준·구매 절차·리뷰·상세·함께 쓰는 제품). 9개 상품 본문을 `products.json`에 작성.
- 홈·전 페이지에서 "Views, last 30 days", 언어(EN·ES·DE) 표기 제거.
- 실시간 "보는 중/구매" 카운터는 Supabase + Payhip webhook 설계만 확정(`docs/playbooks/gear-shop.md`). 혜성 님이 Supabase 프로젝트(URL·anon key)와 Payhip API key(보안 입력)를 주면 연결.
- 미리보기: https://claude.ai/artifact/SDJkiPWX6msRvD5FYbTKop (혜성 님만 열람, Share로 공유 가능)
- 도메인: alphafootballrehab.com/.de/.io 비어 있음. alphaperformance·alpharehab 계열은 전부 선점됨.

## 2026-12-01 (Claude Code) — 벤치마크 실측 반영: 사이트 v3.1 + /programs/ 재작성
- 네트워크 전체 허용 후 7개 벤치마크 전부 캡처·분석 → `docs/playbooks/site-structure.md` "v3.1" 절에 표로 정리.
- 홈: 목표 타일 6개(재생 아이콘, 광택 애니메이션), 프로그램 가격 그리드 추가.
- /programs/: 구형 라이트 디자인 → v3 다크로 전면 재작성(세로 타이포 타일, 3페이즈 카드, What you get, 오퍼 박스, 가이드 그리드, FAQ). Payhip 링크·환불불가 문구 유지.
- /shop/: 카테고리 원형 아이콘, BEST ITEMS 탭, 데스크톱 4열·폰 2열 그리드, VIDEO CLIP 섹션.
- 전 페이지 데스크톱/폰 렌더 확인(가로 스크롤 없음, JS 오류 없음; about의 404는 coach.jpg 미업로드 때문).
- 배포 번들: `dist/6_SITE-v3.1-benchmark-pass.zip` (Netlify Drop에 `site/` 통째로 올리면 됨).
- 다음: 영상·사진·릴스 링크·파트너 링크 채우기(위 playbook "비어 있는 자리"), 도메인 결정, Netlify에 GitHub 연결(수동 zip 대신 자동 배포).

## 2026-12-01 — Claude Code (사이트 v3 다크 리디자인)
- 사용자 피드백 "레이아웃 올드" → 디자인 시스템 v3(다크·볼트 라임·대형 타이포·벤토·4:5 카드·플로팅 내비·모바일 레일/고정 CTA)로 홈·용품·Lab·코치 재작성. `/programs/`는 아직 구 스타일(다음 작업). 배포 zip `dist/5_SITE-v3-dark-redesign.zip`
- 벤치마크 7개는 여전히 미열람(네트워크 차단, 프록시 우회는 정책상 하지 않음). 사용자에게 도메인 허용 또는 캡처 요청

## 2026-12-01 — Claude Code (사이트 v2)
- 벤치마크 7개 사이트: 세션 네트워크 차단 + 환경 허용 목록 변경 거부 → 미열람. 구조 지식으로 제작
- `site/` 재구성: 홈(애니메이션 히어로, 선수/코치 세그먼트), `/programs/`(기존 판매 페이지 이동 + 재활 가이드 예고), `/shop/`(스마트몰식 카테고리·필터·그리드, products.json 9종, 키트 2종), `/lab/`, `/about/`, 공통 assets. 설명 `docs/playbooks/site-structure.md`. 배포 zip `dist/4_SITE-v2-home-shop-lab-about.zip`
- 다음: 사용자 캡처/도메인 허용 후 벤치마크 반영, 사진·영상·파트너 링크 채우기, 도메인 연결

## 2026-12-01 — Claude Code (슬래시 명령 추가)
- 사용자가 본 광고 영상은 Claude Code 프롬프트 스킬 묶음(/ig-reel 등)이지 인스타 연동이 아님. 동일 기능을 `.claude/commands/ig-*.md` 6개로 추가(우리 데이터 사용). 실제 계정 접근은 Graph API(자동) 또는 데스크톱 앱 Remote Control/Claude in Chrome(수동) 안내

## 2026-11-25 — Claude Code (회의 내용 반영)
- 역할 분담·물품 후보·구독 €3·포지션별 재활 아이디어를 PROJECT_CONTEXT에 기록. 사용자가 브랜드 사이트 빌드 + 도메인 원함 → 사이트 요구사항 체크리스트와 도메인 비용 안내. 벤치마크 사이트 수신 대기
- 레포는 아직 public, 계약서 초안은 로컬(.gitignore)

## 2026-11-25 — Claude (구독 수익화 구조 검토, 문서 §A-6)
- 혜성 님 제안 "계정 양도 + 사업자 없이 구독 + 대여 → 귀국 후 정산" 검토. 결론: **양도 ✗**(Instagram 약관: 계정 판매·라이선스·양도 금지 → 비활성화 위험) → **Meta 비즈니스 포트폴리오 연결 + 운영권·수익권 위탁 계약 + 정산 계정 = 혜성 사업자(비즈니스 유형)**. 사업자 없이 ✗ → 업종 921505 부업종 추가. 구독 혜택은 비자 전환 전 **사전 제작물만**(라이브·Q&A·폼 체크·DM 코칭 제외). 대여·귀국 후 정산은 §1-4c~d 그대로
- 11/23 플레이북(business-setup.md "사업자 없이 시작", "원우 몫 독일 신고" / instagram-subscriptions.md 라이브 Q&A·폼 체크 포함)은 PROJECT_CONTEXT 결정 기록(11/15)과 충돌 — 사용자 확인 후 수정 예정
- 다음: Meta 정산 계정(비즈니스 유형, 혜성 사업자) 설정 테스트 → 통과 시 구독 ON(아카이브 패키지), 본인확인에서 막히면 비자 전환까지 보류

## 2026-11-23 — Claude Code (크리에이터 구독)
- `docs/playbooks/instagram-subscriptions.md`: 설정 6단계(정산 계정·가격 $4.99·콘텐츠 설정·환영/홍보 릴스), 수익 구조(앱스토어 ~30%, Meta 0%, 실수령 ~70%), 구독 패키지 "Return-to-Sprint Lab"(월 세션 풀버전 / 수 메커니즘 딥다이브 / 금 Q&A / 월 1회 라이브 폼 체크 / PDF 30% 할인)
- 자동화 후보 제시, 사용자 피드백 대기

## 2026-11-23 — Claude Code (사업자·수익화 구조)
- `docs/playbooks/business-setup.md`: PDF·제휴·인스타 구독은 사업자 없이 시작, 스마트스토어·쿠팡은 사업자+통신판매업 신고 필수, 아마존은 국가별. 한국 사업자는 사용자님 명의, 원우 님 몫은 독일에서 신고. 세무사 확인 전 초안
- Doué 게시물 상세(저장 1.6K, 팔로우 250) 인사이트에 추가

## 2026-11-23 — Claude Code (11월 인사이트)
- 30일: 조회 40만(+126%), 팔로워 순 +641, 링크 클릭 27. Doué 메커니즘 게시물 99K/공유 2.6K가 최고 → 패턴 `mechanism_breakdown` ★5 추가, 화요일 슬롯 훅 공식 변경. 분석 `docs/insights/2026-11-23_instagram-30d.md`
- 다음: 부상 게시물 캐러셀+릴스 동시 게시, 마지막 장 CTA(REHAB), 스토리 재가동, 선수 사진 썸네일 → 재현/일러스트 전환 검토, 부위별 재활 PDF 제작

## 2026-11-14 — Claude (법적 구조·세금·수익 분배 + 스마트스토어·쿠팡·아마존 셀러 구조)
- 질문(혜성 님): 원우 님 인스타(독일 워홀) → 혜성 님 한국 사업자 스마트스토어·쿠팡·아마존 판매가 합법인가, 세금·수익 분배는, 플랫폼별 셀러 구조는
- 결론: **한국 쪽 문제 없음**(판매자=사업자=실제 운영자 혜성 님, 통신판매업 신고·광고 표시만). **독일 쪽만 주의** — 워홀 자영업 불가라 원우 님 몫은 장부에 적립, 비자 전환·귀국 후 지급. 공동사업자 등록은 비자 바뀐 뒤. 간이과세로 시작
- 문서: `docs/research/2026-11-14_seller-structure-legal-tax.md` (요약표, 세금 A/B/C 비교, 계약서 조항, 스마트스토어 수수료 2025-06 개편·마케팅 링크 0.91%, 쿠팡 10.8%+서버이용료·정산 주기, 로켓그로스 비용, 아마존 2026 수수료·De minimis 폐지·한국산 15% 관세·Brand Registry, 품목별 KC·건기식 신고, 마진 예시, 실행 순서)
- 다음 할 일: 혜성 님 홈택스 사업자등록(간이·525101) → 스마트스토어 가입 → 구매안전서비스 확인증 → 정부24 통신판매업 신고 → 수익 배분 계약서 초안(Claude 작성 가능) → Payhip 명의 이전 → 마케팅 링크 발급 → 공급처 2곳 견적
- 추가 검토(11/15 01시): **Payhip $20 PDF도 원우 님 명의면 같은 문제** (워홀 자영업 불가 → §95 Abs.1a AufenthG, §14 GewO 매출 하한 없음). 매출 0건이라 지금 바꾸면 비용 거의 없음. 조치: 상품 비공개 → 혜성 님 Payhip·PayPal로 재개설 → AP_CONFIG 교체 → 판매자 표시 → 계약서에 콘텐츠 사용 허락 조항. 문서 §1-4a
- 추가(11/15 18시): 워홀→학생 비자 전환 시 변화 정리(문서 §1-4b). §16f 어학 = 고용 주 20h만, 자영업 불가 / §16b 학생 = 연 140전일·280반일 + **외국인청 허가로 자영업 부업 가능** → 원우 님 몫 지급 가능 시점 후보. 미니잡 = 월 603€(≈43h, 2026) 소득 한도, 시간 한도 아님. Werkstudent 주 20h ≈ 1,200€/월, 연금 9.3%만
- 추가(11/15 18:40): 혜성 님이 한국에서 팔고 원우 님께 송금하는 경우 — 돈의 이름이 결정(문서 §1-4c). 보수·배분금 송금 X(독일 내 자영업으로 간주), 증여 비효율(한국 타인 공제 0, 독일 20,000€/10년), **대여(차용증·고정액·개인계좌)는 가능**, 원칙은 적립
- **결정(11/15 18:50)**: 원우 님 생활비 부족 확인 → 운용 구조 = 혜성 개인 돈 **고정액 대여(차용증)** → 귀국·§16b 허가 후 적립 배분금 지급(3.3% 원천징수)과 대여금 상환을 상계 → 이후 정상 배분. 외국환거래법상 출국 2년 미만은 거주자 간 대여라 신고 없음, 2년 전에 대여 종료. 문서 §1-4d. **다음**: 차용증(한·독 병기) + 수익 배분 계약서 초안 작성
- **제안(11/15 21:00) — 리스크를 없애는 루트(문서 §1-4e)**: ⓞ 원우 님은 워홀이 허용하는 **고용** 일자리(미니잡·단기고용·Übungsleiter)로 생활비 → ① 월 순이익 100~150만 원 되면 **한국 법인** 설립, 혜성 대표·51%+, 원우 **소수 주주(임원 아님)** → 수입은 배당(독일 체류법상 자본 참여는 영리활동 아님) → ② 조건부 입학허가로 §16b 조기 전환 후 Nebentätigkeit 허가 → ③ 대여는 보충용. 공동사업자(개인) 등록은 X
- 추가(11/16): 비자 전환은 2027-06~07 → 8개월 공백기 운영 매뉴얼(문서 §1-4f). 개인(이익=내 돈, 자유 인출) vs 법인(급여·배당·퇴직금만, 가지급금 4.6%, 2026 법인세 10%/20%) 정리. 대여 상한(무증빙 10만$, 통보 1만$, 무이자 2.17억, 외환법 2년 비거주자) vs **적정 월 400~700€ 정액**(8개월 3,200~5,600€, 통보선 아래). 출처 오해 정리: 개인사업자는 세후 이익=개인 돈, 핵심은 개인계좌·정액·비용 미처리; 법인 생기면 법인계좌 절대 금지. 귀국 후 정산 = 배분금 3.3% 지급 + 대여 상계, 서류 2장, 면제 금지. 법인 시점: 월 순이익 100~150만 or 2027-05~06 중 빠른 쪽
- 추가(11/16 12:30): 프리랜서/개인사업자/법인 비교표 + 매출 구간별 리스크(4,800만·1억400만·복식부기 7,500만/3억·과표 8,800만·성실신고 5억/15억) + **합법 해외송금 체크리스트**(받는 그릇·세금·송금·구조 전환·정산·금지 7개) — 문서 §1-4g. 이 섹션이 원우 님께 보낼 '최종 요약'
- 추가(11/16 15:20): '얼굴=원우, 사업=혜성' 브랜드 분석(문서 §1-4h) — Face+Operator 표준 모델, 문제 없음. 조건 5개: 역할 공개 방식(콘텐츠 1인칭 원우/브랜드=Alpha/혜성=운영 공동창업자), 브랜드 자산(도메인·DB·상표)은 사업 소유, 계약 조항(사용허락·초상·종료 전환 90일·경쟁금지 12개월·DB 귀속), CS 동선 분리(원우 DM=운동 질문만), 표현 가이드. 혜성 님 "문제 없으면 진행" 의사 → 다음: 계약서+차용증 초안
- 추가(11/16 15:40): 배분 비율 제안(문서 §1-4i) — 공통 차감(세금 준비금 15~20% 포함) → 혜성 운영 수고비(월 30~50만 또는 매출 5~10%) → 상품군별: 프로그램 원우60/혜성40, 용품·제휴 50/50 (전체 ≈ 원우 52~55). 단순안 = 수고비 차감 후 50:50. 법인 지분 혜성 51~60/원우 40~49 + 주주간계약(베스팅·콜옵션·교착해소). 반품: 모든 채널 seller of record = 혜성, 공급사는 배송 하청. 스마트스토어 7일/30일·3영업일 환급, 아마존 FBA 자동/FBM 국제판매자 2일 내 returnless·선불라벨 의무(2026). 배송은 위탁 기본 → 번들 시작 시 소형 3PL. **원우 님은 이미 독일 체류 중 → 입국일 확인 필요(외환법 2년 기산)**
- 추가(11/19): 위탁판매 운영 매뉴얼(문서 §1-4j) — 개념·흐름도, 스마트스토어센터/쿠팡윙/도매매에서 발주확인·송장 입력 위치와 기한(스스 3영업일, 쿠팡 출고소요일, 도매매 마감 13~14시), 도구(도매매·윈들리·플레이오토·사방넷), 5단계 비즈니스 흐름(스스 위탁 테스트 → 쿠팡 → 자체 번들+3PL → 법인 → Associates→FBA), 매일/주간/월간 루틴. 아마존 드롭쉬핑은 하지 않음
- 추가(11/19): 위탁판매 실무 가이드(문서 §2-7) — 흐름도, 플랫폼별 입력 위치(스마트스토어 발주확인→발송처리 / 쿠팡 WING 상품준비중→송장등록 / 아마존 FBA 자동), 기한·허위송장 제재(2025-12-10), 소싱처(도매매·오너클랜·브랜드 직거래), 툴 단계표(초기 = 센터+도매매+윈들리+구글시트), 하루 30분 루틴, 아마존은 위탁 아닌 Associates→FBA 소량 사입, 0~4단계 전체 진행표
- 추가(11/19 23:30): 아마존 전체 메뉴(문서 §4-4a) — 소형 FBA만이 아님. ① Influencer 스토어프런트+쇼퍼블 영상(원우 시연 영상 자산, 혜성 명의 YouTube로 신청) ② **KDP**: 6주 프로그램을 전자책($9.99~12.99, 70%)+페이퍼백(60%)으로 출판 ③ Merch on Demand(승인제, 대안 Printful+Seller Central) ④ FBA 자체 브랜드(규모 제한 없음, Sports 카테고리 아마존 수취율 최저) ⑤ Amazon.de 후순위. 순서: Influencer/Associates → KDP → Merch → FBA
- 추가(11/25): 개설 매뉴얼(문서 §4A) — 홈택스 사업자등록 클릭 순서(525101+525104, 간이, 자택 서류), 스마트스토어 9단계(구매안전 확인증→정부24 통신판매업→위젯→마케팅 링크), 쿠팡 WING 5단계(사업자등록증·통신판매업번호·대표자 통장), 비용·수수료 한 장(첫 달 실지출 ≈ 등록면허세 40,500 + 도매매 예치금), 인스타 수익화 표(협찬·판매·제휴 = 혜성 사업자로 ON / 구독(1만)·선물(500)·보너스 = 비자 전환 전 OFF)
- 미확인: 혜성 님 직장 유무(겸업 조항·건보), **Payhip·PayPal 계정 명의(최우선 확인)**, 인스타 수익화 도구·U-20 코칭 대가 수취 여부, RWE 11/11 미팅 결과

## 2026-11-14 — Claude (워홀 비자 × 용품 판매 사업 구조)
- 새 정보: 원우 님이 아쿠아백·밴드·양말 위탁판매 계획 (해외 아마존, 한국 네이버 스마트스토어). 현재 체류 자격은 **워킹홀리데이 비자**
- 조사 결과: 워홀은 자영업(selbständige Erwerbstätigkeit) **불가** → 독일 Gewerbe·Amazon.de 셀러 등록 불가. `docs/research/2026-11-14_germany-business-visa.md`
- 제안 구조: 사업자는 한국(혜성 님 개인사업자) + 원우 님은 브랜드·콘텐츠, 수익 배분 계약서. 아마존은 Associates(제휴)로 먼저 → 데이터 보고 자체 브랜드 FBA
- 다음 할 일: 원우 님 외국인청 서면 확인(부가조건·석사 비자 전환) → 혜성 님 사업자 등록 → 배분 계약서 초안 → Amazon Associates 링크로 shop 페이지 활성화 → 네이버 통신판매업 신고
- 미확인: RWE 11/11 미팅 결과 (HANDOFF에 기록 없음)

## 2026-11-13 — Claude Code (인스타 데이터 연결 + 수익 모델)
- 확인: 이 세션엔 Chrome 확장·Remote Control 연결 없음 → Claude가 인스타를 직접 볼 수 없음. 두 경로 문서화: A) 공식 Instagram Graph API 주간 수집(`tools/ig_insights/fetch.py`, 일 21:00 KST, 시크릿 IG_ACCESS_TOKEN·IG_USER_ID) B) 데스크톱 앱 + Claude in Chrome으로 수동 열람
- 한 일: 수집기(우리 계정 게시물별 조회·저장·공유 + 벤치마크 business discovery + 패턴 가중치 자동 갱신), 워크플로, 설정 가이드 `docs/playbooks/instagram-data.md`, 수익 모델 초안 `docs/content/revenue-streams.md`(1순위: 부위별 Return-to-Sprint PDF $15/번들 $35, CTA REHAB)
- 사용자 할 일: Graph API 설정(가이드 1~9단계) → 시크릿 등록 → Instagram insights 실행
- 다음: 햄스트링 Return-to-Sprint PDF 초안, ManyChat REHAB 키워드, 파트너 링크

## 2026-11-12 — Claude Code (텔레그램 그룹 전환)
- 알림 대상이 개인 대화방 → 그룹(원우 님 포함)으로 변경 완료. TELEGRAM_CHAT_ID = 그룹 ID(음수). 20:21 KST 실행에서 새 소식 1건이 그룹으로 발송
- 봇은 새 대화방을 발견하면 ID를 한 번 알려 줌(state.greeted_chats)

## 2026-11-12 — Claude Code (용품 판매 페이지)
- 한 일: `site/shop/index.html` (제품 카드 = 시연 영상 + 태그 + 파트너 구매 링크, 제휴 공개 문구, Hotjar 이벤트), 메인 페이지에 Gear 링크·섹션 추가, `docs/playbooks/gear-shop.md` (구조·파트너 질문·제품 추가법·Higgsfield/영상 연동·배포)
- 파트너 정보(링크 형식·수수료·국가·할인코드) 받으면 products 채우기. 배포 zip: `dist/3_SITE-with-gear-page_alpha-performance.zip`
- ManyChat: 사용자 진행 중 (체크리스트 재안내)

## 2026-11-09 — Claude Code (Claude 추출 가동)
- 확인: Max 플랜 월 $100 API 크레딧 포함(2026-10-07~, 공식 문서). ANTHROPIC_API_KEY 등록 완료, 17:12 KST 실행에서 Claude 추출 동작 — 성+이름·클럽·부위·기간 채워짐 (예: Manuel Neuer · Bayern · 발 · 6~8주, Marc Guehi · hip, Rodri · hamstring). 모델 기본 claude-opus-5-5
- 한 일: 규칙으로만 처리됐던 기존 항목은 Claude가 있을 때 한 번 다시 읽도록 변경
- 남은 것: videos.json 릴스 링크, 원우 님 rehab_library 검토, ManyChat, 랜딩페이지 코멘트

## 2026-11-09 — Claude Code (오탐 보강, 모델 설정)
- 발견: 규칙 추출이 'Evening Standard', 'Tear', 'Hamstring', 'Neuer Off', 'USMNT', 감독(Flick·Allegri·Farke) 등을 선수로 잡음
- 한 일: 감독 목록·매체·부위어·필러를 이름 제외어에 추가, 레전드 경기·검사 기사 제외. 추출 모델을 GitHub Variables `INJURY_WATCH_MODEL`로 선택 가능(비우면 claude-opus-5-5). Claude 입력은 본문 700자로 제한
- 사용자 결정 대기: ANTHROPIC_API_KEY 추가 여부(Max 플랜과 별도 결제임을 안내), 모델 선택(Opus vs Haiku)

## 2026-11-06 — Claude Code (콘텐츠 추천)
- 사용자 결정: Anthropic API는 당분간 쓰지 않음 (비용). 규칙 기반 유지
- 한 일: 부위별 채널 적합도(content_fit)를 보고서·알림에 표시. 이번 주 추천 `docs/content/2026-11-06_injury-content-plan.md` (Rodri 햄스트링, Guirassy 도르트문트 현장, Ansu Fati 재발, Zaccagni+Rensch 주차별, Calvert-Lewin)

## 2026-11-06 — Claude Code (알림 규칙 변경)
- 사용자 요청: 선수 미확인 알림 금지, 3시간 주기, 기본 최대 5건(많으면 초과 허용), 선수 이름 중복 없이 가장 정확한 기사 1건
- 한 일: 기사 본문 읽기(직접 링크), 리그별 전문 매체 RSS 추가, 확인된 선수만 알림·선수당 1건(부위·기간·매체 신뢰도 점수), 미확인은 보고서에만. 주기 3시간
- 한계: Claude 키 없이는 헤드라인·본문에 성+이름이 있을 때만 이름을 잡음 → ANTHROPIC_API_KEY 권장

## 2026-11-06 — Claude Code (텔레그램 알림 가동)
- 상태: TELEGRAM_BOT_TOKEN·TELEGRAM_CHAT_ID 등록 완료. 11:10 KST 실행에서 축구 부상 29건 수집, 알림 8건 발송 (인사 + 샘플 3건 + 새 소식). 이후 30분마다 새 소식만 발송
- 남은 것: ANTHROPIC_API_KEY (선수·부위 정확도, 선택), API_FOOTBALL_KEY (선택), 원우 님 `rehab_library.json` 검토, `videos.json` 릴스 링크, ManyChat, 랜딩페이지 코멘트

## 2026-11-05 — Claude Code (부상 자동화 보강)
- 한 일: 부위별 해부 정보(위치·근육·집중 근육)와 단계별 목표를 한국어로 `rehab_library.json`에 추가, 알림·보고서에 표시. 텔레그램 채팅 ID를 봇이 직접 알려 주는 기능(토큰만 등록 후 봇에게 메시지 → Actions 실행). 비축구 종목 제외어 보강
- 사용자 상태: 텔레그램 봇 생성 완료 (AlphaBot / @AlphaperformanceBot). 시크릿 등록 전
- 다음 할 일: TELEGRAM_BOT_TOKEN 등록 → 봇에게 메시지 → Actions 실행 → 답장 받은 ID를 TELEGRAM_CHAT_ID로 등록

## 2026-11-04 — Claude Code (부상 자동화 v2)
- 확인: Actions가 10/31부터 매일 실제로 실행됨. 문제: 크리켓·NFL 혼입, 부위 대부분 미분류, 같은 소식 중복
- 한 일: 파이프라인 재구성 — 클럽 사전(110개)으로 축구만 필터, BBC/Sky/ESPN/Guardian RSS 추가, Claude 구조화 추출(키 있을 때), 선수+부위 기준 60일 기억(state.json), 새 소식만 텔레그램 알림(재활 단계·운동·영상 링크 포함), 30분 주기. API-Football 선택 연동. 구조·설정은 `docs/playbooks/injury-pipeline.md`
- 사용자 할 일: GitHub Secrets에 TELEGRAM_BOT_TOKEN·TELEGRAM_CHAT_ID (알림), ANTHROPIC_API_KEY (정확도) 등록 → Actions 수동 실행 → `videos.json`에 원우 님 릴스 링크 채우기
- 이 환경에서 외부 뉴스 접속이 막혀 실데이터 테스트는 Actions에서만 가능

## 2026-10-30 — Claude Code (부상 뉴스 자동화)
- 한 일: `tools/injury_watch/` + `.github/workflows/injury-watch.yml`. 매일 07:00 KST에 5대 리그 부상 뉴스(Google News RSS) 수집 → 부위·정도 분류 → 재활 3단계·촬영 운동·EN/ES 캡션 초안을 `docs/injuries/`에 저장. 샘플 데이터로 검증 완료 (이 환경은 외부 접속 불가라 실데이터는 Actions 첫 실행으로 확인 필요)
- 다음 할 일: Actions 첫 수동 실행으로 확인 → 원우 님이 `rehab_library.json` 운동 내용 검토 → ManyChat 설정 → 랜딩페이지 코멘트 반영

## 2026-10-30 — Claude (독일 3부 인턴십 미팅 준비)
- 새 정보: 원우 님이 **2026-11-11 Rot-Weiss Essen(3. Liga, 현재 3위)**과 인턴십 미팅. 잘 되면 1~2주 Hospitanz 후 정식 합류 여부 결정. 11/11은 A매치 휴식기
- 한 일: `docs/playbooks/germany-internship-prep.md` 작성 (PPT 11장 구성, 태도·문화, 급여표, 자격·공고 경로, 인스타 연결 원칙, 질문·체크리스트, §9 독일어–한국어 용어표, §10 RWE 구단 브리핑: 스태프 명단·시즌 현황·일정)
- 다음 할 일: 원우 님께 가이드 전달 → 미팅 상대(Tobias Schmidt / Matthias Gesenhues / Christian Flüthmann 중 누구인지)·발표 언어 확인 → PPT 실제 제작(Slides) → 11/7 Aachen전 결과 반영 → U-20 선수 사례 동의 확보 → Hospitanz 결과를 프로필·판매 페이지 문구에 반영 (구단 허락 범위 내)

## 2026-10-29 — Claude Code (수익화·저작권 조사)
- 한 일: `docs/research/2026-10-29_monetization-copyright.md` 작성. 링크트리·인스타 프로필 링크 연결 완료 (사용자)
- 다음 할 일: ManyChat 설정 (사용자 진행 중) → 랜딩페이지 코멘트 반영 → 프로페셔널 대시보드 수익화 도구 캡처 확인

## 2026-10-29 — Claude Code (새 페이지 배포 완료)
- 한 일: 새 판매 페이지를 Netlify `alpha-performance` 사이트에 배포 (사용자 확인). 문서의 판매 페이지 주소를 alpha-performance로 변경
- 다음 할 일: 예전 사이트 2곳에 이동 파일 배포 → 링크트리 버튼 주소 변경 → 인스타 프로필 링크 → ManyChat → 랜딩페이지 추가 수정(사용자 코멘트 예정)

## 2026-10-29 — Claude Code (Netlify 정리)
- 발견: Netlify(Alpha Team, kim wonwoo 계정)에 사이트 5개. 링크트리는 8/10 버전인 grand-ganache-11ea1c를 가리킴. aquamarine-pika는 9/13 예전 디자인, alpha-performance는 빈 사이트
- 결정(제안): 새 페이지를 `alpha-performance` 사이트에 배포 → `https://alpha-performance.netlify.app/`. 예전 사이트 두 곳(aquamarine, grand-ganache)에는 `redirect/index.html`을 올려 UTM을 유지한 채 새 주소로 넘김
- 다음 할 일: 배포 확인 후 링크트리·ManyChat·문서의 주소를 alpha-performance로 변경. Hotjar(Contentsquare) 코드는 어느 사이트에 있었는지 미확인

## 2026-10-29 — Claude Code (판매 동선 가이드)
- 한 일: `docs/playbooks/sales-funnel.md` 작성 (링크 복구 순서, ManyChat 댓글→DM 설정·문구, 스토리 판매 방법, 예약 업로드, 영어+스페인어 캡션 형식)
- 현재 상태: 사용자가 프로필 링크를 내린 상태 (링크 클릭 0의 원인)
- 다음 할 일: Hotjar ID 받기 → 새 페이지 Netlify 배포 → 링크트리·프로필 링크 연결 → ManyChat 설정 → 게시물별 영어·스페인어 캡션 작성 지원
- KPI 재설정은 보류 (사용자 결정)

## 2026-10-29 — Claude Code (인스타 30일 분석)
- 한 일: 인스타 인사이트 캡처 10장 분석 → `docs/insights/2026-10-29_instagram-30d.md`
- 핵심: 프로필 방문 1,700 → 링크 클릭 0 (링크 복구 최우선) / 팔로워 70%가 25~44세 해외 남성, 스페인어 21.8% > 영어 19.5% / 팔로우는 원우 님 시연이 만듦
- 다음 할 일: 링크 복구 → 댓글→DM 자동화 → 스토리 링크 스티커 → KPI 재설정 결정

## 2026-10-28 — Claude Code (랜딩페이지 1차 수정)
- 한 일 (`site/index.html`):
  - 유입 경로를 Hotjar 이벤트 `src_<utm_medium>`로 기록 (스토리·링크트리·DM 구분)
  - `?internal=1`로 연 기기는 Hotjar에서 제외 (평균 세션 13분에 섞인 내부 접속 문제)
  - PayPal 링크가 없으면 가격 버튼이 "DM to buy · $20"로 바뀌고 인스타 DM으로 연결
  - `netlify.toml` 추가: Netlify에 레포를 연결하면 `site` 폴더가 자동 배포됨
- 막힌 것: 이 클라우드 환경에서는 netlify.app에 접속할 수 없어 실제 배포된 페이지는 확인 못 함
- 추가: 환불 불가 문구 반영 (가격 아래, FAQ, 푸터)
- 추가: 결제 링크를 Payhip 구매 링크로 넣고 'PayPal' 문구를 Payhip 기준으로 수정 (이벤트 이름 paypal_click은 그대로)
- 다음 할 일: Hotjar ID·coach.jpg 받기 → Netlify 배포 → 프로필·링크트리 반영 → 1~2주 뒤 인사이트 분석

## 2026-10-28 — Claude Code (현재 할 일)
- 한 일: 10/16 현황 정리(확정 문구, Hotjar 수치, KPI 역산, 추적 이벤트)를 PROJECT_CONTEXT.md에 합침
- 지금 할 일 (사용자 지정):
  1. 비즈니스 계정 링크 수정 — 인스타 프로필·링크트리를 PROJECT_CONTEXT.md "확정 문구"대로 반영
  2. 랜딩페이지 수정 — `site/index.html` (PayPal 링크, Hotjar ID, coach.jpg, 환불 정책, 그 외 수정 사항)
  3. 방문자 인사이트 분석 — 인스타 인사이트('공개 대상' 탭 포함)와 Hotjar 최신 수치로 분석

## 2026-10-28 — Claude Code (세션 "비즈니스 계정 및 랜딩페이지 수정")
- 한 일: 이 세션의 대화 전체(10/16~10/28)를 `docs/conversations/2026-10-16_business-account-landing-page.md`로 옮김. 도구 실행 과정은 빼고 사용자 메시지·Claude 답변·선택한 답변만 남김.
- 이어서 작업할 때: Claude Code에서 "docs/conversations의 대화 기록과 HANDOFF.md를 읽고 이어서 하자"라고 시작하면 됨.
- 다음 할 일: 10/26 항목의 다음 할 일 그대로

## 2026-10-28 — Claude Code
- 한 일: claude.ai Alpha Performance Project 컨텍스트에 이 레포(claude/practical-cray-ezhcif 브랜치) 추가 완료
- 참고: 프로젝트 쪽은 자동 반영이 아니므로, 레포 변경 후 프로젝트 컨텍스트에서 alphaperformance 항목을 동기화해야 최신 내용이 보임
- 다음 할 일: 아래 10/26 항목의 다음 할 일 그대로

## 2026-10-26 — Claude Code
- 한 일: 10/16에 만든 판매 페이지를 `site/index.html`로 레포에 추가. 프로젝트 목표·배경·기준 데이터·결정 기록을 PROJECT_CONTEXT.md에 정리.
- 다음 할 일:
  1. `site/index.html` 상단 AP_CONFIG에 PayPal 링크와 Hotjar ID 입력, `site/coach.jpg` 추가
  2. Netlify에 `site` 폴더 배포 (가능하면 이 레포를 Netlify에 연결해 자동 배포)
  3. 인스타 '공개 대상' 탭 캡처로 타깃(언어·결제자) 재확인

## 2026-10-26 — Claude Code
- 한 일: 연동용 기본 문서(CLAUDE.md, docs/PROJECT_CONTEXT.md, docs/HANDOFF.md) 생성
