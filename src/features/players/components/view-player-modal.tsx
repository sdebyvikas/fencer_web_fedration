import { useState } from "react";
import {
    X,
    User,
    Mail,
    Phone,
    Calendar,
    MapPin,
    ShieldCheck,
    Award,
    Copy,
    Check,
    Home,
    Users,
    Clock,
    Sparkles,
    FileCheck2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Player, Athlete } from "../players.types";
import { useStatesList } from "../use-players";
import { toast } from "sonner";
import { cn, formatDate, formatDobWithAge } from "@/lib/utils";

interface ViewPlayerModalProps {
    isOpen: boolean;
    onClose: () => void;
    player: Player | null;
    athlete?: Athlete | null;
}

export function ViewPlayerModal({ isOpen, onClose, player, athlete }: ViewPlayerModalProps) {
    const [copiedId, setCopiedId] = useState(false);
    const [copiedAadhaar, setCopiedAadhaar] = useState(false);

    // 📡 Lookup States
    const { data: statesList = [] } = useStatesList();

    if (!isOpen || !player) return null;

    // Copy helper
    const copyToClipboard = (text: string, type: "ID" | "AADHAAR") => {
        navigator.clipboard.writeText(text);
        if (type === "ID") {
            setCopiedId(true);
            setTimeout(() => setCopiedId(false), 2000);
            toast.success("Player ID copied to clipboard");
        } else {
            setCopiedAadhaar(true);
            setTimeout(() => setCopiedAadhaar(false), 2000);
            toast.success("Aadhaar Number copied to clipboard");
        }
    };

    // 🏛️ State Association Name Resolver
    const getStateDisplay = () => {
        if (typeof player.state === "object" && player.state !== null && (player.state as any).name) {
            return `${(player.state as any).name} (${(player.state as any).code || ""})`;
        }

        const stateId = typeof player.state === "string" ? player.state : player.stateId;
        if (!stateId) return "Not Assigned";

        // Match with loaded states
        const matched = statesList.find((s: any) => s._id === stateId || s.id === stateId);
        if (matched) {
            return `${matched.name} (${matched.code})`;
        }

        // If it's a 24-char raw mongo hex id that hasn't loaded yet
        if (/^[0-9a-fA-F]{24}$/.test(stateId)) {
            return "State Association";
        }

        return stateId;
    };

    const isAthlete = player.isAthlete || !!athlete;
    const athleteSource = athlete?.source;
    const athleteNotes = athlete?.notes;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header / Hero Banner */}
                <div className="relative px-6 pt-6 pb-5 border-b border-slate-100 dark:border-border bg-gradient-to-br from-slate-50 via-sky-50/40 to-white dark:from-muted/40 dark:to-card">
                    <button
                        onClick={onClose}
                        className="absolute top-5 right-5 rounded-full p-2 text-slate-400 hover:text-slate-600 hover:bg-white/80 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>

                    <div className="flex items-start gap-4">
                        {/* Player Avatar */}
                        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white font-extrabold text-xl shadow-md">
                            {player.firstName?.charAt(0)}
                            {player.lastName?.charAt(0)}
                            {isAthlete && (
                                <div
                                    className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-amber-400 text-amber-950 shadow-xs border-2 border-white dark:border-card"
                                    title="Certified Athlete"
                                >
                                    <Award className="h-3.5 w-3.5" />
                                </div>
                            )}
                        </div>

                        {/* Main Profile Info */}
                        <div className="flex-1 min-w-0 pr-8">
                            <div className="flex flex-wrap items-center gap-2">
                                <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-foreground tracking-tight truncate">
                                    {player.firstName} {player.lastName}
                                </h2>

                                {/* Status Badges */}
                                <div className="flex items-center gap-1.5 flex-wrap">
                                    {isAthlete ? (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/80 dark:bg-amber-950/60 px-2.5 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300 border border-amber-300/60">
                                            <Sparkles className="h-3 w-3 text-amber-500" />
                                            <span>Certified Athlete</span>
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                                            <span>Standard Player</span>
                                        </span>
                                    )}

                                    <span
                                        className={cn(
                                            "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold border",
                                            player.status === "ACTIVE"
                                                ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300"
                                                : "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300"
                                        )}
                                    >
                                        <span
                                            className={cn(
                                                "h-1.5 w-1.5 rounded-full",
                                                player.status === "ACTIVE" ? "bg-emerald-500" : "bg-rose-500"
                                            )}
                                        />
                                        {player.status}
                                    </span>
                                </div>
                            </div>

                            {/* Contact meta */}
                            <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-slate-500 dark:text-slate-400">
                                <span className="flex items-center gap-1 font-mono">
                                    <Mail className="h-3.5 w-3.5 text-slate-400" />
                                    {player.email}
                                </span>

                                {player.phone && (
                                    <span className="flex items-center gap-1 font-mono">
                                        <Phone className="h-3.5 w-3.5 text-slate-400" />
                                        {player.phone}
                                    </span>
                                )}

                                <button
                                    type="button"
                                    onClick={() => copyToClipboard(player._id || player.id || "", "ID")}
                                    className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 bg-white/70 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700 cursor-pointer"
                                    title="Click to copy System ID"
                                >
                                    <span className="font-mono">ID: {(player._id || player.id || "").slice(-8)}</span>
                                    {copiedId ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scrollable Content Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
                    {/* Section 1: Demographics & Personal Info */}
                    <div className="space-y-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-sky-500" />
                            <span>Personal & Demographic Profile</span>
                        </h3>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <Calendar className="h-3 w-3 text-slate-400" /> Date of Birth
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">
                                    {formatDobWithAge(player.dob)}
                                </p>
                            </div>

                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <User className="h-3 w-3 text-slate-400" /> Gender
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                                    {player.gender ? player.gender.toLowerCase() : "-"}
                                </p>
                            </div>

                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <Users className="h-3 w-3 text-slate-400" /> Father's Name
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">
                                    {player.fatherName || "-"}
                                </p>
                            </div>

                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <Users className="h-3 w-3 text-slate-400" /> Mother's Name
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">
                                    {player.motherName || "-"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Section 2: Address & Association */}
                    <div className="space-y-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-sky-500" />
                            <span>Location & State Association</span>
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <Home className="h-3 w-3 text-slate-400" /> State Association
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">{getStateDisplay()}</p>
                            </div>

                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <MapPin className="h-3 w-3 text-slate-400" /> City & District
                                </span>
                                <p className="font-bold text-slate-800 dark:text-slate-200">{player.city || "-"}</p>
                            </div>

                            <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                <span className="text-[10px] text-slate-400 font-semibold uppercase flex items-center gap-1">
                                    <MapPin className="h-3 w-3 text-slate-400" /> PIN Code
                                </span>
                                <p className="font-bold font-mono text-slate-800 dark:text-slate-200">{player.pincode || "-"}</p>
                            </div>

                            {player.address && (
                                <div className="p-3 rounded-2xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5 sm:col-span-3">
                                    <span className="text-[10px] text-slate-400 font-semibold uppercase">
                                        Full Residential Address
                                    </span>
                                    <p className="font-medium text-slate-700 dark:text-slate-300">{player.address}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Section 3: Identity & Aadhaar Verification */}
                    <div className="space-y-2">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                            <span>Government Identity & Verification</span>
                        </h3>

                        <div className="p-3.5 rounded-2xl border border-emerald-100 dark:border-emerald-950/40 bg-emerald-50/40 dark:bg-emerald-950/20 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/60 dark:text-emerald-300">
                                    <FileCheck2 className="h-5 w-5" />
                                </div>
                                <div>
                                    <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold uppercase tracking-wider">
                                        Aadhaar Identification Number
                                    </p>
                                    <p className="font-mono text-sm font-black text-slate-900 dark:text-slate-100">
                                        {player.aadhaarNumber
                                            ? player.aadhaarNumber.replace(/(\d{4})(\d{4})(\d{4})/, "$1 $2 $3")
                                            : "Not Provided"}
                                    </p>
                                </div>
                            </div>

                            {player.aadhaarNumber && (
                                <button
                                    type="button"
                                    onClick={() => copyToClipboard(player.aadhaarNumber!, "AADHAAR")}
                                    className="flex items-center gap-1 text-xs text-emerald-700 dark:text-emerald-300 hover:text-emerald-900 bg-white dark:bg-slate-800 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800 shadow-2xs cursor-pointer"
                                >
                                    {copiedAadhaar ? (
                                        <>
                                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                                            <span className="font-semibold text-[11px]">Copied</span>
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="h-3.5 w-3.5" />
                                            <span className="font-semibold text-[11px]">Copy Aadhaar</span>
                                        </>
                                    )}
                                </button>
                            )}
                        </div>
                    </div>

                    {/* Section 4: Certified Athlete Endorsement (If certified) */}
                    {isAthlete && (
                        <div className="space-y-2">
                            <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                <Award className="h-3.5 w-3.5 text-amber-500" />
                                <span>Federation Athlete Certification & Licensing</span>
                            </h3>

                            <div className="p-4 rounded-2xl border border-amber-200/70 dark:border-amber-900/40 bg-amber-50/40 dark:bg-amber-950/20 space-y-3">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <span className="text-[10px] text-amber-800/70 dark:text-amber-400 font-semibold uppercase">
                                            Selection Channel
                                        </span>
                                        <p className="font-bold text-slate-900 dark:text-slate-100 font-mono mt-0.5">
                                            {athleteSource || "FEDERATION_DIRECT"}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-[10px] text-amber-800/70 dark:text-amber-400 font-semibold uppercase">
                                            License Status
                                        </span>
                                        <p className="font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                                            ● {athlete?.status || "ACTIVE"}
                                        </p>
                                    </div>
                                </div>

                                {athleteNotes && (
                                    <div className="pt-2 border-t border-amber-200/50 dark:border-amber-900/30">
                                        <span className="text-[10px] text-amber-800/70 dark:text-amber-400 font-semibold uppercase">
                                            Endorsement & Performance Notes
                                        </span>
                                        <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-0.5 bg-white/60 dark:bg-slate-800/60 p-2.5 rounded-xl border border-amber-100 dark:border-amber-900/40">
                                            "{athleteNotes}"
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Section 5: Timestamps */}
                    <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-100 dark:border-border text-[11px] text-slate-400">
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            Registered: {formatDate(player.createdAt, "medium")}
                        </span>

                        {player.updatedAt && (
                            <span>
                                Last Updated: {formatDate(player.updatedAt, "medium")}
                            </span>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end p-4 border-t border-slate-100 dark:border-border bg-slate-50/50 dark:bg-muted/20">
                    <Button onClick={onClose} variant="outline" className="h-9 px-5 text-xs font-bold rounded-xl cursor-pointer">
                        Close Profile
                    </Button>
                </div>
            </div>
        </div>
    );
}
