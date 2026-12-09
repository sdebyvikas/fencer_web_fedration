import { useState } from "react";
import {
  Sparkles,
  FileSpreadsheet,
  FileText,
  Pencil,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Save,
  Send,
  CheckCircle2,
  Info,
  Trophy,
  Award,
  Shield,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { SeedingAthlete, Tournament } from "../../tournaments.types";

interface TournamentSeedingManagerProps {
  tournament?: Tournament | null;
  onProceedToGroups?: () => void;
  onProceedToDraws?: () => void;
}

const INITIAL_SEEDED_PLAYERS: SeedingAthlete[] = [
  {
    id: "p1",
    athleteNumber: 1,
    name: "Rahul Sharma",
    state: "Delhi",
    rankingPoints: 850,
    calculatedSeed: 1,
    finalSeed: 1,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p2",
    athleteNumber: 2,
    name: "Aman Kumar",
    state: "Punjab",
    rankingPoints: 810,
    calculatedSeed: 2,
    finalSeed: 2,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p3",
    athleteNumber: 3,
    name: "Neha Verma",
    state: "Haryana",
    rankingPoints: 790,
    calculatedSeed: 3,
    finalSeed: 3,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p4",
    athleteNumber: 4,
    name: "Rohit Singh",
    state: "Uttar Pradesh",
    rankingPoints: 760,
    calculatedSeed: 4,
    finalSeed: 4,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p5",
    athleteNumber: 5,
    name: "Karan Patel",
    state: "Maharashtra",
    rankingPoints: 730,
    calculatedSeed: 5,
    finalSeed: 5,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p6",
    athleteNumber: 6,
    name: "Aditya Mehta",
    state: "Karnataka",
    rankingPoints: 710,
    calculatedSeed: 6,
    finalSeed: 6,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p7",
    athleteNumber: 7,
    name: "Sahil Khan",
    state: "Rajasthan",
    rankingPoints: 690,
    calculatedSeed: 7,
    finalSeed: 7,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&h=120&fit=crop&crop=faces",
  },
  {
    id: "p8",
    athleteNumber: 8,
    name: "Vivek Yadav",
    state: "Madhya Pradesh",
    rankingPoints: 670,
    calculatedSeed: 8,
    finalSeed: 8,
    status: "SEEDED",
    avatarUrl:
      "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=faces",
  },
];

const NON_SEEDED_PLAYERS: SeedingAthlete[] = [
  {
    id: "ns1",
    athleteNumber: 9,
    name: "Priyansh Rai",
    state: "Jammu & Kashmir",
    rankingPoints: 640,
    status: "NON_SEEDED",
  },
  {
    id: "ns2",
    athleteNumber: 10,
    name: "Saurav Das",
    state: "West Bengal",
    rankingPoints: 620,
    status: "NON_SEEDED",
  },
  {
    id: "ns3",
    athleteNumber: 11,
    name: "Mohit Singh",
    state: "Delhi",
    rankingPoints: 610,
    status: "NON_SEEDED",
  },
  {
    id: "ns4",
    athleteNumber: 12,
    name: "Rishabh Jain",
    state: "Rajasthan",
    rankingPoints: 590,
    status: "NON_SEEDED",
  },
  {
    id: "ns5",
    athleteNumber: 13,
    name: "Devansh",
    state: "Uttar Pradesh",
    rankingPoints: 575,
    status: "NON_SEEDED",
  },
  {
    id: "ns6",
    athleteNumber: 14,
    name: "Kunal Gupta",
    state: "Delhi",
    rankingPoints: 560,
    status: "NON_SEEDED",
  },
  {
    id: "ns7",
    athleteNumber: 15,
    name: "Yash Sharma",
    state: "Haryana",
    rankingPoints: 540,
    status: "NON_SEEDED",
  },
  {
    id: "ns8",
    athleteNumber: 16,
    name: "Harsh Wardhan",
    state: "Madhya Pradesh",
    rankingPoints: 530,
    status: "NON_SEEDED",
  },
  {
    id: "ns9",
    athleteNumber: 17,
    name: "Arnav Bansal",
    state: "Punjab",
    rankingPoints: 510,
    status: "NON_SEEDED",
  },
  {
    id: "ns10",
    athleteNumber: 18,
    name: "Devika Rathore",
    state: "Rajasthan",
    rankingPoints: 495,
    status: "NON_SEEDED",
  },
  {
    id: "ns11",
    athleteNumber: 19,
    name: "Manav Chauhan",
    state: "Uttar Pradesh",
    rankingPoints: 480,
    status: "NON_SEEDED",
  },
  {
    id: "ns12",
    athleteNumber: 20,
    name: "Yuvraj Malhotra",
    state: "Punjab",
    rankingPoints: 460,
    status: "NON_SEEDED",
  },
  {
    id: "ns13",
    athleteNumber: 21,
    name: "Karthik Iyer",
    state: "Karnataka",
    rankingPoints: 450,
    status: "NON_SEEDED",
  },
  {
    id: "ns14",
    athleteNumber: 22,
    name: "Deepak Rawat",
    state: "Uttarakhand",
    rankingPoints: 440,
    status: "NON_SEEDED",
  },
  {
    id: "ns15",
    athleteNumber: 23,
    name: "Aarav Pillai",
    state: "Kerala",
    rankingPoints: 420,
    status: "NON_SEEDED",
  },
  {
    id: "ns16",
    athleteNumber: 24,
    name: "Rajat Reddy",
    state: "Telangana",
    rankingPoints: 410,
    status: "NON_SEEDED",
  },
  {
    id: "ns17",
    athleteNumber: 25,
    name: "Gaurav Sen",
    state: "Assam",
    rankingPoints: 395,
    status: "NON_SEEDED",
  },
  {
    id: "ns18",
    athleteNumber: 26,
    name: "Tarun Naidu",
    state: "Andhra Pradesh",
    rankingPoints: 380,
    status: "NON_SEEDED",
  },
  {
    id: "ns19",
    athleteNumber: 27,
    name: "Shubham Joshi",
    state: "Maharashtra",
    rankingPoints: 365,
    status: "NON_SEEDED",
  },
  {
    id: "ns20",
    athleteNumber: 28,
    name: "Nikhil Chawla",
    state: "Delhi",
    rankingPoints: 350,
    status: "NON_SEEDED",
  },
  {
    id: "ns21",
    athleteNumber: 29,
    name: "Tanmay Ghosh",
    state: "West Bengal",
    rankingPoints: 340,
    status: "NON_SEEDED",
  },
  {
    id: "ns22",
    athleteNumber: 30,
    name: "Anish Roy",
    state: "Tripura",
    rankingPoints: 320,
    status: "NON_SEEDED",
  },
];

export function TournamentSeedingManager({
  tournament,
  onProceedToGroups,
  onProceedToDraws,
}: TournamentSeedingManagerProps) {
  const [activeSubTab, setActiveSubTab] = useState<
    "CONFIGURATION" | "OVERRIDE" | "GROUPS" | "SUMMARY"
  >("CONFIGURATION");

  const [seedingMethod, setSeedingMethod] = useState("RANKING_BASED");
  const [rankingSource, setRankingSource] = useState("PUBLISHED_RANKING");
  const [numberOfSeeds, setNumberOfSeeds] = useState("8");
  const [seedingDate, setSeedingDate] = useState("2026-08-03");

  const [seededList, setSeededList] = useState<SeedingAthlete[]>(
    INITIAL_SEEDED_PLAYERS,
  );
  const [editingPlayerId, setEditingPlayerId] = useState<string | null>(null);
  const [editingSeedValue, setEditingSeedValue] = useState<string>("");
  const [showNonSeeded, setShowNonSeeded] = useState(false);
  const [seedingStatus, setSeedingStatus] = useState<"Draft" | "Published">(
    "Draft",
  );

  // Generate Seeds based on ranking
  const handleGenerateSeeding = () => {
    const count = Number(numberOfSeeds) || 8;
    const updated = INITIAL_SEEDED_PLAYERS.slice(0, count).map((p, idx) => ({
      ...p,
      calculatedSeed: idx + 1,
      finalSeed: idx + 1,
      status: "SEEDED" as const,
    }));
    setSeededList(updated);
    toast.success(
      `Generated ${count} seeds based on ${rankingSource.replace("_", " ").toLowerCase()}!`,
    );
  };

  // Save Seed Override
  const handleSaveOverride = (playerId: string) => {
    const newSeed = parseInt(editingSeedValue, 10);
    if (isNaN(newSeed) || newSeed < 1 || newSeed > 32) {
      toast.error("Please enter a valid seed number between 1 and 32");
      return;
    }

    setSeededList((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? { ...p, finalSeed: newSeed, isManualOverride: true }
          : p,
      ),
    );
    setEditingPlayerId(null);
    toast.success("Seed override updated successfully!");
  };

  const handlePublishSeeding = () => {
    setSeedingStatus("Published");
    toast.success(
      "Tournament seeding published successfully! Ready for Group & Draw generation.",
    );
    if (onProceedToDraws) {
      onProceedToDraws();
    }
  };

  const handleReset = () => {
    setSeededList(INITIAL_SEEDED_PLAYERS);
    setSeedingStatus("Draft");
    toast.info("Seeding configuration reset to default.");
  };

  const tName =
    tournament?.name || tournament?.title || "National Championship 2027";
  const tCode = tournament?.code || "NC-2027-001";
  const tSport = tournament?.sportName || "Badminton";
  const tLevel = tournament?.level || "National";

  return (
    <div className="space-y-6 font-sans text-slate-800 dark:text-slate-100">
      {/* 1. Header Title */}
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-foreground tracking-tight">
          Seeding Management
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
          Configure and generate tournament seeding.
        </p>
      </div>

      {/* 2. Top Card: Tournament Information Bar */}
      <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
        <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider">
          <Shield className="h-4 w-4 text-sky-600" />
          <span>Tournament Information</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 text-xs">
          <div>
            <p className="text-[11px] text-slate-400 font-medium">
              Tournament Name
            </p>
            <p className="font-bold text-slate-900 dark:text-foreground truncate">
              {tName}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">
              Tournament Code
            </p>
            <p className="font-bold text-slate-900 dark:text-foreground">
              {tCode}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">Sport</p>
            <p className="font-bold text-slate-900 dark:text-foreground">
              {tSport}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">
              Tournament Level
            </p>
            <p className="font-bold text-slate-900 dark:text-foreground">
              {tLevel}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">Gender</p>
            <p className="font-bold text-slate-900 dark:text-foreground">
              Male
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">Event</p>
            <p className="font-bold text-slate-900 dark:text-foreground">
              Men Singles
            </p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">Category</p>
            <p className="font-bold text-slate-900 dark:text-foreground">U17</p>
          </div>
          <div>
            <p className="text-[11px] text-slate-400 font-medium">Entries</p>
            <div className="flex items-center gap-2 font-bold">
              <span className="text-slate-800 dark:text-slate-200">32</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                30 Ver.
              </span>
              <span className="text-rose-500">2 Rej.</span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Main Grid: Seeding Configuration + Leaderboard/Rules Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 cols: Form, Preview Table & Overrides */}
        <div className="lg:col-span-9 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-5">
            {/* Sub Tabs */}
            <div className="flex items-center gap-6 border-b border-slate-100 dark:border-border text-xs font-bold pb-2 overflow-x-auto">
              <button
                onClick={() => setActiveSubTab("CONFIGURATION")}
                className={cn(
                  "pb-2 border-b-2 transition-colors cursor-pointer",
                  activeSubTab === "CONFIGURATION"
                    ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-600",
                )}
              >
                Seeding Configuration
              </button>
              <button
                onClick={() => setActiveSubTab("OVERRIDE")}
                className={cn(
                  "pb-2 border-b-2 transition-colors cursor-pointer",
                  activeSubTab === "OVERRIDE"
                    ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-600",
                )}
              >
                Manual Override
              </button>
              <button
                onClick={() => {
                  if (onProceedToGroups) onProceedToGroups();
                }}
                className="pb-2 border-b-2 border-transparent text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
              >
                Seeding Groups (If Applicable)
              </button>
              <button
                onClick={() => setActiveSubTab("SUMMARY")}
                className={cn(
                  "pb-2 border-b-2 transition-colors cursor-pointer",
                  activeSubTab === "SUMMARY"
                    ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                    : "border-transparent text-slate-400 hover:text-slate-600",
                )}
              >
                Seeding Summary
              </button>
            </div>

            {/* Seeding Configuration Form Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-3.5 items-end">
              <div className="lg:col-span-3 space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Seeding Method <span className="text-rose-500">*</span>
                </label>
                <select
                  value={seedingMethod}
                  onChange={(e) => setSeedingMethod(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="RANKING_BASED">Ranking Based</option>
                  <option value="MANUAL">Manual Override</option>
                  <option value="RANDOM">Random Draw</option>
                </select>
              </div>

              <div className="lg:col-span-3 space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Ranking Source <span className="text-rose-500">*</span>
                </label>
                <select
                  value={rankingSource}
                  onChange={(e) => setRankingSource(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="PUBLISHED_RANKING">Published Ranking</option>
                  <option value="LIVE_RADAR">Live Radar Points</option>
                  <option value="STATE_RANKING">State Association List</option>
                </select>
              </div>

              <div className="lg:col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Number of Seeds <span className="text-rose-500">*</span>
                </label>
                <select
                  value={numberOfSeeds}
                  onChange={(e) => setNumberOfSeeds(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                >
                  <option value="4">4 Seeds</option>
                  <option value="8">8 Seeds</option>
                  <option value="16">16 Seeds</option>
                  <option value="32">32 Seeds</option>
                </select>
              </div>

              <div className="lg:col-span-2 space-y-1">
                <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                  Seeding Date <span className="text-rose-500">*</span>
                </label>
                <Input
                  type="date"
                  value={seedingDate}
                  onChange={(e) => setSeedingDate(e.target.value)}
                  className="w-full h-10 text-xs rounded-xl"
                />
              </div>

              <div className="lg:col-span-2">
                <Button
                  onClick={handleGenerateSeeding}
                  className="w-full h-10 px-4 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white shrink-0 cursor-pointer shadow-xs gap-1.5"
                >
                  <span>Generate</span>
                </Button>
              </div>
            </div>

            {/* Notice Alert Banner */}
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/60 text-sky-800 dark:text-sky-300 text-xs">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
              <p>
                Seeding will be generated based on the published ranking. Top
                players will be assigned seeds as per the selected seeding
                method.
              </p>
            </div>

            {/* Seeding Preview Header & Export Action */}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#4f46e5]" />
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                  Seeding Preview
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.success("Exporting Seeding sheet to Excel...")
                  }
                  className="h-8 px-3 rounded-lg text-xs font-semibold border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Export Excel</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() =>
                    toast.success("Exporting Seeding PDF Document...")
                  }
                  className="h-8 px-3 rounded-lg text-xs font-semibold border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 gap-1.5 cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Export PDF</span>
                </Button>
              </div>
            </div>

            {/* Seeded Players Table */}
            <div className="border border-slate-100 dark:border-border rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 dark:border-border bg-slate-50 dark:bg-muted/40 text-slate-500 font-bold">
                      <th className="py-2.5 px-3.5 w-10">#</th>
                      <th className="py-2.5 px-3.5">Athlete Name</th>
                      <th className="py-2.5 px-3.5">State</th>
                      <th className="py-2.5 px-3.5">Ranking Points</th>
                      <th className="py-2.5 px-3.5">Calculated Seed</th>
                      <th className="py-2.5 px-3.5">Final Seed</th>
                      <th className="py-2.5 px-3.5">Status</th>
                      <th className="py-2.5 px-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-border">
                    {seededList.map((player, idx) => (
                      <tr
                        key={player.id}
                        className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-2.5 px-3.5 font-bold text-slate-500">
                          {idx + 1}
                        </td>
                        <td className="py-2.5 px-3.5">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={
                                player.avatarUrl ||
                                `https://api.dicebear.com/7.x/initials/svg?seed=${player.name}`
                              }
                              alt={player.name}
                              className="h-7 w-7 rounded-full object-cover border border-slate-200 dark:border-border"
                            />
                            <span className="font-bold text-slate-900 dark:text-foreground">
                              {player.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-2.5 px-3.5 font-semibold text-sky-600 dark:text-sky-400">
                          {player.state}
                        </td>
                        <td className="py-2.5 px-3.5 font-bold text-slate-700 dark:text-slate-300">
                          {player.rankingPoints}
                        </td>
                        <td className="py-2.5 px-3.5 font-bold text-slate-600 dark:text-slate-400">
                          {player.calculatedSeed}
                        </td>
                        <td className="py-2.5 px-3.5">
                          {editingPlayerId === player.id ? (
                            <div className="flex items-center gap-1.5">
                              <Input
                                type="number"
                                value={editingSeedValue}
                                onChange={(e) =>
                                  setEditingSeedValue(e.target.value)
                                }
                                className="h-7 w-14 text-xs font-bold"
                                autoFocus
                              />
                              <button
                                onClick={() => handleSaveOverride(player.id)}
                                className="h-7 px-2 rounded-md bg-emerald-600 text-white text-[10px] font-bold"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <span className="font-extrabold text-[#4f46e5] dark:text-indigo-400">
                              {player.finalSeed}
                            </span>
                          )}
                        </td>
                        <td className="py-2.5 px-3.5">
                          <span className="inline-flex items-center rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                            Seeded
                          </span>
                        </td>
                        <td className="py-2.5 px-3.5 text-right">
                          <button
                            onClick={() => {
                              setEditingPlayerId(player.id);
                              setEditingSeedValue(
                                String(
                                  player.finalSeed ||
                                    player.calculatedSeed ||
                                    "",
                                ),
                              );
                            }}
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-border hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 transition-colors cursor-pointer"
                            title="Edit Seed"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <p>
                Showing 1 to {seededList.length} of {seededList.length} seeded
                players
              </p>
            </div>

            {/* Collapsible Non-Seeded Players Accordion */}
            <div className="border border-slate-200 dark:border-border rounded-xl overflow-hidden">
              <button
                onClick={() => setShowNonSeeded(!showNonSeeded)}
                className="w-full flex items-center justify-between p-3.5 bg-slate-50/70 dark:bg-muted/30 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span>NON-SEEDED PLAYERS ({NON_SEEDED_PLAYERS.length})</span>
                {showNonSeeded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>

              {showNonSeeded && (
                <div className="p-3.5 bg-white dark:bg-card divide-y divide-slate-100 dark:divide-border text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-1">
                    {NON_SEEDED_PLAYERS.map((nsp) => (
                      <div
                        key={nsp.id}
                        className="p-2.5 rounded-xl border border-slate-100 dark:border-border flex items-center justify-between bg-slate-50/40 dark:bg-slate-800/30"
                      >
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">
                            {nsp.name}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {nsp.state}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold text-slate-600">
                          {nsp.rankingPoints} pts
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom Action Footer Buttons */}
          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              onClick={handleReset}
              className="h-10 px-5 rounded-xl font-bold border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset</span>
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={() =>
                  toast.success("Seeding draft saved successfully!")
                }
                className="h-10 px-5 rounded-xl font-bold border-[#4f46e5] text-[#4f46e5] hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer gap-2"
              >
                <Save className="h-4 w-4" />
                <span>Save Draft</span>
              </Button>
              <Button
                onClick={handlePublishSeeding}
                className="h-10 px-6 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white cursor-pointer shadow-md gap-2"
              >
                <Send className="h-4 w-4" />
                <span>Publish Seeding</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Right 4 cols: Leaderboard, Seeding Summary & Rules Sidebar */}
        <div className="lg:col-span-3 space-y-4">
          {/* Card 1: Top 3 Leaderboard */}
          <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-500" />
                <span>Leaderboard (Top 3 Ranked Players)</span>
              </h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/60">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-slate-900 font-extrabold text-[11px]">
                    1
                  </span>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-foreground">
                      Rahul Sharma
                    </p>
                    <p className="text-[10px] text-slate-500">Delhi</p>
                  </div>
                </div>
                <span className="font-black text-indigo-600 dark:text-indigo-400">
                  850 pts
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-border">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-extrabold text-[11px]">
                    2
                  </span>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-foreground">
                      Aman Kumar
                    </p>
                    <p className="text-[10px] text-slate-500">Punjab</p>
                  </div>
                </div>
                <span className="font-black text-indigo-600 dark:text-indigo-400">
                  810 pts
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-900/10 dark:bg-amber-950/20 border border-amber-800/20">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-700 text-white font-extrabold text-[11px]">
                    3
                  </span>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-foreground">
                      Neha Verma
                    </p>
                    <p className="text-[10px] text-slate-500">Haryana</p>
                  </div>
                </div>
                <span className="font-black text-indigo-600 dark:text-indigo-400">
                  790 pts
                </span>
              </div>
            </div>

            <a
              href="/players"
              className="block text-center text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline pt-1"
            >
              View Full Leaderboard →
            </a>
          </div>

          {/* Card 2: Seeding Summary */}
          <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3.5 text-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Seeding Summary
            </h3>

            <div className="space-y-2 divide-y divide-slate-100 dark:divide-border">
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Total Players</span>
                <span className="font-extrabold text-slate-900 dark:text-foreground">
                  30
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Seeded Players</span>
                <span className="font-extrabold text-emerald-600">
                  {seededList.length}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Non-Seeded Players</span>
                <span className="font-extrabold text-slate-900 dark:text-foreground">
                  22
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Manual Overrides</span>
                <span className="font-extrabold text-amber-600">
                  {seededList.filter((p) => p.isManualOverride).length}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Duplicate Seeds</span>
                <span className="font-extrabold text-slate-900 dark:text-foreground">
                  0
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Missing Seeds</span>
                <span className="font-extrabold text-slate-900 dark:text-foreground">
                  0
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Seeding Status</span>
                <span
                  className={cn(
                    "px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase",
                    seedingStatus === "Published"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-indigo-100 text-indigo-700",
                  )}
                >
                  {seedingStatus}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1.5">
                <span className="text-slate-500">Last Updated</span>
                <span className="font-medium text-slate-400">
                  03-08-2026 12:15 PM
                </span>
              </div>
            </div>
          </div>

          {/* Card 3: Seeding Method Rules */}
          <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3 text-xs">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
              Seeding Method Rules
            </h3>

            <div className="space-y-2.5 text-slate-600 dark:text-slate-400 text-[11px]">
              <div className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 font-bold text-[10px]">
                  1
                </span>
                <span>Top 8 players from ranking will be seeded</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 font-bold text-[10px]">
                  2
                </span>
                <span>Seeds will be placed as per standard draw positions</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 font-bold text-[10px]">
                  3
                </span>
                <span>Inactive players are excluded</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 font-bold text-[10px]">
                  4
                </span>
                <span>Manual override allowed before publish</span>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 font-bold text-[10px]">
                  5
                </span>
                <span>Seeding can be regenerated any time before publish</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
