// src/features/dashboard/components/live-tournaments-radar.tsx
import React from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Radio,
  Calendar,
  MapPin,
  Users,
  ChevronRight,
  Plus,
  ArrowUpRight,
  Target,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn, formatDate } from "@/lib/utils";

interface LiveTournamentsRadarProps {
  apiTournaments?: any[];
}

interface TournamentCardItem {
  id: string;
  name: string;
  status: "LIVE" | "REGISTRATION_OPEN" | "UPCOMING" | "COMPLETED";
  level: "NATIONAL" | "STATE" | "DISTRICT";
  venue: string;
  city: string;
  state: string;
  dates: string;
  athletesCount: number;
  statesCount: number;
  divisions: string[];
}

const DEFAULT_TOURNAMENTS: TournamentCardItem[] = [
  {
    id: "t-live-1",
    name: "67th National Senior Archery Championship 2026",
    status: "LIVE",
    level: "NATIONAL",
    venue: "Sawai Mansingh Stadium Archery Arena",
    city: "Jaipur",
    state: "Rajasthan",
    dates: "Sep 20 - Sep 25, 2026",
    athletesCount: 420,
    statesCount: 28,
    divisions: ["Recurve", "Compound", "Indian Round"],
  },
  {
    id: "t-reg-2",
    name: "Khelo India National Youth Archery Trials 2026",
    status: "REGISTRATION_OPEN",
    level: "NATIONAL",
    venue: "Jawaharlal Nehru Stadium Complex",
    city: "New Delhi",
    state: "Delhi NCR",
    dates: "Oct 08 - Oct 12, 2026",
    athletesCount: 310,
    statesCount: 24,
    divisions: ["Recurve U-18", "Compound U-18"],
  },
  {
    id: "t-up-3",
    name: "43rd Junior National Archery Championship",
    status: "UPCOMING",
    level: "NATIONAL",
    venue: "Shree Shiv Chhatrapati Sports Complex",
    city: "Pune",
    state: "Maharashtra",
    dates: "Nov 02 - Nov 07, 2026",
    athletesCount: 280,
    statesCount: 22,
    divisions: ["Recurve U-21", "Compound U-21"],
  },
];

export function LiveTournamentsRadar({
  apiTournaments,
}: LiveTournamentsRadarProps) {
  const tournaments: TournamentCardItem[] = React.useMemo(() => {
    if (apiTournaments && apiTournaments.length > 0) {
      const apiItems = apiTournaments.slice(0, 2).map((t, idx) => {
        const isLive = t.status === "ACTIVE" || t.status === "ONGOING" || idx === 0;
        return {
          id: t._id || t.id || `tour-${idx}`,
          name: t.name || `National Tournament #${idx + 1}`,
          status: (isLive ? "LIVE" : "UPCOMING") as any,
          level: (t.level || "NATIONAL") as any,
          venue: t.venue || "Sawai Mansingh Stadium Archery Arena",
          city: t.city || "Jaipur",
          state: t.state || "Rajasthan",
          dates: t.startDate
            ? `${formatDate(t.startDate)} - ${formatDate(t.endDate || t.startDate)}`
            : "Sep 20 - Sep 25, 2026",
          athletesCount: t.registeredAthletesCount || 420,
          statesCount: 28,
          divisions: ["Recurve", "Compound"],
        };
      });
      const remaining = DEFAULT_TOURNAMENTS.slice(apiItems.length, 2);
      return [...apiItems, ...remaining];
    }
    return DEFAULT_TOURNAMENTS.slice(0, 2);
  }, [apiTournaments]);

  return (
    <Card className="h-full rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs flex flex-col justify-between">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400">
              <Radio className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <span>Live & Upcoming Championships</span>
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Real-time championship tracking & national calendar.
              </p>
            </div>
          </div>

          <Button
            asChild
            size="sm"
            className="rounded-xl font-bold gap-1.5 text-xs shadow-xs cursor-pointer"
          >
            <Link to="/tournaments">
              <Plus className="h-3.5 w-3.5" />
              <span>Host Tournament</span>
            </Link>
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {tournaments.map((t) => (
            <div
              key={t.id}
              className={cn(
                "relative rounded-3xl p-4 border transition-all duration-300 hover:shadow-md flex flex-col justify-between group",
                t.status === "LIVE"
                  ? "bg-gradient-to-br from-rose-500/5 via-card to-card border-rose-500/40 shadow-rose-500/5"
                  : "bg-slate-50/50 dark:bg-slate-800/40 border-slate-200/80 dark:border-slate-800/80 hover:border-primary/40",
              )}
            >
              <div>
                {/* Status & Level Row */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider",
                      t.status === "LIVE" && "bg-rose-500 text-white shadow-xs",
                      t.status === "REGISTRATION_OPEN" &&
                        "bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400",
                      t.status === "UPCOMING" &&
                        "bg-blue-500/15 border border-blue-500/30 text-blue-600 dark:text-blue-400",
                    )}
                  >
                    {t.status === "LIVE" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white animate-ping" />
                    )}
                    {t.status.replace("_", " ")}
                  </span>

                  <span className="rounded-md bg-slate-200/70 dark:bg-slate-700/60 px-2 py-0.5 text-[10px] font-black text-slate-700 dark:text-slate-300">
                    {t.level}
                  </span>
                </div>

                {/* Tournament Name */}
                <h4 className="mt-2.5 text-sm font-extrabold text-slate-900 dark:text-white font-heading group-hover:text-primary transition-colors line-clamp-2">
                  {t.name}
                </h4>

                {/* Venue & Dates info */}
                <div className="mt-2.5 space-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-primary shrink-0" />
                    <span>{t.dates}</span>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span className="truncate">
                      {t.city} ({t.state})
                    </span>
                  </div>
                </div>

                {/* Participating stats pill row */}
                <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px]">
                  <span className="inline-flex items-center gap-1 rounded-lg bg-blue-500/10 px-2 py-0.5 font-bold text-blue-600 dark:text-blue-400">
                    <Users className="h-3 w-3" />
                    {t.athletesCount} Archers
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-purple-500/10 px-2 py-0.5 font-bold text-purple-600 dark:text-purple-400">
                    <Target className="h-3 w-3" />
                    {t.statesCount} States
                  </span>
                </div>
              </div>

              {/* Action Button CTA */}
              <div className="mt-4 pt-2.5 border-t border-slate-100 dark:border-slate-800/80">
                <Button
                  asChild
                  variant={t.status === "LIVE" ? "default" : "outline"}
                  size="sm"
                  className={cn(
                    "w-full h-8 rounded-xl font-bold text-xs gap-1.5 cursor-pointer shadow-xs",
                    t.status === "LIVE" &&
                      "bg-gradient-to-r from-rose-600 to-red-600 text-white hover:opacity-95",
                  )}
                >
                  <Link to="/tournaments">
                    {t.status === "LIVE" ? (
                      <>
                        <Radio className="h-3.5 w-3.5 animate-pulse" />
                        <span>View Live Scores</span>
                      </>
                    ) : (
                      <>
                        <span>View Details</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </>
                    )}
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer info strip */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
          <span className="flex items-center gap-1">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            WA Target Face 10-Ring Scoring
          </span>
          <Link
            to="/tournaments"
            className="text-primary hover:underline font-bold flex items-center gap-0.5"
          >
            <span>All Tournaments</span>
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
