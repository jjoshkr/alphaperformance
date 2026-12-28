# 3D 히어로 시안 2개 (2026-12-28)

혜성 님 질문 "Supahero·Webzibition·GDWEB·Refero 레퍼런스로 3D 사이트를 무료로 만들 수 있나" → 답: 가능(Three.js·GSAP·Lenis 전부 무료, Netlify 무료). 유일한 비용 지점은 사실적인 제품 3D 모델(.glb)이 필요할 때뿐. 레퍼런스 4사이트는 이 환경에서 차단 → 캡처·화면 녹화로 받는다. 레퍼런스 전에 시안 방향 2개를 먼저 만들어 보여 줌.

미리보기 아티팩트: https://claude.ai/artifact/Q347SZLoVNAiTjUgCXDy97 (slug ba8b980e-6701-4065-aea0-3b69adf34a96, 버전 1798455065-2f3a) · 소스 `tools/site/3d/` (common.js, a.js, b.js, style.css, a/b/index.html). 빌드: `npm i three@0.170.0 esbuild@0.24.0` 후 `npx esbuild a.js --bundle --minify --format=iife --outfile=hero.js` (번들 약 475 KB).

| | 시안 A · Track & Gates | 시안 B · The Ball Opens |
|---|---|---|
| 장면 | 8레인 트랙이 어둠으로 뻗고, 스크롤 = 달리기. Gate 0·21·42 프레임을 차례로 통과하며 라벨 점등. 파티클 스프린트 | 지오데식 공이 회전, 스크롤하면 320 조각이 벌어지며 볼트 코어 + 숫자 0→21→42 |
| 말하는 것 | 방법론 자체(관문을 통과하는 프로그램) | 제품형 오브젝트 히어로("겉을 열면 숫자") |
| 레퍼런스 유사도 | 중(공간형) | 높음(수상작의 오브젝트 분해 문법) |
| 비용 | 0 | 0 |
| 모바일 | 선·점만 → 가장 가벼움 | 셰이더 1개 → 60fps |
| 약점 | 물체 없음, 용품 페이지와 연결 약함 | 과정 표현은 숫자뿐 |
| 확장 | 프로그램 페이지 타임라인·Gate 0 시트 트랙 그림과 같은 언어 | 용품 상세에서 실제 제품 .glb로 교체 가능 |

공통 안전장치: `prefers-reduced-motion`·데이터 절약·코어 4개 미만 기기 → 정지 배경(`body.static`). 마우스·기기 기울기 패럴랙스. 히어로만 3D, 나머지 페이지는 v5.0 그대로.

적용 시 할 일: 선택안을 `site/index.html` 히어로에 이식(기존 h1/CTA/i18n 유지, canvas만 추가), 번들은 `site/assets/hero3d.js`로 지연 로드, Lighthouse 모바일 점수 확인, 6개 언어 렌더 재확인.
