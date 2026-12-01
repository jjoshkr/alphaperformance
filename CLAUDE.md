# Alpha Performance

이 파일은 Claude Code가 세션 시작 시 자동으로 읽는 프로젝트 안내서입니다.
claude.ai의 Alpha Performance Project에 이 레포를 컨텍스트로 추가해 두면,
프로젝트의 모든 세션이 이 파일을 읽고 같은 내용을 기준으로 작업합니다.

## 프로젝트 요약
Instagram 채널 @Alpha_football_rehab(축구 스피드·재활·코어·근력 운동)을 운영하며,
운동 프로그램 판매 비즈니스로 확장하는 프로젝트입니다. 자세한 내용은 `docs/PROJECT_CONTEXT.md` 참고.

## 공유 문서
- `docs/PROJECT_CONTEXT.md` — 프로젝트 목표, 배경, 주요 결정 사항 (양쪽 공통 기준)
- `docs/HANDOFF.md` — 채팅창 ↔ Claude Code 간 작업 인계 메모
- `docs/conversations/` — 이전 세션 대화 기록 (필요할 때 참고)
- `docs/injuries/` — 매일 자동 생성되는 부상 뉴스·재활 콘텐츠 초안 (`tools/injury_watch/`, GitHub Actions)
- `docs/playbooks/`, `docs/research/`, `docs/insights/` — 운영 가이드, 조사, 데이터 분석

## 작업 규칙
- 채팅에서 정한 결정은 `docs/PROJECT_CONTEXT.md`의 "결정 기록"에 남깁니다.
- Claude Code가 작업을 마치면 `docs/HANDOFF.md`에 무엇을 했는지, 다음 할 일을 적습니다.
- 새 세션을 시작하면 먼저 `docs/HANDOFF.md`를 확인합니다.

## 슬래시 명령 (로컬 Claude Code에서 `/ig-…`, 클라우드 세션에서는 같은 내용을 말로 요청)
- `/ig-reel <주제>` 릴스 대본 · `/ig-carousel <주제>` 캐러셀 구성 · `/ig-caption <설명>` 캡션 EN/DE/ES
- `/ig-audit <캡처/숫자>` 채널 진단 · `/ig-plan` 주간 기획 재생성 · `/ig-reply <댓글들>` 답변 초안
