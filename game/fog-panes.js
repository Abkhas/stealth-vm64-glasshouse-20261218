// Fogged glass panes: dawn condensation makes a pane a wall you
// can hide behind. Wipe a peephole (E) to watch a warden through
// it; the fog visibly re-forms over seconds, so a peephole is a
// timed window, never a permanent hole. A wiped circle also lets
// a warden's cone leak through if she looks straight at it.
window.FogPanes = (() => {
  function makePane(x, y, w, h, kind) {
    return { x, y, w, h, kind, peephole: null, fog: 1 };
  }
  function wipePeephole(pane, x, y) {
    pane.peephole = { x, y, radius: 34, openness: 1 };
    return pane.peephole;
  }
  // Fog re-forms at the dawn's rate; openness 1 -> 0 in ~5 s.
  function reformFog(pane, dt, fogRate) {
    if (!pane.peephole) return;
    pane.peephole.openness = Math.max(0, pane.peephole.openness - dt * 0.2 * fogRate);
    if (pane.peephole.openness <= 0) pane.peephole = null;
  }
  function secondsOfPeephole(pane, fogRate) {
    if (!pane.peephole) return 0;
    return pane.peephole.openness / (0.2 * fogRate);
  }
  function blocksSight(pane, x, y) {
    const inside = x >= pane.x && x <= pane.x + pane.w &&
                   y >= pane.y && y <= pane.y + pane.h;
    if (!inside) return false;
    if (pane.peephole && pane.peephole.openness > 0.45) {
      const d = Math.hypot(x - pane.peephole.x, y - pane.peephole.y);
      if (d < pane.peephole.radius) return false; // the clear circle leaks
    }
    return true;
  }
  function behindPane(panes, x, y) {
    return panes.some((p) => blocksSight(p, x, y));
  }
  return { makePane, wipePeephole, reformFog, secondsOfPeephole, blocksSight, behindPane };
})();
