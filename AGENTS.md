# Fire Project Agent Rules

## Goal
Run Codex in isolation so Codex work does not affect Claude runtime/config.

## Isolation rules
- Never write `%USERPROFILE%\.claude*` or `E:\Fire Project\.claude\`, or run `claude` CLI unless asked.

## Start-of-session
1. `powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\start-codex-isolated.ps1`
2. `npm run adsense:keepalive` (on `invalid_grant`, run `npm run adsense:auth-url` and ask only for the OAuth redirect URL).

## One-way MCP import (manual, Claude -> Codex only)
`powershell -NoProfile -ExecutionPolicy Bypass -File .\scripts\sync-claude-codex-mcp.ps1 -WorkspacePath "E:\Fire Project"`

## Source of truth
- Codex runtime config: `%USERPROFILE%\.codex\config.toml`
- Project operating rules: `CLAUDE.md`, `PROGRESS.md`, and `docs/`


<!-- dopabrain-ui:v1 -->
## DopaBrain 디자인 유지
이 프로젝트의 UI, 페이지, CSS, 번역 레이아웃, 반응형, 화면 검수 작업을 시작할 때 프로젝트 루트의 .agents/skills/dopabrain-ui/SKILL.md 또는 .claude/skills/dopabrain-ui/SKILL.md 중 설치된 파일을 읽고 적용한다. 새 화면에도 승인된 홈의 공통 토큰과 구성요소를 사용한다. 전체 사이트 요청에서는 모든 진입점과 화면 상태를 추적하고 누락·미검증 내역을 보고한다. 새 기능 한 건에서는 해당 기능 범위만 변경한다.
<!-- /dopabrain-ui -->
