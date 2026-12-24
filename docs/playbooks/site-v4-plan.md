# 사이트 v4 구성안 — Header → Product Page 중심 (2026-12-24, 컨펌 대기)

기준 자료: Mobbin식 분류 3장(Flows / UX Patterns / UI Elements). 우리 도메인(피트니스·퍼포먼스·재활)과 현재 사이트(v3.5: 홈·프로그램·Gear·상세·Lab·Coach, 정적 사이트 + Payhip + 파트너 스토어)에 맞게 걸러냄.

## 0. 전제 (바뀌면 구성이 달라지는 결정)
| 결정 | 제안 | 이유 |
|---|---|---|
| 계정/로그인 | **없음** (정적 사이트 유지) | 용품은 파트너 스토어 결제, PDF는 Payhip. 로그인·비밀번호 재설정·계정 삭제 Flow 전부 불필요. Lab 회원제는 플랫폼(Payhip/Instagram 구독) 쪽에서 처리 |
| 장바구니 | **우리 쪽엔 없음**, 대신 "My Kit"(담아두기, 브라우저 저장) | 결제가 외부라 진짜 카트는 불가. 담아둔 것을 파트너 링크 묶음으로 열어 주는 수준 |
| 언어 | **EN + KO** (2026-12-24 결정), 이후 DE·ES·JA·ZH 확장 | 한 HTML에 언어 사전을 입혀 교체(`assets/i18n/`). 새 언어 = 사전 파일 하나 추가 |
| 디자인 | 기존 v3 시스템 유지 (다크 #0A0F0C + 볼트 #E6FF3F, Barlow Condensed, 필 내비, 벤토) + 컴포넌트 인벤토리로 통일 | 새 페이지도 같은 토큰·컴포넌트만 사용 |

## 1. Flows 중 우리에게 해당하는 것
| Flow (사진) | 우리 버전 | 지금 상태 |
|---|---|---|
| Signing Up & Onboarding | 계정 대신 **온보딩 = 목표 고르기**: "I play / I coach" + 3문항 "Find my pick/guide" | 세그먼트 토글만 있음 |
| Subscribing | Lab 구독($4.99) + 무료 Gate 0 테스트 시트 받기(이메일/텔레그램) | Lab 페이지만, 무료 리드마그넷 없음 |
| Adding to Cart | **My Kit 드로어**: 제품 담기 → 합계(가격 있을 때만) → 파트너 링크 한 번에 열기 | 없음 |
| Chatting & Messaging | **Ask the coach**: 제품/가이드 맥락이 들어간 DM 템플릿 복사 → IG DM | 버튼만 있음 |
| Booking | (후순위) 월 1회 라이브 폼체크 신청, 1:1 온라인 코칭 | 없음 |
| Personalizing | 세그먼트, 단위(m/s 고정), 부상 부위 선택 | 세그먼트만 |
| Uploading & Downloading | PDF 다운로드 후 "시작하기" 페이지, 폼체크용 클립 제출 안내 | 없음 |
| 제외 | Logging In, Resetting Password, Deleting Account, Money Transferring, Media/Design Editing | 계정·결제 없음 |

## 2. UX Patterns 중 넣을 것
| Pattern | 어디에 | 비고 |
|---|---|---|
| Testimonials / Reviews & Rating | Case Files, 제품 리뷰 (기간·과정·결과, 별점 없음) | **완료(v3.4)** |
| Stats | Gate 0→42 수치, trust 스트립 | 완료. Case File에 **Line/Bar Chart** 추가 예정 |
| Checklist & To Do | 제품 상세 "Before you buy" 체크리스트, Gate 0 테스트 체크리스트, 세션 체크리스트(PDF) | 신규 |
| Shopping | 상세 페이지 v2: 갤러리(사진+릴스 모달), 스펙 표, 탭(How I use / Choose / Reviews), 고정 구매바, Pairs with, My Kit | 일부 있음 |
| Billing & Plans / Payment Method | 가이드 라이브러리의 가격표(단품 vs 번들 vs Lab), "결제는 Payhip(카드·PayPal)" 설명 | Lab 비교표만 |
| Trial & Freemium | **무료 샘플**: Gate 0 테스트 시트 PDF, 가이드 1챕터 미리보기 | 신규, PDF 판매의 핵심 |
| Filter & Sorting / Searching | 용품엔 안 씀(9개 큐레이션). 가이드가 6개 넘으면 부상 부위 필터만 | 보류 |
| Activity & Notification Feed | 홈 "From the reels" + 인저리 워치 최신 3건 | 부분 |
| Article & Text | Injury Decoded 글, 가이드 샘플 챕터 페이지 | 신규(2단계) |
| 제외 | Dark Mode 토글(다크 전용), Money Transfer, Audio Player | — |

## 3. UI Elements 매핑
| Element | 쓰는 곳 |
|---|---|
| Navigation Bar | **헤더 재설계**: Program · Gear · Guides(신규) · Lab · Coach + 세그먼트 + CTA, 스크롤 시 축소 |
| Sidebar & Drawer | 모바일 메뉴 드로어, My Kit 드로어 |
| Dialog & Modal Window | 영상 모달(릴스), 사이즈/무게 가이드, DM 템플릿 복사 모달 |
| Tabs | 제품 상세(How I use / Choose / Reviews / Details), 가이드 상세(What's inside / Sample / FAQ) |
| Table | 스펙 표, 가격표(단품·번들·Lab), Gate 0/21/42 기록표 |
| Line & Bar Chart | Case File 수치(Gate 0 vs 42), 테스트 기록 |
| Cards & Tiles, Footer, Toolbar(고정 구매바), Animation | 있음, 통일만 |
| Skeleton | products.json/stories.json 로딩 중 자리 표시 |
| Illustration / 3D | 드릴 다이어그램(선 그림), 상세 페이지 "어디에 쓰나" 그림 — 사진 없을 때 대체 |
| 제외 | Color Picker, Map(대면 코칭 지도는 후순위) |

## 4. 용품(Gear) 제품 페이지 v2 — 필요한 섹션
1. 브레드크럼 + Job 태그("Job 3 · Ankle & knee landing") + "In the program" 배지
2. 갤러리: 사진 1~3 + 릴스(모달 재생), 플레이스홀더면 출처 표기
3. 구매 박스: 가격·파트너명·구매 버튼·"Add to My Kit"·배송/반품 한 줄, 고정 구매바(모바일)
4. 코치 노트(왜 이것인지) — 기존 `why`
5. 탭: **How I use it**(드릴 3개, 각 영상/세트·횟수) · **Choose the right one**(사이즈·무게·재질 체크) · **Reviews**(기간·과정·결과) · **Details**(스펙 표)
6. **Before you buy 체크리스트**: "맨몸 버전으로 먼저 2주 해봤나", "프로그램 몇 주차에 필요한가", 대안 제품
7. "Used in": 프로그램·가이드의 어느 세션에 나오는지 → 해당 페이지 링크
8. Pairs with(같은 Job의 대안·키트) + "Ask the coach about this" (DM 템플릿)
9. FAQ 3개 + 제휴 고지

## 5. PDF 전자책(Guides) — 2단계에서 논의할 것 (지금은 목록만)
- **Guides 라이브러리** 페이지: 6-Week Speed($20), Hamstring/Groin/Ankle Return-to-Sprint($15, 출시 예정), 번들, Lab 비교 가격표
- **가이드 상세 템플릿**: 표지, 누구를 위한 것, What's inside(목차), 샘플 챕터(무료), Gate/테스트 설명, Case Files, FAQ, 환불 불가 고지, Payhip 결제
- **무료 샘플 Flow**: Gate 0 테스트 시트 받기(이메일/텔레그램) → 후속 메시지 → 구매
- **구매 후 페이지**: 다운로드 안내, 첫 주 시작법, Gate 0 기록표, DM 질문
- 필요한 자산: 표지 이미지(통일 템플릿), 목차, 샘플 PDF

## 6. 진행 순서 (2026-12-24 컨펌됨)

| ⓪ | 언어 레이어 EN/KO (`assets/i18n.js` + `ko.strings.json`, 내비·푸터 전환 버튼) | 전 페이지 | 중 | ✅ |
|---|---|---|---|---|
| 순서 | 작업 | 산출물 | 크기 |
|---|---|---|---|
| ① ✅ v4.1 | 디자인 통일: 컴포넌트 인벤토리 + 토큰 정리(`site.css` 정리, 탭·모달·드로어·표·스켈레톤 공용 컴포넌트) | `docs/playbooks/design-system.md`, CSS | 중 |
| ② ✅ v4.2 | 헤더/내비 재설계(Guides 메뉴 추가, 모바일 드로어, 축소 헤더) + 푸터 통일 | 전 페이지 | 소 |
| ③ ✅ v4.3 | Gear 제품 상세 v2 (위 4번 9개 섹션, 탭·모달·스펙 표·체크리스트) | `shop/item/` | 대 |
| ④ ✅ v4.4 | Gear Flow: Find my pick 3문항, My Kit 드로어, Ask the coach 템플릿 | `shop/` | 중 |
| ⑤ ✅ v4.5 | Guides 라이브러리 + 가이드 상세 템플릿 + 무료 샘플 + 구매 후 페이지 (PDF 2단계, 논의 후) | `guides/` 신규 | 대 |
| ⑥ | 공용 UX 마감: Case File 차트, 스켈레톤, 알림 피드 | 전 페이지 | 소 |

③과 ⑤는 각각 시작 전에 섹션 구성을 한 번 더 확인받고 진행. → 2026-12-24 사용자가 "제안한 순서대로 진행"을 요청해 ①~⑤를 그 순서로 구현(커밋 v4.1~v4.5). 섹션 구성은 이 문서 기준.
