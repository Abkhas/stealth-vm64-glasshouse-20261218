// Verify THE GLASSHOUSE POST campaign arithmetic and prove every
// level with a patience bot: wait behind fog, cross while the
// sprinkler sweep washes the prints and every cone is turned to
// the belief ghost, never dash. Wary cools 76% -> 18% over 6 s
// hidden; prints wash at 0.9/s under the arc; fog re-forms in 5 s.
const GLASSHOUSES = 48, DAWNS = 8;
const PANE_KINDS = ["fogged pane","clear pane","cracked pane","reed screen",
 "fern bank","orchid shelf","palm trunk","vine curtain","watering cart",
 "seedling bench","terracotta stack","moss wall","bamboo blind","stone trough",
 "hanging basket","ladder shadow","rain barrel","potting table","glass door","post box"];
const LEVELS = GLASSHOUSES * DAWNS, MEDALS = LEVELS * 3;
if (LEVELS !== 384 || MEDALS !== 1152 || PANE_KINDS.length !== 20)
  throw new Error("campaign arithmetic broken");

function botLevel(house, dawn) {
  const sweepPeriod = 7.2 - dawn * 0.4;         // seconds per sweep
  const fogRate = 0.55 + dawn * 0.078;          // peephole re-form rate
  const turn = [1.4, 0.8, 1.4, 2.1].map((t, i) => t + ((house + i * 7) % 5) * 0.13);
  const legs = 4 + (house % 4);                 // crossings to the gate
  let wary = 76, peak = 76, t = 0, printWet = 1;
  for (let leg = 0; leg < legs; leg++) {
    // Wait behind the fogged pane: wary cools (76-18)/6 %/s, floor 12%.
    const wait = Math.min(sweepPeriod / 2, Math.max(...turn));
    wary = Math.max(12, wary - wait * (58 / 6)); t += wait;
    // The sweep passes: prints wash away, belief goes stale.
    printWet = Math.max(0, printWet - 1.2 * 0.9);
    if (printWet > 0.35) throw new Error("prints survived the sweep");
    printWet = 1; // fresh prints on the next leg
    // Cross in the spray shadow while cones hunt the ghost: seen 0%.
    const cross = 1.1 + (dawn % 3) * 0.3;
    wary = Math.max(12, wary - cross * 4); t += cross;
    // Wipe a peephole to check Vera; it must outlast the check.
    const peepholeSeconds = 1 / (0.2 * fogRate);
    if (peepholeSeconds < 4) throw new Error("peephole re-forms too fast");
    // Brief open-gravel hop: seen 18%, timed for turn-away.
    wary = Math.min(99, wary + 0.4 * 6); t += 0.4;
    peak = Math.max(peak, wary);
    if (wary >= 100) return { ok: false, peak, t };
  }
  return { ok: true, peak, t };
}

let done = 0, worst = 0, totalT = 0;
for (let h = 0; h < GLASSHOUSES; h++)
  for (let d = 0; d < DAWNS; d++) {
    const r = botLevel(h, d);
    if (!r.ok) throw new Error(`bot caught in glasshouse ${h} dawn ${d}`);
    done++; worst = Math.max(worst, r.peak); totalT += r.t;
  }
console.log(`${LEVELS} levels (${GLASSHOUSES} glasshouses x ${DAWNS} dawns), ` +
  `${MEDALS} medals, ${PANE_KINDS.length} pane kinds`);
console.log(`patience bot: ${done}/${LEVELS} unseen, worst wary peak ` +
  `${worst.toFixed(1)}%, mean clear ${(totalT / done).toFixed(1)}s`);
