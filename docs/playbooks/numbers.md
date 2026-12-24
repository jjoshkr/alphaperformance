# 숫자 대장 (사이트에 보이는 모든 숫자와 그 근거)

작성일 2026-12-24. 원칙은 GDWEB 벤치마크(티케이병원 "16,000건", 자생 "21개 분원")에서 가져옴: **숫자는 신뢰를 만들지만, 검증 안 되는 숫자 하나가 전부를 무너뜨린다.** 사이트의 숫자는 아래 네 출처 중 하나여야 한다.

1. **상품 사양** — PDF에 실제로 들어 있는 것 (세션 수, 주 수, 테스트 날)
2. **설정값 1곳** — `site/assets/config.js` (팔로워 수, 확인 날짜)
3. **데이터 파일에서 계산** — `products.json`, `stories.json` (제품 수, job 수, 키트 합계)
4. **동의 받은 실제 사례** — Case File·리뷰 안의 수치 (`docs/playbooks/reviews.md`)

마케팅용 추정치("400K views", "Under $60"), 존재하지 않는 상품 가격("$49"), 모르는 PDF 분량("30–60 pages")은 2026-12-24에 모두 제거했다.

## 대장

| 숫자 | 어디에 | 출처 | 검증 방법 | 바꾸는 곳 |
|---|---|---|---|---|
| 24 sessions, 6 weeks, 4 sessions/week | 홈, 프로그램, 숍 CTA | 상품 사양 | PDF 목차와 대조 (**원우 님 확인 필요**: 24회·6주 맞는지) | 각 페이지 본문 |
| Gate 0 · 21 · 42 (3 tests) | 프로그램 전반 | 상품 사양 | PDF에 day 0/21/42 테스트 페이지가 있어야 함 (**확인 필요**, 특히 day 21) | 프로그램 페이지 |
| First 3 Steps Test = 10 m, 30 m, single-leg hop | 프로그램 | 상품 사양 | PDF 테스트 프로토콜과 동일해야 함 | 프로그램 페이지, 2027 IP 문서 |
| 21K+ followers | 홈 trust, 프로그램 trust·proof 타일 | 설정값 | 인스타 프로필 수치를 **내림**해서 표기. 확인 날짜 함께 저장 | `config.js` FOLLOWERS / FOLLOWERS_CHECKED (한 곳) |
| $20 (program), $15 (guides, coming soon) | 홈, 프로그램 | 가격 결정 | Payhip 상품 가격과 일치 | 페이지 본문 + Payhip |
| $4.99 / month, 30% off guides | 홈, 랩, 프로그램 | 가격 결정 (랩 미출시) | 출시 시 구독 플랫폼 가격과 일치시킬 것 | 랩·홈 본문 |
| $15–20 once (랩 비교표) | 랩 | 가격 결정 | 위 두 가격의 범위. 새 상품 생기면 갱신 | `lab/index.html` 표 |
| 9 pieces, 4 jobs, 1 pick, 0 required | 숍 히어로·trust | 데이터에서 계산 | `products.json`의 products·jobs 길이를 페이지가 자동 계산 | 자동 (숫자 손대지 말 것) |
| 키트 합계 금액 | 숍 키트 타일 | 데이터에서 계산 | 세 제품 가격이 전부 숫자일 때만 "About $NN for all 3" 표시, 아니면 숨김 | 자동 |
| 3–5 kg (medicine ball) | 숍 | 상품 사양 | 파트너 상품 페이지 스펙 | `products.json` |
| 14 days (EU returns) | 상세 페이지 구매 절차 | 법령 (EU 소비자권리지침 철회권 14일) | 파트너 스토어 정책이 더 짧으면 문구 수정 | `shop/item/index.html` |
| 15–20 min, 3–5 clips live, 1–6 pages/week | 랩 | 약속(제공 범위) | 출시 후 실제 제공량과 맞는지 월 1회 점검 | `lab/index.html` |
| Coaching a Korea U-20 international | 홈, 프로그램, about | 사람에 관한 주장 | **선수·보호자 동의** 전까지 이름·사진 없음. 동의 못 받으면 "a youth international"로 완화 | 3개 페이지 (PROJECT_CONTEXT 확인 필요 항목) |
| Ex-UDT, rehab studies, years as PT | about, 프로그램 proof | 코치 경력 | 원우 님 본인 확인. 연수(years)는 숫자로 쓰지 않음 | about |
| © 2026 | 푸터 | 연도 | 매년 1월 갱신 | 전 페이지 푸터 |

## 금지
- 조회수·좋아요·판매량을 추정으로 쓰지 않는다. 판매량은 Payhip webhook → Supabase 카운터가 붙은 뒤, 실제 10건 이상일 때만 (`docs/playbooks/gear-shop.md`).
- "N명이 효과를 봤다", "N% 빨라진다" 같은 결과 수치는 Case File 안에서 개인 사례로만.
- 반올림은 항상 내림. 21,480 → "21K+", 24,900 → "24K+".

## 점검 루틴
- 월초: 팔로워 수 확인 → `config.js` 두 값 갱신 → 배포.
- 상품·가격이 바뀔 때: 이 표에서 해당 행을 먼저 고치고 페이지를 고친다.
