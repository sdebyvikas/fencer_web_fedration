import React from "react";
import { Link } from "react-router-dom";
import {
  Zap,
  Sparkles,
  Award,
  Users,
  Target,
  ChevronRight,
  School,
  GraduationCap,
  Building2,
  TrendingUp,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BatteryTalentScoutingRadarProps {
  totalScouted?: number;
}

export function BatteryTalentScoutingRadar({
  totalScouted = 149,
}: BatteryTalentScoutingRadarProps) {
  return (
    <Card className="h-full rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs flex flex-col justify-between">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <span>Battery Test & Grassroots Talent Radar</span>
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                High-potential archers identified via grassroots battery tests &
                trials.
              </p>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-5">
        {/* Top Promoted Champion Spotlight Pill */}
        <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-slate-950 font-black text-sm shadow-md">
              PJ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-white font-heading">
                  Prathamesh Jawkar
                </h4>
                <span className="rounded-md bg-amber-500/20 px-2 py-0.5 text-[10px] font-black text-amber-600 dark:text-amber-400">
                  149/150 Pts
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Compound World Cup Gold Medalist &bull; Battery Test Record
              </p>
            </div>
          </div>

          <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 self-end sm:self-center">
            <TrendingUp className="h-3.5 w-3.5" />
            Direct National Squad
          </span>
        </div>

        {/* Grassroots Talent Pipelines Breakdown */}
        <div>
          <h5 className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3">
            Talent Sourcing Breakdown
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-center">
              <div className="flex items-center justify-center gap-1.5 text-blue-600 dark:text-blue-400 mb-1">
                <School className="h-4 w-4" />
                <span className="text-xs font-bold">Schools</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-heading">
                68
              </p>
              <span className="text-[10px] text-slate-400 font-semibold">
                U-14 & U-17 Pipeline
              </span>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-center">
              <div className="flex items-center justify-center gap-1.5 text-purple-600 dark:text-purple-400 mb-1">
                <GraduationCap className="h-4 w-4" />
                <span className="text-xs font-bold">Clubs</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-heading">
                53
              </p>
              <span className="text-[10px] text-slate-400 font-semibold">
                Junior Academies
              </span>
            </div>

            <div className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-center">
              <div className="flex items-center justify-center gap-1.5 text-emerald-600 dark:text-emerald-400 mb-1">
                <Building2 className="h-4 w-4" />
                <span className="text-xs font-bold">DSO Trials</span>
              </div>
              <p className="text-lg font-black text-slate-900 dark:text-white font-heading">
                28
              </p>
              <span className="text-[10px] text-slate-400 font-semibold">
                District Chapters
              </span>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Verified via Federation Battery Assessment Protocol
          </span>
          <Link
            to="/players"
            className="text-primary hover:underline font-bold flex items-center gap-1 text-xs"
          >
            <span>View All Battery Athletes</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
