# 브랜드 사이트 v2 구조 (2026-12-01)

배포: `site/` 폴더 전체를 zip으로 Netlify `alpha-performance`에 드롭 (`dist/4_SITE-v2-home-shop-lab-about.zip`).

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
