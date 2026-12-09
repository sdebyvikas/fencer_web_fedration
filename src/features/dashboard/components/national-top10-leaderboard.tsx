// src/features/dashboard/components/national-top10-leaderboard.tsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Crown,
  Medal,
  ChevronRight,
  TrendingUp,
  Award,
  Swords,
  Target,
  Sparkles,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface RankedAthlete {
  rank: number;
  id: string;
  name: string;
  stateCode: string;
  stateName: string;
  division: "Recurve" | "Compound" | "Indian" | "Para";
  category: string;
  points: number;
  matchesWon: number;
  totalMatches: number;
  winRate: number;
  recentForm: ("W" | "L")[];
}

const TOP_ATHLETES_DATA: RankedAthlete[] = [
  {
    rank: 1,
    id: "6ab10783668c971cbf2dbbf6",
    name: "Prathamesh Jawkar",
    stateCode: "MH",
    stateName: "Maharashtra",
    division: "Compound",
    category: "Senior Men",
    points: 2980,
    matchesWon: 44,
    totalMatches: 46,
    winRate: 96,
    recentForm: ["W", "W", "W", "W", "W"],
  },
  {
    rank: 2,
    id: "ath-2",
    name: "Deepika Kumari",
    stateCode: "JH",
    stateName: "Jharkhand",
    division: "Recurve",
    category: "Senior Women",
    points: 2880,
    matchesWon: 39,
    totalMatches: 43,
    winRate: 91,
    recentForm: ["W", "W", "L", "W", "W"],
  },
  {
    rank: 3,
    id: "ath-1",
    name: "Dhiraj Bommadevara",
    stateCode: "AP",
    stateName: "Andhra Pradesh",
    division: "Recurve",
    category: "Senior Men",
    points: 2850,
    matchesWon: 38,
    totalMatches: 42,
    winRate: 90,
    recentForm: ["W", "W", "W", "L", "W"],
  },
  {
    rank: 4,
    id: "ath-4",
    name: "Jyothi Surekha Vennam",
    stateCode: "AP",
    stateName: "Andhra Pradesh",
    division: "Compound",
    category: "Senior Women",
    points: 2790,
    matchesWon: 35,
    totalMatches: 39,
    winRate: 89,
    recentForm: ["W", "W", "W", "W", "L"],
  },
  {
    rank: 5,
    id: "ath-5",
    name: "Tarundeep Rai",
    stateCode: "SK",
    stateName: "Sikkim",
    division: "Recurve",
    category: "Senior Men",
    points: 2740,
    matchesWon: 33,
    totalMatches: 38,
    winRate: 87,
    recentForm: ["W", "L", "W", "W", "W"],
  },
  {
    rank: 6,
    id: "ath-6",
    name: "Abhishek Verma",
    stateCode: "DL",
    stateName: "Delhi NCR",
    division: "Compound",
    category: "Senior Men",
    points: 2710,
    matchesWon: 31,
    totalMatches: 36,
    winRate: 86,
    recentForm: ["L", "W", "W", "W", "W"],
  },
  {
    rank: 7,
    id: "ath-7",
    name: "Ankita Bhakat",
    stateCode: "WB",
    stateName: "West Bengal",
    division: "Recurve",
    category: "Senior Women",
    points: 2680,
    matchesWon: 30,
    totalMatches: 35,
    winRate: 85,
    recentForm: ["W", "W", "L", "W", "L"],
  },
  {
    rank: 8,
    id: "ath-8",
    name: "Pravin Jadhav",
    stateCode: "MH",
    stateName: "Maharashtra",
    division: "Recurve",
    category: "Senior Men",
    points: 2640,
    matchesWon: 29,
    totalMatches: 35,
    winRate: 83,
    recentForm: ["W", "L", "W", "L", "W"],
  },
  {
    rank: 9,
    id: "ath-9",
    name: "Sheetal Devi",
    stateCode: "JK",
    stateName: "Jammu & Kashmir",
    division: "Para",
    category: "Para Open",
    points: 2610,
    matchesWon: 28,
    totalMatches: 33,
    winRate: 84,
    recentForm: ["W", "W", "W", "W", "W"],
  },
  {
    rank: 10,
    id: "ath-10",
    name: "Aditi Gopichand Swami",
    stateCode: "MH",
    stateName: "Maharashtra",
    division: "Compound",
    category: "Senior Women",
    points: 2590,
    matchesWon: 27,
    totalMatches: 32,
    winRate: 84,
    recentForm: ["W", "W", "L", "W", "W"],
  },
];

export function NationalTop10Leaderboard() {
  const [filterDivision, setFilterDivision] = useState<
    "ALL" | "Recurve" | "Compound" | "Para"
  >("ALL");

  const filteredAthletes = React.useMemo(() => {
    if (filterDivision === "ALL") return TOP_ATHLETES_DATA;
    return TOP_ATHLETES_DATA.filter((a) => a.division === filterDivision);
  }, [filterDivision]);

  const top3 = filteredAthletes.slice(0, 3);
  const remaining = filteredAthletes.slice(3);

  const getRankBadge = (rank: number) => {
    if (rank === 1)
      return {
        icon: Crown,
        color: "text-amber-500",
        bg: "bg-amber-500/15 border-amber-500/40 text-amber-500",
        label: "1st Gold",
      };
    if (rank === 2)
      return {
        icon: Medal,
        color: "text-slate-400",
        bg: "bg-slate-300/15 border-slate-400/40 text-slate-400",
        label: "2nd Silver",
      };
    if (rank === 3)
      return {
        icon: Medal,
        color: "text-amber-700 dark:text-amber-600",
        bg: "bg-amber-700/15 border-amber-700/40 text-amber-700 dark:text-amber-500",
        label: "3rd Bronze",
      };
    return {
      icon: Target,
      color: "text-slate-500",
      bg: "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300",
      label: `#${rank}`,
    };
  };

  return (
    <Card className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 shadow-xs">
      <CardHeader className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div>
              <CardTitle className="text-lg font-black tracking-tight text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <span>National Top 10 Athletes Leaderboard</span>
                <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-xs font-extrabold text-amber-600 dark:text-amber-400">
                  Apex Ranking
                </span>
              </CardTitle>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Official national circuit rankings computed from tournament scorecards and battery tests.
              </p>
            </div>
          </div>

          {/* Division Filter Tabs */}
          <div className="flex items-center gap-1 rounded-2xl bg-slate-100 dark:bg-slate-800/80 p-1 border border-slate-200 dark:border-slate-700/60">
            {(
              [
                { id: "ALL", label: "All" },
                { id: "Recurve", label: "Recurve" },
                { id: "Compound", label: "Compound" },
                { id: "Para", label: "Para" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterDivision(tab.id)}
                className={cn(
                  "rounded-xl px-3 py-1.5 text-xs font-bold transition-all cursor-pointer",
                  filterDivision === tab.id
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs"
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        {/* Top 3 Podium Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {top3.map((ath) => {
            const badge = getRankBadge(ath.rank);
            const Icon = badge.icon;
            return (
              <div
                key={ath.id}
                className={cn(
                  "relative rounded-3xl p-5 border transition-all duration-300 hover:shadow-md flex flex-col justify-between",
                  ath.rank === 1 &&
                    "bg-gradient-to-b from-amber-500/10 via-card to-card border-amber-500/40 shadow-amber-500/5",
                  ath.rank === 2 &&
                    "bg-gradient-to-b from-slate-400/10 via-card to-card border-slate-400/30",
                  ath.rank === 3 &&
                    "bg-gradient-to-b from-amber-700/10 via-card to-card border-amber-700/30"
                )}
              >
                {/* Rank Badge */}
                <div className="flex items-center justify-between">
                  <div
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black border",
                      badge.bg
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{badge.label}</span>
                  </div>

                  <span className="rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[11px] font-black text-slate-700 dark:text-slate-300">
                    {ath.stateCode}
                  </span>
                </div>

                {/* Athlete Name & Category */}
                <div className="mt-4">
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-white font-heading">
                    {ath.name}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {ath.stateName} &bull; {ath.category}
                  </p>
                </div>

                {/* Points & Win Rate Metrics */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-black text-primary font-heading">
                      {ath.points.toLocaleString()}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 ml-1">
                      PTS
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 justify-end">
                      <TrendingUp className="h-3 w-3" />
                      {ath.winRate}% Win
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {ath.matchesWon}/{ath.totalMatches} Matches
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Ranks 4 to 10 Table */}
        {remaining.length > 0 && (
          <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden">
            <div className="bg-slate-50 dark:bg-slate-800/60 px-4 py-2.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 grid grid-cols-12 gap-2">
              <span className="col-span-1">Rank</span>
              <span className="col-span-4 sm:col-span-4">Athlete Name</span>
              <span className="col-span-2 hidden sm:block">State Unit</span>
              <span className="col-span-3 sm:col-span-2">Division</span>
              <span className="col-span-2 text-right">Points</span>
              <span className="col-span-2 sm:col-span-1 text-right">Win Rate</span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {remaining.map((ath) => (
                <div
                  key={ath.id}
                  className="px-4 py-3 text-xs flex items-center grid grid-cols-12 gap-2 hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <span className="col-span-1 font-black text-slate-700 dark:text-slate-300">
                    #{ath.rank}
                  </span>
                  <div className="col-span-4 sm:col-span-4 flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-[10px] shrink-0">
                      {ath.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="truncate">
                      <p className="font-bold text-slate-900 dark:text-white truncate">
                        {ath.name}
                      </p>
                      <p className="text-[10px] text-slate-400 sm:hidden">
                        {ath.stateCode} &bull; {ath.category}
                      </p>
                    </div>
                  </div>
                  <span className="col-span-2 hidden sm:block font-medium text-slate-600 dark:text-slate-300">
                    {ath.stateName} ({ath.stateCode})
                  </span>
                  <div className="col-span-3 sm:col-span-2">
                    <span
                      className={cn(
                        "px-2 py-0.5 rounded-md text-[10px] font-bold",
                        ath.division === "Recurve" && "bg-blue-500/10 text-blue-600 dark:text-blue-400",
                        ath.division === "Compound" && "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                        ath.division === "Para" && "bg-purple-500/10 text-purple-600 dark:text-purple-400"
                      )}
                    >
                      {ath.division}
                    </span>
                  </div>
                  <span className="col-span-2 text-right font-black text-primary">
                    {ath.points.toLocaleString()}
                  </span>
                  <span className="col-span-2 sm:col-span-1 text-right font-bold text-emerald-600 dark:text-emerald-400">
                    {ath.winRate}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs">
          <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>National Circuit updated weekly following World Archery scoring standards</span>
          </div>

          <Button
            asChild
            variant="outline"
            className="gap-1.5 text-xs font-bold rounded-xl border-slate-200 dark:border-slate-800 cursor-pointer hover:border-primary/50"
          >
            <Link to="/players">
              <span>View All 3,420 Certified Athletes</span>
              <ChevronRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
