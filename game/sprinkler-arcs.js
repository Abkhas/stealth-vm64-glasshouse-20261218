// Rotating sprinklers: each head sweeps a bright arc of water on a
// timer you can read from the sweep itself. Prints under the arc
// wash away; a courier standing in the spray is loud but unseen
// through the mist it throws up. Turning a valve (F) reverses the
// sweep for one priced turn.
window.SprinklerArcs = (() => {
  function makeSprinkler(x, y, radius, period, phase) {
    return { x, y, radius, period, phase, direction: 1, valveTurns: 2 };
  }
  function sweepAngle(sprinkler, time) {
    const t = (time / sprinkler.period + sprinkler.phase) % 1;
    return sprinkler.direction * t * Math.PI * 2;
  }
  function secondsToSweep(sprinkler, time, targetAngle) {
    const now = sweepAngle(sprinkler, time);
    let delta = (targetAngle - now) * sprinkler.direction;
    delta = ((delta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    return (delta / (Math.PI * 2)) * sprinkler.period;
  }
  function inSpray(sprinkler, time, x, y) {
    const dx = x - sprinkler.x, dy = y - sprinkler.y;
    const dist = Math.hypot(dx, dy);
    if (dist > sprinkler.radius || dist < 14) return false;
    let diff = Math.atan2(dy, dx) - sweepAngle(sprinkler, time);
    diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    return Math.abs(diff) < 0.34;
  }
  // Wash every print the arc passes over; returns how many faded.
  function washPrints(sprinklers, time, trail, dt) {
    let washed = 0;
    for (const p of trail.prints) {
      for (const s of sprinklers) {
        if (inSpray(s, time, p.x, p.y)) {
          p.wet = Math.max(0, p.wet - dt * 0.9);
          washed++;
        }
      }
    }
    return washed;
  }
  function turnValve(sprinkler) {
    if (sprinkler.valveTurns <= 0) return false;
    sprinkler.valveTurns--;
    sprinkler.direction *= -1;
    return true;
  }
  return { makeSprinkler, sweepAngle, secondsToSweep, inSpray, washPrints, turnValve };
})();
