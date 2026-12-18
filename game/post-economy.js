// The post economy: every crossing is priced before you commit.
// BANK 6 letters at the near post box, seen 0%, keep $180. CARRY
// all 12 past Vera to the far gate, seen 18%, $360 — caught loses
// the lot. WAIT for the sprinkler sweep, toll -$20, prints washed.
// No free safe move; the prices are printed on the signs in scene.
window.PostEconomy = (() => {
  const BANK = { key: "1", verb: "BANK", letters: 6, seen: 0, dollars: 180 };
  const CARRY = { key: "2", verb: "CARRY", letters: 12, seen: 18, dollars: 360 };
  const WAIT = { key: "3", verb: "WAIT", toll: -20 };
  function priceMoves(sweepSeconds) {
    return [
      { ...BANK, line: `seen ${BANK.seen}% · keep $${BANK.dollars}` },
      { ...CARRY, line: `seen ${CARRY.seen}% · $${CARRY.dollars} · caught = lose all` },
      { ...WAIT, line: `toll -$20 · sweep in ${sweepSeconds.toFixed(1)} s · prints washed` },
    ];
  }
  function settle(move, caught, purse) {
    if (caught) return { purse: 0, note: "caught — the satchel is lost" };
    if (move === "BANK") return { purse: purse + BANK.dollars, note: "6 letters posted safe" };
    if (move === "CARRY") return { purse: purse + CARRY.dollars, note: "12 letters past Vera" };
    return { purse: Math.max(0, purse + WAIT.toll), note: "waited for the sweep" };
  }
  const TRICKS = [
    { key: "E", name: "wipe peephole", cost: "fog re-forms 5 s" },
    { key: "Q", name: "seed-pod toss x3", cost: "noise 4" },
    { key: "F", name: "turn sprinkler valve x2", cost: "sweep reverses" },
  ];
  return { BANK, CARRY, WAIT, TRICKS, priceMoves, settle };
})();
