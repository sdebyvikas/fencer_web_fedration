
import { useState } from "react";
import { Search, Swords, Eye, Loader2, Award, CheckCircle2, XCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useFederationMatches, Match } from "@/features/matches";
import { ViewMatchModal } from "./view-match-modal";
import { formatDate, cn } from "@/lib/utils";

export function MatchesTab() {
    const [search, setSearch] = useState("");
    const [resultFilter, setResultFilter] = useState<string>("ALL");
    const [typeFilter, setTypeFilter] = useState<string>("ALL");
    const [viewingMatch, setViewingMatch] = useState<Match | null>(null);

    const { data, isLoading } = useFederationMatches();
    const matches: Match[] = data?.matches || [];

    const filtered = matches.filter((m: Match) => {
        const nameMatch =
            `${m.firstName} ${m.lastName}`.toLowerCase().includes(search.toLowerCase()) ||
            (m.opponentName && m.opponentName.toLowerCase().includes(search.toLowerCase()));

        const resultMatch = resultFilter === "ALL" || m.result === resultFilter;
        const typeMatch = typeFilter === "ALL" || m.type === typeFilter;

        return nameMatch && resultMatch && typeMatch;
    });

    const totalWins = matches.filter((m: Match) => m.result === "WIN").length;
    const totalLosses = matches.filter((m: Match) => m.result === "LOSS").length;
    const totalDraws = matches.filter((m: Match) => m.result === "DRAW").length;

    return (
        <div className="space-y-6">
            {/* 1. Matches KPI Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold">
                        <Swords className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground">Total Matches</p>
                        <p className="text-xl font-extrabold text-foreground font-heading">{matches.length}</p>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 font-bold">
                        <CheckCircle2 className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground">Wins Recorded</p>
                        <p className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-heading">{totalWins}</p>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/10 text-rose-600 font-bold">
                        <XCircle className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground">Losses</p>
                        <p className="text-xl font-extrabold text-rose-600 dark:text-rose-400 font-heading">{totalLosses}</p>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-card border border-border shadow-xs flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 font-bold">
                        <Award className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-xs font-semibold text-muted-foreground">Draws</p>
                        <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 font-heading">{totalDraws}</p>
                    </div>
                </div>
            </div>

            {/* 2. Filters */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
                <div className="relative flex-1 w-full">
                    <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                        placeholder="Search matches by player or opponent name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9.5 h-10 rounded-xl bg-card text-xs"
                    />
                </div>

                <select
                    value={resultFilter}
                    onChange={(e) => setResultFilter(e.target.value)}
                    className="h-10 rounded-xl border border-border bg-card px-3 text-xs font-medium cursor-pointer"
                >
                    <option value="ALL">All Results</option>
                    <option value="WIN">Wins Only</option>
                    <option value="LOSS">Losses Only</option>
                    <option value="DRAW">Draws Only</option>
                </select>

                <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="h-10 rounded-xl border border-border bg-card px-3 text-xs font-medium cursor-pointer"
                >
                    <option value="ALL">All Match Types</option>
                    <option value="QUICK">Quick Matches</option>
                    <option value="PRACTICE">Practice Matches</option>
                </select>
            </div>

            {/* 3. Matches List */}
            {isLoading ? (
                <div className="flex flex-col items-center justify-center py-20 bg-card rounded-2xl border border-border">
                    <Loader2 className="h-8 w-8 animate-spin text-primary mb-2" />
                    <p className="text-xs text-muted-foreground">Loading matches feed...</p>
                </div>
            ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 bg-card rounded-2xl border border-border text-center p-6 space-y-2">
                    <Swords className="h-10 w-10 text-muted-foreground mb-1" />
                    <h3 className="text-base font-bold text-foreground">No Matches Found</h3>
                    <p className="text-xs text-muted-foreground">
                        No match records match your current filter.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-3">
                    {filtered.map((match: Match) => {
                        const isWin = match.result === "WIN";
                        const isLoss = match.result === "LOSS";

                        return (
                            <Card
                                key={match._id}
                                className="rounded-2xl border border-border bg-card p-4 shadow-2xs hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div
                                        className={cn(
                                            "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-black text-sm",
                                            isWin && "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30",
                                            isLoss && "bg-rose-500/15 text-rose-600 dark:text-rose-400 border border-rose-500/30",
                                            !isWin && !isLoss && "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                                        )}
                                    >
                                        {match.playerScore ?? 0} - {match.opponentScore ?? 0}
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-extrabold text-sm text-foreground">
                                                {match.firstName} {match.lastName}
                                            </span>
                                            <span className="text-xs text-muted-foreground font-medium">vs</span>
                                            <span className="font-semibold text-sm text-muted-foreground">
                                                {match.opponentName || "Opponent"}
                                            </span>
                                            <span
                                                className={cn(
                                                    "rounded-md px-2 py-0.5 text-[10px] font-bold uppercase",
                                                    isWin && "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
                                                    isLoss && "bg-rose-500/15 text-rose-600 dark:text-rose-400",
                                                    !isWin && !isLoss && "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                                                )}
                                            >
                                                {match.result}
                                            </span>
                                        </div>

                                        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-2">
                                            <span className="font-medium text-primary">{match.type} MATCH</span>
                                            <span>•</span>
                                            <span>📅 {formatDate(match.playedAt)}</span>
                                            <span>•</span>
                                            <span>Sport: {match.sportName}</span>
                                        </p>
                                    </div>
                                </div>

                                <Button
                                    onClick={() => setViewingMatch(match)}
                                    variant="outline"
                                    size="sm"
                                    className="h-8 rounded-xl text-xs font-semibold gap-1.5 shrink-0"
                                >
                                    <Eye className="h-3.5 w-3.5 text-primary" />
                                    <span>View Details</span>
                                </Button>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Details Modal */}
            <ViewMatchModal
                isOpen={!!viewingMatch}
                onClose={() => setViewingMatch(null)}
                match={viewingMatch}
            />
        </div>
    );
}
