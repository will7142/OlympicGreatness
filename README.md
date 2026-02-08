# The Olympic GOAT Index

Who's the greatest Olympian of all time? Everybody has an opinion, and they're usually based on total medal counts. The problem is that Michael Phelps could enter 8 events per Games while Steve Redgrave had exactly one. Comparing raw totals across sports is nonsense.

This is a stab at doing it less badly.

## How it works

The model computes a composite score:

```
OGI = MVS × OA × FS × EA × LM × GDB × PPF
```

**MVS** (Medal Value) — Gold×5, Silver×2.5, Bronze×1. Gold should be worth a lot more than silver.

**OA** (Opportunity Adjustment) — Partially normalizes for how many events an athlete can enter. Uses a fractional power (0.4) so it's a compromise: we don't fully equalize, because winning 8 golds in swimming IS harder than winning 1, but we acknowledge the opportunity gap.

**FS** (Field Strength) — More competing nations = harder medals. Sprinting against 200 countries is different from canoeing against 30.

**EA** (Era Adjustment) — The 1920 Olympics had 29 nations. The 2024 Games had 206. There's a floor (0.85) so historical athletes don't get crushed, but modern depth counts for something.

**LM** (Longevity) — Small bonus per additional Games. Winning at 38 is a different skill than peaking once at 22.

**GDB** (Gold Dominance) — Extra credit for a high gold percentage. 8 golds > 4 golds + 4 silvers, even though both are 8 medals.

**PPF** (Peak Performance) — Bonus for best single-Games haul.

Every weight is exposed in the app via sliders — move them around and watch the rankings change.

## What's in the app

- **Rankings** — Sortable leaderboard, click any athlete for score breakdown
- **Compare** — Pick two athletes, get a radar chart and side-by-side decomposition
- **Methodology** — Full formula with worked Phelps vs. Bolt example
- **Tune the Model** — Adjust every weight, rankings update live
- **Insights** — Who gains/loses most from normalization, scatter plots, fun stats

## The dataset

31 athletes, 16 sports, Summer + Winter, 1900–2024. Curated for a mix of medal volume, sport diversity, era coverage, and interestingness. Obviously not exhaustive — arguments about who's missing are welcome.

## What this doesn't capture

World records, victory margins, boycotts (1980/84), doping asterisks, individual vs. relay distinctions, or the cultural significance of certain wins. No formula fixes all of that.

## Running it

Single-file React component. Needs `recharts` and Tailwind CSS.

```bash
npm install recharts
# import OlympicGOATIndex from './olympic-goat-index'
# render <OlympicGOATIndex />
```

## License

MIT
