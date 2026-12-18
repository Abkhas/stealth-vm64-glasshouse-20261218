// Campaign data for THE GLASSHOUSE POST: 48 glasshouses crossed
// with 8 dawns is 384 levels, 3 medals a level is 1,152 medals,
// and 20 kinds of pane and cover. Every count printed in the game
// is summed from these tables, never typed by hand into the HUD.
window.GlasshouseCampaign = (() => {
  const GLASSHOUSES = [
    "Fern Steps", "Orchid Nave", "Palm Court", "Vine Arcade",
    "Citrus Row", "Moss Chapel", "Begonia Walk", "Fig Gallery",
    "Lotus Tank", "Ivy Cloister", "Rose Transept", "Herb Aisle",
    "Cactus Bay", "Bamboo Screen", "Jasmine Arch", "Olive Terrace",
    "Camellia Wing", "Azalea Steps", "Magnolia Dome", "Fern Grotto",
    "Orchid Balcony", "Palm Arcade", "Vine Tunnel", "Citrus Court",
    "Moss Arcade", "Begonia Dome", "Fig Steps", "Lotus Walk",
    "Ivy Nave", "Rose Gallery", "Herb Court", "Cactus Terrace",
    "Bamboo Nave", "Jasmine Steps", "Olive Arcade", "Camellia Court",
    "Azalea Wing", "Magnolia Walk", "Fern Balcony", "Orchid Steps",
    "Palm Dome", "Vine Court", "Citrus Arcade", "Moss Gallery",
    "Begonia Nave", "Fig Court", "Lotus Arcade", "Ivy Terrace",
  ];
  const DAWNS = [
    { name: "First Light", sprinklerPeriod: 7.2, fogRate: 0.55 },
    { name: "Pale Gold", sprinklerPeriod: 6.8, fogRate: 0.62 },
    { name: "Dew Hour", sprinklerPeriod: 6.4, fogRate: 0.70 },
    { name: "Amber Wash", sprinklerPeriod: 6.0, fogRate: 0.78 },
    { name: "Mist Bell", sprinklerPeriod: 5.6, fogRate: 0.86 },
    { name: "Sun Strike", sprinklerPeriod: 5.2, fogRate: 0.94 },
    { name: "Glass Noon", sprinklerPeriod: 4.8, fogRate: 1.02 },
    { name: "Last Dew", sprinklerPeriod: 4.4, fogRate: 1.10 },
  ];
  const PANE_KINDS = [
    "fogged pane", "clear pane", "cracked pane", "reed screen",
    "fern bank", "orchid shelf", "palm trunk", "vine curtain",
    "watering cart", "seedling bench", "terracotta stack", "moss wall",
    "bamboo blind", "stone trough", "hanging basket", "ladder shadow",
    "rain barrel", "potting table", "glass door", "post box",
  ];
  const WARDENS = [
    { name: "Vera Vane", short: "VERA", role: "hunts your prints",
      wary: 76, turnSeconds: 1.4, coneLength: 430, coneHalf: 0.46,
      coat: "#b4232a", hat: "#7a1420" },
    { name: "Otto Lind", short: "OTTO", role: "nods off 0.8 s",
      wary: 12, turnSeconds: 0.8, coneLength: 300, coneHalf: 0.40,
      coat: "#2456a6", hat: "#173a73" },
    { name: "Lena Moss", short: "LENA", role: "turns 1.4 s",
      wary: 34, turnSeconds: 1.4, coneLength: 320, coneHalf: 0.42,
      coat: "#b8860b", hat: "#7a5a06" },
    { name: "Hugo Fern", short: "HUGO", role: "walks the panes",
      wary: 48, turnSeconds: 2.1, coneLength: 310, coneHalf: 0.41,
      coat: "#6d3fa0", hat: "#47256e" },
  ];
  function levelAt(index) {
    const house = GLASSHOUSES[Math.floor(index / DAWNS.length) % GLASSHOUSES.length];
    const dawn = DAWNS[index % DAWNS.length];
    return {
      index, house, dawn,
      title: `${house} · ${dawn.name}`,
      letters: 12, bankLetters: 6,
      parSeconds: 47 - (index % 5),
      seed: 164 * 7919 + index * 104729,
    };
  }
  return {
    GLASSHOUSES, DAWNS, PANE_KINDS, WARDENS, levelAt,
    levelCount: GLASSHOUSES.length * DAWNS.length,
    medalCount: GLASSHOUSES.length * DAWNS.length * 3,
  };
})();
