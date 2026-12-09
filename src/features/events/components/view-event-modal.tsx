// src/features/events/components/view-event-modal.tsx
import { X, Layers, Trophy, Gauge, Target, Users, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EventItem } from "../events.types";

interface ViewEventModalProps {
    event: EventItem | null;
    onClose: () => void;
    onEdit?: (event: EventItem) => void;
}

export function ViewEventModal({ event, onClose, onEdit }: ViewEventModalProps) {
    if (!event) return null;

    const sportName =
        typeof event.sport === "object"
            ? event.sport.name
            : event.sportName || "Master Sport";

    const getFormatBadge = (format: string) => {
        switch (format) {
            case "INDIVIDUAL":
                return "👤 Individual (Singles)";
            case "DOUBLES":
                return "👥 Doubles (Pairs)";
            case "TEAM":
                return "🛡️ Team (Group)";
            default:
                return format;
        }
    };

    const getGenderBadge = (gender: string) => {
        switch (gender) {
            case "MALE":
                return { label: "Men Only", bg: "bg-blue-50 text-blue-700 border-blue-200" };
            case "FEMALE":
                return { label: "Women Only", bg: "bg-pink-50 text-pink-700 border-pink-200" };
            case "MIXED":
                return { label: "Mixed Group", bg: "bg-purple-50 text-purple-700 border-purple-200" };
            default:
                return { label: "Open (All)", bg: "bg-slate-100 text-slate-700 border-slate-200" };
        }
    };

    const genderBadge = getGenderBadge(event.gender);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/60 dark:bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                            <Layers className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                {event.title}
                            </h2>
                            <p className="text-xs text-slate-500">
                                Event under <span className="font-bold text-slate-700 dark:text-slate-300">{sportName}</span>
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted transition-colors cursor-pointer"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4 text-xs">
                    {/* Top Status & Parent Sport */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        <div className="flex items-center gap-2">
                            <Trophy className="h-4 w-4 text-purple-600" />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Sport: {sportName}</span>
                        </div>
                        {event.isActive ? (
                            <span className="rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                                ● Active
                            </span>
                        ) : (
                            <span className="rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                                ● Inactive
                            </span>
                        )}
                    </div>

                    {/* Grid Information */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                <Users className="h-3 w-3" /> Participation Format
                            </span>
                            <p className="font-bold text-slate-800 dark:text-slate-200">
                                {getFormatBadge(event.format)}
                            </p>
                        </div>

                        <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                Gender Group
                            </span>
                            <div>
                                <span className={`px-2 py-0.5 rounded-full font-bold border text-[11px] ${genderBadge.bg}`}>
                                    {genderBadge.label}
                                </span>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                <Target className="h-3 w-3" /> Scoring Criteria
                            </span>
                            <p className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                                {event.resultType.toLowerCase()} ({event.resultType === "TIME" ? "Lowest wins" : "Highest wins"})
                            </p>
                        </div>

                        <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                <Gauge className="h-3 w-3" /> Unit
                            </span>
                            <p className="font-mono font-bold text-slate-800 dark:text-slate-200">
                                {event.unit || "N/A"}
                            </p>
                        </div>
                    </div>

                    {/* Description */}
                    {event.description && (
                        <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-1">
                            <span className="text-[10px] uppercase font-bold text-slate-400">Rules & Notes</span>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                                {event.description}
                            </p>
                        </div>
                    )}

                    {/* Timestamp */}
                    {event.createdAt && (
                        <div className="flex items-center gap-1.5 text-slate-400 text-[11px] pt-1">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Created: {new Date(event.createdAt).toLocaleDateString()}</span>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="border-t border-slate-100 dark:border-border px-6 py-3 bg-slate-50/60 dark:bg-muted/30 flex justify-end gap-2">
                    {onEdit && (
                        <Button
                            size="sm"
                            onClick={() => {
                                onClose();
                                onEdit(event);
                            }}
                            className="h-9 px-4 text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-xl cursor-pointer"
                        >
                            Edit Event
                        </Button>
                    )}
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={onClose}
                        className="h-9 px-4 text-xs font-bold rounded-xl cursor-pointer"
                    >
                        Close
                    </Button>
                </div>
            </div>
        </div>
    );
}
