import { useState } from "react";
import {
    Users,
    Sparkles,
    Shuffle,
    Trophy,
    Shield,
    Info,
    CheckCircle2,
    RotateCcw,
    Save,
    ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Tournament } from "../../tournaments.types";
import { DrawAllocationModal } from "./tournament-draw-allocation-modal";

interface TournamentGroupCreatorProps {
    tournament?: Tournament | null;
    onProceedToDraws?: () => void;
    onBackToSeeding?: () => void;
}

interface GroupCardData {
    id: string;
    name: string;
    positions: {
        posNumber: number;
        playerName?: string;
        state?: string;
        seedNumber?: number;
        isSeeded?: boolean;
        isPending?: boolean;
    }[];
}

const DEFAULT_GROUPS: GroupCardData[] = [
    {
        id: "ga",
        name: "Group A",
        positions: [
            { posNumber: 1, playerName: "Rahul Sharma", state: "Delhi", seedNumber: 1, isSeeded: true },
            { posNumber: 2, playerName: "Vivek Yadav", state: "Madhya Pradesh", isSeeded: false },
            { posNumber: 3, isPending: true },
            { posNumber: 4, isPending: true },
        ],
    },
    {
        id: "gb",
        name: "Group B",
        positions: [
            { posNumber: 1, playerName: "Aman Kumar", state: "Punjab", seedNumber: 2, isSeeded: true },
            { posNumber: 2, playerName: "Harsh Wardhan", state: "Madhya Pradesh", isSeeded: false },
            { posNumber: 3, isPending: true },
            { posNumber: 4, isPending: true },
        ],
    },
    {
        id: "gc",
        name: "Group C",
        positions: [
            { posNumber: 1, playerName: "Neha Verma", state: "Haryana", seedNumber: 3, isSeeded: true },
            { posNumber: 2, isPending: true },
            { posNumber: 3, isPending: true },
            { posNumber: 4, isPending: true },
        ],
    },
    {
        id: "gd",
        name: "Group D",
        positions: [
            { posNumber: 1, playerName: "Rohit Singh", state: "Uttar Pradesh", seedNumber: 4, isSeeded: true },
            { posNumber: 2, isPending: true },
            { posNumber: 3, isPending: true },
            { posNumber: 4, isPending: true },
        ],
    },
];

export function TournamentGroupCreator({
    tournament,
    onProceedToDraws,
    onBackToSeeding,
}: TournamentGroupCreatorProps) {
    const [playersPerGroup, setPlayersPerGroup] = useState<string>("4");
    const [groups, setGroups] = useState<GroupCardData[]>(DEFAULT_GROUPS);
    const [isDrawModalOpen, setIsDrawModalOpen] = useState(false);
    const [selectedDrawPosition, setSelectedDrawPosition] = useState("Position 2");

    const tName = tournament?.name || tournament?.title || "National Championship 2027";
    const tCode = tournament?.code || "NC-2027-001";
    const tSport = tournament?.sportName || "Badminton";
    const tLevel = tournament?.level || "National";

    const handleGenerateGroups = () => {
        const ppg = parseInt(playersPerGroup, 10);
        if (isNaN(ppg) || ppg < 2 || ppg > 8) {
            toast.error("Please enter a valid number of players per group (2 to 8)");
            return;
        }

        toast.success(`Generated ${groups.length} groups with ${ppg} player slots each!`);
    };

    const handleDrawComplete = (allocation: { player1Group: string; player2Group: string }) => {
        setGroups((prev) =>
            prev.map((g) => {
                if (g.name === allocation.player1Group) {
                    return {
                        ...g,
                        positions: g.positions.map((p, idx) =>
                            idx === 1 ? { posNumber: 2, playerName: "Vivek Yadav", state: "DEL", isSeeded: false } : p
                        ),
                    };
                }
                if (g.name === allocation.player2Group) {
                    return {
                        ...g,
                        positions: g.positions.map((p, idx) =>
                            idx === 1 ? { posNumber: 2, playerName: "Harsh Wardhan", state: "MP", isSeeded: false } : p
                        ),
                    };
                }
                return g;
            })
        );
        setIsDrawModalOpen(false);
    };

    return (
        <div className="space-y-6 font-sans text-slate-800 dark:text-slate-100">
            {/* 1. Header */}
            <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-foreground tracking-tight">
                    Group Creation
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
                    Configure and generate tournament groups.
                </p>
            </div>

            {/* 2. Tournament Info Card */}
            <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-bold text-xs uppercase tracking-wider">
                    <Shield className="h-4 w-4 text-sky-600" />
                    <span>Tournament Information</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 text-xs">
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Tournament Name</p>
                        <p className="font-bold text-slate-900 dark:text-foreground truncate">{tName}</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Tournament Code</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">{tCode}</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Sport</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">{tSport}</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Tournament Level</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">{tLevel}</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Gender</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">Male</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Event</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">Men Singles</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Category</p>
                        <p className="font-bold text-slate-900 dark:text-foreground">U17</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-slate-400 font-medium">Entries</p>
                        <div className="flex items-center gap-2 font-bold">
                            <span className="text-slate-800 dark:text-slate-200">15 Total</span>
                            <span className="text-emerald-600">15 Ver.</span>
                            <span className="text-slate-400">0 Rej.</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Main Body: Group Configuration + Leaderboard Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 8 Cols */}
                <div className="lg:col-span-8 space-y-5">
                    {/* Group Configuration Card */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                                    GROUP CONFIGURATION
                                </h3>
                                <p className="text-xs text-slate-500 mt-0.5">
                                    Configure the number of players per group before generating the draw.
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                        Players Per Group
                                    </label>
                                    <Input
                                        type="number"
                                        min={2}
                                        max={8}
                                        value={playersPerGroup}
                                        onChange={(e) => setPlayersPerGroup(e.target.value)}
                                        className="h-10 w-24 text-center font-black text-sm rounded-xl"
                                    />
                                </div>
                                <Button
                                    onClick={handleGenerateGroups}
                                    className="h-10 mt-4 px-4 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white shrink-0 cursor-pointer shadow-xs gap-1.5"
                                >
                                    <Sparkles className="h-4 w-4" />
                                    <span>Generate Groups</span>
                                </Button>
                            </div>
                        </div>

                        {/* Info Banner */}
                        <div className="flex items-start gap-2.5 p-3 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-900/60 text-sky-800 dark:text-sky-300 text-xs">
                            <Info className="h-4 w-4 shrink-0 mt-0.5 text-sky-600 dark:text-sky-400" />
                            <p>
                                Seeded players are automatically fixed at Position 1. Remaining positions will be allocated through the draw process.
                            </p>
                        </div>
                    </div>

                    {/* Group Seeding Preview Section */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                                    GROUP SEEDING PREVIEW
                                </h3>
                                <p className="text-xs text-slate-400 mt-0.5">
                                    Seeded positions are fixed. Empty positions will be allocated through the draw.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200">
                                    ● Seeded
                                </span>
                                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold border border-indigo-200">
                                    ● Draw Pending
                                </span>
                            </div>
                        </div>

                        {/* Groups Grid Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {groups.map((group) => (
                                <div
                                    key={group.id}
                                    className="p-4 rounded-2xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card/60 space-y-3"
                                >
                                    <div className="flex items-center justify-between border-b border-slate-200/70 pb-2">
                                        <h4 className="font-extrabold text-sm text-slate-900 dark:text-foreground">
                                            {group.name}
                                        </h4>
                                        <span className="text-[11px] text-slate-400 font-bold">
                                            {group.positions.filter((p) => !p.isPending).length} / {group.positions.length} Players
                                        </span>
                                    </div>

                                    <div className="space-y-2 text-xs">
                                        {group.positions.map((pos, idx) => (
                                            <div
                                                key={idx}
                                                className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-slate-800/40 border border-slate-200/60"
                                            >
                                                <div className="flex items-center gap-2.5">
                                                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-[10px]">
                                                        {idx + 1}
                                                    </span>
                                                    {pos.isPending ? (
                                                        <span className="text-slate-400 italic">Draw Pending...</span>
                                                    ) : (
                                                        <div>
                                                            <span className="font-bold text-slate-900 dark:text-foreground">
                                                                {pos.playerName}
                                                            </span>
                                                            {pos.state && (
                                                                <span className="text-[10px] text-slate-400 ml-1.5">
                                                                    ({pos.state})
                                                                </span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>

                                                {pos.isSeeded ? (
                                                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-700 font-extrabold text-[10px]">
                                                        Seed #{pos.seedNumber}
                                                    </span>
                                                ) : pos.isPending ? (
                                                    <button
                                                        onClick={() => {
                                                            setSelectedDrawPosition(`Position ${idx + 1}`);
                                                            setIsDrawModalOpen(true);
                                                        }}
                                                        className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[#4f46e5] font-bold text-[10px] cursor-pointer transition-colors"
                                                    >
                                                        Run Draw
                                                    </button>
                                                ) : (
                                                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-bold text-[10px]">
                                                        Drawn
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="flex items-center justify-between pt-2">
                        <Button
                            variant="outline"
                            onClick={onBackToSeeding}
                            className="h-10 px-5 rounded-xl font-bold border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            ← Back to Seeding
                        </Button>

                        <div className="flex items-center gap-3">
                            <Button
                                variant="outline"
                                onClick={() => setIsDrawModalOpen(true)}
                                className="h-10 px-4 rounded-xl font-bold border-indigo-200 text-[#4f46e5] hover:bg-indigo-50 cursor-pointer gap-2"
                            >
                                <Shuffle className="h-4 w-4" />
                                <span>Interactive Draw Ceremony</span>
                            </Button>
                            <Button
                                onClick={onProceedToDraws}
                                className="h-10 px-5 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white cursor-pointer shadow-md gap-2"
                            >
                                <span>Proceed to Knockout Bracket</span>
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Right 4 Cols: Leaderboard & Group Draw Summary */}
                <div className="lg:col-span-4 space-y-4">
                    {/* Top 3 Leaderboard */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-4">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                            <Trophy className="h-4 w-4 text-amber-500" />
                            <span>Leaderboard (Top 3 Ranked Players)</span>
                        </h3>

                        <div className="space-y-3 text-xs">
                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/60">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-slate-900 font-extrabold text-[11px]">
                                        1
                                    </span>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-foreground">Rahul Sharma</p>
                                        <p className="text-[10px] text-slate-500">Delhi</p>
                                    </div>
                                </div>
                                <span className="font-black text-indigo-600">850 pts</span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-border">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-extrabold text-[11px]">
                                        2
                                    </span>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-foreground">Aman Kumar</p>
                                        <p className="text-[10px] text-slate-500">Punjab</p>
                                    </div>
                                </div>
                                <span className="font-black text-indigo-600">810 pts</span>
                            </div>

                            <div className="flex items-center justify-between p-2.5 rounded-xl bg-amber-900/10 dark:bg-amber-950/20 border border-amber-800/20">
                                <div className="flex items-center gap-2.5">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-700 text-white font-extrabold text-[11px]">
                                        3
                                    </span>
                                    <div>
                                        <p className="font-bold text-slate-900 dark:text-foreground">Neha Verma</p>
                                        <p className="text-[10px] text-slate-500">Haryana</p>
                                    </div>
                                </div>
                                <span className="font-black text-indigo-600">770 pts</span>
                            </div>
                        </div>

                        <a
                            href="/players"
                            className="block text-center text-xs font-bold text-indigo-600 hover:underline pt-1"
                        >
                            View Full Leaderboard →
                        </a>
                    </div>

                    {/* Group Draw Summary */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3.5 text-xs">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                            GROUP DRAW SUMMARY
                        </h3>

                        <div className="space-y-2.5 divide-y divide-slate-100 dark:divide-border">
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Total Players</span>
                                <span className="font-extrabold text-slate-900 dark:text-foreground">15</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Seeded Players</span>
                                <span className="font-extrabold text-emerald-600">4</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Remaining Players</span>
                                <span className="font-extrabold text-indigo-600">11</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Total Groups</span>
                                <span className="font-extrabold text-slate-900 dark:text-foreground">4</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Current Position</span>
                                <span className="font-bold text-amber-600">Position 2</span>
                            </div>
                        </div>

                        <Button
                            onClick={() => setIsDrawModalOpen(true)}
                            className="w-full h-10 mt-2 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white cursor-pointer shadow-xs gap-2"
                        >
                            <Shuffle className="h-4 w-4" />
                            <span>Run Position 2 Draw</span>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Interactive Draw Modal */}
            <DrawAllocationModal
                isOpen={isDrawModalOpen}
                onClose={() => setIsDrawModalOpen(false)}
                positionName={selectedDrawPosition}
                onComplete={handleDrawComplete}
            />
        </div>
    );
}
