// THE GLASSHOUSE POST engine: a dawn courier crosses wet gravel
// between giant fogged panes. Sprinkler arcs wash your muddy
// prints away on a sweep timer drawn as the arc itself; Vera
// hunts the dotted belief ghost your prints point to, not you;
// wipe a peephole in a fogged pane and watch her through it while
// the fog re-forms. Lift the dawn satchel, then bank 6 letters
// safe or carry all 12 past Vera — caught loses the lot.
(() => {
  const C = window.GlasshouseCampaign, B = window.BeliefGhost;
  const S = window.SprinklerArcs, F = window.FogPanes;
  const W = window.WardenPatrols, P = window.PostEconomy;
  const X = window.CodexAlmanac;
  const canvas = document.getElementById("board");
  const ctx = canvas.getContext("2d");
  const keys = {};
  let levelIndex = 163, state = null, last = performance.now();

  function newLevel(index) {
    const level = C.levelAt(index);
    const wardens = C.WARDENS.map((spec, i) => W.makeWarden(spec,
      [720, 180, 520, 860][i], [150, 470, 120, 430][i],
      [2.6, -0.6, 1.8, -2.2][i]));
    return {
      level, time: 0, purse: 0, letters: 0, satchel: false,
      player: { x: 120, y: 520, heading: -0.7, speed: 150 },
      wardens, trail: B.makeTrail(), printTimer: 0, pods: 3,
      sprinklers: [S.makeSprinkler(300, 330, 210, level.dawn.sprinklerPeriod, 0.1),
                   S.makeSprinkler(760, 380, 190, level.dawn.sprinklerPeriod, 0.55)],
      panes: [F.makePane(400, 250, 150, 210, "fogged pane"),
              F.makePane(620, 90, 120, 170, "fogged pane"),
              F.makePane(150, 150, 130, 180, "reed screen")],
      waryPeak: 76, over: null, message: "Lift the dawn satchel by the orchid shelf.",
    };
  }
  state = newLevel(levelIndex);
  F.wipePeephole(state.panes[0], 470, 340);

  addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
    if (e.key === "r" || e.key === "R") state = newLevel(levelIndex);
    if (e.key === "n" || e.key === "N") { levelIndex = (levelIndex + 1) % C.levelCount; state = newLevel(levelIndex); }
    if (e.key === "e" || e.key === "E") {
      const pane = state.panes.find((p) => Math.hypot(state.player.x - (p.x + p.w / 2), state.player.y - (p.y + p.h / 2)) < 190);
      if (pane) { F.wipePeephole(pane, state.player.x + 40, state.player.y - 30); state.message = "Peephole wiped — fog re-forms in 5 s."; }
    }
    if ((e.key === "q" || e.key === "Q") && state.pods > 0) {
      state.pods--; state.trail.belief = { x: state.player.x - 220, y: state.player.y - 160, by: "pod" };
      state.message = "Seed-pod clatters — wardens hunt the noise.";
    }
    if (e.key === "f" || e.key === "F") {
      if (S.turnValve(state.sprinklers[0])) state.message = "Valve turned — the sweep reverses.";
    }
    if (e.key === "1" && state.satchel) finish("BANK");
    if (e.key === "2" && state.satchel) finish("CARRY");
    if (e.key === "3") { const r = P.settle("WAIT", false, state.purse); state.purse = r.purse; state.message = r.note; }
  });
  addEventListener("keyup", (e) => { keys[e.key.toLowerCase()] = false; });

  function finish(move) {
    const caught = state.wardens.some((w) => w.wary >= 100);
    const r = P.settle(move, caught, state.purse);
    state.purse = r.purse;
    const g = X.gradeRun({ waryPeak: state.waryPeak, seconds: state.time,
      parSeconds: state.level.parSeconds, letters: move === "CARRY" ? 12 : 6 });
    state.over = `${r.note} · purse $${state.purse} · grade ${g.grade} (${g.score}) — N next, R retry`;
  }

  function tick(dt) {
    if (state.over) return;
    state.time += dt;
    const p = state.player;
    let dx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
    let dy = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
    const dash = keys.shift ? 1.7 : 1;
    if (dx || dy) {
      const n = Math.hypot(dx, dy); dx /= n; dy /= n;
      p.heading = Math.atan2(dy, dx);
      p.x = Math.max(30, Math.min(994, p.x + dx * p.speed * dash * dt));
      p.y = Math.max(90, Math.min(600, p.y + dy * p.speed * dash * dt));
      state.printTimer -= dt;
      if (state.printTimer <= 0) { B.dropPrint(state.trail, p.x, p.y, p.heading, true); state.printTimer = dash > 1 ? 0.16 : 0.3; }
    }
    if (!state.satchel && Math.hypot(p.x - 300, p.y - 180) < 44) {
      state.satchel = true; state.letters = 12;
      state.message = "Satchel lifted: BANK 6 safe (1) or CARRY 12 past Vera (2).";
    }
    S.washPrints(state.sprinklers, state.time, state.trail, dt);
    B.agePrints(state.trail, dt);
    for (const pane of state.panes) F.reformFog(pane, dt, state.level.dawn.fogRate);
    const hidden = F.behindPane(state.panes, p.x, p.y) ||
      state.sprinklers.some((s) => S.inSpray(s, state.time, p.x, p.y));
    for (const w of state.wardens) {
      const sees = !hidden && W.inCone(w, p.x, p.y);
      if (W.tickWary(w, sees, dt)) { finish("CARRY"); return; }
      state.waryPeak = Math.max(state.waryPeak, w.wary);
      const read = B.wardenReadsPrints(state.trail, w, (x, y) => W.inCone(w, x, y));
      if (read || (state.trail.belief && !B.beliefIsStale(state.trail))) {
        W.huntBelief(w, state.trail.belief, dt);
      } else W.tickTurn(w, dt);
    }
  }

  function draw() {
    ctx.fillStyle = "#dcefe4"; ctx.fillRect(0, 0, 1024, 640);
    ctx.fillStyle = "#f3e2b8"; ctx.fillRect(0, 300, 1024, 340);
    for (const pane of state.panes) {
      ctx.fillStyle = "rgba(190,225,235,0.85)"; ctx.fillRect(pane.x, pane.y, pane.w, pane.h);
      ctx.strokeStyle = "#2e6f6a"; ctx.lineWidth = 5; ctx.strokeRect(pane.x, pane.y, pane.w, pane.h);
      if (pane.peephole) {
        ctx.beginPath(); ctx.arc(pane.peephole.x, pane.peephole.y,
          pane.peephole.radius * pane.peephole.openness, 0, 7);
        ctx.fillStyle = "#fff7dd"; ctx.fill(); ctx.stroke();
      }
    }
    for (const s of state.sprinklers) {
      const a = S.sweepAngle(s, state.time);
      ctx.beginPath(); ctx.moveTo(s.x, s.y);
      ctx.arc(s.x, s.y, s.radius, a - 0.34, a + 0.34); ctx.closePath();
      ctx.fillStyle = "rgba(70,170,230,0.35)"; ctx.fill();
      ctx.beginPath(); ctx.arc(s.x, s.y, 12, 0, 7); ctx.fillStyle = "#2456a6"; ctx.fill();
    }
    for (const pr of state.trail.prints) {
      ctx.beginPath(); ctx.ellipse(pr.x, pr.y, 9, 5, pr.heading, 0, 7);
      ctx.fillStyle = `rgba(90,58,32,${0.25 + pr.wet * 0.65})`; ctx.fill();
    }
    if (state.trail.belief) {
      ctx.setLineDash([6, 6]); ctx.strokeStyle = "#b4232a"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(state.trail.belief.x, state.trail.belief.y, 26, 0, 7); ctx.stroke();
      ctx.setLineDash([]);
    }
    for (const w of state.wardens) {
      ctx.beginPath(); ctx.moveTo(w.x, w.y);
      ctx.arc(w.x, w.y, w.coneLength, w.facing - w.coneHalf, w.facing + w.coneHalf);
      ctx.closePath(); ctx.fillStyle = "rgba(220,38,38,0.30)"; ctx.fill();
      ctx.beginPath(); ctx.arc(w.x, w.y, 24, 0, 7); ctx.fillStyle = w.coat; ctx.fill();
      ctx.fillStyle = "#fff"; ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center";
      ctx.fillText(`${w.short} ${Math.round(w.wary)}%`, w.x, w.y - 34);
    }
    const p = state.player;
    ctx.beginPath(); ctx.arc(p.x, p.y, 22, 0, 7); ctx.fillStyle = "#0d6e6e"; ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "bold 14px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("YOU", p.x, p.y + 5);
    ctx.fillStyle = "#173a3a"; ctx.font = "bold 24px sans-serif"; ctx.textAlign = "left";
    ctx.fillText(`THE GLASSHOUSE POST · Level ${levelIndex + 1} of ${C.levelCount} · ${state.level.title}`, 18, 36);
    ctx.font = "17px sans-serif";
    ctx.fillText(state.over || state.message, 18, 64);
    ctx.fillText("WASD move · Shift dash (loud) · E wipe peephole · Q seed-pod · F valve · 1 BANK 6 · 2 CARRY 12 · 3 WAIT · R retry · N next", 18, 624);
  }
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    tick(dt); draw(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
