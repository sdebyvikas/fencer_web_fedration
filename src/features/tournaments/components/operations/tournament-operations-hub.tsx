import { useState } from "react";
import {
    Trophy,
    Users,
    GitBranch,
    Shield,
    ArrowLeft,
    Sparkles,
    Calendar,
    Award,
    CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Tournament } from "../../tournaments.types";
import { TournamentSeedingManager } from "./tournament-seeding-manager";
import { TournamentGroupCreator } from "./tournament-group-creator";
import { TournamentKnockoutBracket } from "./tournament-knockout-bracket";

interface TournamentOperationsHubProps {
    tournament: Tournament | null;
    onBack: () => void;
}

export function TournamentOperationsHub({
    tournament,
    onBack,
}: TournamentOperationsHubProps) {
    const [activeTab, setActiveTab] = useState<"SEEDING" | "GROUPS" | "BRACKET">("SEEDING");

    return (
        <div className="space-y-6 font-sans">
            {/* Top Bar with Back Button & Tab Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-border pb-4">
                <div className="flex items-center gap-3">
                    <Button
                        variant="outline"
                        onClick={onBack}
                        className="h-9 px-3 rounded-xl border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer gap-1.5"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        <span>Back to Tournaments</span>
                    </Button>

                    <div>
                        <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-extrabold text-[10px] border border-indigo-200">
                                Operations & Draw Center
                            </span>
                            <span className="text-xs text-slate-400 font-bold">
                                {tournament?.code || "NC-2027-001"}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Operations Navigation Tabs */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold">
                    <button
                        onClick={() => setActiveTab("SEEDING")}
                        className={cn(
                            "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer",
                            activeTab === "SEEDING"
                                ? "bg-white dark:bg-card text-indigo-600 dark:text-indigo-400 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        )}
                    >
                        <Award className="h-3.5 w-3.5" />
                        <span>1. Seeding Management</span>
                    </button>

                    <button
                        onClick={() => setActiveTab("GROUPS")}
                        className={cn(
                            "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer",
                            activeTab === "GROUPS"
                                ? "bg-white dark:bg-card text-indigo-600 dark:text-indigo-400 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        )}
                    >
                        <Users className="h-3.5 w-3.5" />
                        <span>2. Group Creation</span>
                    </button>

                    <button
                        onClick={() => setActiveTab("BRACKET")}
                        className={cn(
                            "flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer",
                            activeTab === "BRACKET"
                                ? "bg-white dark:bg-card text-indigo-600 dark:text-indigo-400 shadow-xs"
                                : "text-slate-500 hover:text-slate-800"
                        )}
                    >
                        <GitBranch className="h-3.5 w-3.5" />
                        <span>3. Knockout Draw & Results</span>
                    </button>
                </div>
            </div>

            {/* Active Sub View */}
            {activeTab === "SEEDING" && (
                <TournamentSeedingManager
                    tournament={tournament}
                    onProceedToGroups={() => setActiveTab("GROUPS")}
                    onProceedToDraws={() => setActiveTab("BRACKET")}
                />
            )}

            {activeTab === "GROUPS" && (
                <TournamentGroupCreator
                    tournament={tournament}
                    onProceedToDraws={() => setActiveTab("BRACKET")}
                    onBackToSeeding={() => setActiveTab("SEEDING")}
                />
            )}

            {activeTab === "BRACKET" && (
                <TournamentKnockoutBracket
                    tournament={tournament}
                    onBackToGroups={() => setActiveTab("GROUPS")}
                />
            )}
        </div>
    );
}
