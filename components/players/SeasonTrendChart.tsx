import type { CareerLine } from "@/lib/player-profiles";

type MetricKey = "ppg" | "rpg" | "apg";

type Point = {
  season: string;
  gp: number;
  ppg: number;
  rpg: number;
  apg: number;
};

const METRICS: { key: MetricKey; label: string; short: string; color: string }[] = [
  { key: "ppg", label: "Points per game", short: "PPG", color: "#ea580c" },
  { key: "rpg", label: "Rebounds per game", short: "RPG", color: "#2563eb" },
  { key: "apg", label: "Assists per game", short: "APG", color: "#16a34a" },
];

/** Mid-season trades create two rows in one season; merge them by games played. */
function aggregate(seasons: CareerLine[]): Point[] {
  const bySeason = new Map<string, Point & { ppgTotal: number; rpgTotal: number; apgTotal: number }>();

  for (const [season, , gp, , ppg, rpg, apg] of seasons) {
    const games = Math.max(0, Number(gp) || 0);
    if (games === 0) continue;
    const entry = bySeason.get(season) ?? {
      season,
      gp: 0,
      ppg: 0,
      rpg: 0,
      apg: 0,
      ppgTotal: 0,
      rpgTotal: 0,
      apgTotal: 0,
    };
    entry.gp += games;
    entry.ppgTotal += (ppg ?? 0) * games;
    entry.rpgTotal += (rpg ?? 0) * games;
    entry.apgTotal += (apg ?? 0) * games;
    bySeason.set(season, entry);
  }

  return [...bySeason.values()]
    .sort((a, b) => a.season.localeCompare(b.season))
    .map((entry) => ({
      season: entry.season,
      gp: entry.gp,
      ppg: entry.ppgTotal / entry.gp,
      rpg: entry.rpgTotal / entry.gp,
      apg: entry.apgTotal / entry.gp,
    }));
}

function niceMax(value: number): number {
  if (!value || value <= 0) return 1;
  const step = value > 20 ? 10 : value > 10 ? 5 : value > 4 ? 2 : 1;
  return Math.ceil(value / step) * step;
}

function shortYear(season: string): string {
  return `'${season.slice(2, 4)}`;
}

function Sparkline({ points, metric, label, color }: { points: Point[]; metric: MetricKey; label: string; color: string }) {
  const width = 320;
  const height = 118;
  const left = 6;
  const right = 6;
  const top = 12;
  const bottom = 24;
  const plotW = width - left - right;
  const plotH = height - top - bottom;
  const values = points.map((p) => p[metric]);
  const max = niceMax(Math.max(...values));
  const coords = points.map((p, i) => {
    const x = points.length === 1 ? left + plotW / 2 : left + (i / (points.length - 1)) * plotW;
    const y = top + (1 - p[metric] / max) * plotH;
    return { x, y, point: p };
  });
  const line = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const area = `${left},${top + plotH} ${line} ${left + plotW},${top + plotH}`;
  const peak = coords.reduce((best, c) => (c.point[metric] > best.point[metric] ? c : best), coords[0]);
  const last = coords[coords.length - 1];
  const firstLabel = points[0].season;
  const lastLabel = points[points.length - 1].season;

  return (
    <div className="card p-4">
      <div className="flex items-baseline justify-between gap-2">
        <h3 className="text-sm font-bold text-ink">{label}</h3>
        <span className="text-xs text-gray-500">peak {peak.point[metric].toFixed(1)}</span>
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {firstLabel} → {lastLabel} · latest <strong className="text-ink">{last.point[metric].toFixed(1)}</strong>
      </p>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-2 h-auto w-full"
        role="img"
        aria-label={`${label} by season: ${points.map((p) => `${p.season} ${p[metric].toFixed(1)}`).join(", ")}`}
      >
        <title>{`${label} by season`}</title>
        {[0, 0.5, 1].map((fraction) => {
          const y = top + fraction * plotH;
          return (
            <line
              key={fraction}
              x1={left}
              x2={left + plotW}
              y1={y}
              y2={y}
              stroke="#e5e7eb"
              strokeWidth="1"
              strokeDasharray={fraction === 1 ? undefined : "3 4"}
            />
          );
        })}
        <polygon points={area} fill={color} opacity="0.08" />
        <polyline points={line} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {coords.map((c) => (
          <circle key={c.point.season} cx={c.x} cy={c.y} r="2.4" fill="white" stroke={color} strokeWidth="1.5">
            <title>{`${c.point.season}: ${c.point[metric].toFixed(1)}`}</title>
          </circle>
        ))}
        <circle cx={peak.x} cy={peak.y} r="3.6" fill={color} stroke="white" strokeWidth="1.5" />
        <text x={left} y={height - 5} className="fill-gray-400 text-[10px]">{shortYear(firstLabel)}</text>
        <text x={left + plotW} y={height - 5} textAnchor="end" className="fill-gray-400 text-[10px]">{shortYear(lastLabel)}</text>
        <text x={left} y={top + 3} className="fill-gray-400 text-[9px]">{max}</text>
      </svg>
    </div>
  );
}

export default function SeasonTrendChart({ seasons, playerName }: { seasons: CareerLine[]; playerName: string }) {
  const points = aggregate(seasons);
  if (points.length < 2) return null;

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold text-ink">Career trend</h3>
          <p className="mt-0.5 text-xs text-gray-500">
            {playerName}&apos;s season averages, with mid-season trades merged by games played.
          </p>
        </div>
        <span className="text-xs text-gray-400">{points.length} seasons · ESPN data</span>
      </div>
      <div className="mt-3 grid gap-4 md:grid-cols-3">
        {METRICS.map((metric) => (
          <Sparkline
            key={metric.key}
            points={points}
            metric={metric.key}
            label={metric.label}
            color={metric.color}
          />
        ))}
      </div>
    </div>
  );
}
