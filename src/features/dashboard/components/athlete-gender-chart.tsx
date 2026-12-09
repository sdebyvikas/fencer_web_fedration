import React, { useState } from "react";
import { Users, PieChart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface GenderData {
  id: string;
  label: string;
  count: number;
  percentage: number;
  color: string;
  bgLight: string;
  dashArray: string;
  dashOffset: string;
}

interface AthleteGenderChartProps {
  totalAthletes?: number;
  maleCount?: number;
  femaleCount?: number;
  otherCount?: number;
}

export function AthleteGenderChart({
  maleCount = 1980,
  femaleCount = 1334,
  otherCount = 106,
}: AthleteGenderChartProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Total calculated directly from sum of gender counts
  const total = maleCount + femaleCount + otherCount;
  const malePct = total > 0 ? Math.round((maleCount / total) * 100) : 58;
  const femalePct = total > 0 ? Math.round((femaleCount / total) * 100) : 39;
  const otherPct = Math.max(0, 100 - malePct - femalePct);

  // Circumference = 2 * PI * 50 = 314.15
  const maleLen = (malePct / 100) * 314.15;
  const femaleLen = (femalePct / 100) * 314.15;
  const otherLen = (otherPct / 100) * 314.15;

  const GENDER_DATA: GenderData[] = [
    {
      id: "male",
      label: "Male Athletes",
      count: maleCount,
      percentage: malePct,
      color: "#0284c7", // Sky Blue
      bgLight: "bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30",
      dashArray: `${maleLen.toFixed(1)} 314.15`,
      dashOffset: "0",
    },
    {
      id: "female",
      label: "Female Athletes",
      count: femaleCount,
      percentage: femalePct,
      color: "#ec4899", // Pink
      bgLight:
        "bg-pink-500/15 text-pink-600 dark:text-pink-400 border-pink-500/30",
      dashArray: `${femaleLen.toFixed(1)} 314.15`,
      dashOffset: `-${maleLen.toFixed(1)}`,
    },
    {
      id: "other",
      label: "Other / Open",
      count: otherCount,
      percentage: otherPct,
      color: "#a855f7", // Purple
      bgLight:
        "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
      dashArray: `${otherLen.toFixed(1)} 314.15`,
      dashOffset: `-${(maleLen + femaleLen).toFixed(1)}`,
    },
  ];

  const activeGender =
    GENDER_DATA.find((g) => g.id === hoveredId) || GENDER_DATA[0];

  return (
    <Card className="h-full rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs flex flex-col justify-between">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading">
                Gender Representation
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Male, Female & Open athlete breakdown across rosters.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-600 dark:text-slate-300">
            {total.toLocaleString()} Athletes
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
        {/* SVG Donut Chart + Center Stats */}
        <div className="flex items-center justify-center py-2">
          <div className="relative flex items-center justify-center">
            <svg
              className="h-44 w-44 -rotate-90 transform"
              viewBox="0 0 120 120"
            >
              {/* Background Track */}
              <circle
                cx="60"
                cy="60"
                r="50"
                className="stroke-slate-100 dark:stroke-slate-800"
                strokeWidth="12"
                fill="transparent"
              />

              {/* Gender Segments */}
              {GENDER_DATA.map((item) => (
                <circle
                  key={item.id}
                  cx="60"
                  cy="60"
                  r="50"
                  stroke={item.color}
                  strokeWidth={hoveredId === item.id ? "15" : "12"}
                  strokeDasharray={item.dashArray}
                  strokeDashoffset={item.dashOffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              ))}
            </svg>

            {/* Donut Center Display */}
            <div className="absolute flex flex-col items-center justify-center text-center pointer-events-none">
              <span className="text-2xl font-black text-slate-900 dark:text-white font-heading">
                {activeGender.percentage}%
              </span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">
                {activeGender.label.split(" ")[0]}
              </span>
            </div>
          </div>
        </div>

        {/* Legend Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          {GENDER_DATA.map((item) => (
            <div
              key={item.id}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={cn(
                "p-3 rounded-2xl border transition-all cursor-pointer text-center",
                hoveredId === item.id
                  ? "border-sky-500 bg-sky-500/5 shadow-xs -translate-y-0.5"
                  : "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 hover:border-slate-300",
              )}
            >
              <div className="flex items-center justify-center gap-1.5 mb-1">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                  {item.label.split(" ")[0]}
                </span>
              </div>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white">
                {item.count.toLocaleString()}
              </p>
              <span className="text-[10px] text-slate-500 font-semibold">
                {item.percentage}%
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
