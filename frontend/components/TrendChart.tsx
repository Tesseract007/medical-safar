"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface TrendDataPoint {
  year: number;
  closingRank: number;
  openingRank?: number;
}

interface TrendChartProps {
  collegeName: string;
  data: TrendDataPoint[];
  predictedRank?: number;
}

// ---------------------------------------------------------------------------
// Mock data generator
// Produces realistic 3-year trend seeded by college name so results are
// deterministic (same college always gets the same mock data).
// ---------------------------------------------------------------------------

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function generateMockTrend(collegeName: string, baseRank: number): TrendDataPoint[] {
  const seed = hashString(collegeName);
  const jitter = (n: number, amp: number) =>
    Math.round(n + ((seed * (n + amp)) % amp) - amp / 2);

  return [
    { year: 2022, closingRank: jitter(baseRank * 1.12, baseRank * 0.08), openingRank: jitter(baseRank * 0.65, baseRank * 0.05) },
    { year: 2023, closingRank: jitter(baseRank * 1.06, baseRank * 0.07), openingRank: jitter(baseRank * 0.62, baseRank * 0.05) },
    { year: 2024, closingRank: jitter(baseRank * 1.02, baseRank * 0.05), openingRank: jitter(baseRank * 0.60, baseRank * 0.04) },
    { year: 2025, closingRank: baseRank, openingRank: Math.round(baseRank * 0.58) },
  ];
}

// ---------------------------------------------------------------------------
// Custom tooltip
// ---------------------------------------------------------------------------

interface TooltipPayloadEntry {
  name: string;
  value: number;
  color: string;
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: number;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-emerald-500/20 bg-slate-950/90 backdrop-blur px-4 py-3 shadow-xl text-xs">
      <p className="text-slate-400 font-semibold mb-2 uppercase tracking-wider">
        {label}
      </p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mt-1">
          <span
            className="h-1.5 w-1.5 rounded-full shrink-0"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-slate-400">{entry.name}:</span>
          <span className="text-slate-100 font-bold tabular-nums">
            #{entry.value.toLocaleString("en-IN")}
          </span>
        </div>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Chart
// ---------------------------------------------------------------------------

export default function TrendChart({ collegeName, data, predictedRank }: TrendChartProps) {
  // Determine Y-axis domain — invert because lower rank = better
  const allRanks = data.flatMap((d) => [d.closingRank, d.openingRank ?? d.closingRank]);
  const minRank = Math.min(...allRanks);
  const maxRank = Math.max(...allRanks);
  const pad = Math.round((maxRank - minRank) * 0.15) || 200;

  // Y-axis reversed: small rank = top
  const yDomain = [minRank - pad, maxRank + pad];

  const gradientId = `emerald-${collegeName.replace(/\s/g, "-")}`;
  const openingGradId = `teal-${collegeName.replace(/\s/g, "-")}`;

  return (
    <div className="w-full">
      {/* Chart header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs font-semibold text-slate-300 leading-snug">{collegeName}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">Historical cutoff trend (mock data)</p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-emerald-500/70 inline-block" />
            Closing Rank
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-4 rounded-full bg-teal-400/50 inline-block" />
            Opening Rank
          </span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
          <defs>
            {/* Emerald gradient — closing rank */}
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            {/* Teal gradient — opening rank */}
            <linearGradient id={openingGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.5} />
              <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#1e293b"
            vertical={false}
          />

          <XAxis
            dataKey="year"
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            domain={yDomain}
            reversed
            tick={{ fill: "#64748b", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v: number) =>
              v >= 100_000
                ? `${(v / 100_000).toFixed(1)}L`
                : v >= 1_000
                ? `${(v / 1_000).toFixed(0)}K`
                : String(v)
            }
            width={36}
          />

          <Tooltip content={<CustomTooltip />} />

          {/* Predicted rank reference line */}
          {predictedRank && (
            <ReferenceLine
              y={predictedRank}
              stroke="#10b981"
              strokeDasharray="4 3"
              strokeOpacity={0.5}
              label={{
                value: "Your rank",
                position: "insideTopRight",
                fill: "#10b981",
                fontSize: 10,
              }}
            />
          )}

          {/* Opening rank area */}
          <Area
            type="monotone"
            dataKey="openingRank"
            name="Opening Rank"
            stroke="#2dd4bf"
            strokeWidth={1.5}
            fill={`url(#${openingGradId})`}
            dot={false}
            activeDot={{ r: 4, fill: "#2dd4bf", stroke: "#0f172a", strokeWidth: 2 }}
          />

          {/* Closing rank area */}
          <Area
            type="monotone"
            dataKey="closingRank"
            name="Closing Rank"
            stroke="#10b981"
            strokeWidth={2}
            fill={`url(#${gradientId})`}
            dot={{ r: 3, fill: "#10b981", stroke: "#0f172a", strokeWidth: 2 }}
            activeDot={{ r: 5, fill: "#10b981", stroke: "#0f172a", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
