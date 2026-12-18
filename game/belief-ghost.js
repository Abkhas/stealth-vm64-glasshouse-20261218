// The belief ghost: wardens never hunt you, they hunt where your
// muddy prints say you went. A warden who sees fresh prints updates
// her belief to the end of the trail; a sprinkler washing the trail
// away leaves her belief stranded at a place you no longer are.
window.BeliefGhost = (() => {
  function makeTrail() { return { prints: [], belief: null, beliefAge: 0 }; }
  function dropPrint(trail, x, y, heading, wet) {
    trail.prints.push({ x, y, heading, wet: wet ? 1 : 0.55, age: 0 });
    if (trail.prints.length > 90) trail.prints.shift();
  }
  function agePrints(trail, dt) {
    for (const p of trail.prints) p.age += dt;
    trail.prints = trail.prints.filter((p) => p.wet > 0.04);
    trail.beliefAge += dt;
  }
  // A warden reads the freshest print inside her cone and believes
  // the courier is at the trail's end, one stride past that print.
  function wardenReadsPrints(trail, warden, sees) {
    let freshest = null;
    for (const p of trail.prints) {
      if (p.wet > 0.35 && sees(p.x, p.y)) {
        if (!freshest || p.age < freshest.age) freshest = p;
      }
    }
    if (freshest) {
      trail.belief = {
        x: freshest.x + Math.cos(freshest.heading) * 46,
        y: freshest.y + Math.sin(freshest.heading) * 46,
        by: warden.short,
      };
      trail.beliefAge = 0;
      return true;
    }
    return false;
  }
  function beliefIsStale(trail) {
    return !trail.belief || trail.beliefAge > 6;
  }
  return { makeTrail, dropPrint, agePrints, wardenReadsPrints, beliefIsStale };
})();
