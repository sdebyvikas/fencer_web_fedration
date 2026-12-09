// src/features/dashboard/components/discipline-donut-chart.tsx
import React, { useState } from "react";
import {
  PieChart,
  Target,
  Sparkles,
  Award,
  Users,
  Info,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DisciplineData {
  id: string;
  name: string;
  count: number;
  percentage: number;
  color: string;
  bgLight: string;
  dashArray: string;
  dashOffset: string;
}

const DISCIPLINES: DisciplineData[] = [
  {
    id: "recurve",
    name: "Recurve Division (Olympic)",
    count: 1640,
    percentage: 48,
    color: "#3b82f6",
    bgLight: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
    dashArray: "150.8 314.15", // 48% of 2*PI*50 (314.15)
    dashOffset: "0",
  },
  {
    id: "compound",
    name: "Compound Division",
    count: 1095,
    percentage: 32,
    color: "#10b981",
    bgLight: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    dashArray: "100.5 314.15", // 32% of 314.15
    dashOffset: "-150.8",
  },
  {
    id: "indian",
    name: "Indian Round (Traditional Bamboo)",
    count: 480,
    percentage: 14,
    color: "#f59e0b",
    bgLight: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    dashArray: "44.0 314.15", // 14% of 314.15
    dashOffset: "-251.3",
  },
  {
    id: "para",
    name: "Para Archery (W1 & Open)",
    count: 205,
    percentage: 6,
    color: "#a855f7",
    bgLight: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
    dashArray: "18.85 314.15", // 6% of 314.15
    dashOffset: "-295.3",
  },
];

interface DisciplineDonutChartProps {
  totalAthletes?: number;
}

export function DisciplineDonutChart({
  totalAthletes = 3420,
}: DisciplineDonutChartProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeDiscipline =
    DISCIPLINES.find((d) => d.id === hoveredId) || DISCIPLINES[0];

  const sumDiscipline = DISCIPLINES.reduce((acc, d) => acc + d.count, 0);
  const displayTotal = totalAthletes >= sumDiscipline ? totalAthletes : sumDiscipline;

  return (
    <Card className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs flex flex-col justify-between">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
              <PieChart className="h-5 w-5" />
            </div>
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading">
                Discipline & Division Share
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Archery division breakdown across India.
              </p>
            </div>
          </div>

          <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-xs font-bold text-slate-600 dark:text-slate-300">
            {displayTotal.toLocaleString()} Archers
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        {/* SVG Donut Chart + Central Trophy Metric */}
        <div className="relative flex items-center justify-center py-2">
          <svg className="h-44 w-44 -rotate-90 transform" viewBox="0 0 120 120">
            {/* Background Track */}
            <circle
              cx="60"
              cy="60"
              r="50"
              className="stroke-slate-100 dark:stroke-slate-800"
              strokeWidth="14"
              fill="transparent"
            />

            {/* Division Segments */}
            {DISCIPLINES.map((d) => {
              const isSelected = hoveredId === d.id;
              return (
                <circle
                  key={d.id}
                  cx="60"
                  cy="60"
                  r="50"
                  fill="transparent"
                  stroke={d.color}
                  strokeWidth={isSelected ? "19" : "16"}
                  strokeDasharray={d.dashArray}
                  strokeDashoffset={d.dashOffset}
                  strokeLinecap="round"
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredId(d.id)}
                  onMouseLeave={() => setHoveredId(null)}
                />
              );
            })}
          </svg>

          {/* Center target metric */}
          <div className="pointer-events-none absolute flex flex-col items-center justify-center text-center">
            <Target className="h-6 w-6 text-primary mb-1 animate-pulse" />
            <span className="text-2xl font-black text-slate-900 dark:text-white font-heading tracking-tight">
              {displayTotal.toLocaleString()}
            </span>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Total Archers
            </span>
          </div>
        </div>

        {/* Legend List */}
        <div className="space-y-2.5">
          {DISCIPLINES.map((d) => {
            const isHovered = hoveredId === d.id;
            return (
              <div
                key={d.id}
                onMouseEnter={() => setHoveredId(d.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={cn(
                  "flex items-center justify-between p-2.5 rounded-2xl border transition-all cursor-pointer",
                  isHovered
                    ? "bg-slate-50 dark:bg-slate-800 border-primary/40 shadow-xs"
                    : "border-slate-100 dark:border-slate-800/80 hover:bg-slate-50/60 dark:hover:bg-slate-800/40"
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="h-3.5 w-3.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: d.color }}
                  />
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    {d.name}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-black text-slate-900 dark:text-white">
                    {d.count.toLocaleString()}
                  </span>
                  <span
                    className={cn(
                      "rounded-lg px-2 py-0.5 text-[10px] font-black border",
                      d.bgLight
                    )}
                  >
                    {d.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

