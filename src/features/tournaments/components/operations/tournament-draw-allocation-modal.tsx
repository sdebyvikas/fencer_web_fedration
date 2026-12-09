import { useState } from "react";
import { X, CheckCircle2, Shuffle, Sparkles, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface DrawAllocationModalProps {
    isOpen: boolean;
    onClose: () => void;
    player1?: { name: string; rank: number; points: number; state: string };
    player2?: { name: string; rank: number; points: number; state: string };
    positionName?: string;
    onComplete?: (allocation: { player1Group: string; player2Group: string }) => void;
}

export function DrawAllocationModal({
    isOpen,
    onClose,
    player1 = { name: "Vivek", rank: 5, points: 880, state: "DEL" },
    player2 = { name: "Harsh", rank: 6, points: 875, state: "MP" },
    positionName = "Position 2",
    onComplete,
}: DrawAllocationModalProps) {
    const [selectedCard, setSelectedCard] = useState<"CARD_1" | "CARD_2" | null>(null);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    if (!isOpen) return null;

    const handlePickCard = (card: "CARD_1" | "CARD_2") => {
        if (isCompleted) return;
        setSelectedCard(card);
        setIsFlipped(true);

        setTimeout(() => {
            setIsCompleted(true);
            toast.success("Group Draw allocated successfully!");
            if (onComplete) {
                onComplete({
                    player1Group: card === "CARD_1" ? "Group B" : "Group A",
                    player2Group: card === "CARD_1" ? "Group A" : "Group B",
                });
            }
        }, 800);
    };

    const handleResetDraw = () => {
        setSelectedCard(null);
        setIsFlipped(false);
        setIsCompleted(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-xl max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* 1. Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-100 text-[#4f46e5] font-bold">
                            <Shuffle className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                Draw Allocation
                            </h2>
                            <p className="text-xs text-slate-500">{positionName}</p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* 2. Modal Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 text-center">
                    {/* Top Group Badges */}
                    <div className="flex items-center justify-center gap-3 text-xs font-black uppercase">
                        <span className="px-3.5 py-1 rounded-lg bg-indigo-50 text-[#4f46e5] border border-indigo-200/70">
                            GROUP B
                        </span>
                        <span className="text-slate-400 font-extrabold text-[11px]">VS</span>
                        <span className="px-3.5 py-1 rounded-lg bg-indigo-50 text-[#4f46e5] border border-indigo-200/70">
                            GROUP A
                        </span>
                    </div>

                    {/* Players Comparison Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center relative">
                        {/* Player 1 */}
                        <div className="p-4 rounded-2xl border border-slate-200 dark:border-border bg-slate-50/60 dark:bg-card text-left space-y-2 shadow-2xs">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                                    PLAYER 1
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-[10px]">
                                    Rank #{player1.rank}
                                </span>
                            </div>
                            <div>
                                <h4 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                    {player1.name}
                                </h4>
                                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                                    {player1.points} Points ({player1.state})
                                </p>
                            </div>
                        </div>

                        {/* Center VS Circle */}
                        <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white dark:bg-card border border-indigo-200 text-[#4f46e5] font-black text-xs items-center justify-center shadow-xs z-10">
                            VS
                        </div>

                        {/* Player 2 */}
                        <div className="p-4 rounded-2xl border border-slate-200 dark:border-border bg-slate-50/60 dark:bg-card text-left space-y-2 shadow-2xs">
                            <div className="flex items-center justify-between">
                                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                                    PLAYER 2
                                </span>
                                <span className="px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-extrabold text-[10px]">
                                    Rank #{player2.rank}
                                </span>
                            </div>
                            <div>
                                <h4 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                    {player2.name}
                                </h4>
                                <p className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">
                                    {player2.points} Points ({player2.state})
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Middle Section: Draw Allocation Cards */}
                    <div className="space-y-3 pt-2">
                        <div className="space-y-1">
                            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200">
                                DRAW ALLOCATION
                            </h3>
                            <p className="text-xs text-slate-500">
                                {isCompleted
                                    ? "Cards revealed! Players have been allotted to groups."
                                    : "Pick one card to reveal the group allocation"}
                            </p>
                        </div>

                        {/* 3D Realistic Flip Cards Container */}
                        <div className="flex items-center justify-center gap-6 pt-4 pb-2">
                            {/* Card 1 */}
                            <div
                                onClick={() => handlePickCard("CARD_1")}
                                className={cn(
                                    "w-40 h-56 cursor-pointer select-none [perspective:1000px] transition-transform duration-300",
                                    !isCompleted && "hover:scale-105"
                                )}
                            >
                                <div
                                    className={cn(
                                        "w-full h-full relative rounded-2xl transition-transform duration-700 [transform-style:preserve-3d]",
                                        isFlipped && "[transform:rotateY(180deg)]"
                                    )}
                                >
                                    {/* Front Face (Card Back Design before flip) */}
                                    <div className="absolute inset-0 w-full h-full rounded-2xl border-2 border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/90 via-white to-indigo-100/70 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 p-4 flex flex-col items-center justify-between shadow-md [backface-visibility:hidden]">
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">AXEPLAY</span>
                                            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                                        </div>

                                        <div className="flex flex-col items-center gap-2">
                                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-[#4f46e5] text-white flex items-center justify-center text-3xl font-black shadow-md shadow-indigo-500/25">
                                                ?
                                            </div>
                                            <div className="text-center">
                                                <span className="text-xs font-black text-slate-800 dark:text-slate-200 block">
                                                    CARD 1
                                                </span>
                                                <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 animate-pulse">
                                                    Tap to flip
                                                </span>
                                            </div>
                                        </div>

                                        <div className="w-full flex items-center justify-between text-[9px] text-slate-400 font-bold">
                                            <span>DRAW</span>
                                            <span>#01</span>
                                        </div>
                                    </div>

                                    {/* Back Face (Revealed Group Assignment) */}
                                    <div className="absolute inset-0 w-full h-full rounded-2xl border-2 border-[#4f46e5] bg-gradient-to-b from-white via-indigo-50/40 to-indigo-100/50 dark:from-slate-900 dark:via-indigo-950/60 dark:to-slate-900 p-4 flex flex-col items-center justify-between shadow-xl shadow-indigo-500/15 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">REVEALED</span>
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <span className="text-6xl font-black text-[#4f46e5] font-heading drop-shadow-sm">
                                                B
                                            </span>
                                            <span className="text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 mt-1">
                                                GROUP B
                                            </span>
                                        </div>

                                        <div className="w-full py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-center">
                                            <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                                                Position 2
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div
                                onClick={() => handlePickCard("CARD_2")}
                                className={cn(
                                    "w-40 h-56 cursor-pointer select-none [perspective:1000px] transition-transform duration-300",
                                    !isCompleted && "hover:scale-105"
                                )}
                            >
                                <div
                                    className={cn(
                                        "w-full h-full relative rounded-2xl transition-transform duration-700 [transform-style:preserve-3d]",
                                        isFlipped && "[transform:rotateY(180deg)]"
                                    )}
                                >
                                    {/* Front Face (Card Back Design before flip) */}
                                    <div className="absolute inset-0 w-full h-full rounded-2xl border-2 border-indigo-200/80 dark:border-indigo-900/60 bg-gradient-to-br from-indigo-50/90 via-white to-indigo-100/70 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 p-4 flex flex-col items-center justify-between shadow-md [backface-visibility:hidden]">
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-[10px] font-black uppercase text-indigo-500 tracking-wider">AXEPLAY</span>
                                            <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                                        </div>

                                        <div className="flex flex-col items-center gap-2">
                                            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-[#4f46e5] text-white flex items-center justify-center text-3xl font-black shadow-md shadow-indigo-500/25">
                                                ?
                                            </div>
                                            <div className="text-center">
                                                <span className="text-xs font-black text-slate-800 dark:text-slate-200 block">
                                                    CARD 2
                                                </span>
                                                <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 animate-pulse">
                                                    Tap to flip
                                                </span>
                                            </div>
                                        </div>

                                        <div className="w-full flex items-center justify-between text-[9px] text-slate-400 font-bold">
                                            <span>DRAW</span>
                                            <span>#02</span>
                                        </div>
                                    </div>

                                    {/* Back Face (Revealed Group Assignment) */}
                                    <div className="absolute inset-0 w-full h-full rounded-2xl border-2 border-[#4f46e5] bg-gradient-to-b from-white via-indigo-50/40 to-indigo-100/50 dark:from-slate-900 dark:via-indigo-950/60 dark:to-slate-900 p-4 flex flex-col items-center justify-between shadow-xl shadow-indigo-500/15 [transform:rotateY(180deg)] [backface-visibility:hidden]">
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">REVEALED</span>
                                            <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                        </div>

                                        <div className="flex flex-col items-center">
                                            <span className="text-6xl font-black text-[#4f46e5] font-heading drop-shadow-sm">
                                                A
                                            </span>
                                            <span className="text-[11px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300 mt-1">
                                                GROUP A
                                            </span>
                                        </div>

                                        <div className="w-full py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-center">
                                            <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                                                Position 2
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Completed Outcome State */}
                    {isCompleted && (
                        <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 text-left space-y-3 animate-in fade-in duration-300">
                            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-extrabold text-xs">
                                <CheckCircle2 className="h-4 w-4" />
                                <span>Draw Completed</span>
                            </div>

                            <div className="grid grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-white dark:bg-card border border-emerald-100 dark:border-border">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">PLAYER 1</p>
                                    <p className="font-extrabold text-slate-900 dark:text-foreground">{player1.name}</p>
                                    <p className="text-xs font-bold text-emerald-600 mt-0.5">
                                        Assigned to {selectedCard === "CARD_1" ? "Group B" : "Group A"}
                                    </p>
                                </div>
                                <div className="p-3 rounded-xl bg-white dark:bg-card border border-emerald-100 dark:border-border">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase">PLAYER 2</p>
                                    <p className="font-extrabold text-slate-900 dark:text-foreground">{player2.name}</p>
                                    <p className="text-xs font-bold text-emerald-600 mt-0.5">
                                        Assigned to {selectedCard === "CARD_1" ? "Group A" : "Group B"}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* 3. Modal Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <Button
                        variant="ghost"
                        onClick={handleResetDraw}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                        Redraw
                    </Button>

                    <Button
                        onClick={onClose}
                        className="h-9 px-5 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white cursor-pointer shadow-xs"
                    >
                        {isCompleted ? "Confirm & Save Allocation" : "Close"}
                    </Button>
                </div>
            </div>
        </div>
    );
}
