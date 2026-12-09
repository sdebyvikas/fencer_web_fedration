import React from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Users,
  Calendar,
  ChevronRight,
  Target,
  ArrowUpRight,
  Flame,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TournamentMatrixItem {
  id: string;
  name: string;
  dates: string;
  registeredCount: number;
  totalCapacity: number;
  statesCount: number;
  status: "LIVE" | "REGISTRATION_OPEN" | "CLOSING_SOON";
  statusColor: string;
}

const TOURNAMENT_MATRIX: TournamentMatrixItem[] = [
  {
    id: "t-1",
    name: "67th National Senior Championship",
    dates: "Sep 20 - 25, 2026",
    registeredCount: 420,
    totalCapacity: 450,
    statesCount: 28,
    status: "LIVE",
    statusColor: "bg-rose-500 text-white",
  },
  {
    id: "t-2",
    name: "Khelo India National Youth Trials",
    dates: "Oct 08 - 12, 2026",
    registeredCount: 310,
    totalCapacity: 350,
    statesCount: 24,
    status: "CLOSING_SOON",
    statusColor:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30",
  },
];

export function TournamentRegistrationMatrix() {
  return (
    <Card className="h-full rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs flex flex-col justify-between">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <span>Tournament Registration & Participation Matrix</span>
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Active championship entries, division slots & state quotas.
              </p>
            </div>
          </div>

          <Button
            asChild
            size="sm"
            className="rounded-xl font-bold gap-1 text-xs shadow-xs"
          >
            <Link to="/tournaments">
              <span>Host Tournament</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
        {/* Tournament Slots Matrix Rows */}
        <div className="space-y-3">
          {TOURNAMENT_MATRIX.map((t) => {
            const fillPct = Math.round(
              (t.registeredCount / t.totalCapacity) * 100,
            );
            return (
              <div
                key={t.id}
                className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-800/30 hover:border-primary/40 transition-all space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h5 className="font-extrabold text-sm text-slate-900 dark:text-white font-heading line-clamp-1">
                      {t.name}
                    </h5>
                    <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Calendar className="h-3 w-3 text-primary" />
                      {t.dates}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "rounded-lg px-2.5 py-0.5 text-[10px] font-black uppercase shrink-0",
                      t.statusColor,
                    )}
                  >
                    {t.status.replace("_", " ")}
                  </span>
                </div>

                {/* Progress Bar & Slots */}
                <div>
                  <div className="flex justify-between items-center text-[11px] mb-1">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      {t.registeredCount} / {t.totalCapacity} Slots Filled
                    </span>
                    <span className="font-black text-primary">{fillPct}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={cn(
                        "h-full rounded-full transition-all duration-500",
                        fillPct > 90
                          ? "bg-rose-500"
                          : fillPct > 75
                            ? "bg-primary"
                            : "bg-emerald-500",
                      )}
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Navigation */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs">
          <span className="text-slate-400 text-[11px]">
            Real-time athlete slot allocation
          </span>
          <Link
            to="/tournaments"
            className="text-primary hover:underline font-bold flex items-center gap-1 text-xs"
          >
            <span>View All Registrations</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
