# THE GLASSHOUSE POST

[![make.fun](https://make.fun/badge/best-stealth-game-20261216-1200.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![rank](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm64-glasshouse-20261218/rank.svg)](https://make.fun/c/best-stealth-game-20261216-1200)
[![reward](https://make.fun/badge/best-stealth-game-20261216-1200/Abkhas/stealth-vm64-glasshouse-20261218/reward.svg)](https://make.fun/c/best-stealth-game-20261216-1200)

**Sprinklers wash your prints — Vera hunts the ghost.**
You are the dawn post courier crossing wet gravel between giant
fogged panes. Your muddy prints are a letter the wardens read:
Vera Vane follows them to a dotted belief ghost where she thinks
you are, while you stand hidden behind fog. Rotating sprinkler
arcs wash the prints away on a sweep timer drawn as the arc
itself, and a wiped peephole in a fogged pane lets you watch her
while the fog visibly re-forms. Two steps: lift the dawn satchel
of 12 letters, then post it unseen.

Every crossing is priced on signs in the scene before you commit:
**1 BANK 6 letters, seen 0%, keep $180 safe**, or **2 CARRY all
12 past Vera, seen 18%, $360 — caught loses the lot**, or
**3 WAIT for the sweep, toll −$20, prints washed**. No free safe
move. Four named wardens with learnable timers: Vera hunts
prints (turns 1.4 s), Otto nods off (0.8 s), Lena turns (1.4 s),
Hugo walks the panes (2.1 s). A near miss is recoverable: break
the line behind fog or spray and wary cools 76% → 18% in 6 s.
Tricks: E wipe peephole, Q seed-pod toss ×3 (noise 4), F turn
the sprinkler valve ×2 (sweep reverses).

**384 levels (48 glasshouses × 8 dawns), 1,152 medals, 20 pane
kinds** — every count summed from the campaign data by
`tools/verify.mjs`, which also runs a patience bot (wait behind
fog, cross in the spray while cones hunt the ghost, never dash)
through **all 384 levels unseen**, worst wary peak 76.0%.

Play: WASD/arrows move, Shift dash (loud), E wipe peephole,
Q seed-pod, F valve, 1 BANK, 2 CARRY, 3 WAIT, R retry, N next
level. Serve the folder and open `game/index.html` in a desktop
browser; no network, no build. Verify with `node tools/verify.mjs`;
re-render the judge screenshots with
`python3 tools/render-screenshots.py`.
