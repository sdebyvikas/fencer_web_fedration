// src/features/players/components/athlete-leaderboard-podium.tsx
import { useState, useMemo } from "react";
import {
  Trophy,
  Medal,
  Award,
  Crown,
  ChevronDown,
  ChevronUp,
  MapPin,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Flame,
  Target,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useStatesList } from "../use-players";
import type { RankedAthlete, LeaderboardScope } from "../players.types";
import { cn } from "@/lib/utils";

// Comprehensive realistic seed data for multi-tier rankings with Prathamesh Jawkar as Champion
export const INITIAL_RANKED_ATHLETES: RankedAthlete[] = [
  {
    id: "6ab10783668c971cbf2dbbf6",
    _id: "6ab10783668c971cbf2dbbf6",
    player: "6ab10783668c971cbf2dbbf4",
    user: "6ab10783668c971cbf2dbbf2",
    federation: "6ab1044d668c971cbf2dbb21",
    rank: 1,
    prevRank: 1,
    movement: "SAME",
    movementValue: 0,
    firstName: "Prathamesh",
    lastName: "Jawkar",
    email: "prathamesh.jawkar@archeryfed.in",
    sport: "6ab10332668c971cbf2dbae6",
    sportName: "Archery",
    discipline: "Compound Senior",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Satara",
    points: 9950,
    goldMedals: 5,
    silverMedals: 2,
    bronzeMedals: 1,
    tournamentsPlayed: 9,
    winRate: 96,
    status: "ACTIVE",
    source: "BATTERY_TEST",
    notes: "World Cup Compound Gold Medalist with perfect 149/150 points.",
    promotedBy: "6ab1044d668c971cbf2dbb23",
    promotedAt: "2026-09-21T10:31:31.397Z",
    createdAt: "2026-09-21T10:31:31.398Z",
    updatedAt: "2026-09-21T10:31:31.398Z",
    licenseNumber: "ARC-ATH-2026-001",
  },
  {
    id: "ath-2",
    _id: "ath-2",
    rank: 2,
    prevRank: 1,
    movement: "DOWN",
    movementValue: 1,
    firstName: "Deepika",
    lastName: "Kumari",
    email: "deepika.kumari@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "Jharkhand",
    stateCode: "JH",
    district: "Ranchi",
    points: 9850,
    goldMedals: 4,
    silverMedals: 2,
    bronzeMedals: 1,
    tournamentsPlayed: 8,
    winRate: 94,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    notes: "World Cup Multi-Gold Medalist & Olympian.",
    licenseNumber: "ARC-ATH-2026-002",
  },
  {
    id: "ath-3",
    _id: "ath-3",
    rank: 3,
    prevRank: 4,
    movement: "UP",
    movementValue: 2,
    firstName: "Tarundeep",
    lastName: "Rai",
    email: "tarundeep.rai@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "Sikkim",
    stateCode: "SK",
    district: "Namchi",
    points: 9420,
    goldMedals: 3,
    silverMedals: 3,
    bronzeMedals: 0,
    tournamentsPlayed: 7,
    winRate: 89,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    licenseNumber: "ARC-ATH-2026-003",
  },
  {
    id: "ath-4",
    _id: "ath-4",
    rank: 4,
    prevRank: 2,
    movement: "DOWN",
    movementValue: 1,
    firstName: "Atanu",
    lastName: "Das",
    email: "atanu.das@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "West Bengal",
    stateCode: "WB",
    district: "Kolkata",
    points: 9100,
    goldMedals: 3,
    silverMedals: 1,
    bronzeMedals: 2,
    tournamentsPlayed: 8,
    winRate: 85,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    licenseNumber: "ARC-ATH-2026-004",
  },
  {
    id: "ath-5",
    _id: "ath-5",
    rank: 5,
    prevRank: 8,
    movement: "UP",
    movementValue: 4,
    firstName: "Dhiraj",
    lastName: "Bommadevara",
    email: "dhiraj.b@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "Andhra Pradesh",
    stateCode: "AP",
    district: "Vijayawada",
    points: 8850,
    goldMedals: 2,
    silverMedals: 4,
    bronzeMedals: 1,
    tournamentsPlayed: 6,
    winRate: 86,
    status: "ACTIVE",
    source: "BATTERY_TEST",
    notes: "Paris Olympic Squad Member & Asian Games Silver Medalist.",
    licenseNumber: "ARC-ATH-2026-005",
  },
  {
    id: "ath-6",
    _id: "ath-6",
    rank: 6,
    prevRank: 5,
    movement: "SAME",
    movementValue: 0,
    firstName: "Pravin",
    lastName: "Jadhav",
    email: "pravin.jadhav@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Satara",
    points: 8400,
    goldMedals: 2,
    silverMedals: 2,
    bronzeMedals: 2,
    tournamentsPlayed: 7,
    winRate: 82,
    status: "ACTIVE",
    source: "BATTERY_TEST",
    licenseNumber: "ARC-ATH-2026-006",
  },
  {
    id: "ath-7",
    _id: "ath-7",
    rank: 7,
    prevRank: 7,
    movement: "UP",
    movementValue: 1,
    firstName: "Ankita",
    lastName: "Bhakat",
    email: "ankita.bhakat@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Senior",
    state: "West Bengal",
    stateCode: "WB",
    district: "Kolkata",
    points: 8150,
    goldMedals: 2,
    silverMedals: 1,
    bronzeMedals: 3,
    tournamentsPlayed: 6,
    winRate: 80,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    licenseNumber: "ARC-ATH-2026-007",
  },
  {
    id: "ath-8",
    _id: "ath-8",
    rank: 8,
    prevRank: 6,
    movement: "DOWN",
    movementValue: 1,
    firstName: "Abhishek",
    lastName: "Verma",
    email: "abhishek.verma@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Compound Senior",
    state: "Delhi",
    stateCode: "DL",
    district: "New Delhi",
    points: 7980,
    goldMedals: 2,
    silverMedals: 1,
    bronzeMedals: 1,
    tournamentsPlayed: 5,
    winRate: 84,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    notes: "Asian Games Double Gold Medalist.",
    licenseNumber: "ARC-ATH-2026-008",
  },
  {
    id: "ath-9",
    _id: "ath-9",
    rank: 9,
    prevRank: 9,
    movement: "UP",
    movementValue: 1,
    firstName: "Jyothi Surekha",
    lastName: "Vennam",
    email: "jyothi.vennam@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Compound Senior",
    state: "Andhra Pradesh",
    stateCode: "AP",
    district: "Vijayawada",
    points: 7750,
    goldMedals: 2,
    silverMedals: 0,
    bronzeMedals: 2,
    tournamentsPlayed: 5,
    winRate: 85,
    status: "ACTIVE",
    source: "FEDERATION_DIRECT",
    notes: "World Archery Champion & Triple Asian Games Gold Medalist.",
    licenseNumber: "ARC-ATH-2026-009",
  },
  {
    id: "ath-10",
    _id: "ath-10",
    rank: 10,
    prevRank: 10,
    movement: "SAME",
    movementValue: 0,
    firstName: "Rohan",
    lastName: "Deshmukh",
    email: "rohan.deshmukh@archeryfed.in",
    sport: "ARCHERY",
    sportName: "Archery",
    discipline: "Recurve Junior",
    state: "Maharashtra",
    stateCode: "MH",
    district: "Pune",
    points: 7420,
    goldMedals: 1,
    silverMedals: 3,
    bronzeMedals: 1,
    tournamentsPlayed: 5,
    winRate: 78,
    status: "ACTIVE",
    source: "BATTERY_TEST",
    licenseNumber: "ARC-ATH-2026-010",
  },
];

const DISTRICTS_MAP: Record<string, string[]> = {
  Maharashtra: ["Satara", "Pune", "Mumbai", "Nagpur", "Thane", "Nashik"],
  Haryana: ["Rohtak", "Sonipat", "Gurugram", "Ambala", "Faridabad"],
  Jharkhand: ["Ranchi", "Jamshedpur", "Dhanbad", "Bokaro"],
  "West Bengal": ["Kolkata", "Howrah", "Siliguri", "Durgapur"],
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Guntur", "Tirupati"],
  Sikkim: ["Namchi", "Gangtok", "Gyalshing", "Mangan"],
  Delhi: ["New Delhi", "North Delhi", "South Delhi", "West Delhi"],
  Karnataka: ["Bengaluru", "Mysuru", "Hubballi", "Mangaluru"],
  Rajasthan: ["Jaipur", "Jodhpur", "Udaipur", "Kota"],
};

interface AthleteLeaderboardPodiumProps {
  onSelectAthlete?: (athlete: RankedAthlete) => void;
  className?: string;
  initialAthletes?: RankedAthlete[];
}

export function AthleteLeaderboardPodium({
  onSelectAthlete,
  className,
  initialAthletes = INITIAL_RANKED_ATHLETES,
}: AthleteLeaderboardPodiumProps) {
  const { data: statesList = [] } = useStatesList();

  const [scope, setScope] = useState<LeaderboardScope>("NATIONAL");
  const [selectedState, setSelectedState] = useState<string>("Maharashtra");
  const [selectedDistrict, setSelectedDistrict] = useState<string>("Satara");
  const [selectedDiscipline, setSelectedDiscipline] = useState<string>("ALL");
  const [isPodiumExpanded, setIsPodiumExpanded] = useState<boolean>(true);

  // Available districts for the selected state
  const availableDistricts = useMemo(() => {
    return (
      DISTRICTS_MAP[selectedState] || [
        "Central District",
        "North District",
        "South District",
      ]
    );
  }, [selectedState]);

  // Filtered & re-ranked athletes based on selected tier/scope
  const filteredAthletes = useMemo(() => {
    let list = [...initialAthletes];

    // Filter by Scope
    if (scope === "STATE") {
      list = list.filter(
        (a) =>
          a.state.toLowerCase() === selectedState.toLowerCase() ||
          (a.state === "6a9ea0a7b4601bfcceb550b4" &&
            selectedState.toLowerCase() === "maharashtra"),
      );
    } else if (scope === "DISTRICT") {
      list = list.filter(
        (a) =>
          (a.state.toLowerCase() === selectedState.toLowerCase() ||
            (a.state === "6a9ea0a7b4601bfcceb550b4" &&
              selectedState.toLowerCase() === "maharashtra")) &&
          a.district.toLowerCase() === selectedDistrict.toLowerCase(),
      );
    }

    // Filter by Discipline
    if (selectedDiscipline !== "ALL") {
      list = list.filter((a) =>
        a.discipline.toLowerCase().includes(selectedDiscipline.toLowerCase()),
      );
    }

    // Re-rank dynamically based on points
    return list
      .sort((a, b) => b.points - a.points)
      .map((item, index) => ({
        ...item,
        rank: index + 1,
      }));
  }, [
    initialAthletes,
    scope,
    selectedState,
    selectedDistrict,
    selectedDiscipline,
  ]);

  // Top 3 Podium Athletes
  const top1 = filteredAthletes[0] || null;
  const top2 = filteredAthletes[1] || null;
  const top3 = filteredAthletes[2] || null;

  return (
    <div
      className={cn(
        "rounded-3xl border border-slate-200 dark:border-border bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 text-white shadow-xl overflow-hidden transition-all",
        className,
      )}
    >
      {/* 1. TOP HEADER & TIER FILTER CONTROLS */}
      <div className="flex flex-col gap-4 border-b border-slate-800/80 bg-slate-950/70 p-5 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: Title & Live Badge */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 shadow-inner">
            <Trophy className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold tracking-tight text-white font-heading">
                Athlete Leaderboard & Live Rankings
              </h3>
              <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                <Flame className="h-3 w-3 text-emerald-400 animate-pulse" />
                <span>Live 2026 Circuit</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Performance index, national medal tallies, and championship
              points.
            </p>
          </div>
        </div>

        {/* Right: Scope Switcher + Expand Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Scope Segment Buttons */}
          <div className="inline-flex rounded-xl bg-slate-900 border border-slate-800 p-1 text-xs">
            <button
              type="button"
              onClick={() => setScope("NATIONAL")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-medium transition-all cursor-pointer",
                scope === "NATIONAL"
                  ? "bg-[#0284c7] text-white shadow-xs"
                  : "text-slate-400 hover:text-white",
              )}
            >
              🇮🇳 National
            </button>
            <button
              type="button"
              onClick={() => setScope("STATE")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-medium transition-all cursor-pointer",
                scope === "STATE"
                  ? "bg-[#0284c7] text-white shadow-xs"
                  : "text-slate-400 hover:text-white",
              )}
            >
              🏛️ State Level
            </button>
            <button
              type="button"
              onClick={() => setScope("DISTRICT")}
              className={cn(
                "rounded-lg px-3 py-1.5 font-medium transition-all cursor-pointer",
                scope === "DISTRICT"
                  ? "bg-[#0284c7] text-white shadow-xs"
                  : "text-slate-400 hover:text-white",
              )}
            >
              📍 District Level
            </button>
          </div>

          {/* Toggle Expand / Collapse Podium */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsPodiumExpanded((prev) => !prev)}
            className="h-9 px-2.5 rounded-xl border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800/80 text-xs gap-1.5 cursor-pointer"
          >
            {isPodiumExpanded ? (
              <>
                <ChevronUp className="h-4 w-4" />
                <span className="hidden sm:inline">Hide Podium</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                <span className="hidden sm:inline">Show Podium</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {/* 2. SUB-FILTERS (State / District Dropdowns when Scope is active) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 bg-slate-900/40 px-5 py-3 text-xs">
        {/* State Dropdown (Active if State or District scope) */}
        {(scope === "STATE" || scope === "DISTRICT") && (
          <div className="flex items-center gap-2">
            <span className="text-slate-400">State:</span>
            <select
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value);
                const firstDist =
                  DISTRICTS_MAP[e.target.value]?.[0] || "Central";
                setSelectedDistrict(firstDist);
              }}
              className="h-8 rounded-lg border border-slate-700 bg-slate-900 px-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
            >
              {statesList.length > 0
                ? statesList.map((s: any) => (
                    <option key={s._id || s.name} value={s.name}>
                      {s.name}
                    </option>
                  ))
                : Object.keys(DISTRICTS_MAP).map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
            </select>
          </div>
        )}

        {/* District Dropdown (Active if District scope) */}
        {scope === "DISTRICT" && (
          <div className="flex items-right gap-2">
            <span className="text-slate-400">District:</span>
            <select
              value={selectedDistrict}
              onChange={(e) => setSelectedDistrict(e.target.value)}
              className="h-8 rounded-lg border border-slate-700 bg-slate-900 px-2.5 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
            >
              {availableDistricts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* 3. PODIUM SHOWCASE (Gold, Silver, Bronze Top 3 Cards) */}
      {isPodiumExpanded && (
        <div className="relative p-6 bg-gradient-to-b from-slate-950 via-slate-900/90 to-slate-950">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end max-w-5xl mx-auto">
            {/* 🥈 RANK #2: SILVER PODIUM (Left) */}
            {top2 ? (
              <div
                onClick={() => onSelectAthlete?.(top2)}
                className="group relative flex flex-col rounded-2xl border border-slate-700/60 bg-gradient-to-b from-slate-800/60 to-slate-900/80 p-5 backdrop-blur-xs transition-all hover:border-slate-500 hover:shadow-lg hover:-translate-y-1 cursor-pointer order-2 md:order-1"
              >
                {/* Silver Medal Badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-gradient-to-r from-slate-300 to-slate-400 text-slate-950 px-3 py-0.5 text-[11px] font-extrabold shadow-md">
                  <Medal className="h-3.5 w-3.5 text-slate-900" />
                  <span>RANK #2</span>
                </div>

                {/* Avatar & Basic Info */}
                <div className="mt-2 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-slate-400 to-slate-200 text-slate-900 font-bold text-xl shadow-md ring-4 ring-slate-400/20">
                    {top2.firstName.charAt(0)}
                    {top2.lastName.charAt(0)}
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white truncate max-w-[200px]">
                    {top2.firstName} {top2.lastName}
                  </h4>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-slate-400" />
                    {top2.state} ({top2.district})
                  </span>
                </div>

                {/* Points & Stats */}
                <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Points
                    </span>
                    <span className="font-semibold text-slate-200">
                      {top2.points.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Medals
                    </span>
                    <span className="font-semibold text-slate-200">
                      🥇{top2.goldMedals} 🥈{top2.silverMedals}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Win Rate
                    </span>
                    <span className="font-semibold text-emerald-400">
                      {top2.winRate}%
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-xs text-slate-500 order-2 md:order-1">
                No runner-up data in this scope
              </div>
            )}

            {/* 🥇 RANK #1: GOLD CHAMPION PODIUM (Center - Elevated) */}
            {top1 ? (
              <div
                onClick={() => onSelectAthlete?.(top1)}
                className="group relative flex flex-col rounded-3xl border-2 border-amber-500/50 bg-gradient-to-b from-amber-500/15 via-slate-900/90 to-slate-950 p-6 backdrop-blur-md shadow-2xl shadow-amber-500/10 transition-all hover:border-amber-400 hover:-translate-y-2 cursor-pointer order-1 md:order-2"
              >
                {/* Gold Crown Badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-400 text-slate-950 px-4 py-1 text-xs font-black shadow-lg shadow-amber-500/30">
                  <Crown className="h-4 w-4 fill-slate-950 text-slate-950" />
                  <span>RANK #1 &bull; CHAMPION</span>
                </div>

                {/* Avatar & Gold Ring */}
                <div className="mt-2 flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 text-slate-950 font-black text-2xl shadow-xl ring-4 ring-amber-400/30">
                      {top1.firstName.charAt(0)}
                      {top1.lastName.charAt(0)}
                    </div>
                    <div className="absolute -bottom-1.5 -right-1.5 rounded-full bg-amber-500 p-1 text-slate-950 shadow">
                      <Sparkles className="h-3.5 w-3.5" />
                    </div>
                  </div>

                  <h4 className="mt-3 text-base font-bold text-white truncate max-w-[220px]">
                    {top1.firstName} {top1.lastName}
                  </h4>
                  <span className="text-xs text-amber-300/90 flex items-center gap-1 mt-0.5 font-medium">
                    <MapPin className="h-3.5 w-3.5 text-amber-400" />
                    {top1.state} ({top1.district})
                  </span>

                  {/* Notes / Citation Quote */}
                  {top1.notes && (
                    <p className="mt-2.5 text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-1.5 text-center italic max-w-[280px] leading-relaxed">
                      &ldquo;{top1.notes}&rdquo;
                    </p>
                  )}
                </div>

                {/* Points & Stats */}
                <div className="mt-4 pt-3.5 border-t border-amber-500/20 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-amber-200/70 block">
                      Total Points
                    </span>
                    <span className="text-sm font-bold text-amber-300">
                      {top1.points.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-200/70 block">
                      Medal Tally
                    </span>
                    <span className="font-semibold text-white">
                      🥇{top1.goldMedals} 🥈{top1.silverMedals} 🥉
                      {top1.bronzeMedals}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-amber-200/70 block">
                      Win Rate
                    </span>
                    <span className="font-semibold text-emerald-400">
                      {top1.winRate}%
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-800 p-8 text-center text-xs text-slate-500 order-1 md:order-2">
                No champion found for current selection
              </div>
            )}

            {/* 🥉 RANK #3: BRONZE PODIUM (Right) */}
            {top3 ? (
              <div
                onClick={() => onSelectAthlete?.(top3)}
                className="group relative flex flex-col rounded-2xl border border-amber-900/50 bg-gradient-to-b from-amber-950/30 to-slate-900/80 p-5 backdrop-blur-xs transition-all hover:border-amber-700 hover:shadow-lg hover:-translate-y-1 cursor-pointer order-3"
              >
                {/* Bronze Medal Badge */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-700 to-amber-800 text-amber-100 px-3 py-0.5 text-[11px] font-extrabold shadow-md">
                  <Medal className="h-3.5 w-3.5 text-amber-200" />
                  <span>RANK #3</span>
                </div>

                {/* Avatar & Basic Info */}
                <div className="mt-2 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-700 to-amber-600 text-amber-100 font-bold text-xl shadow-md ring-4 ring-amber-700/20">
                    {top3.firstName.charAt(0)}
                    {top3.lastName.charAt(0)}
                  </div>
                  <h4 className="mt-3 text-sm font-semibold text-white truncate max-w-[200px]">
                    {top3.firstName} {top3.lastName}
                  </h4>
                  <span className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-slate-400" />
                    {top3.state} ({top3.district})
                  </span>
                </div>

                {/* Points & Stats */}
                <div className="mt-4 pt-3 border-t border-slate-800 grid grid-cols-3 gap-2 text-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Points
                    </span>
                    <span className="font-semibold text-slate-200">
                      {top3.points.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Medals
                    </span>
                    <span className="font-semibold text-slate-200">
                      🥇{top3.goldMedals} 🥉{top3.bronzeMedals}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">
                      Win Rate
                    </span>
                    <span className="font-semibold text-emerald-400">
                      {top3.winRate}%
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-800 p-6 text-center text-xs text-slate-500 order-3">
                No 3rd place data in this scope
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
