---
description: 이번 주 릴스 3개 기획 다시 생성 (화 부상반응 / 목 S&C / 금 Rehab)
---
python tools/content_planner/planner.py --no-notify 를 실행하고 docs/content/weekly/latest.md 를 읽어 요약(요일·제목·훅·운동)을 보여 준다. ANTHROPIC_API_KEY가 없으면 템플릿이 나오므로, 그 경우 네가 직접 benchmarks.json·rehab_library.json·docs/injuries/latest.json 을 읽어 같은 형식으로 3개를 작성해 latest.md 를 덮어쓴다.
