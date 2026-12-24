# 후기·케이스 파일 형식 (기간 · 과정 · 결과)

작성일 2026-12-24. GDWEB 벤치마크(웰킨 "성공사례" 섹션)에서 가져온 원칙을 우리 식으로 바꾼 것: **Before/After 사진과 별점 대신, 기간·과정·결과 서사.** 재활·스피드 콘텐츠는 "며칠 만에 이렇게"보다 "6주 동안 무엇을 했더니 수치가 이렇게"가 신뢰를 만든다.

## 1. 형식 (사이트 전체 공통)
| 칸 | 담는 것 | 예 |
|---|---|---|
| How long (기간) | 주 수, 날짜, 빈도. 프로그램이면 Gate 0 수치 | 6 weeks · Oct 6 – Nov 16 / Gate 0: 10 m 1.96 s |
| What they did (과정) | 2~4줄. 지킨 것, 빠진 것, 반복한 것. 솔직한 버전 | Missed 2 sessions in week 3, repeated Push week |
| What changed (결과) | 수치가 있으면 수치, 없으면 한 문장 | Gate 42: 10 m 1.84 s / hop 차이 5% → 2% |
| Quote (선택) | 본인 말 한 줄 | "The numbers made me keep going." |
| 이름·도시·역할·출처 | 이름(first name)·도시·포지션/연령대·"DM, with permission" | Minho · Dortmund · U-17 winger |

금지: 별점, Before/After 사진, "완치"·"보장" 류 표현, 수치 반올림·각색, 동의 없는 게시, 대가(할인·무료 제품)를 주고 받은 후기를 표시 없이 게시.

## 2. 어디에 보이나
- **프로그램 페이지 `#cases` "07 — CASE FILES"**: `site/assets/stories.json`의 `stories` 중 `type: "program"`, `consent: true`인 것. 2027 IP "Case Files" 시리즈와 같은 데이터다(롱폼 1편 = 스토리 1개).
- **제품 상세 페이지 Reviews**: `products.json` 각 제품의 `reviews` 배열. 같은 형식 `{name, place, role, period, start, process:[..], result, quote, source}`.
- 둘 다 비어 있으면 형식 설명 + "질문 3개에 DM으로 답하기" 버튼이 나온다. 가짜로 채우지 않는다.
- 렌더러는 `site/assets/site.js`의 `window.apStory` (card / empty) 하나를 공유한다.

## 3. 수집: 질문 3개 (DM 템플릿)
프로그램 (EN):
1. How long did you run it, and your Gate 0 numbers (10 m, 30 m, hop)?
2. What did the six weeks actually look like: sessions kept, skipped, repeated?
3. Your Gate 42 numbers, and the one thing you noticed on the pitch.

제품 (EN):
1. How long have you used it, and in which drills?
2. What did you actually do with it, week to week?
3. What changed: a number, a pain level, a habit?

DE: 1) Wie lange hast du es gemacht, und deine Gate-0-Zeiten (10 m, 30 m, Hop)? 2) Wie sahen die sechs Wochen wirklich aus: gemacht, ausgelassen, wiederholt? 3) Deine Gate-42-Zeiten und das Eine, das dir auf dem Platz aufgefallen ist.
ES: 1) ¿Cuánto tiempo lo hiciste y tus números de Gate 0 (10 m, 30 m, salto)? 2) ¿Cómo fueron de verdad las seis semanas: sesiones hechas, saltadas, repetidas? 3) Tus números de Gate 42 y lo único que notaste en el campo.

답을 받으면 마지막에 반드시: "Can I post this with your first name and city? (yes/no)" → yes 답장 캡처를 `docs/legal/reviews/`(로컬, git 제외)에 보관.

## 4. 추가하는 법
1. `site/assets/stories.json` → `stories` 배열에 객체 추가(`_example` 복사). `consent: true`가 없으면 안 보인다.
2. 제품 후기는 `products.json` 해당 제품 `reviews`에 같은 형식으로.
3. 수치는 받은 그대로. 단위(s, m) 붙이기. 반올림하지 않기.
4. 배포 후 상세 페이지·`/programs/#cases`에서 확인.

## 5. 법적 메모 (요약)
- EU(UCPD 2022 개정): 후기를 게시하면 "실제 구매자인지 어떻게 확인했는지"를 밝혀야 하고, 가짜·의뢰 후기는 금지. 우리는 "DM, with permission" 출처 표기 + 구매 링크 경유 확인으로 충족.
- 한국 표시광고법·공정위 추천보증 심사지침: 경제적 대가(할인·무료 제품)를 받은 후기는 그 사실을 표시. Lab 구독자 30% 할인은 후기 조건이 아니므로 표시 불필요. 만약 후기를 조건으로 무언가를 주면 그 후기에 "제품 제공" 표시.
