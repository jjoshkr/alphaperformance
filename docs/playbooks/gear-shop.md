# 운동 용품 판매 페이지 (파트너 협업) — 구조와 운영

## 1. 구조 (한 사이트, 두 페이지)
```
alpha-performance.netlify.app/          ← 6주 프로그램 판매 (기존, Payhip 결제)
alpha-performance.netlify.app/shop/     ← 용품 페이지 (신규): 제품 카드 = 시연 영상 + 태그 + 가격 + "파트너 스토어에서 구매"
alpha-performance.netlify.app/videos/   ← 직접 올리는 mp4 (Higgsfield·릴스 원본)
alpha-performance.netlify.app/img/      ← 제품 사진
```
- 결제·배송·반품은 **파트너 스토어가 담당**하고, 우리는 제품마다 파트너 링크(제휴 코드 포함)로 보낸다. 재고·결제 시스템을 만들지 않아도 되고, 환불 분쟁도 파트너 몫이다.
- 두 페이지는 서로 연결된다: 프로그램 페이지에 "Train with the gear I use" 섹션, 용품 페이지 끝에 "Get the 6-week program" CTA.
- 링크트리 버튼: ① `🔥 6-Week Speed Program ($20)` ② `🎒 Gear I use` → `https://alpha-performance.netlify.app/shop/?utm_source=instagram&utm_medium=linktree&utm_campaign=gear`
- 릴스 캡션: "Gear in bio" / 댓글 키워드 `GEAR` → ManyChat DM으로 shop 링크 (SPEED 자동화와 같은 방식)

## 2. 파트너에게 확인할 것 (답을 받으면 바로 채움)
| 질문 | 왜 필요한가 |
|---|---|
| 제휴 링크 형식·추적 코드 (예: `?ref=alpha`) | `buy_url`에 넣어야 수수료가 잡힘 |
| 수수료율, 정산 주기, 쿠키 기간 | 수익 계산 |
| 판매 가능 국가·통화 | 팔로워가 브라질·이집트·미국·스페인·아르헨티나. 배송 안 되는 나라면 페이지에 표시 |
| 제품 사진·영상 사용 허가 | 없으면 원우 님 시연 영상만 사용 |
| 할인 코드 제공 여부 (예: ALPHA10) | 전환율에 가장 큰 영향 |
| 반품·보증 처리 주체 | 푸터 문구 확정 |

## 3. 제품 추가·수정 방법
`site/shop/index.html` 맨 위 `AP_SHOP.products`에 한 덩어리씩:
```js
{ id: "aqua-bag", name: "Aqua Bag", price: "$39",
  tagline: "한 줄 설명", used_in: ["Stability","Core"], program: true,
  buy_url: "https://partner.com/aqua-bag?ref=alpha",
  video: "../videos/aquabag.mp4",   // 또는 인스타 릴스 URL, 유튜브 URL
  image: "../img/aquabag.jpg" }
```
- `video`가 `.mp4`면 사이트에서 바로 재생, 인스타 릴스 URL이면 릴스 임베드, 유튜브면 유튜브 임베드. 비어 있으면 "Demo video coming soon".
- `buy_url`에 `REPLACE`가 남아 있으면 버튼이 "Link coming soon"으로 비활성.
- 모든 구매 클릭은 Hotjar 이벤트 `gear_buy_<id>`, 유입은 `shop_src_<utm_medium>`으로 기록 (메인 페이지와 같은 Hotjar ID를 `HOTJAR_ID`에).

## 4. 영상 연동 (Higgsfield 포함)
- **Higgsfield**: AI 영상 생성 도구. 사이트와 '연동'할 API가 필요한 게 아니라, 만든 영상을 **mp4로 내보내서** `site/videos/`에 넣고 `video: "../videos/파일.mp4"`로 가리키면 된다. 제품 소개용 짧은 비주얼(제품 회전, 분위기 컷)에 쓰고, **운동 시연은 원우 님 실사**로 — 팔로우를 만든 건 실제 시연이었다.
- **인스타 릴스**: 릴스 URL을 그대로 `video`에. 임베드라 조회수가 인스타에 쌓인다.
- 용량: mp4는 1080p 15~30초, 10MB 이하 권장(모바일). Netlify 무료 대역폭 월 100GB.
- 권장 조합: 카드 1 = 원우 님 시연 릴스, 카드 2 = Higgsfield 제품 비주얼 mp4 → 어느 쪽이 구매로 이어지는지 Hotjar로 비교.

## 5. 배포
`site` 폴더 전체를 zip으로 Netlify `alpha-performance`에 드롭 (이전과 같은 방법). shop 하위 폴더가 포함돼야 하므로 index.html 한 장만 올리면 안 된다.

## 6. 주의
- 제휴 링크 공개 문구(상단 "I may earn a commission")는 유지. 인스타 캡션에도 `#ad` 또는 "affiliate link" 표시.
- 선수 이름·사진으로 제품을 홍보하지 않는다 (초상권, 10/29 조사).
- 제품에 의료 효과를 단정하지 않는다 ("부상 예방" → "재활 운동에 사용").

## 상품 상세 페이지 (2026-12-03)
- `site/shop/item/?id=<product id>` 하나의 템플릿이 `assets/products.json`을 읽어 9개 상품 전부를 그린다. 카드의 제목·이미지·"Details →"가 여기로 연결.
- 구성: 갤러리 → 이름·가격·구매 박스 → 코치 노트 → Why it's here → How I use it(단계) → Choose the right one(구매 기준) → How buying works(파트너 스토어 결제·배송·반품 안내 3단계) → Reviews → Details → Pairs with(같은 키트·같은 카테고리).
- 데이터 필드: `why`, `how[]`, `choose[]`, `reviews[]`(실제 후기만: `{name, text, stars, source}`), `sold`(파트너 판매 수는 알 수 없으므로 null 유지).
- 실시간 카운터("watching now / viewed this week / bought")는 `config.js`의 `LIVE_URL`, `LIVE_KEY`(Supabase)가 채워질 때만 표시. 가짜 숫자 금지(EU UCPD 허위 긴급성, 한국 표시광고법). 표시 규칙: 실시간 3명 이상, 구매 10건 이상일 때만 노출.

## 임시 상품 사진 (2026-12-03)
- `site/img/gear/<id>.jpg` 9장, 위키미디어 공용에서 가져온 자유 라이선스(퍼블릭도메인·CC BY·CC BY-SA) 사진을 4:5로 잘라 넣음. 출처·라이선스는 `products.json`의 `image_credit`/`image_credit_url`에 있고 상세 페이지 갤러리 아래에 자동 표기됨(CC BY 계열은 표기 의무).
- 전부 임시. 원우 님 실제 사용 사진이나 파트너사 공식 제품 사진으로 바꿀 때 `image`를 교체하고 `image_credit`을 지우면 표기도 사라짐.
- Pexels/Unsplash/Pixabay는 API 키 없이는 차단되어 쓰지 못함. 키를 받으면 더 나은 사진으로 교체 가능.

## 큐레이션 압축 (2026-12-24, 사이트 v3.3)
GDWEB 벤치마크 "더 기어샵"(소수 브랜드 큐레이션 + 스토리) 원칙을 적용. 9개 제품은 그대로, 보여주는 방식을 압축.

- 없앤 것: 카테고리 원형 6개, BEST ITEMS 탭 3개, 필터 바(칩 4개 + 카운트), "Browse everything" 전체 그리드. 9개짜리 매장에 필터는 과했음.
- 새 구조: 히어로("Nine pieces. Nothing else.") → 신뢰 스트립(9 pieces · 4 jobs · 1 pick per job · 0 required) → **Start with three**(기존 두 키트, 맨 위로) → **One pick per job**(`#gear`): job 4개마다 대표 1개(큰 `.pick` 카드: why 전문·used_in·가격·구매·상세 링크) + 대안 1~2개(`.alt` 한 줄) → 영상 클립 → 규칙 4개(Used, or gone 추가) → 프로그램 CTA.
- job 정의는 `products.json`의 `jobs` 배열: `grip`(그립 삭스 / 헤어밴드), `home-rehab`(매트 / TRX), `landing`(밸런스 디스크 / 무릎 밴드), `load`(아쿠아백 / 메디신볼·ViPR). 세그먼트(I play / I coach)는 숨기지 않고 **순서만** 바꿈(코치면 `load`가 맨 위).
- 새 제품은 반드시 어느 job의 pick 또는 also에 넣어야 페이지에 보임. job이 5개를 넘으면 압축 원칙이 깨지므로 기존 job을 합치거나 제품을 뺀다.
- 추적 이벤트 추가: `gear_alt_<id>`(대안 클릭), `gear_kit_<id>`(키트 클릭). 기존 `gear_buy_<id>` 유지.
- 상세 페이지(`/shop/item/`)와 홈·프로그램의 shop 링크(`shop/`, `shop/?for=pro`, `#gear`)는 그대로 동작.

## 상세 페이지 v2 (site v4.3, 2026-12-24)
섹션 순서(위→아래): ① 브레드크럼 + Job 태그(대표/대안 표시) + "프로그램 사용" 배지 → ② 갤러리(`images[]` 썸네일, `video`가 있으면 Play clip 모달; mp4·YouTube·Instagram 링크 모두 처리) → ③ 구매 박스(가격·파트너·구매·**My Kit 담기**·판매/결제/반품 3칸) → ④ 코치 노트(KO는 `coach_note`, EN은 `coach_note_en`) → ⑤ 탭: How I use it(`how`, 항목에 `{text, video}`를 주면 Clip 버튼) · Choose(`choose`) · Reviews(스토리 형식) · Details(`.table`, 기본 5행 + `specs[[k,v]]`) → ⑥ Before you buy 체크리스트(공통 2 + 제품별 `before[]`, 체크 상태 저장) → ⑦ Used in(용도·프로그램·가이드·키트·Lab 링크) + Ask the coach(DM 템플릿 복사 모달) → ⑧ Pairs with → ⑨ FAQ(`faq_gear`) + 제휴 고지.
- 제품 JSON에 새로 생긴 필드: `coach_note_en`, `before[]`, 선택 `images[]`, `specs[]`, `how[].video`. 루트에 `faq_gear`.
- My Kit: `apKit`(localStorage `ap:kit`)에 id만 저장. 드로어 UI는 v4.4(Gear Flow)에서.
