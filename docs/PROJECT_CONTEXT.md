# Alpha Performance — 프로젝트 컨텍스트

> claude.ai 프로젝트(Alpha Performance Project)와 Claude Code가 함께 쓰는 기준 문서입니다.

## 목표 (KPI)
| 기간 | 팔로워 | 구매 |
|---|---|---|
| 1개월 | 25,000 | 1건 (외부인) |
| 3개월 | 30,000 | 100건 |
| 6개월 | 50,000 | 1,000건 |

## 배경 / 범위
- 인스타그램 @alpha_football_rehab: 축구 스피드, 부상 재활, 코어·근력 운동. 유명 선수 훈련 해설과 코치 직접 시연. 팔로워 약 2만.
- 코치: 원우 (UDT 출신, 재활 전공, 전 헬스 트레이너, 도르트문트 거주, 현 U-20 대표 선수 1명 코칭, 쾰른 체대 석사 준비, 2026-11-11 Rot-Weiss Essen(3. Liga) 인턴십 미팅 예정 → 1~2주 Hospitanz 후 합류 여부 결정).
- 운영: 원우 님은 코칭·촬영·전문성, 친구(이 프로젝트 사용자)가 편집·업로드·판매·고객 응대 담당.
- 상품: 6주 스피드 프로그램 (24세션, 주 4회, 장비 불필요, PDF + 영상 링크), $20. 결제·PDF 전달은 Payhip (상품 코드 08O1t, PayPal 결제).
- 판매 페이지: https://alpha-performance.netlify.app/ (Netlify). 새 버전은 `site/index.html`.

## 기준 데이터 (2026-10-10 캡처, 최근 90일)
| 단계 | 수치 | 전환율 |
|---|---|---|
| 도달 → 프로필 방문 | 588,053 → 9,200 | 1.6% |
| 프로필 방문 → 팔로우 | 9,200 → 4,444 | 48% |
| 프로필 방문 → 링크 클릭 | 9,200 → 58 | 0.6% |
| 링크 클릭 → 구매 | 58 → 0 | - |
- 조회 80%, 반응 81%가 비팔로워. 스토리 90일 반응 303건.
- Hotjar (10/16 기준): 주간 세션 약 5회, LCP 1.68초, 이탈률 80%, 평균 세션 13분 25초(내부 접속 섞임 추정).
- 원우 님 시연 콘텐츠(Explosive Power 3.7만, Deceleration 3.6만)가 스타 콘텐츠(손흥민 3.3만)보다 높음.
- KPI 역산 (페이지 전환율 2% 가정): 3개월 100건에는 페이지 방문 약 5,000회(주 385회) 필요. 프로필 링크만으로는 불가능하므로 스토리·DM 직접 판매와 도달 확대 병행.

## 최근 30일 (10/29 캡처) — 자세한 분석은 `docs/insights/2026-10-29_instagram-30d.md`
- 팔로워 20,729 (+170), 조회 186,425, 조회한 사람 52,007, 프로필 방문 1,700 → 링크 클릭 0
- 팔로워: 남성 90%, 25-44세 70%, 브라질·이집트·미국·스페인·아르헨티나, 스페인어 21.8% · 영어 19.5%
- 팔로우 상위: 원우 님 시연 3개(+126/+55/+51) vs 스타 콘텐츠(+17)

## 최근 30일 (11/23 캡처) — 분석: `docs/insights/2026-11-23_instagram-30d.md`
- 조회 403,449 (+126%), 조회한 사람 180,942 (+296%), 팔로워 21,571 (순 +641), 프로필 방문 2,100, 링크 클릭 27
- 최고: Doué 부상 메커니즘 게시물 99K 조회 · 2.6K 공유. 부상 반응 포맷이 성장 엔진으로 확인됨

## KPI 역산 ($20, 페이지 전환율 2% 가정)
| 목표 | 필요한 페이지 방문 | 주당 방문 |
|---|---|---|
| 1개월 1건 | 약 50 | 약 12 (현재 4.5) |
| 3개월 100건 | 약 5,000 | 약 385 |
| 6개월 1,000건 | 약 50,000 | 약 1,900 |
- 프로필 클릭률을 10%로 올려도 90일 920회, 약 18건. 스토리·DM 직접 판매와 도달 확대가 함께 필요.

## 확정 문구 (10/16)
**인스타그램 프로필**
- 이름: `Wonwoo | Football Speed & Rehab Coach`
- 소개글: `Ex-UDT · Rehab-trained football coach` / `Coaching a Korea U-20 international` / `Get faster in 6 weeks: 24 sessions, no gym ↓`
- 링크: 링크트리 1개

**링크트리**
- 제목: `Alpha Performance | Coach Wonwoo`
- 소개: `Ex-UDT · Rehab specialist · Coaching a U-20 international`
- 버튼: `⚡ 6-Week Speed Program ($20)`
- 주소: `https://alpha-performance.netlify.app/?utm_source=instagram&utm_medium=linktree&utm_campaign=bio`
- 스토리 링크 스티커: `https://alpha-performance.netlify.app/?utm_source=instagram&utm_medium=story&utm_campaign=<날짜>`

## 판매 페이지 추적 이벤트 (Hotjar Events)
- `buy_click_hero`, `buy_click_sticky`: 상단·하단 고정 구매 버튼
- `view_coach`, `view_pricing`: 코치 소개·가격 섹션 도달
- `paypal_click`: PayPal 결제 버튼 클릭
- `src_<utm_medium>`: 유입 경로 (예: `src_linktree`, `src_story`, `src_dm`, UTM 없으면 `src_direct`/`src_referral`)
- 퍼널: 세션 → view_pricing → paypal_click → PayPal 결제 완료
- 내부 접속 제외: 본인 기기에서 한 번 `?internal=1`로 열면 그 기기는 Hotjar에서 빠짐 (`?internal=0`으로 해제)

## 역할 분담 (2026-11-25 회의)
- 원우: 영상·피드 꾸준히, 운동 가르치기 (시연·프로그램·재활 검토)
- 혜성(운영자): 물품·사업자·수익화·콘텐츠 아이디에이션·행정
- 물품 후보: 양말, 무릎밴드, 아쿠아백, 메디신볼, 바이퍼, 밸런스볼, 요가매트, 헤어밴드, TRX — 타겟: 축구를 잘하고 싶은 사람 → 이후 코치·선수 접점
- 구독 €3 가정: 스토리·게시물. 혜택 설계 중. 포지션별(공격수/미드필더/수비/골키퍼) 강화 부위 콘텐츠 아이디어
- 개인(브랜드) 사이트를 만들어 링크트리에 연결 예정, 자체 도메인 검토

## 결정 기록
- 2026-11-15: 원우 님 워홀 기간 중 보수·배분금은 지급하지 않고 적립. 생활비는 혜성 님 개인 돈을 **고정액 대여(차용증)**로 보충하고, 귀국 또는 §16b+자영업 허가 후 적립 배분금과 상계·정산한다. 판매자(Payhip·스마트스토어·쿠팡·아마존)는 모두 혜성 님 한국 사업자 명의. 근거: docs/research/2026-11-14_seller-structure-legal-tax.md §1-4

| 날짜 | 결정 | 출처(채팅/코드) |
|------|------|-----------------|
| 2026-12-24 | 프로그램 단계 시스템 네이밍 고정: 스피드 프로그램 = **The 0·21·42 Method**(Gate 0 Baseline · Gate 21 Mid-check · Gate 42 Retest, 페이즈 **Push → Cut → Fly**), 재활 가이드 = **Return-to-Sprint Ladder**(Load → Build → Sprint, 단계 사이 pass/fail gate). 대표 테스트명 First 3 Steps Test. 사이트 전면 반영. 근거: GDWEB 벤치마크(연세오케이 "6단계 시스템", 티케이 "수술→재활→복귀") | 채팅·코드 |
| 2026-12-24 | Gear 페이지 큐레이션 압축: 카테고리·BEST 탭·필터·전체 그리드 제거, "Start with three" 키트 + "One pick per job"(4 jobs, 대표 1 + 대안 1~2) 구조로. 제품 9개 유지, job은 5개 이하 원칙. 근거: GDWEB 벤치마크 더 기어샵 | 채팅·코드 |
| 2026-12-24 | 사이트 언어: **EN + 한국어** 먼저(v4.0, 사전 치환 방식 `assets/i18n/`), 이후 독일어·스페인어·일본어·중국어 순으로 확장. 브랜드 용어·$ 가격은 번역하지 않음 | 채팅·코드 |
| 2026-12-25 | 사이트 3번째 언어 **독일어** 추가(v4.7, du 톤, `tools/i18n/GLOSSARY-de.md`). 다음 순서 스페인어 → 일본어 → 중국어 | 채팅·코드 |
| 2026-12-25 | 4번째 언어 **스페인어** 추가(v4.8, tú 톤·지역 중립, `tools/i18n/GLOSSARY-es.md`). 다음 일본어 → 중국어 | 채팅·코드 |
| 2026-12-25 | 5번째 언어 **일본어** 추가(v4.9, です/ます体, `tools/i18n/GLOSSARY-ja.md`). 남은 언어 중국어(간체) | 채팅·코드 |
| 2026-12-25 | 6번째 언어 **중국어(간체)** 추가(v5.0, `tools/i18n/GLOSSARY-zh.md`). 2026-12-24 언어 결정(EN+KO → DE·ES·JA·ZH) 완료. 축소 헤더 전환점 1080px | 채팅·코드 |
| 2026-12-28 | **사업자등록 착수.** 사업장 주소 = **부산 비상주 사무실**(집·상가 모두 부모님 임차라 전대 동의 회피. 부모님 집 안은 철회). 상호 알파퍼포먼스, 간이과세, 업종 525104(주)·525101·940306·기타 교육지원 서비스업. 입력값 `docs/playbooks/hometax-application.md` | 채팅 |
| 2026-12-24 | 사이트 v4 구조: 계정·장바구니 없음. 장바구니 대신 **My Kit**(로컬 저장 목록 → 파트너 스토어로 이동), 문의는 **DM 템플릿**(Ask the coach). 진행 순서 ① 디자인 시스템 → ② 헤더/푸터 → ③ Gear 상세 → ④ Gear 플로우 → ⑤ Guides(PDF) → ⑥ 마감, 전부 완료(`docs/playbooks/site-v4-plan.md`) | 채팅·코드 |
| 2026-12-24 | PDF 가이드 판매 구조: `/guides/` 라이브러리 + 상세(무료 샘플 챕터·테스트 표) + 무료 리드 자석 **Gate 0 Test Sheet** + 구매 후 `/start/`. 가격은 프로그램 $20·가이드 $15만 표기, 번들 가격은 세 번째 가이드 출시 전까지 적지 않음(숫자 규칙) | 코드 |
| 2026-12-24 | 후기·케이스 형식 고정: 별점·Before/After 대신 **기간 · 과정 · 결과** 3단 서사 + 이름·도시·출처. 실제 사례와 본인 동의만 게시, 비어 있으면 형식 안내+DM 질문 3개. 프로그램 페이지 "Case Files" 섹션과 제품 리뷰가 같은 렌더러를 씀. 근거: GDWEB 벤치마크 웰킨 | 채팅·코드 |
| 2026-12-24 | 숫자 규칙: 사이트의 숫자는 상품 사양·config 설정값·데이터 계산·동의 받은 사례 중 하나에서만 나온다. 팔로워 수는 `config.js` 한 곳(내림, 확인 날짜), 숍 수치는 JSON에서 자동 계산, "Under $60"·"$15–49"·"30–60 pages" 같은 미검증 수치 제거. 대장: `docs/playbooks/numbers.md` | 채팅·코드 |
| 2026-10-10 | 자체 도메인은 첫 판매 후 구매, 그전까지 링크트리 무료 경유 (버튼 1개) | 채팅 |
| 2026-10-10 | "$99 → $20, 80% OFF" 상시 할인 표기 제거 | 채팅 |
| 2026-10-16 | 판매 페이지를 영어 단일 페이지로 새로 제작 (코치 경력, 6주 일정, FAQ, Hotjar 이벤트) | Claude Code |
| 2026-10-16 | 인스타 프로필·링크트리 문구 영어로 확정 (UTM: utm_source=instagram&utm_medium=linktree) | Claude Code |
| 2026-10-16 | 가격 $20, 결제 PayPal (AP_CONFIG.PAYPAL_URL) | 채팅 |
| 2026-10-28 | PayPal 링크가 비어 있으면 구매 버튼을 인스타 DM으로 연결 (DM 직접 판매) | Claude Code |
| 2026-10-28 | 환불 불가 (즉시 다운로드 상품). 가격 아래·FAQ·푸터에 표시, 파일 오류는 DM으로 재전송 | 사용자 |
| 2026-10-28 | 결제 링크를 Payhip 구매 링크로 설정 (`https://payhip.com/buy?s=1&cart_links%5B%5D=08O1t&qty%5B08O1t%5D=1`) | 사용자 |
| 2026-10-29 | 판매 페이지 주소를 `https://alpha-performance.netlify.app/`로 이전 (새 페이지 배포 완료). 예전 aquamarine-pika·grand-ganache는 새 주소로 이동 처리 | Claude Code |
| 2026-10-26 | 채팅 프로젝트와 Claude Code를 이 레포로 연동 | Claude Code |
| 2026-10-30 | 독일 3부 인턴십 미팅 준비 가이드 작성 (`docs/playbooks/germany-internship-prep.md`); Hospitanz 중 인스타 게시 0, 구단 허락 범위 내에서만 경력 문구 사용 | 채팅 |

## 확인 필요
- U-20 선수 관련 문구: 선수·보호자 동의 (못 받으면 "a youth international"로 완화, `docs/playbooks/numbers.md`)
- PDF 사양 확인: 24세션·6주, day 0/21/42 테스트 페이지, 테스트 3종(10 m·30 m·외발 홉)이 사이트 문구와 같은지 (원우 님)
- 원우 님 사진 (`site/img/coach.jpg`)
- 가이드 상세(`site/assets/guides.json`)의 챕터 목록·샘플 챕터·테스트 표: 실제 PDF와 일치하는지 (원우 님)
- Payhip 결제 후 리디렉션 URL을 `/start/`로 설정 (혜성 님, 도메인 연결 후)
- Hotjar Site ID (`site/index.html` 상단 AP_CONFIG)
