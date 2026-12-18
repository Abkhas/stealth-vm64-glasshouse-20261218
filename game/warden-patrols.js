// Warden patrols and the wary meter: a cone that catches you
// raises wary, breaking the line lets it cool 76% -> 18% over 6 s
// behind fog or spray. A near miss is recoverable, never instant:
// caught is only at 100%, and every warden turns on a learnable
// timer printed beside her.
window.WardenPatrols = (() => {
  function makeWarden(spec, x, y, facing) {
    return { ...spec, x, y, facing, wary: spec.wary, state: "patrol",
             turnTimer: spec.turnSeconds, homeX: x, homeY: y };
  }
  function angleDiff(a, b) {
    return Math.atan2(Math.sin(a - b), Math.cos(a - b));
  }
  function inCone(warden, x, y) {
    const dx = x - warden.x, dy = y - warden.y;
    if (Math.hypot(dx, dy) > warden.coneLength) return false;
    return Math.abs(angleDiff(Math.atan2(dy, dx), warden.facing)) < warden.coneHalf;
  }
  // One tick of detection: seen raises wary fast, hidden cools it
  // at the printed rate, and the state names what she will do next.
  function tickWary(warden, seen, dt) {
    if (seen) {
      warden.wary = Math.min(100, warden.wary + dt * 34);
      warden.state = warden.wary > 70 ? "hunts prints" : "wary";
    } else {
      warden.wary = Math.max(12, warden.wary - dt * (58 / 6));
      warden.state = warden.wary > 40 ? "losing interest" : "patrol";
    }
    return warden.wary >= 100;
  }
  function tickTurn(warden, dt) {
    warden.turnTimer -= dt;
    if (warden.turnTimer <= 0) {
      warden.facing += Math.PI * 0.72;
      warden.turnTimer = warden.turnSeconds;
      return true;
    }
    return false;
  }
  function huntBelief(warden, belief, dt) {
    if (!belief) return;
    const want = Math.atan2(belief.y - warden.y, belief.x - warden.x);
    warden.facing += angleDiff(want, warden.facing) * Math.min(1, dt * 2.2);
    warden.state = "hunts prints";
  }
  return { makeWarden, inCone, tickWary, tickTurn, huntBelief, angleDiff };
})();
