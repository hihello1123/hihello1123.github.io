# Design System — hihello1123.github.io

## Product Context

- **What this is:** CRT 모니터 앞에 앉아 명령어로 정보를 탐색하는 대화형 개발자 포트폴리오.
- **Who it's for:** 채용 담당자, 면접관, 개발자 동료.
- **Core impression:** "AI와 자동화 시스템을 실제로 만들어내는 개발자."
- **Project type:** GitHub Pages 기반 정적 개인 사이트.

## Aesthetic Direction

- **Direction:** 16-bit First-Person Dracula CRT Desk.
- **Decoration level:** Expressive, but restrained around readable content.
- **Mood:** 어두운 개발자 작업실에서 책상 램프와 CRT 빛으로 포트폴리오를 탐색하는 느낌. 레트로 게임보다 정교한 90년대 개발자 워크스테이션에 가깝게 간다.
- **Camera:** 살짝 위에서 내려다보는 1인칭 책상 뷰.

## Scene Composition

- 중앙 상단에 두꺼운 베젤의 CRT 모니터를 배치한다.
- CRT 화면 안에는 실제 명령어 기반 터미널을 둔다.
- 모니터 우측 하단에는 픽셀아트 포스트잇을 붙이고 연락처를 항상 노출한다.
- 하단에는 픽셀 키보드와 양손을 은근한 장식으로 둔다.
- 사용자가 입력 중일 때만 손가락이 작게 움직인다.
- 모바일에서는 키보드와 손을 축소하거나 장식 밀도를 낮추고, 터미널과 연락처 가독성을 우선한다.

## Interaction Model

- 자연어 챗봇은 첫 버전에 넣지 않는다.
- 입력은 명령어 기반으로 처리한다.
- 모르는 명령어는 에러처럼 보이되, `help`로 돌아갈 수 있게 안내한다.
- 첫 진입 시 boot log를 짧게 출력한다.

### Initial Commands

- `help`
- `summary`
- `about`
- `projects`
- `project auto-music-maker`
- `project stock-recommender`
- `project horse_collect`
- `skills`
- `github`
- `contact`
- `clear`

## Typography

- **Display/Hero:** IBM Plex Mono.
- **Terminal/UI:** IBM Plex Mono.
- **Code/Data:** JetBrains Mono as fallback.
- **Fallback stack:** `"IBM Plex Mono", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
- **Rationale:** 픽셀아트 장면 안에서도 정보 텍스트는 읽혀야 한다. 과하게 깨진 픽셀 폰트는 장식에는 좋지만 포트폴리오 본문에는 맞지 않는다.

### Type Scale

- Terminal body desktop: `16px`
- Terminal body mobile: `14px`
- Small metadata: `12px`
- Prompt/command line: same as terminal body
- Line height: `1.55`

## Color

- **Approach:** Dracula palette, role-locked to avoid visual noise.
- **Background:** `#282a36`
- **Terminal surface:** `#1f2230`
- **Current line / raised surface:** `#44475a`
- **Foreground text:** `#f8f8f2`
- **Muted text / comments:** `#6272a4`
- **Prompt / system messages:** `#8be9fd`
- **Available commands / success:** `#50fa7b`
- **Project names / highlights:** `#ffb86c`
- **User input / cursor accent:** `#ff79c6`
- **Section titles:** `#bd93f9`
- **Unknown command / error:** `#ff5555`
- **Post-it base:** `#f1fa8c`
- **Post-it ink:** `#282a36`

## Lighting

- **Direction:** Desk Lamp.
- The room stays dark, but the desk, hands, keyboard, and post-it remain visible.
- The CRT provides cool Dracula-colored glow.
- The desk lamp adds a warm, localized highlight so the scene does not feel too heavy.

## Layout

- **Approach:** Scene-first layout with terminal-first usability.
- **Desktop:** CRT monitor dominates the first viewport. Keyboard and hands sit below as secondary visual context.
- **Mobile:** Terminal remains primary. CRT frame is simplified, hands/keyboard become small decorative elements or are reduced.
- **Max terminal width:** `900px`
- **Terminal aspect ratio:** target `4:3` inside the CRT frame when viewport allows.
- **Border radius:** Use low radii only where needed; pixel-art forms should be stepped or squared.

## Pixel Art Rules

- Use 16-bit detail level: visible highlights, shadows, bevels, and object depth.
- Avoid cute 8-bit blockiness.
- Avoid modern glossy gradients that break the pixel-art illusion.
- Pixel-art objects should use hard-edged shadows and stepped geometry.
- Text may be crisp rather than pixelated when readability is at stake.

## Motion

- **Approach:** Intentional and low-noise.
- Page load: short CRT power-on flicker.
- Terminal boot: brief line-by-line output.
- Cursor: steady blink.
- Typing: subtle hand/finger loop while input is active.
- Command output: fast line reveal.
- Scanline: very subtle, never strong enough to hurt readability.
- Glitch: avoid by default. Use only as a rare micro-effect, not a constant visual style.

### Motion Timing

- Cursor blink: `900ms`
- Boot flicker: `600-900ms`
- Command line reveal: `20-35ms` per line or chunk
- Hand typing loop: `180-260ms`, active only while typing
- UI transitions: `150-250ms`

## Contact Post-it

- Position the post-it on the lower-right area of the CRT monitor frame.
- It must be visible without typing `contact`.
- It should include email and GitHub at minimum.
- The `contact` command prints the same information inside the terminal.
- On mobile, move the post-it below or partially outside the monitor so it stays readable.

## Content Hierarchy

1. Boot message and prompt.
2. Suggested command: `help`.
3. Fast recruiter path: `summary`, `projects`, `contact`.
4. Developer path: specific `project ...` commands and `github`.
5. Ambient pixel-art scene.

## Decisions Log

| Date | Decision | Rationale |
| --- | --- | --- |
| 2026-06-16 | Use command-based terminal interaction | Avoids brittle natural-language simulation and works cleanly on GitHub Pages. |
| 2026-06-16 | Use 16-bit first-person CRT desk scene | Makes the site memorable without hiding the portfolio behind a plain CLI. |
| 2026-06-16 | Keep hands and keyboard subtle | Supports the typing fantasy while preserving terminal readability. |
| 2026-06-16 | Use Dracula palette | Signals developer/editor culture while avoiding generic green-only CRT styling. |
| 2026-06-16 | Add fixed contact post-it | Keeps the primary conversion path visible even if visitors do not learn commands. |
