# gloamtide-tackle

**Gloamtide** · One lantern, six species, and 150 seconds to earn 1,800 gold.

[![make.fun · best-fishing-game-20261213-1200](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/zoejx1026/gloamtide-tackle/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/zoejx1026/gloamtide-tackle/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200?utm_source=github&utm_medium=readme&utm_campaign=best-fishing-game-20261213-1200)

![Crownfin on the line](screenshots/1-fight.jpg)

## Fish the bay

Open game/index.html in desktop Chrome. The game runs offline with no installation.

1. Hold the mouse button or Space and release as the marker crosses gold. A precise cast adds 25% and improves the species pool.
2. Wait for **BITE**, then tap. Pressing early scares away the fish.
3. Hold to reel, easing off on surges. Full tension snaps the line. Leaving the reel slack until progress hits zero loses the hook.
4. Each successive catch adds 15% up to 75%. With three catches in a row, hit the deep shoal for a guaranteed Crownfin.

Press L to pause and inspect the tide book. M toggles sound. Press R after the bell to restart. Biggest weights and the high score save locally where browser storage is available.

## Package the entry

From the repository root in PowerShell with Node 22.18 or newer, choose a fresh output directory and run

```powershell
$env:MAKEFUN_OUTPUT_DIR = "$PWD/out"
node main.ts
```

The grader uses /output by default. The supplied dossier library in vendor is unchanged. All artwork is drawn on Canvas and the sounds come from Web Audio oscillators.

