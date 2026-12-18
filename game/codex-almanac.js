// The glasshouse almanac and grade book: campaign counts, the
// eight dawns in order, warden habits, and the S-grade rules.
// Patience pays: wary peak, seconds, and letters posted decide
// the grade, and the best runs are kept per glasshouse.
window.CodexAlmanac = (() => {
  function gradeRun({ waryPeak, seconds, parSeconds, letters }) {
    let score = 100 - Math.max(0, waryPeak - 40) * 0.7
      - Math.max(0, seconds - parSeconds) * 1.4
      + (letters - 6) * 2;
    score = Math.max(0, Math.min(100, score));
    const grade = score >= 92 ? "S" : score >= 80 ? "A"
      : score >= 65 ? "B" : score >= 50 ? "C" : "D";
    return { score: Math.round(score * 10) / 10, grade };
  }
  function medalFor(grade) {
    return grade === "S" ? 3 : grade === "A" ? 2 : grade === "B" ? 1 : 0;
  }
  function almanacLines(campaign) {
    return [
      `${campaign.levelCount} levels = ${campaign.GLASSHOUSES.length} glasshouses x ${campaign.DAWNS.length} dawns`,
      `${campaign.medalCount.toLocaleString("en-US")} medals · ${campaign.PANE_KINDS.length} pane kinds`,
      ...campaign.DAWNS.map((d, i) =>
        `${i + 1}. ${d.name} — sweep ${d.sprinklerPeriod.toFixed(1)} s, fog x${d.fogRate.toFixed(2)}`),
      ...campaign.WARDENS.map((w) =>
        `${w.name} — ${w.role}, turns ${w.turnSeconds.toFixed(1)} s`),
    ];
  }
  return { gradeRun, medalFor, almanacLines };
})();
