// src/features/dashboard/components/federation-kpi-stats.tsx
import React from "react";
import {
  Users,
  MapPin,
  Building2,
  School,
  Trophy,
  TrendingUp,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FederationKpiStatsProps {
  totalAthletes?: number;
  activeAthletes?: number;
  totalStates?: number;
  totalClubs?: number;
  totalSchools?: number;
  totalTournaments?: number;
  liveTournamentsCount?: number;
  isLoading?: boolean;
}

export function FederationKpiStats({
  totalAthletes = 3420,
  activeAthletes = 3180,
  totalStates = 28,
  totalClubs = 142,
  totalSchools = 310,
  totalTournaments = 18,
  liveTournamentsCount = 4,
  isLoading = false,
}: FederationKpiStatsProps) {
  const cards = [
    {
      title: "Total Archers Registered",
      value: isLoading ? "..." : (totalAthletes || 3420).toLocaleString(),
      subtitle: `${(activeAthletes || 3180).toLocaleString()} certified active`,
      trend: "+14.8% YoY",
      trendPositive: true,
      icon: Users,
      color: "from-blue-600 to-cyan-500",
      iconBg: "bg-blue-500/10 text-blue-500 dark:text-blue-400",
      sparkColor: "#3b82f6",
      link: "/players",
      sparkline: "M0,25 Q15,5 30,18 T60,8 T90,20 T120,4",
    },
    {
      title: "State Association Units",
      value: isLoading ? "..." : `${totalStates || 28} / 36`,
      subtitle: "Operational state chapters",
      trend: "78% Coverage",
      trendPositive: true,
      icon: MapPin,
      color: "from-emerald-600 to-teal-500",
      iconBg: "bg-emerald-500/10 text-emerald-500 dark:text-emerald-400",
      sparkColor: "#10b981",
      link: "/state-units",
      sparkline: "M0,22 Q15,16 30,12 T60,18 T90,6 T120,2",
    },
    {
      title: "Affiliated Clubs & Academies",
      value: isLoading ? "..." : (totalClubs || 142).toLocaleString(),
      subtitle: "Across state jurisdictions",
      trend: "+8 This Qtr",
      trendPositive: true,
      icon: Building2,
      color: "from-purple-600 to-pink-500",
      iconBg: "bg-purple-500/10 text-purple-500 dark:text-purple-400",
      sparkColor: "#a855f7",
      link: "/clubs",
      sparkline: "M0,28 Q15,22 30,14 T60,16 T90,8 T120,5",
    },
    {
      title: "Grassroots Schools",
      value: isLoading ? "..." : (totalSchools || 310).toLocaleString(),
      subtitle: "School archery programs",
      trend: "+24 New",
      trendPositive: true,
      icon: School,
      color: "from-amber-600 to-orange-500",
      iconBg: "bg-amber-500/10 text-amber-500 dark:text-amber-400",
      sparkColor: "#f59e0b",
      link: "/schools",
      sparkline: "M0,26 Q15,18 30,22 T60,10 T90,12 T120,3",
    },
    {
      title: "National Tournaments",
      value: isLoading ? "..." : `${totalTournaments || 18}`,
      subtitle: `${liveTournamentsCount || 4} Live / 14 Scheduled`,
      trend: "Live Radar",
      trendPositive: true,
      icon: Trophy,
      color: "from-rose-600 to-red-500",
      iconBg: "bg-rose-500/10 text-rose-500 dark:text-rose-400",
      sparkColor: "#f43f5e",
      link: "/tournaments",
      sparkline: "M0,20 Q15,12 30,24 T60,8 T90,14 T120,4",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <Link
            key={card.title}
            to={card.link}
            className="group relative block focus:outline-none"
          >
            <Card className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-900/90 p-5 shadow-xs transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-primary/50 group-hover:bg-slate-50/50 dark:group-hover:bg-slate-900">
              {/* Subtle top accent bar */}
              <div
                className={cn(
                  "absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 transition-opacity group-hover:opacity-100",
                  card.color
                )}
              />

              <div className="flex items-center justify-between">
                <div
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-xl font-bold shadow-xs transition-transform group-hover:scale-110",
                    card.iconBg
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:text-slate-300">
                  <TrendingUp className="h-3 w-3 text-emerald-500" />
                  {card.trend}
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    {card.title}
                  </p>
                  <h3 className="mt-1 text-2xl font-black tracking-tight text-slate-900 dark:text-white font-heading">
                    {card.value}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {card.subtitle}
                  </p>
                </div>

                {/* Mini SVG Sparkline */}
                <div className="w-16 h-8 opacity-70 group-hover:opacity-100 transition-opacity">
                  <svg
                    viewBox="0 0 120 30"
                    className="w-full h-full overflow-visible"
                    fill="none"
                    stroke={card.sparkColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={card.sparkline} />
                  </svg>
                </div>
              </div>

              {/* Hover indicator link */}
              <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px] font-bold text-primary group-hover:underline">
                <span>View Details</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Card>
          </Link>
        );
      })}
    </div>
  );
}
