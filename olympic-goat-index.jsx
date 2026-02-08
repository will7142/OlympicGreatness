import React, { useState, useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ScatterChart, Scatter, ZAxis, Cell, Legend
} from "recharts";

// THE OLYMPIC GOAT INDEX (OGI)
// Ranking the greatest Olympians with math instead of vibes

const GOLD = "#FFD700", SILVER_C = "#C0C0C0", BRONZE_C = "#CD7F32";
const OLYMPIC = ["#0085C7","#F4C300","#000000","#009F3D","#DF0024"];
const ACCENT = "#E8590C";

// --- Athlete database ---
// g/s/b = gold/silver/bronze, maxEv = max individual events per Games,
// natSp = avg nations in sport, natGm = avg nations in Games attended,
// peak = most golds in single Games
const ATHLETES = [
  { name:"Michael Phelps", sport:"Swimming", season:"Summer", country:"USA", flag:"🇺🇸", years:"2000–2016", games:5, g:23, s:3, b:2, maxEv:8, natSp:170, natGm:200, peak:8, note:"Most decorated Olympian in history. 8 golds in Beijing alone." },
  { name:"Larisa Latynina", sport:"Gymnastics", season:"Summer", country:"USSR", flag:"🇷🇺", years:"1956–1964", games:3, g:9, s:5, b:4, maxEv:6, natSp:30, natGm:70, peak:4, note:"Held the all-time medal record for 48 years until Phelps." },
  { name:"Paavo Nurmi", sport:"Distance Running", season:"Summer", country:"FIN", flag:"🇫🇮", years:"1920–1928", games:3, g:9, s:3, b:0, maxEv:4, natSp:25, natGm:35, peak:5, note:"Won 5 golds in Paris 1924, sometimes racing events 30 min apart." },
  { name:"Mark Spitz", sport:"Swimming", season:"Summer", country:"USA", flag:"🇺🇸", years:"1968–1972", games:2, g:9, s:1, b:1, maxEv:7, natSp:80, natGm:120, peak:7, note:"7 golds in Munich 1972, each in world-record time." },
  { name:"Carl Lewis", sport:"Sprints & Jumps", season:"Summer", country:"USA", flag:"🇺🇸", years:"1984–1996", games:4, g:9, s:1, b:0, maxEv:3, natSp:150, natGm:170, peak:4, note:"Matched Jesse Owens's 4-gold feat and kept winning for 12 more years." },
  { name:"Usain Bolt", sport:"Sprints", season:"Summer", country:"JAM", flag:"🇯🇲", years:"2008–2016", games:3, g:8, s:0, b:0, maxEv:3, natSp:200, natGm:205, peak:3, note:"'Triple-triple': 100m, 200m, 4×100m at three straight Games." },
  { name:"Sawao Kato", sport:"Gymnastics", season:"Summer", country:"JPN", flag:"🇯🇵", years:"1968–1976", games:3, g:8, s:3, b:1, maxEv:6, natSp:40, natGm:115, peak:3, note:"Most decorated male gymnast in Olympic history." },
  { name:"Jenny Thompson", sport:"Swimming", season:"Summer", country:"USA", flag:"🇺🇸", years:"1992–2004", games:4, g:8, s:3, b:1, maxEv:6, natSp:160, natGm:195, peak:3, note:"All 8 golds came in relays—ultimate team player." },
  { name:"Birgit Fischer", sport:"Canoeing", season:"Summer", country:"GER", flag:"🇩🇪", years:"1980–2004", games:6, g:8, s:4, b:0, maxEv:4, natSp:50, natGm:180, peak:2, note:"Won gold across a staggering 24-year span." },
  { name:"Ray Ewry", sport:"Standing Jumps", season:"Summer", country:"USA", flag:"🇺🇸", years:"1900–1908", games:3, g:8, s:0, b:0, maxEv:3, natSp:10, natGm:20, peak:3, note:"Overcame childhood polio. Events were later discontinued." },
  { name:"Simone Biles", sport:"Gymnastics", season:"Summer", country:"USA", flag:"🇺🇸", years:"2016–2024", games:3, g:7, s:1, b:2, maxEv:5, natSp:80, natGm:205, peak:4, note:"Has 4 skills named after her. Withdrew in Tokyo for mental health, returned triumphant in Paris." },
  { name:"Katie Ledecky", sport:"Swimming", season:"Summer", country:"USA", flag:"🇺🇸", years:"2012–2024", games:4, g:7, s:3, b:0, maxEv:6, natSp:170, natGm:205, peak:4, note:"Distance freestyle dominance—often winning by entire body lengths." },
  { name:"Allyson Felix", sport:"Track & Field", season:"Summer", country:"USA", flag:"🇺🇸", years:"2004–2020", games:5, g:7, s:3, b:1, maxEv:3, natSp:200, natGm:200, peak:3, note:"Most decorated US track & field athlete ever." },
  { name:"Věra Čáslavská", sport:"Gymnastics", season:"Summer", country:"TCH", flag:"🇨🇿", years:"1960–1968", games:3, g:7, s:4, b:0, maxEv:6, natSp:30, natGm:100, peak:4, note:"Defied the Soviet invasion of Czechoslovakia by training in the woods before Mexico City." },
  { name:"Nikolai Andrianov", sport:"Gymnastics", season:"Summer", country:"USSR", flag:"🇷🇺", years:"1972–1980", games:3, g:7, s:5, b:3, maxEv:6, natSp:35, natGm:100, peak:4, note:"15 total medals across three Games." },
  { name:"Valentina Vezzali", sport:"Fencing", season:"Summer", country:"ITA", flag:"🇮🇹", years:"1996–2012", games:5, g:6, s:1, b:2, maxEv:2, natSp:60, natGm:200, peak:2, note:"Won individual foil gold at three consecutive Games." },
  { name:"Kristin Otto", sport:"Swimming", season:"Summer", country:"GDR", flag:"🇩🇪", years:"1988", games:1, g:6, s:0, b:0, maxEv:6, natSp:80, natGm:159, peak:6, note:"6 golds in a single Games. Later tainted by East German doping program suspicions." },
  { name:"Nadia Comăneci", sport:"Gymnastics", season:"Summer", country:"ROM", flag:"🇷🇴", years:"1976–1980", games:2, g:5, s:3, b:1, maxEv:5, natSp:40, natGm:95, peak:3, note:"First perfect 10.0 in Olympic gymnastics history. She was 14." },
  { name:"Steve Redgrave", sport:"Rowing", season:"Summer", country:"GBR", flag:"🇬🇧", years:"1984–2000", games:5, g:5, s:1, b:0, maxEv:1, natSp:40, natGm:185, peak:1, note:"Gold at 5 consecutive Games in a 1-event sport. Absolute unit of consistency." },
  { name:"Jesse Owens", sport:"Sprints & Jumps", season:"Summer", country:"USA", flag:"🇺🇸", years:"1936", games:1, g:4, s:0, b:0, maxEv:3, natSp:40, natGm:49, peak:4, note:"4 golds in Nazi Germany. Changed the world as much as sports." },
  { name:"Al Oerter", sport:"Discus", season:"Summer", country:"USA", flag:"🇺🇸", years:"1956–1968", games:4, g:4, s:0, b:0, maxEv:1, natSp:40, natGm:95, peak:1, note:"4 consecutive golds in a single field event—never the pre-Games favorite." },
  { name:"Mo Farah", sport:"Distance Running", season:"Summer", country:"GBR", flag:"🇬🇧", years:"2012–2016", games:2, g:4, s:0, b:0, maxEv:2, natSp:200, natGm:205, peak:2, note:"Won both 5,000m and 10,000m at two straight Games." },
  { name:"Teddy Riner", sport:"Judo", season:"Summer", country:"FRA", flag:"🇫🇷", years:"2008–2024", games:5, g:4, s:0, b:2, maxEv:1, natSp:120, natGm:205, peak:1, note:"Dominated heavyweight judo for nearly two decades." },
  { name:"Marit Bjørgen", sport:"Cross-Country Skiing", season:"Winter", country:"NOR", flag:"🇳🇴", years:"2002–2018", games:5, g:8, s:4, b:3, maxEv:6, natSp:60, natGm:85, peak:3, note:"Most decorated Winter Olympian ever (15 medals)." },
  { name:"Ole Einar Bjørndalen", sport:"Biathlon", season:"Winter", country:"NOR", flag:"🇳🇴", years:"1994–2014", games:6, g:8, s:4, b:1, maxEv:5, natSp:40, natGm:82, peak:4, note:"'The King of Biathlon.' Competed at 6 Winter Games." },
  { name:"Bjørn Dæhlie", sport:"Cross-Country Skiing", season:"Winter", country:"NOR", flag:"🇳🇴", years:"1992–1998", games:3, g:8, s:4, b:0, maxEv:6, natSp:50, natGm:72, peak:4, note:"Dominated XC skiing in the 90s with 12 total medals." },
  { name:"Eric Heiden", sport:"Speed Skating", season:"Winter", country:"USA", flag:"🇺🇸", years:"1980", games:1, g:5, s:0, b:0, maxEv:5, natSp:25, natGm:37, peak:5, note:"Won ALL 5 speed skating events at Lake Placid. Unprecedented." },
  { name:"Ireen Wüst", sport:"Speed Skating", season:"Winter", country:"NED", flag:"🇳🇱", years:"2006–2022", games:5, g:6, s:3, b:2, maxEv:5, natSp:30, natGm:85, peak:2, note:"Won gold at 5 different Winter Games—unmatched." },
  { name:"Bonnie Blair", sport:"Speed Skating", season:"Winter", country:"USA", flag:"🇺🇸", years:"1988–1994", games:3, g:5, s:1, b:0, maxEv:4, natSp:30, natGm:65, peak:2, note:"Most decorated US female Winter Olympian of her era." },
  { name:"Claudia Pechstein", sport:"Speed Skating", season:"Winter", country:"GER", flag:"🇩🇪", years:"1992–2006", games:5, g:5, s:2, b:2, maxEv:5, natSp:25, natGm:78, peak:2, note:"Competed at 7 Winter Games total—incredible longevity." },
  { name:"Shaun White", sport:"Snowboarding", season:"Winter", country:"USA", flag:"🇺🇸", years:"2006–2022", games:5, g:3, s:0, b:0, maxEv:2, natSp:30, natGm:85, peak:1, note:"'The Flying Tomato.' Made snowboard halfpipe appointment viewing." },
];

// --- Default weights ---
const DEFAULTS = {
  goldVal: 5, silverVal: 2.5, bronzeVal: 1,
  oppAlpha: 0.4,       // opportunity normalization power
  eraFloor: 0.85,      // minimum era factor
  longGamma: 0.04,     // longevity bonus per additional Games
  goldBonus: 0.3,      // gold dominance bonus strength
  peakMult: 0.03,      // peak-games bonus per gold
};
const MEDIAN_EV = 4, MEDIAN_NAT = 60, MAX_NATIONS = 210;

// --- Scoring ---
function score(a, w) {
  const mvs = a.g * w.goldVal + a.s * w.silverVal + a.b * w.bronzeVal;
  const oa = Math.pow(MEDIAN_EV / a.maxEv, w.oppAlpha);
  const fs = Math.min(1.25, Math.max(0.85, Math.pow(a.natSp / MEDIAN_NAT, 0.15)));
  const ea = w.eraFloor + (1 - w.eraFloor) * (a.natGm / MAX_NATIONS);
  const lm = 1 + w.longGamma * (a.games - 1);
  const tot = a.g + a.s + a.b;
  const gp = tot > 0 ? a.g / tot : 0;
  const gdb = 1 + Math.max(0, gp - 0.5) * w.goldBonus;
  const ppf = 1 + Math.min(a.peak, 5) * w.peakMult;
  const total = mvs * oa * fs * ea * lm * gdb * ppf;
  return { total: Math.round(total * 10) / 10, mvs: round3(mvs), oa: round3(oa), fs: round3(fs), ea: round3(ea), lm: round3(lm), gdb: round3(gdb), ppf: round3(ppf), gp: Math.round(gp * 100) };
}
function round3(n) { return Math.round(n * 1000) / 1000; }

// --- UI helpers ---
const Medal = ({ g, s, b }) => (
  <span className="inline-flex gap-1.5 items-center font-mono text-sm">
    <span style={{color:GOLD}}>🥇{g}</span>
    <span style={{color:SILVER_C}}>🥈{s}</span>
    <span style={{color:BRONZE_C}}>🥉{b}</span>
  </span>
);

const Pill = ({ children, active, onClick }) => (
  <button onClick={onClick}
    className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all ${active ? "bg-orange-600 text-white shadow" : "bg-gray-100 text-gray-600 hover:bg-gray-200"}`}>
    {children}
  </button>
);

const Slider = ({ label, value, onChange, min, max, step, desc }) => (
  <div className="mb-4">
    <div className="flex justify-between text-sm mb-1">
      <span className="font-medium text-gray-700">{label}</span>
      <span className="font-mono text-orange-600 font-bold">{value}</span>
    </div>
    <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))}
      aria-label={label} className="w-full h-2 rounded-lg appearance-none cursor-pointer accent-orange-500" />
    {desc && <p className="text-xs text-gray-400 mt-0.5">{desc}</p>}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-gray-100 p-5 ${className}`}>{children}</div>
);

// --- Methodology tab ---
function Methodology({ weights: w }) {
  const ex = score(ATHLETES[0], w); // Phelps example
  const boltEx = score(ATHLETES.find(a => a.name === "Usain Bolt"), w);
  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-3">The Problem with "Most Medals"</h2>
        <p className="text-gray-600 leading-relaxed">
          Raw medal counts are a <em>terrible</em> way to compare Olympic greatness. Michael Phelps could enter 8 swimming events
          per Games. Usain Bolt could enter 3 sprints. Steve Redgrave's rowing had exactly <strong>one</strong> event. Comparing
          total medals across these sports is like comparing RBI totals between a DH and a pitcher.
        </p>
        <p className="text-gray-600 leading-relaxed mt-3">
          So here's a model. It's opinionated (of course it is), but every assumption is exposed. You can adjust every weight
          in the "Tune the Model" tab and watch the rankings shift. There's no objectively correct answer here, but there are
          better and worse ways to think about it.
        </p>
      </Card>
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-3">The Formula</h2>
        <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm text-center mb-4 border">
          OGI = MVS × OA × FS × EA × LM × GDB × PPF
        </div>
        <div className="space-y-4 text-sm text-gray-600">
          <Factor t="MVS — Medal Value Score" c={`Gold×${w.goldVal} + Silver×${w.silverVal} + Bronze×${w.bronzeVal}. Gold is worth ${(w.goldVal/w.silverVal).toFixed(1)}× silver and ${(w.goldVal/w.bronzeVal).toFixed(0)}× bronze. The gap between gold and silver matters more than silver to bronze—ask any silver medalist.`} />
          <Factor t="OA — Opportunity Adjustment" c={`(${MEDIAN_EV} / maxEvents)^${w.oppAlpha}. Partial normalization for how many events an athlete can enter. The ${w.oppAlpha} exponent is a compromise: winning 8 events IS harder than winning 1, but having 8 shots is still an advantage. A swimmer (8 events) gets OA≈${Math.pow(MEDIAN_EV/8, w.oppAlpha).toFixed(2)}; a sprinter (3 events) gets OA≈${Math.pow(MEDIAN_EV/3, w.oppAlpha).toFixed(2)}.`} />
          <Factor t="FS — Field Strength" c={`(nationsInSport / ${MEDIAN_NAT})^0.15, clamped to [0.85, 1.25]. Sports with more competing nations are harder to win. Running against 200 countries gets a boost vs. a niche sport with 25.`} />
          <Factor t="EA — Era Adjustment" c={`${w.eraFloor} + ${(1 - w.eraFloor).toFixed(2)} × (nationsInGames / ${MAX_NATIONS}). Modern Games have ~206 nations; the 1920 Games had ~29. The floor of ${w.eraFloor} keeps historical greats from getting crushed. Paavo Nurmi was still the fastest human alive; he just had fewer people trying to beat him.`} />
          <Factor t="LM — Longevity Multiplier" c={`1 + ${w.longGamma} × (Games − 1). Small bonus per additional Games attended. Showing up and winning at age 38 is a different kind of impressive than peaking once at 22.`} />
          <Factor t="GDB — Gold Dominance Bonus" c={`1 + max(0, gold% − 50%) × ${w.goldBonus}. Rewards a high gold rate. There's a difference between 8 golds and 4 golds + 4 silvers, even though both are 8 medals. Bolt's perfect 100% gold rate earns GDB≈${(1 + Math.max(0, 1 - 0.5) * w.goldBonus).toFixed(2)}.`} />
          <Factor t="PPF — Peak Performance Factor" c={`1 + min(peakGolds, 5) × ${w.peakMult}. Bonus for best single-Games haul. Spitz going 7-for-7 in Munich and Phelps going 8-for-8 in Beijing are just different from anything else in the dataset.`} />
        </div>
      </Card>
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-3">Worked Example: Phelps vs. Bolt</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <WorkedEx name="Michael Phelps" sc={ex} medals="23G 3S 2B" />
          <WorkedEx name="Usain Bolt" sc={boltEx} medals="8G 0S 0B" />
        </div>
        <p className="text-gray-500 text-xs mt-4 italic">
          Bolt's opportunity adjustment <em>boosts</em> his score (OA &gt; 1), while Phelps's <em>dampens</em> his—but Phelps's
          raw medal volume is so overwhelming that he still comes out on top. The model says: Bolt is more dominant per event,
          but Phelps's total output is simply unmatched.
        </p>
      </Card>
      <Card>
        <h2 className="text-xl font-bold text-gray-800 mb-3">What This Model Doesn't Capture</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Obviously this misses a lot. It can't measure world records broken, margin of victory, boycotted Games (1980, 1984),
          doping-era asterisks, the cultural weight of Jesse Owens in Berlin 1936, or the difference between an individual gold
          and a relay gold. These are real gaps, and there's no formula that fixes all of them. The sliders are there so you
          can at least decide which tradeoffs you care about most.
        </p>
      </Card>
    </div>
  );
}
function Factor({ t, c }) {
  return (
    <div className="border-l-2 border-orange-300 pl-3">
      <span className="font-semibold text-gray-800">{t}</span>
      <p className="mt-0.5">{c}</p>
    </div>
  );
}
function WorkedEx({ name, sc, medals }) {
  return (
    <div className="bg-gray-50 rounded-lg p-3">
      <div className="font-semibold text-gray-800 mb-2">{name} <span className="text-xs text-gray-400">({medals})</span></div>
      {[["MVS",sc.mvs],["×OA",sc.oa],["×FS",sc.fs],["×EA",sc.ea],["×LM",sc.lm],["×GDB",sc.gdb],["×PPF",sc.ppf]].map(([k,v]) => (
        <div key={k} className="flex justify-between text-xs font-mono"><span className="text-gray-500">{k}</span><span>{v}</span></div>
      ))}
      <div className="flex justify-between text-sm font-bold mt-1 pt-1 border-t border-gray-200">
        <span>OGI Score</span><span className="text-orange-600">{sc.total}</span>
      </div>
    </div>
  );
}

// --- Rankings tab ---
function Rankings({ ranked, weights }) {
  const [filter, setFilter] = useState("All");
  const [expanded, setExpanded] = useState(null);
  const [sortBy, setSortBy] = useState("ogi");

  const filtered = useMemo(() => {
    let list = filter === "All" ? ranked : filter === "Summer" ? ranked.filter(r => r.a.season === "Summer") : ranked.filter(r => r.a.season === "Winter");
    if (sortBy === "medals") list = [...list].sort((a, b) => (b.a.g + b.a.s + b.a.b) - (a.a.g + a.a.s + a.a.b));
    else if (sortBy === "golds") list = [...list].sort((a, b) => b.a.g - a.a.g);
    else if (sortBy === "raw") list = [...list].sort((a, b) => b.sc.mvs - a.sc.mvs);
    return list.map((r, i) => ({ ...r, displayRank: i + 1 }));
  }, [ranked, filter, sortBy]);

  const top15 = filtered.slice(0, 15);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 items-center">
        {["All", "Summer", "Winter"].map(f => <Pill key={f} active={filter===f} onClick={() => setFilter(f)}>{f === "All" ? "🌍 All" : f === "Summer" ? "☀️ Summer" : "❄️ Winter"}</Pill>)}
        <span className="text-gray-300 mx-2">|</span>
        <span className="text-xs text-gray-400 mr-1">Sort:</span>
        {[["ogi","OGI Score"],["golds","Golds"],["medals","Total Medals"],["raw","Raw MVS"]].map(([k,l]) =>
          <Pill key={k} active={sortBy===k} onClick={() => setSortBy(k)}>{l}</Pill>
        )}
      </div>

      <Card className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-gray-400 text-xs uppercase tracking-wider border-b">
              <th className="pb-2 pr-2 w-8">#</th>
              <th className="pb-2">Athlete</th>
              <th className="pb-2">Sport</th>
              <th className="pb-2 text-center">Medals</th>
              <th className="pb-2 text-center">Games</th>
              <th className="pb-2 text-right">OGI Score</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, idx) => {
              const isExp = expanded === r.a.name;
              return (
                <React.Fragment key={r.a.name}>
                  <tr className="border-b border-gray-50 hover:bg-orange-50/30 cursor-pointer transition-colors"
                      onClick={() => setExpanded(isExp ? null : r.a.name)}>
                    <td className="py-2.5 pr-2 font-bold text-gray-300">{r.displayRank}</td>
                    <td className="py-2.5">
                      <span className="mr-1.5">{r.a.flag}</span>
                      <span className="font-semibold text-gray-800">{r.a.name}</span>
                      <span className="text-xs text-gray-400 ml-1.5">{r.a.years}</span>
                    </td>
                    <td className="py-2.5 text-gray-500">{r.a.sport} <span className="text-xs">({r.a.season === "Summer" ? "☀️" : "❄️"})</span></td>
                    <td className="py-2.5 text-center"><Medal g={r.a.g} s={r.a.s} b={r.a.b} /></td>
                    <td className="py-2.5 text-center text-gray-500">{r.a.games}</td>
                    <td className="py-2.5 text-right">
                      <span className="font-bold text-orange-600 text-base">{r.sc.total}</span>
                    </td>
                  </tr>
                  {isExp && (
                    <tr><td colSpan={6} className="p-0">
                      <div className="bg-orange-50/50 px-4 py-3 text-xs">
                        <div className="grid grid-cols-7 gap-2 mb-2">
                          {[["MVS",r.sc.mvs,"Medal Value"],["OA",r.sc.oa,"Opportunity"],["FS",r.sc.fs,"Field Strength"],["EA",r.sc.ea,"Era"],["LM",r.sc.lm,"Longevity"],["GDB",r.sc.gdb,"Gold Dom."],["PPF",r.sc.ppf,"Peak"]].map(([k,v,l]) => (
                            <div key={k} className="text-center">
                              <div className="text-gray-400">{l}</div>
                              <div className={`font-mono font-bold ${v >= 1 ? "text-green-600" : "text-red-500"}`}>{k === "MVS" ? v : `×${v}`}</div>
                            </div>
                          ))}
                        </div>
                        <p className="text-gray-500 italic">{r.a.note}</p>
                        <div className="mt-1 text-gray-400">Gold rate: {r.sc.gp}% · Max events/Games: {r.a.maxEv} · Nations in sport: ~{r.a.natSp}</div>
                      </div>
                    </td></tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Top {Math.min(15, top15.length)} — OGI Score</h3>
        <ResponsiveContainer width="100%" height={Math.min(15, top15.length) * 36 + 20}>
          <BarChart data={top15.map(r => ({ name: r.a.name, score: r.sc.total, flag: r.a.flag }))} layout="vertical" margin={{ left: 120, right: 20, top: 5, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" width={115} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(v) => [v, "OGI Score"]} contentStyle={{ fontSize: 12 }} />
            <Bar dataKey="score" radius={[0, 4, 4, 0]}>
              {top15.map((r, i) => <Cell key={i} fill={i === 0 ? GOLD : i === 1 ? SILVER_C : i === 2 ? BRONZE_C : OLYMPIC[i % 5]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}

// --- Compare tab ---
function Compare({ ranked, weights }) {
  const [sel1, setSel1] = useState(0);
  const [sel2, setSel2] = useState(5);
  const a1 = ranked[sel1], a2 = ranked[sel2];

  const maxVals = useMemo(() => ({
    mvs: Math.max(...ranked.map(r => r.sc.mvs)),
    gp: 100,
    games: Math.max(...ranked.map(r => r.a.games)),
    peak: Math.max(...ranked.map(r => r.a.peak)),
    natSp: Math.max(...ranked.map(r => r.a.natSp)),
    total: Math.max(...ranked.map(r => r.a.g + r.a.s + r.a.b)),
  }), [ranked]);

  const radarData = [
    { axis: "Medal Volume", A: Math.round((a1.a.g+a1.a.s+a1.a.b)/maxVals.total*100), B: Math.round((a2.a.g+a2.a.s+a2.a.b)/maxVals.total*100) },
    { axis: "Gold Rate", A: a1.sc.gp, B: a2.sc.gp },
    { axis: "Competition Depth", A: Math.round(a1.a.natSp/maxVals.natSp*100), B: Math.round(a2.a.natSp/maxVals.natSp*100) },
    { axis: "Longevity", A: Math.round(a1.a.games/maxVals.games*100), B: Math.round(a2.a.games/maxVals.games*100) },
    { axis: "Peak Games", A: Math.round(a1.a.peak/maxVals.peak*100), B: Math.round(a2.a.peak/maxVals.peak*100) },
    { axis: "Opportunity Adj.", A: Math.round(a1.sc.oa*100), B: Math.round(a2.sc.oa*100) },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="grid grid-cols-2 gap-4">
        <SelBox label="Athlete A" value={sel1} onChange={setSel1} ranked={ranked} color="#0085C7" />
        <SelBox label="Athlete B" value={sel2} onChange={setSel2} ranked={ranked} color="#DF0024" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <CompareCard a={a1} color="#0085C7" />
        <CompareCard a={a2} color="#DF0024" />
      </div>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2 text-center">Attribute Radar</h3>
        <ResponsiveContainer width="100%" height={320}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="#e5e7eb" />
            <PolarAngleAxis dataKey="axis" tick={{ fontSize: 11 }} />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9 }} />
            <Radar name={a1.a.name} dataKey="A" stroke="#0085C7" fill="#0085C7" fillOpacity={0.2} strokeWidth={2} />
            <Radar name={a2.a.name} dataKey="B" stroke="#DF0024" fill="#DF0024" fillOpacity={0.2} strokeWidth={2} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Score Decomposition</h3>
        <div className="space-y-2">
          {[["Medal Value (MVS)","mvs",false],["Opportunity (OA)","oa",true],["Field Strength (FS)","fs",true],["Era (EA)","ea",true],["Longevity (LM)","lm",true],["Gold Dominance (GDB)","gdb",true],["Peak Games (PPF)","ppf",true]].map(([label, key, isMult]) => {
            const v1 = a1.sc[key], v2 = a2.sc[key];
            const mx = Math.max(v1, v2) || 1;
            return (
              <div key={key} className="flex items-center gap-2 text-sm">
                <div className="w-36 text-gray-500 text-xs text-right">{label}</div>
                <div className="flex-1 flex items-center gap-1">
                  <span className="w-12 text-right font-mono text-xs" style={{color:"#0085C7"}}>{isMult ? `×${v1}` : v1}</span>
                  <div className="flex-1 h-3 bg-gray-100 rounded-full relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${(v1/mx)*50}%`, background:"#0085C7" }} />
                    <div className="absolute inset-y-0 right-0 rounded-full" style={{ width: `${(v2/mx)*50}%`, background:"#DF0024" }} />
                  </div>
                  <span className="w-12 font-mono text-xs" style={{color:"#DF0024"}}>{isMult ? `×${v2}` : v2}</span>
                </div>
              </div>
            );
          })}
          <div className="flex items-center gap-2 text-sm font-bold pt-2 border-t mt-2">
            <div className="w-36 text-gray-700 text-xs text-right">Final OGI</div>
            <div className="flex-1 flex items-center gap-1">
              <span className="w-12 text-right font-mono" style={{color:"#0085C7"}}>{a1.sc.total}</span>
              <div className="flex-1" />
              <span className="w-12 font-mono" style={{color:"#DF0024"}}>{a2.sc.total}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
function SelBox({ label, value, onChange, ranked, color }) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider mb-1 block" style={{ color }}>{label}</label>
      <select value={value} onChange={e => onChange(Number(e.target.value))}
        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-300">
        {ranked.map((r, i) => <option key={r.a.name} value={i}>#{i+1} {r.a.flag} {r.a.name} ({r.sc.total})</option>)}
      </select>
    </div>
  );
}
function CompareCard({ a, color }) {
  return (
    <Card>
      <div className="text-center">
        <div className="text-3xl mb-1">{a.a.flag}</div>
        <div className="font-bold text-lg" style={{ color }}>{a.a.name}</div>
        <div className="text-xs text-gray-400">{a.a.sport} · {a.a.season} · {a.a.years}</div>
        <div className="mt-2"><Medal g={a.a.g} s={a.a.s} b={a.a.b} /></div>
        <div className="text-2xl font-black mt-2" style={{ color }}>{a.sc.total}</div>
        <div className="text-xs text-gray-400">OGI Score</div>
      </div>
    </Card>
  );
}

// --- Tune the model tab ---
function Playground({ weights, setWeights }) {
  const ranked = useMemo(() => {
    return ATHLETES.map(a => ({ a, sc: score(a, weights) })).sort((a, b) => b.sc.total - a.sc.total);
  }, [weights]);

  const set = (k) => (v) => setWeights(w => ({ ...w, [k]: v }));
  const isDefault = JSON.stringify(weights) === JSON.stringify(DEFAULTS);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Model Parameters</h3>
            {!isDefault && <button onClick={() => setWeights(DEFAULTS)} className="text-xs text-orange-500 hover:text-orange-700">Reset</button>}
          </div>
          <Slider label="🥇 Gold Value" value={weights.goldVal} onChange={set("goldVal")} min={1} max={10} step={0.5} desc="Points per gold medal" />
          <Slider label="🥈 Silver Value" value={weights.silverVal} onChange={set("silverVal")} min={0.5} max={5} step={0.5} desc="Points per silver medal" />
          <Slider label="🥉 Bronze Value" value={weights.bronzeVal} onChange={set("bronzeVal")} min={0} max={3} step={0.5} desc="Points per bronze medal" />
          <hr className="my-3 border-gray-100" />
          <Slider label="📐 Opportunity Power" value={weights.oppAlpha} onChange={set("oppAlpha")} min={0} max={1} step={0.05}
            desc="0 = ignore event count · 1 = fully normalize" />
          <Slider label="📅 Era Floor" value={weights.eraFloor} onChange={set("eraFloor")} min={0.5} max={1} step={0.05}
            desc="Min era factor for oldest Games" />
          <Slider label="⏳ Longevity Bonus" value={weights.longGamma} onChange={set("longGamma")} min={0} max={0.1} step={0.01}
            desc="Bonus per additional Games" />
          <Slider label="🏆 Gold Dominance" value={weights.goldBonus} onChange={set("goldBonus")} min={0} max={0.6} step={0.05}
            desc="Bonus strength for high gold %" />
          <Slider label="⚡ Peak Multiplier" value={weights.peakMult} onChange={set("peakMult")} min={0} max={0.06} step={0.005}
            desc="Bonus per gold in best single Games" />
        </Card>

        <Card className="md:col-span-2">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Live Rankings</h3>
          <div className="space-y-1.5">
            {ranked.slice(0, 20).map((r, i) => {
              const maxScore = ranked[0].sc.total;
              return (
                <div key={r.a.name} className="flex items-center gap-2 text-sm">
                  <span className="w-6 text-right font-bold text-gray-300">{i + 1}</span>
                  <span className="w-6 text-center">{r.a.flag}</span>
                  <span className="w-36 truncate font-medium text-gray-700">{r.a.name}</span>
                  <div className="flex-1 h-5 bg-gray-100 rounded relative overflow-hidden">
                    <div className="absolute inset-y-0 left-0 rounded transition-all duration-300"
                      style={{
                        width: `${(r.sc.total / maxScore) * 100}%`,
                        background: i === 0 ? GOLD : i === 1 ? SILVER_C : i === 2 ? BRONZE_C : `hsl(${210 + i * 8}, 60%, 55%)`
                      }} />
                    <span className="absolute inset-y-0 left-2 flex items-center text-xs font-mono font-bold text-white drop-shadow">
                      {r.sc.total}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400 w-12 text-right">{r.a.season === "Summer" ? "☀️" : "❄️"}</span>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-gray-400 mt-4 italic">
            Move the sliders around. If Phelps stays #1 no matter what you do, that probably means something.
          </p>
        </Card>
      </div>
    </div>
  );
}

// --- Insights tab ---
function Insights({ ranked }) {
  // Who gained/lost most from normalization vs raw medals?
  const withRaw = ranked.map(r => {
    const rawRank = [...ranked].sort((a, b) => (b.a.g + b.a.s + b.a.b) - (a.a.g + a.a.s + a.a.b)).findIndex(x => x.a.name === r.a.name) + 1;
    const ogiRank = ranked.findIndex(x => x.a.name === r.a.name) + 1;
    return { ...r, rawRank, ogiRank, delta: rawRank - ogiRank };
  });

  const risers = [...withRaw].sort((a, b) => b.delta - a.delta).slice(0, 5);
  const fallers = [...withRaw].sort((a, b) => a.delta - b.delta).slice(0, 5);
  const pureGold = ranked.filter(r => r.a.s === 0 && r.a.b === 0 && r.a.g >= 3);
  const bestPeak = [...ranked].sort((a, b) => b.a.peak - a.a.peak).slice(0, 5);
  const bestLongevity = [...ranked].sort((a, b) => b.a.games - a.a.games).slice(0, 5);

  // Summer vs Winter comparison
  const summerAvg = ranked.filter(r => r.a.season === "Summer").reduce((s, r) => s + r.sc.total, 0) / ranked.filter(r => r.a.season === "Summer").length;
  const winterAvg = ranked.filter(r => r.a.season === "Winter").reduce((s, r) => s + r.sc.total, 0) / ranked.filter(r => r.a.season === "Winter").length;

  // Scatter: total medals vs OGI
  const scatterData = ranked.map(r => ({
    name: r.a.name,
    medals: r.a.g + r.a.s + r.a.b,
    ogi: r.sc.total,
    season: r.a.season,
  }));

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">📈 Biggest Risers: Helped by the Model</h3>
        <p className="text-xs text-gray-400 mb-3">These athletes climb the most when we apply normalization vs. raw medal count.</p>
        {risers.map(r => (
          <div key={r.a.name} className="flex items-center gap-2 text-sm py-1 border-b border-gray-50">
            <span className="text-green-500 font-bold w-10">↑{r.delta}</span>
            <span>{r.a.flag}</span>
            <span className="font-medium">{r.a.name}</span>
            <span className="text-gray-400 text-xs ml-auto">Raw #{r.rawRank} → OGI #{r.ogiRank}</span>
          </div>
        ))}
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">📉 Biggest Fallers: Hurt by Normalization</h3>
        <p className="text-xs text-gray-400 mb-3">Athletes in multi-event sports who drop when we adjust for opportunity.</p>
        {fallers.map(r => (
          <div key={r.a.name} className="flex items-center gap-2 text-sm py-1 border-b border-gray-50">
            <span className="text-red-500 font-bold w-10">↓{Math.abs(r.delta)}</span>
            <span>{r.a.flag}</span>
            <span className="font-medium">{r.a.name}</span>
            <span className="text-gray-400 text-xs ml-auto">Raw #{r.rawRank} → OGI #{r.ogiRank}</span>
          </div>
        ))}
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">✨ Nothing But Gold</h3>
        <p className="text-xs text-gray-400 mb-3">Athletes with 3+ golds and zero silver or bronze. Pure domination.</p>
        {pureGold.sort((a, b) => b.a.g - a.a.g).map(r => (
          <div key={r.a.name} className="flex items-center gap-2 text-sm py-1 border-b border-gray-50">
            <span className="text-amber-500 font-bold w-8">{r.a.g}G</span>
            <span>{r.a.flag}</span>
            <span className="font-medium">{r.a.name}</span>
            <span className="text-gray-400 text-xs ml-auto">{r.a.sport}</span>
          </div>
        ))}
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">⚡ Best Single-Games Performance</h3>
          {bestPeak.map(r => (
            <div key={r.a.name} className="flex items-center gap-2 text-sm py-1 border-b border-gray-50">
              <span className="font-bold text-orange-500 w-8">{r.a.peak}G</span>
              <span>{r.a.flag} {r.a.name}</span>
            </div>
          ))}
        </Card>
        <Card>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">⏳ Iron Athletes: Most Games</h3>
          {bestLongevity.map(r => (
            <div key={r.a.name} className="flex items-center gap-2 text-sm py-1 border-b border-gray-50">
              <span className="font-bold text-blue-500 w-8">{r.a.games}×</span>
              <span>{r.a.flag} {r.a.name}</span>
              <span className="text-gray-400 text-xs ml-auto">{r.a.years}</span>
            </div>
          ))}
        </Card>
      </div>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">☀️ vs ❄️ — Summer vs Winter</h3>
        <div className="grid grid-cols-2 gap-4 text-center my-3">
          <div>
            <div className="text-3xl font-black text-orange-500">{summerAvg.toFixed(1)}</div>
            <div className="text-xs text-gray-400">Avg Summer OGI</div>
          </div>
          <div>
            <div className="text-3xl font-black text-blue-500">{winterAvg.toFixed(1)}</div>
            <div className="text-xs text-gray-400">Avg Winter OGI</div>
          </div>
        </div>
        <p className="text-xs text-gray-500 italic">
          Summer skews higher partly because the dataset has more high-medal swimmers and gymnasts.
          Winter athletes tend to have fewer events available but get a bigger opportunity boost.
        </p>
      </Card>

      <Card>
        <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Raw Medal Count vs. OGI Score</h3>
        <p className="text-xs text-gray-400 mb-2">
          Athletes above the trend line are <span className="text-green-500 font-semibold">boosted</span> by normalization;
          below are <span className="text-red-500 font-semibold">dampened</span>.
        </p>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 10, right: 20, bottom: 20, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis type="number" dataKey="medals" name="Total Medals" tick={{ fontSize: 11 }} label={{ value: "Total Medals", position: "bottom", fontSize: 11, fill: "#999" }} />
            <YAxis type="number" dataKey="ogi" name="OGI Score" tick={{ fontSize: 11 }} label={{ value: "OGI Score", angle: -90, position: "insideLeft", fontSize: 11, fill: "#999" }} />
            <ZAxis range={[60, 60]} />
            <Tooltip content={({ active, payload }) => {
              if (!active || !payload?.length) return null;
              const d = payload[0].payload;
              return (
                <div className="bg-white border shadow-lg rounded-lg px-3 py-2 text-xs">
                  <div className="font-semibold">{d.name}</div>
                  <div>Medals: {d.medals} · OGI: {d.ogi}</div>
                </div>
              );
            }} />
            <Scatter data={scatterData}>
              {scatterData.map((d, i) => (
                <Cell key={i} fill={d.season === "Summer" ? "#E8590C" : "#0085C7"} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex gap-4 justify-center mt-1 text-xs text-gray-400">
          <span><span className="inline-block w-2.5 h-2.5 rounded-full mr-1" style={{background:"#E8590C"}} />Summer</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full mr-1" style={{background:"#0085C7"}} />Winter</span>
        </div>
      </Card>
    </div>
  );
}

// --- Main app ---
const TABS = [
  { id: "rankings", label: "🏆 Rankings" },
  { id: "compare", label: "⚖️ Compare" },
  { id: "methodology", label: "🧪 Methodology" },
  { id: "playground", label: "🎚️ Tune Model" },
  { id: "insights", label: "💡 Insights" },
];

export default function OlympicGOATIndex() {
  const [tab, setTab] = useState("rankings");
  const [weights, setWeights] = useState(DEFAULTS);

  const ranked = useMemo(() => {
    return ATHLETES.map(a => ({ a, sc: score(a, weights) })).sort((a, b) => b.sc.total - a.sc.total);
  }, [weights]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl">🏅</span>
            <div>
              <h1 className="text-3xl font-black tracking-tight">The Olympic GOAT Index</h1>
              <p className="text-gray-400 text-sm mt-0.5">
                Ranking the greatest Olympians with math instead of bar arguments
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 mt-3">
            {["#0085C7","#F4C300","#000000","#009F3D","#DF0024"].map((c, i) => (
              <div key={i} className="w-5 h-5 rounded-full border-2 border-white/30" style={{ background: c }} />
            ))}
            <span className="text-xs text-gray-500 ml-2">31 athletes · 16 sports · 126 years of Olympic history</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur border-b">
        <div className="max-w-4xl mx-auto flex gap-1 px-4 py-2 overflow-x-auto">
          {TABS.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                tab === t.id ? "bg-orange-100 text-orange-700 shadow-sm" : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
              }`}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        {tab === "rankings" && <Rankings ranked={ranked} weights={weights} />}
        {tab === "compare" && <Compare ranked={ranked} weights={weights} />}
        {tab === "methodology" && <Methodology weights={weights} />}
        {tab === "playground" && <Playground weights={weights} setWeights={setWeights} />}
        {tab === "insights" && <Insights ranked={ranked} />}
      </div>

      {/* Footer */}
      <div className="text-center py-6 text-xs text-gray-400">
        Medal data is approximate. Methodology is debatable. Arguments are encouraged. · 2026
      </div>
    </div>
  );
}