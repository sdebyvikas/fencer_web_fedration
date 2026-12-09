import { useState } from "react";
import {
    Trophy,
    RefreshCw,
    RotateCcw,
    Printer,
    FileSpreadsheet,
    FileText,
    Sparkles,
    CheckCircle2,
    Swords,
    ChevronRight,
    Award,
    Edit3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Tournament, BracketPlayer } from "../../tournaments.types";

interface TournamentKnockoutBracketProps {
    tournament?: Tournament | null;
    onBackToGroups?: () => void;
}

interface MatchNode {
    id: string;
    roundIndex: number;
    matchIndex: number;
    player1: BracketPlayer | null;
    player2: BracketPlayer | null;
    winner: BracketPlayer | null;
    score?: string;
}

const INITIAL_R32_MATCHES: MatchNode[] = [
    {
        id: "r32-m1",
        roundIndex: 0,
        matchIndex: 0,
        player1: { id: "p1", name: "Rahul Sharma", state: "DEL", seedNumber: 1 },
        player2: { id: "bye1", name: "Bye", isBye: true },
        winner: { id: "p1", name: "Rahul Sharma", state: "DEL", seedNumber: 1 },
        score: "Walkover",
    },
    {
        id: "r32-m2",
        roundIndex: 0,
        matchIndex: 1,
        player1: { id: "p17", name: "Arjun Mehta", state: "RAJ", seedNumber: 17 },
        player2: { id: "p18", name: "Karan Patel", state: "MAH", seedNumber: 18 },
        winner: null,
    },
    {
        id: "r32-m3",
        roundIndex: 0,
        matchIndex: 2,
        player1: { id: "p9", name: "Rohit Singh", state: "UP", seedNumber: 9 },
        player2: { id: "p10", name: "Aditya Verma", state: "PUN", seedNumber: 10 },
        winner: null,
    },
    {
        id: "r32-m4",
        roundIndex: 0,
        matchIndex: 3,
        player1: { id: "p25", name: "Sahil Khan", state: "KAR", seedNumber: 25 },
        player2: { id: "bye2", name: "Bye", isBye: true },
        winner: { id: "p25", name: "Sahil Khan", state: "KAR", seedNumber: 25 },
        score: "Walkover",
    },
    {
        id: "r32-m5",
        roundIndex: 0,
        matchIndex: 4,
        player1: { id: "p5", name: "Neha Verma", state: "HAR", seedNumber: 5 },
        player2: { id: "bye3", name: "Bye", isBye: true },
        winner: { id: "p5", name: "Neha Verma", state: "HAR", seedNumber: 5 },
        score: "Walkover",
    },
    {
        id: "r32-m6",
        roundIndex: 0,
        matchIndex: 5,
        player1: { id: "p21", name: "Vivek Yadav", state: "MP", seedNumber: 21 },
        player2: { id: "p22", name: "Aman Deep", state: "PB", seedNumber: 22 },
        winner: null,
    },
    {
        id: "r32-m7",
        roundIndex: 0,
        matchIndex: 6,
        player1: { id: "p13", name: "Priyansh Rai", state: "J&K", seedNumber: 13 },
        player2: { id: "p14", name: "Saurav Das", state: "WB", seedNumber: 14 },
        winner: null,
    },
    {
        id: "r32-m8",
        roundIndex: 0,
        matchIndex: 7,
        player1: { id: "bye4", name: "Bye", isBye: true },
        player2: { id: "p30", name: "Mohit Singh", state: "DEL", seedNumber: 30 },
        winner: { id: "p30", name: "Mohit Singh", state: "DEL", seedNumber: 30 },
        score: "Walkover",
    },
    {
        id: "r32-m9",
        roundIndex: 0,
        matchIndex: 8,
        player1: { id: "p3", name: "Aman Kumar", state: "PUN", seedNumber: 3 },
        player2: { id: "bye5", name: "Bye", isBye: true },
        winner: { id: "p3", name: "Aman Kumar", state: "PUN", seedNumber: 3 },
        score: "Walkover",
    },
    {
        id: "r32-m10",
        roundIndex: 0,
        matchIndex: 9,
        player1: { id: "p19", name: "Rishabh Jain", state: "RAJ", seedNumber: 19 },
        player2: { id: "p20", name: "Devansh", state: "UP", seedNumber: 20 },
        winner: null,
    },
    {
        id: "r32-m11",
        roundIndex: 0,
        matchIndex: 10,
        player1: { id: "p11", name: "Kunal Gupta", state: "DEL", seedNumber: 11 },
        player2: { id: "p12", name: "Yash Sharma", state: "HAR", seedNumber: 12 },
        winner: null,
    },
    {
        id: "r32-m12",
        roundIndex: 0,
        matchIndex: 11,
        player1: { id: "bye6", name: "Bye", isBye: true },
        player2: { id: "p28", name: "Harsh Wardhan", state: "MP", seedNumber: 28 },
        winner: { id: "p28", name: "Harsh Wardhan", state: "MP", seedNumber: 28 },
        score: "Walkover",
    },
    {
        id: "r32-m13",
        roundIndex: 0,
        matchIndex: 12,
        player1: { id: "p7", name: "Arnav Bansal", state: "PB", seedNumber: 7 },
        player2: { id: "bye7", name: "Bye", isBye: true },
        winner: { id: "p7", name: "Arnav Bansal", state: "PB", seedNumber: 7 },
        score: "Walkover",
    },
    {
        id: "r32-m14",
        roundIndex: 0,
        matchIndex: 13,
        player1: { id: "p23", name: "Devika Rathore", state: "RAJ", seedNumber: 23 },
        player2: { id: "bye8", name: "Bye", isBye: true },
        winner: { id: "p23", name: "Devika Rathore", state: "RAJ", seedNumber: 23 },
        score: "Walkover",
    },
    {
        id: "r32-m15",
        roundIndex: 0,
        matchIndex: 14,
        player1: { id: "p15", name: "Manav Chauhan", state: "UP", seedNumber: 15 },
        player2: { id: "p16", name: "Yuvraj Malhotra", state: "PB", seedNumber: 16 },
        winner: null,
    },
    {
        id: "r32-m16",
        roundIndex: 0,
        matchIndex: 15,
        player1: { id: "bye9", name: "Bye", isBye: true },
        player2: { id: "p32", name: "Karthik Iyer", state: "KAR", seedNumber: 32 },
        winner: { id: "p32", name: "Karthik Iyer", state: "KAR", seedNumber: 32 },
        score: "Walkover",
    },
];

export function TournamentKnockoutBracket({
    tournament,
    onBackToGroups,
}: TournamentKnockoutBracketProps) {
    const [r32Matches, setR32Matches] = useState<MatchNode[]>(INITIAL_R32_MATCHES);
    const [r16Winners, setR16Winners] = useState<(BracketPlayer | null)[]>([
        { id: "p1", name: "Rahul Sharma", state: "DEL", seedNumber: 1 },
        null,
        { id: "p25", name: "Sahil Khan", state: "KAR", seedNumber: 25 },
        { id: "p5", name: "Neha Verma", state: "HAR", seedNumber: 5 },
        null,
        { id: "p30", name: "Mohit Singh", state: "DEL", seedNumber: 30 },
        { id: "p3", name: "Aman Kumar", state: "PUN", seedNumber: 3 },
        null,
    ]);

    const [qfWinners, setQfWinners] = useState<(BracketPlayer | null)[]>([
        { id: "p1", name: "Rahul Sharma", state: "DEL", seedNumber: 1 },
        { id: "p25", name: "Sahil Khan", state: "KAR", seedNumber: 25 },
        { id: "p5", name: "Neha Verma", state: "HAR", seedNumber: 5 },
        { id: "p30", name: "Mohit Singh", state: "DEL", seedNumber: 30 },
    ]);

    const [sfWinners, setSfWinners] = useState<(BracketPlayer | null)[]>([
        null,
        { id: "p32", name: "Karthik Iyer", state: "KAR", seedNumber: 32 },
    ]);

    const [champion, setChampion] = useState<BracketPlayer | null>({
        id: "p32",
        name: "Karthik Iyer",
        state: "KAR",
        seedNumber: 32,
    });

    const [editingScoreMatchId, setEditingScoreMatchId] = useState<string | null>(null);
    const [scoreInput, setScoreInput] = useState("21-18, 21-16");

    const tName = tournament?.name || tournament?.title || "National Championship 2027";
    const tSport = tournament?.sportName || "Badminton";
    const tLevel = tournament?.level || "National";

    // Direct Winner Advancement on click
    const handleAdvanceR32Winner = (matchIdx: number, player: BracketPlayer) => {
        if (player.isBye) return;

        setR32Matches((prev) =>
            prev.map((m, idx) => (idx === matchIdx ? { ...m, winner: player } : m))
        );

        // Advance to R16 slot
        const targetR16Slot = Math.floor(matchIdx / 2);
        setR16Winners((prev) => {
            const next = [...prev];
            next[targetR16Slot] = player;
            return next;
        });

        toast.success(`Winner advanced: ${player.name} moves to Round of 16!`);
    };

    const handleAdvanceR16Winner = (slotIdx: number, player: BracketPlayer) => {
        const targetQfSlot = Math.floor(slotIdx / 2);
        setQfWinners((prev) => {
            const next = [...prev];
            next[targetQfSlot] = player;
            return next;
        });
        toast.success(`Winner advanced: ${player.name} moves to Quarter Finals!`);
    };

    const handleAdvanceQfWinner = (slotIdx: number, player: BracketPlayer) => {
        const targetSfSlot = Math.floor(slotIdx / 2);
        setSfWinners((prev) => {
            const next = [...prev];
            next[targetSfSlot] = player;
            return next;
        });
        toast.success(`Winner advanced: ${player.name} moves to Semi Finals!`);
    };

    const handleAdvanceSfWinner = (_slotIdx: number, player: BracketPlayer) => {
        setChampion(player);
        toast.success(`🏆 Champion Crowned: ${player.name} wins the Tournament!`);
    };

    const handleResetDraw = () => {
        setR32Matches(INITIAL_R32_MATCHES);
        setChampion(null);
        toast.info("Bracket tree reset to default draw.");
    };

    return (
        <div className="space-y-6 font-sans text-slate-800 dark:text-slate-100">
            {/* 1. Page Header Title */}
            <div>
                <h1 className="text-2xl font-extrabold text-slate-900 dark:text-foreground tracking-tight">
                    Draw Generation
                </h1>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
                    Configure and generate tournament draw
                </p>
            </div>

            {/* 2. Top Sub-header Stats Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs shadow-xs">
                <div className="flex flex-wrap items-center gap-6">
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Tournament</span>
                        <span className="font-extrabold text-slate-900 dark:text-foreground">{tName}</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Event</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">Men Singles</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Category</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">U17</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Draw Type</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">Main Draw</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Draw Size</span>
                        <span className="font-black text-indigo-600 dark:text-indigo-400">32</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Entries</span>
                        <span className="font-bold text-slate-800 dark:text-slate-200">30</span>
                    </div>
                    <div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase block">Seeds</span>
                        <span className="font-bold text-emerald-600">8</span>
                    </div>
                </div>

                <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200 uppercase">
                        ● Generated
                    </span>
                </div>
            </div>

            {/* 3. Main Grid: Knockout Bracket Tree (Left 9 cols) + Actions & Summary Sidebar (Right 3 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left 9 Cols: Visual Bracket Area */}
                <div className="lg:col-span-9 space-y-4">
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs">
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-border pb-3">
                            <h3 className="text-sm font-extrabold text-slate-900 dark:text-foreground">
                                Tournament Draw
                            </h3>
                            <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center gap-1 animate-pulse">
                                Tap a name to advance the winner ➔
                            </span>
                        </div>

                        {/* Interactive Bracket Columns */}
                        <div className="overflow-x-auto pt-4 pb-6 select-none">
                            <div className="min-w-[960px] grid grid-cols-5 gap-6 text-xs">
                                {/* Column 1: ROUND OF 32 */}
                                <div className="space-y-4">
                                    <div className="text-center pb-1 border-b border-slate-200 dark:border-border">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                            ROUND OF 32
                                        </span>
                                    </div>

                                    <div className="space-y-4">
                                        {r32Matches.map((match, idx) => (
                                            <div
                                                key={match.id}
                                                className="p-1.5 rounded-xl border border-indigo-200 dark:border-border bg-slate-50/70 dark:bg-slate-800/40 space-y-1 relative shadow-2xs hover:border-indigo-400 transition-colors"
                                            >
                                                {/* Player 1 */}
                                                <button
                                                    type="button"
                                                    onClick={() => match.player1 && handleAdvanceR32Winner(idx, match.player1)}
                                                    className={cn(
                                                        "w-full flex items-center justify-between p-1.5 rounded-lg text-left transition-all cursor-pointer",
                                                        match.winner?.id === match.player1?.id
                                                            ? "bg-indigo-600 text-white font-black"
                                                            : match.player1?.isBye
                                                                ? "bg-sky-50 text-sky-700 opacity-70"
                                                                : "hover:bg-indigo-100/70 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-1.5 truncate">
                                                        {match.player1?.seedNumber ? (
                                                            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-emerald-500 text-white font-extrabold text-[9px] shrink-0">
                                                                {match.player1.seedNumber}
                                                            </span>
                                                        ) : match.player1?.isBye ? (
                                                            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-sky-400 text-white font-extrabold text-[9px] shrink-0">
                                                                B
                                                            </span>
                                                        ) : null}
                                                        <span className="truncate text-[11px]">
                                                            {match.player1?.name}{" "}
                                                            {match.player1?.state && (
                                                                <span className="text-[10px] opacity-75">
                                                                    ({match.player1.state})
                                                                </span>
                                                            )}
                                                        </span>
                                                    </div>
                                                </button>

                                                {/* Player 2 */}
                                                <button
                                                    type="button"
                                                    onClick={() => match.player2 && handleAdvanceR32Winner(idx, match.player2)}
                                                    className={cn(
                                                        "w-full flex items-center justify-between p-1.5 rounded-lg text-left transition-all cursor-pointer",
                                                        match.winner?.id === match.player2?.id
                                                            ? "bg-indigo-600 text-white font-black"
                                                            : match.player2?.isBye
                                                                ? "bg-sky-50 text-sky-700 opacity-70"
                                                                : "hover:bg-indigo-100/70 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold"
                                                    )}
                                                >
                                                    <div className="flex items-center gap-1.5 truncate">
                                                        {match.player2?.seedNumber ? (
                                                            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-emerald-500 text-white font-extrabold text-[9px] shrink-0">
                                                                {match.player2.seedNumber}
                                                            </span>
                                                        ) : match.player2?.isBye ? (
                                                            <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-sky-400 text-white font-extrabold text-[9px] shrink-0">
                                                                B
                                                            </span>
                                                        ) : null}
                                                        <span className="truncate text-[11px]">
                                                            {match.player2?.name}{" "}
                                                            {match.player2?.state && (
                                                                <span className="text-[10px] opacity-75">
                                                                    ({match.player2.state})
                                                                </span>
                                                            )}
                                                        </span>
                                                    </div>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Column 2: ROUND OF 16 */}
                                <div className="space-y-4">
                                    <div className="text-center pb-1 border-b border-slate-200 dark:border-border">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                            ROUND OF 16
                                        </span>
                                    </div>

                                    <div className="space-y-12 pt-6">
                                        {r16Winners.map((player, sIdx) => (
                                            <div
                                                key={sIdx}
                                                onClick={() => player && handleAdvanceR16Winner(sIdx, player)}
                                                className={cn(
                                                    "p-3 rounded-xl border transition-all cursor-pointer shadow-2xs",
                                                    player
                                                        ? "border-indigo-300 dark:border-indigo-800 bg-white dark:bg-card hover:border-indigo-600"
                                                        : "border-dashed border-slate-200 dark:border-border bg-slate-50/50"
                                                )}
                                            >
                                                {player ? (
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-extrabold text-slate-900 dark:text-foreground text-[11px]">
                                                            {player.name}
                                                        </span>
                                                        <ChevronRight className="h-3.5 w-3.5 text-indigo-500" />
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-400 italic text-[11px]">- To Be Played -</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Column 3: QUARTER FINAL */}
                                <div className="space-y-4">
                                    <div className="text-center pb-1 border-b border-slate-200 dark:border-border">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                            QUARTER FINAL
                                        </span>
                                    </div>

                                    <div className="space-y-28 pt-16">
                                        {qfWinners.map((player, qIdx) => (
                                            <div
                                                key={qIdx}
                                                onClick={() => player && handleAdvanceQfWinner(qIdx, player)}
                                                className={cn(
                                                    "p-3.5 rounded-xl border transition-all cursor-pointer shadow-2xs",
                                                    player
                                                        ? "border-indigo-300 dark:border-indigo-800 bg-white dark:bg-card hover:border-indigo-600"
                                                        : "border-dashed border-slate-200 dark:border-border bg-slate-50/50"
                                                )}
                                            >
                                                {player ? (
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-black text-slate-900 dark:text-foreground text-xs">
                                                            {player.name}
                                                        </span>
                                                        <ChevronRight className="h-4 w-4 text-indigo-500" />
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-400 italic text-[11px]">- Pending QF -</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Column 4: SEMI FINAL */}
                                <div className="space-y-4">
                                    <div className="text-center pb-1 border-b border-slate-200 dark:border-border">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-slate-600 dark:text-slate-400">
                                            SEMI FINAL
                                        </span>
                                    </div>

                                    <div className="space-y-64 pt-36">
                                        {sfWinners.map((player, sfIdx) => (
                                            <div
                                                key={sfIdx}
                                                onClick={() => player && handleAdvanceSfWinner(sfIdx, player)}
                                                className={cn(
                                                    "p-4 rounded-2xl border transition-all cursor-pointer shadow-sm",
                                                    player
                                                        ? "border-indigo-400 bg-indigo-50/30 dark:bg-card hover:border-indigo-600"
                                                        : "border-dashed border-slate-200 dark:border-border bg-slate-50/50"
                                                )}
                                            >
                                                {player ? (
                                                    <div className="flex items-center justify-between">
                                                        <span className="font-black text-slate-900 dark:text-foreground text-sm">
                                                            {player.name}
                                                        </span>
                                                        <Trophy className="h-4 w-4 text-amber-500" />
                                                    </div>
                                                ) : (
                                                    <span className="text-slate-400 italic text-xs">- Semi Finalist -</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Column 5: FINAL / CHAMPION */}
                                <div className="space-y-4">
                                    <div className="text-center pb-1 border-b border-slate-200 dark:border-border">
                                        <span className="text-[11px] font-black uppercase tracking-wider text-amber-600">
                                            FINAL CHAMPION 🏆
                                        </span>
                                    </div>

                                    <div className="pt-72">
                                        {champion ? (
                                            <div className="p-5 rounded-2xl border-2 border-amber-400 bg-amber-50/60 dark:bg-amber-950/40 text-center space-y-2 shadow-md animate-in zoom-in-95">
                                                <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-2xl bg-amber-400 text-slate-900 font-bold text-2xl shadow-xs">
                                                    🥇
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-amber-700 dark:text-amber-300">
                                                        NATIONAL CHAMPION
                                                    </p>
                                                    <h4 className="text-base font-black text-slate-900 dark:text-foreground mt-0.5">
                                                        {champion.name}
                                                    </h4>
                                                    <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                                                        ({champion.state || "KAR"}) • 1st Place Gold
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="p-6 rounded-2xl border border-dashed border-slate-300 text-center text-slate-400 text-xs">
                                                Final match in progress...
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right 3 Cols: Draw Actions, Summary & Legend */}
                <div className="lg:col-span-3 space-y-4">
                    {/* Draw Actions */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3 text-xs">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                            Draw Actions
                        </h3>

                        <div className="space-y-2">
                            <Button
                                onClick={() => toast.success("Draw generated successfully with standard positions!")}
                                className="w-full h-9 rounded-xl font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer shadow-xs gap-2"
                            >
                                <Sparkles className="h-4 w-4" />
                                <span>Generate Draw</span>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => toast.success("Draw regenerated!")}
                                className="w-full h-9 rounded-xl font-bold border-sky-300 text-sky-700 hover:bg-sky-50 dark:border-sky-800 dark:text-sky-300 cursor-pointer gap-2"
                            >
                                <RefreshCw className="h-3.5 w-3.5" />
                                <span>Regenerate Draw</span>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={handleResetDraw}
                                className="w-full h-9 rounded-xl font-bold border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-400 cursor-pointer gap-2"
                            >
                                <RotateCcw className="h-3.5 w-3.5" />
                                <span>Reset Draw</span>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => window.print()}
                                className="w-full h-9 rounded-xl font-bold border-indigo-200 text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:text-indigo-300 cursor-pointer gap-2"
                            >
                                <Printer className="h-3.5 w-3.5" />
                                <span>View / Print Bracket</span>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => toast.success("Exporting Knockout Bracket PDF...")}
                                className="w-full h-9 rounded-xl font-bold border-rose-300 text-rose-700 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-400 cursor-pointer gap-2"
                            >
                                <FileText className="h-3.5 w-3.5" />
                                <span>Export PDF</span>
                            </Button>

                            <Button
                                variant="outline"
                                onClick={() => toast.success("Exporting Knockout Results Excel...")}
                                className="w-full h-9 rounded-xl font-bold border-emerald-300 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 cursor-pointer gap-2"
                            >
                                <FileSpreadsheet className="h-3.5 w-3.5" />
                                <span>Export Excel</span>
                            </Button>
                        </div>
                    </div>

                    {/* Draw Summary */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3 text-xs">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                            Draw Summary
                        </h3>

                        <div className="space-y-2 divide-y divide-slate-100 dark:divide-border">
                            <div className="flex items-center justify-between pt-1">
                                <span className="text-slate-500">Total Entries</span>
                                <span className="font-extrabold text-slate-900 dark:text-foreground">30</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Accepted Entries</span>
                                <span className="font-extrabold text-slate-900 dark:text-foreground">30</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Seeds</span>
                                <span className="font-extrabold text-emerald-600">8</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Byes</span>
                                <span className="font-extrabold text-sky-600">2</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Lucky Losers</span>
                                <span className="font-extrabold text-slate-900 dark:text-foreground">0</span>
                            </div>
                            <div className="flex items-center justify-between pt-1.5">
                                <span className="text-slate-500">Draw Size</span>
                                <span className="font-black text-indigo-600 dark:text-indigo-400">32</span>
                            </div>
                        </div>
                    </div>

                    {/* Legend */}
                    <div className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-xs space-y-3 text-xs">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                            Legend
                        </h3>

                        <div className="space-y-2 text-[11px] font-semibold">
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-emerald-500 text-white font-black text-[10px]">
                                    1
                                </span>
                                <span className="text-slate-700 dark:text-slate-300">Seeded Player</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-sky-400 text-white font-black text-[10px]">
                                    B
                                </span>
                                <span className="text-slate-700 dark:text-slate-300">Bye</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-indigo-100 text-[#4f46e5] font-black text-[10px]">
                                    -
                                </span>
                                <span className="text-slate-700 dark:text-slate-300">To Be Played</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
