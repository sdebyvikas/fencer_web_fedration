// src/features/matches/components/view-match-modal.tsx
import { X, Swords, Calendar, User, MapPin, Trophy, ShieldCheck, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Match } from "../matches.types";
import { formatDate, cn } from "@/lib/utils";

interface ViewMatchModalProps {
    isOpen: boolean;
    onClose: () => void;
    match: Match | null;
}

export function ViewMatchModal({ isOpen, onClose, match }: ViewMatchModalProps) {
    if (!isOpen || !match) return null;

    const isWin = match.result === "WIN";
    const isLoss = match.result === "LOSS";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-lg rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Hero */}
                <div className="relative px-6 pt-6 pb-5 border-b border-slate-100 dark:border-border bg-gradient-to-br from-primary/10 via-primary/5 to-white dark:from-muted/40 dark:to-card">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-white/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-2xl shadow-xs">
                            ⚔️
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <span className="rounded-md bg-primary/15 px-2 py-0.5 text-[10px] font-extrabold text-primary uppercase">
                                    {match.type} MATCH
                                </span>
                                <span
                                    className={cn(
                                        "rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase",
                                        isWin && "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                                        isLoss && "bg-rose-500/15 text-rose-600 dark:text-rose-400",
                                        !isWin && !isLoss && "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                                    )}
                                >
                                    ● {match.result}
                                </span>
                            </div>
                            <h2 className="text-base font-extrabold text-foreground tracking-tight mt-1">
                                {match.firstName} {match.lastName} vs {match.opponentName || "Opponent"}
                            </h2>
                        </div>
                    </div>
                </div>

                {/* Scoreboard */}
                <div className="p-6 space-y-5 text-xs">
                    <div className="grid grid-cols-3 items-center gap-2 rounded-2xl border border-border/80 bg-muted/30 p-4 text-center">
                        <div>
                            <p className="font-bold text-foreground truncate text-sm">
                                {match.firstName} {match.lastName}
                            </p>
                            <span className="text-[10px] text-muted-foreground">{match.sportName}</span>
                            <p className="mt-2 text-3xl font-black text-primary font-heading">
                                {match.playerScore ?? "-"}
                            </p>
                        </div>

                        <div className="text-slate-400 font-bold text-lg font-heading">VS</div>

                        <div>
                            <p className="font-bold text-foreground truncate text-sm">
                                {match.opponentName || "Opponent"}
                            </p>
                            <span className="text-[10px] text-muted-foreground">Competitor</span>
                            <p className="mt-2 text-3xl font-black text-slate-700 dark:text-slate-300 font-heading">
                                {match.opponentScore ?? "-"}
                            </p>
                        </div>
                    </div>

                    {/* Metadata */}
                    <div className="space-y-2 rounded-2xl border border-border/80 p-4">
                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-primary" />
                                Date Played:
                            </span>
                            <span className="font-bold text-foreground">{formatDate(match.playedAt)}</span>
                        </div>

                        <div className="flex items-center justify-between text-muted-foreground">
                            <span className="flex items-center gap-1.5">
                                <Trophy className="h-3.5 w-3.5 text-primary" />
                                Discipline / Sport:
                            </span>
                            <span className="font-bold text-foreground">{match.sportName}</span>
                        </div>
                    </div>

                    {/* Notes */}
                    {match.notes && (
                        <div className="space-y-1.5">
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                                <FileText className="h-3.5 w-3.5 text-primary" />
                                Match Notes
                            </span>
                            <p className="text-xs text-foreground bg-muted/20 p-3.5 rounded-2xl border border-border/60 leading-relaxed">
                                {match.notes}
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-border/60 bg-muted/10 flex justify-end">
                    <Button onClick={onClose} variant="outline" className="h-9 rounded-xl text-xs font-bold">
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
}
