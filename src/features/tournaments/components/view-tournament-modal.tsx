// src/features/tournaments/components/view-tournament-modal.tsx
import { X, Trophy, Calendar, MapPin, DollarSign, Users, Award, ShieldCheck, Clock, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tournament } from "../tournaments.types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface ViewTournamentModalProps {
    isOpen: boolean;
    onClose: () => void;
    tournament: Tournament | null;
    onEdit?: (t: Tournament) => void;
}

export function ViewTournamentModal({ isOpen, onClose, tournament, onEdit }: ViewTournamentModalProps) {
    if (!isOpen || !tournament) return null;

    const venueDisplay =
        typeof tournament.venue === "object" && tournament.venue !== null
            ? `${tournament.venue.name}, ${tournament.venue.city} ${tournament.venue.state ? `(${tournament.venue.state})` : ""}`
            : tournament.venue || "Venue TBA";

    const formatCurrency = (val?: number | string) => {
        if (!val) return "₹0";
        const num = Number(val);
        return isNaN(num) ? String(val) : `₹${num.toLocaleString("en-IN")}`;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Hero */}
                <div className="relative px-6 pt-6 pb-5 border-b border-slate-100 dark:border-border bg-gradient-to-br from-amber-500/10 via-sky-500/5 to-white dark:from-muted/40 dark:to-card">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-white/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    <div className="flex items-start gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-600 text-white font-extrabold text-2xl shadow-md">
                            🏆
                        </div>

                        <div className="flex-1 min-w-0 pr-8">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-950/60 px-2.5 py-0.5 text-[10px] font-extrabold text-amber-700 dark:text-amber-300 uppercase tracking-wider border border-amber-300/60">
                                    <Award className="h-3 w-3" />
                                    {tournament.level || "NATIONAL"} CHAMPIONSHIP
                                </span>

                                <span
                                    className={cn(
                                        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold border",
                                        tournament.status === "ONGOING"
                                            ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300"
                                            : tournament.status === "PUBLISHED"
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300"
                                                : "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300"
                                    )}
                                >
                                    ● {tournament.status.replace("_", " ")}
                                </span>
                            </div>

                            <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-foreground tracking-tight mt-1.5">
                                {tournament.name || tournament.title}
                            </h2>

                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                                <span>{venueDisplay}</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Body Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
                    {/* Key Metrics Grid */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="p-3.5 rounded-2xl border border-amber-200/60 dark:border-amber-900/40 bg-amber-50/30 dark:bg-amber-950/10 space-y-0.5">
                            <span className="text-[10px] text-amber-700/80 dark:text-amber-400 font-bold uppercase tracking-wider">
                                Total Prize Pool
                            </span>
                            <p className="text-lg font-black text-slate-900 dark:text-foreground font-heading">
                                {formatCurrency(tournament.prizePool)}
                            </p>
                        </div>

                        <div className="p-3.5 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                Entry Fee / Draw
                            </span>
                            <p className="text-lg font-black text-slate-900 dark:text-foreground font-heading">
                                {formatCurrency(tournament.entryFee)}
                            </p>
                        </div>

                        <div className="p-3.5 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                                Draw Capacity
                            </span>
                            <p className="text-lg font-black text-slate-900 dark:text-foreground font-heading">
                                {tournament.maxParticipants || 64} Slots
                            </p>
                        </div>
                    </div>

                    {/* Dates & Timeline */}
                    <div className="p-4 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-3">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-sky-500" />
                            <span>Event Schedule & Deadlines</span>
                        </h3>

                        <div className="grid grid-cols-3 gap-3">
                            <div>
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">Tournament Starts</span>
                                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                                    {formatDate(tournament.startDate, "medium")}
                                </p>
                            </div>

                            <div>
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">Tournament Ends</span>
                                <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                                    {formatDate(tournament.endDate, "medium")}
                                </p>
                            </div>

                            <div>
                                <span className="text-[10px] text-slate-400 font-semibold uppercase">Registration Cutoff</span>
                                <p className="font-bold text-amber-600 dark:text-amber-400 mt-0.5">
                                    {tournament.registrationDeadline ? formatDate(tournament.registrationDeadline, "medium") : "Until Draw"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Description */}
                    {tournament.description && (
                        <div className="space-y-1.5">
                            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                Tournament Description & Format
                            </h3>
                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50/50 dark:bg-muted/20 p-3.5 rounded-2xl border border-slate-100 dark:border-border">
                                {tournament.description}
                            </p>
                        </div>
                    )}

                    {/* Rules */}
                    {tournament.rules && (
                        <div className="space-y-1.5">
                            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                                <FileText className="h-3.5 w-3.5 text-slate-400" />
                                <span>Sanction Regulations & Guidelines</span>
                            </h3>
                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed bg-slate-50/30 dark:bg-muted/10 p-3.5 rounded-2xl border border-slate-100 dark:border-border font-mono">
                                {tournament.rules}
                            </p>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between p-4 border-t border-slate-100 dark:border-border bg-slate-50/50 dark:bg-muted/20">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-9 px-4 text-xs font-bold rounded-xl cursor-pointer"
                    >
                        Close
                    </Button>

                    {onEdit && (
                        <Button
                            type="button"
                            onClick={() => {
                                onClose();
                                onEdit(tournament);
                            }}
                            className="h-9 px-4 text-xs font-bold rounded-xl bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer"
                        >
                            Edit Tournament
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
