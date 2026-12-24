# 디자인 시스템 v4.0 (2026-12-24)

살아 있는 인벤토리는 `site/ui/`(noindex, 내비에서 링크 안 함)에서 눈으로 확인한다. 새 섹션이 필요로 하는 부품이 여기 없으면 **먼저 여기(`site.css` v4 블록 + `site/ui/`)에 추가하고** 페이지에 쓴다.

## 토큰
| 종류 | 값 |
|---|---|
| 배경 | `--bg #0A0F0C` · `--bg-2` · `--surface` · `--surface-2` |
| 글자 | `--text` · `--text-2` · `--mute` |
| 강조 | `--volt #E6FF3F`(CTA·선택 상태 한 가지 용도) · `--pro #7AA7FF` · `--player #5EEAD4` |
| 상태 | `--ok` · `--warn` · `--bad` (표·체크리스트에서만) |
| 서체 | 제목 Barlow Condensed 800 대문자, 본문 Barlow. 한국어는 Pretendard → Apple SD Gothic → Noto Sans KR 폴백, 제목 자간 0 |
| 반지름 | 카드 `--r 22px`, 내부 `--r-sm 14px`, 버튼·칩 999px |
| z-index | nav 60 · sticky CTA 70 · drawer 80 · modal 90 · toast 100 |
| 모션 | `--ease` cubic-bezier(.2,.7,.2,1), reveal/fadein/pop 0.2~0.3s, `prefers-reduced-motion`이면 끔 |

## 부품과 마크업 계약
| 부품 | 클래스 | 쓰는 곳 |
|---|---|---|
| 내비(필) | `.top nav`, `.menu-btn`, `.lang[data-lang-switch]` | 전 페이지 |
| 버튼 | `.btn` / `.ghost` / `.dark` / `.small` / `.btn-wide` | — |
| 세그먼트 | `.seg button[aria-pressed]` (player / pro) | 홈, Gear |
| 칩·탭 | `.chip[aria-pressed]`, `.tabbar[role=tablist] > .tab[role=tab]` + `.panel[role=tabpanel]` | 상세 페이지 탭 |
| 카드 | `.card`(+`.pmedia`, `.badge`), `.pcard`(가이드), `.pick`(대표), `.alt`(대안), `.row`(드로어 행) | Gear, 가이드 |
| 모달 | `<dialog class="modal">` + `.modal-head` + `.modal-body`, 열기 `[data-modal=id]`, 닫기 `[data-close]` | 사이즈 가이드, DM 템플릿 |
| 영상 모달 | `[data-video=url][data-title]` → mp4는 `<video>`, YouTube는 iframe, Instagram은 링크 안내 | 상세 갤러리, 드릴 |
| 드로어 | `<aside class="drawer">` + `.drawer-head/.drawer-body/.drawer-foot`, 열기 `[data-drawer=id]`, 스크림 자동 | My Kit, 모바일 메뉴 |
| 표 | `.table-wrap > table.table`, `td.num`, `.ok/.bad`, 첫 열 고정 | 스펙, 가격표, Gate 기록 |
| 체크리스트 | `ul.check[data-check=key] > li > label > input + span(+small)` 상태는 localStorage | Before you buy, Gate 0 |
| 막대 비교 | `.bars > .bar[style=--v]`(+`.on`) | Case File Gate 0 vs 42 |
| 스켈레톤 | `.skel`, `.skel.text`, `.skel.card` | JSON 로딩 중 |
| 토스트 | `apUI.toast(html)` | My Kit 담기 |
| 입력 | `label.field > span + input` | 무료 샘플 이메일 |
| 노트 | `p.note` | 법적 고지, 주의 |
| 스토리 | `apStory.card(r)`, `apStory.empty(kind)` | 리뷰, Case Files |
| 기타 | `.trust`(숫자 스트립), `.gates`, `.phase`, `.job`, `.kit`, `.faq`, `.steps`, `.marquee`, `.reveal` | 기존 v3.x |

## JS API (`site.js`)
- `apUI.tabs(root)`, `apUI.openTab(id)`, `apUI.open(dialogId)`, `apUI.close(dialog)`, `apUI.video(src,title,wide)`, `apUI.drawer(id,open?)`, `apUI.closeDrawers()`, `apUI.toast(html,ms)`, `apUI.checklists(root)`, `apUI.init(root)`(동적으로 넣은 마크업 뒤 호출)
- `apSegment.get/set`, `apTrack(name)`, `apStory.card/empty`, `apI18n.t/data/apply/set`, `apT()`

## 규칙
1. 볼트(`--volt`)는 한 화면에 CTA 1개 + 선택 상태에만. 장식에 쓰지 않는다.
2. 숫자는 `numbers.md` 규칙(출처 있는 것만, 내림). 표·막대의 데모 값은 `site/ui/`에만 둔다.
3. 새 문자열은 영어 원문으로 쓰고 `ko.strings.json`에 바로 추가한다(`tools/i18n/build.py --check ko`가 0이어야 커밋).
4. 사진이 없으면 `.pmedia .type`(타이포 자리표시) 또는 선 그림. 스톡 사진은 출처 표기.
5. 모바일 먼저: 390px에서 가로 스크롤이 없고, 탭바·표는 가로 스크롤 가능해야 한다.
