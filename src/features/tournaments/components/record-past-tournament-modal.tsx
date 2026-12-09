import { useState } from "react";
import {
    X,
    Trophy,
    Calendar,
    MapPin,
    Upload,
    FileSpreadsheet,
    FileText,
    CheckCircle2,
    Sparkles,
    Medal,
    Download,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { TournamentLevel } from "../tournaments.types";
import { useCreateTournament } from "../use-tournaments";

interface RecordPastTournamentModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function RecordPastTournamentModal({
    isOpen,
    onClose,
}: RecordPastTournamentModalProps) {
    const createMutation = useCreateTournament();

    // Form State
    const [name, setName] = useState("");
    const [sport, setSport] = useState("Badminton");
    const [level, setLevel] = useState<TournamentLevel>("NATIONAL");
    const [gender, setGender] = useState("Male");
    const [event, setEvent] = useState("Men Singles");
    const [category, setCategory] = useState("U17");
    const [completedDate, setCompletedDate] = useState("2025-11-20");
    const [venue, setVenue] = useState("");
    const [participantsCount, setParticipantsCount] = useState("32");

    // Podium State
    const [championName, setChampionName] = useState("Rahul Sharma");
    const [championState, setChampionState] = useState("Delhi");
    const [championPoints, setChampionPoints] = useState("1000");

    const [runnerUpName, setRunnerUpName] = useState("Aman Kumar");
    const [runnerUpState, setRunnerUpState] = useState("Punjab");
    const [runnerUpPoints, setRunnerUpPoints] = useState("700");

    const [bronzeName, setBronzeName] = useState("Neha Verma");
    const [bronzeState, setBronzeState] = useState("Haryana");
    const [bronzePoints, setBronzePoints] = useState("450");

    const [uploadedFile, setUploadedFile] = useState<string | null>(null);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Please enter the tournament name");
            return;
        }

        try {
            await createMutation.mutateAsync({
                name: name.trim(),
                description: `Historical / Past tournament completed on ${completedDate}. Official results archived.`,
                venue: venue.trim() || "National Sports Arena",
                startDate: new Date(completedDate).toISOString(),
                endDate: new Date(completedDate).toISOString(),
                status: "COMPLETED",
                level: level,
                prizePool: 250000,
                maxParticipants: Number(participantsCount) || 32,
                isHistorical: true,
                podium: {
                    champion: {
                        playerName: championName,
                        state: championState,
                        pointsAwarded: Number(championPoints) || 1000,
                        position: "CHAMPION",
                    },
                    runnerUp: {
                        playerName: runnerUpName,
                        state: runnerUpState,
                        pointsAwarded: Number(runnerUpPoints) || 700,
                        position: "RUNNER_UP",
                    },
                    jointThird: [
                        {
                            playerName: bronzeName,
                            state: bronzeState,
                            pointsAwarded: Number(bronzePoints) || 450,
                            position: "THIRD",
                        },
                    ],
                },
            });

            toast.success(`Past Tournament "${name}" recorded and archived successfully! Leaderboard updated.`);
            onClose();
        } catch (err: any) {
            toast.error(err?.message || "Failed to record past tournament");
        }
    };

    const handleDownloadTemplate = () => {
        toast.info("Downloading official tournament results Excel template (.xlsx)...");
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* 1. Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 font-bold">
                            <Trophy className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                Record Past Tournament & Upload Results
                            </h2>
                            <p className="text-xs text-slate-500">
                                Enter historical or external tournament results to credit athlete ranking points.
                            </p>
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
                <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6 text-xs">
                    {/* Section 1: Tournament Basic Info */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                1. Tournament Details (Historical Event)
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-extrabold text-[10px] uppercase">
                                ● Status: Completed
                            </span>
                        </div>

                        <div className="space-y-1">
                            <label className="font-semibold text-slate-700 dark:text-slate-300">
                                Tournament Name <span className="text-rose-500">*</span>
                            </label>
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. 34th National Senior Championship 2025"
                                className="h-10 text-xs rounded-xl"
                                required
                            />
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">Sport</label>
                                <select
                                    value={sport}
                                    onChange={(e) => setSport(e.target.value)}
                                    className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none"
                                >
                                    <option value="Badminton">Badminton</option>
                                    <option value="Archery">Archery</option>
                                    <option value="Shooting">Shooting</option>
                                    <option value="Table Tennis">Table Tennis</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">Level</label>
                                <select
                                    value={level}
                                    onChange={(e) => setLevel(e.target.value as TournamentLevel)}
                                    className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none"
                                >
                                    <option value="NATIONAL">National</option>
                                    <option value="STATE">State Level</option>
                                    <option value="DISTRICT">District</option>
                                    <option value="OPEN">Open Championship</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">Gender</label>
                                <select
                                    value={gender}
                                    onChange={(e) => setGender(e.target.value)}
                                    className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none"
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Mixed">Mixed</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">Category</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full h-10 px-3 rounded-xl border border-slate-200 dark:border-border bg-slate-50/50 dark:bg-card text-xs font-semibold focus:outline-none"
                                >
                                    <option value="U13">U13</option>
                                    <option value="U17">U17</option>
                                    <option value="U19">U19</option>
                                    <option value="Senior">Senior</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">
                                    Conducted Date <span className="text-rose-500">*</span>
                                </label>
                                <Input
                                    type="date"
                                    value={completedDate}
                                    onChange={(e) => setCompletedDate(e.target.value)}
                                    className="h-10 text-xs rounded-xl"
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="font-semibold text-slate-700 dark:text-slate-300">
                                    Venue / City
                                </label>
                                <Input
                                    value={venue}
                                    onChange={(e) => setVenue(e.target.value)}
                                    placeholder="e.g. Kanteerava Indoor Stadium, Bengaluru"
                                    className="h-10 text-xs rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Direct Podium & Medalists Entry */}
                    <div className="space-y-3 pt-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                            2. 🏅 Podium & Medalists Direct Entry
                        </h3>

                        {/* 1st Place / Gold */}
                        <div className="p-3.5 rounded-2xl bg-amber-50/50 dark:bg-amber-950/30 border border-amber-200/70 space-y-2">
                            <div className="flex items-center gap-2 font-extrabold text-amber-800 dark:text-amber-300">
                                <span className="text-base">🥇</span>
                                <span>1st Place / Champion (Gold Medalist)</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <Input
                                    value={championName}
                                    onChange={(e) => setChampionName(e.target.value)}
                                    placeholder="Champion Athlete Name"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                    required
                                />
                                <Input
                                    value={championState}
                                    onChange={(e) => setChampionState(e.target.value)}
                                    placeholder="State (e.g. Delhi)"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                    required
                                />
                                <div className="relative">
                                    <Input
                                        type="number"
                                        value={championPoints}
                                        onChange={(e) => setChampionPoints(e.target.value)}
                                        placeholder="Points (+1000)"
                                        className="h-9 text-xs rounded-lg bg-white dark:bg-card pr-10"
                                        required
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                                        PTS
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* 2nd Place / Silver */}
                        <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-border space-y-2">
                            <div className="flex items-center gap-2 font-extrabold text-slate-700 dark:text-slate-300">
                                <span className="text-base">🥈</span>
                                <span>2nd Place / Runner-up (Silver Medalist)</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <Input
                                    value={runnerUpName}
                                    onChange={(e) => setRunnerUpName(e.target.value)}
                                    placeholder="Runner-up Athlete Name"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                />
                                <Input
                                    value={runnerUpState}
                                    onChange={(e) => setRunnerUpState(e.target.value)}
                                    placeholder="State (e.g. Punjab)"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                />
                                <div className="relative">
                                    <Input
                                        type="number"
                                        value={runnerUpPoints}
                                        onChange={(e) => setRunnerUpPoints(e.target.value)}
                                        placeholder="Points (+700)"
                                        className="h-9 text-xs rounded-lg bg-white dark:bg-card pr-10"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                                        PTS
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* 3rd Place / Bronze */}
                        <div className="p-3.5 rounded-2xl bg-amber-900/5 dark:bg-amber-950/20 border border-amber-800/20 space-y-2">
                            <div className="flex items-center gap-2 font-extrabold text-amber-900 dark:text-amber-400">
                                <span className="text-base">🥉</span>
                                <span>3rd Place / Semi-Finalist (Bronze Medalist)</span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <Input
                                    value={bronzeName}
                                    onChange={(e) => setBronzeName(e.target.value)}
                                    placeholder="Bronze Medalist Athlete Name"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                />
                                <Input
                                    value={bronzeState}
                                    onChange={(e) => setBronzeState(e.target.value)}
                                    placeholder="State (e.g. Haryana)"
                                    className="h-9 text-xs rounded-lg bg-white dark:bg-card"
                                />
                                <div className="relative">
                                    <Input
                                        type="number"
                                        value={bronzePoints}
                                        onChange={(e) => setBronzePoints(e.target.value)}
                                        placeholder="Points (+450)"
                                        className="h-9 text-xs rounded-lg bg-white dark:bg-card pr-10"
                                    />
                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-400">
                                        PTS
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Bulk Results Excel / CSV Upload */}
                    <div className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                3. Bulk Standings Sheet & Gazette PDF (Optional)
                            </h3>
                            <button
                                type="button"
                                onClick={handleDownloadTemplate}
                                className="text-xs font-bold text-indigo-600 hover:underline flex items-center gap-1 cursor-pointer"
                            >
                                <Download className="h-3.5 w-3.5" />
                                <span>Download Excel Template</span>
                            </button>
                        </div>

                        <div className="border-2 border-dashed border-slate-200 dark:border-border rounded-2xl p-6 text-center hover:border-indigo-400 transition-colors bg-slate-50/40 dark:bg-muted/10 space-y-2">
                            <div className="flex h-10 w-10 mx-auto items-center justify-center rounded-2xl bg-indigo-50 text-[#4f46e5]">
                                <FileSpreadsheet className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="font-bold text-slate-800 dark:text-slate-200">
                                    {uploadedFile || "Drag & drop Excel (.xlsx, .csv) or Official Gazette PDF here"}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-0.5">
                                    Upload match scorecards, participant rankings, or federation notification document
                                </p>
                            </div>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => {
                                    setUploadedFile("National_Championship_2025_Final_Results.xlsx (420 KB)");
                                    toast.success("Excel Results Sheet parsed successfully!");
                                }}
                                className="h-8 px-4 text-xs font-bold rounded-xl cursor-pointer"
                            >
                                <Upload className="h-3.5 w-3.5 mr-1.5" />
                                <span>Browse Files</span>
                            </Button>
                        </div>
                    </div>

                    {/* 3. Modal Actions */}
                    <div className="flex items-center justify-between border-t border-slate-100 dark:border-border pt-4">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-10 px-5 rounded-xl font-bold border-slate-200 hover:bg-slate-100 text-slate-700 cursor-pointer"
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={createMutation.isPending}
                            className="h-10 px-6 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white cursor-pointer shadow-md gap-2"
                        >
                            <Sparkles className="h-4 w-4" />
                            <span>Save & Archive Past Tournament</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
