// src/features/events/components/add-event-modal.tsx
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Layers, Trophy, Gauge, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { eventFormSchema, type EventFormValues } from "../events.schema";
import type { EventItem } from "../events.types";
import type { Sport } from "@/features/sports";

interface AddEventModalProps {
    isOpen: boolean;
    onClose: () => void;
    sportsList: Sport[];
    selectedSportId?: string;
    eventToEdit?: EventItem | null;
    onSubmitSuccess: (data: EventFormValues, id?: string) => Promise<void> | void;
    isLoading?: boolean;
}

export function AddEventModal({
    isOpen,
    onClose,
    sportsList,
    selectedSportId = "",
    eventToEdit,
    onSubmitSuccess,
    isLoading = false,
}: AddEventModalProps) {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<EventFormValues>({
        resolver: zodResolver(eventFormSchema),
        defaultValues: {
            sportId: selectedSportId || sportsList[0]?._id || "",
            title: "",
            format: "INDIVIDUAL",
            resultType: "SCORE",
            gender: "MALE",
            unit: "points",
            description: "",
            isActive: true,
        },
    });

    useEffect(() => {
        if (eventToEdit) {
            const sportId =
                typeof eventToEdit.sport === "object"
                    ? eventToEdit.sport._id
                    : eventToEdit.sport;

            reset({
                sportId: sportId || selectedSportId || "",
                title: eventToEdit.title || "",
                format: eventToEdit.format || "INDIVIDUAL",
                resultType: eventToEdit.resultType || "SCORE",
                gender: eventToEdit.gender || "MALE",
                unit: eventToEdit.unit || "",
                description: eventToEdit.description || "",
                isActive: eventToEdit.isActive ?? true,
            });
        } else {
            reset({
                sportId: selectedSportId || sportsList[0]?._id || "",
                title: "",
                format: "INDIVIDUAL",
                resultType: "SCORE",
                gender: "MALE",
                unit: "points",
                description: "",
                isActive: true,
            });
        }
    }, [eventToEdit, selectedSportId, isOpen, reset, sportsList]);

    if (!isOpen) return null;

    const handleFormSubmit = async (data: EventFormValues) => {
        const id = eventToEdit?._id || eventToEdit?.id;
        await onSubmitSuccess(data, id);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/30">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400">
                            <Layers className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                {eventToEdit ? "Edit Event / Discipline" : "Create Event / Discipline"}
                            </h2>
                            <p className="text-xs text-slate-500">
                                {eventToEdit
                                    ? "Update event criteria, scoring rules, and gender group"
                                    : "Add tournament events (e.g., 100m Sprint, Men's Singles, Rapid Chess)"}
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

                {/* Form */}
                <form onSubmit={handleSubmit(handleFormSubmit)} className="p-6 space-y-4">
                    {/* Parent Sport Selector */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Parent Sport <span className="text-rose-500">*</span>
                        </label>
                        <div className="relative">
                            <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <select
                                {...register("sportId")}
                                disabled={!!eventToEdit}
                                className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20 disabled:opacity-60 cursor-pointer"
                            >
                                <option value="">-- Select Master Sport --</option>
                                {sportsList.map((sport) => (
                                    <option key={sport._id || sport.id} value={sport._id || sport.id}>
                                        {sport.name} ({sport.shortName})
                                    </option>
                                ))}
                            </select>
                        </div>
                        {errors.sportId && (
                            <p className="text-[11px] text-rose-500 font-medium">
                                {errors.sportId.message}
                            </p>
                        )}
                    </div>

                    {/* Event Title */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Event / Discipline Title <span className="text-rose-500">*</span>
                        </label>
                        <Input
                            {...register("title")}
                            placeholder="e.g. 100m Sprint, Men's Singles Under-19, Rapid Classical"
                            className="h-10 text-xs rounded-xl"
                        />
                        {errors.title && (
                            <p className="text-[11px] text-rose-500 font-medium">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Classifications (Format, Gender, Result Type) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        {/* Format */}
                        <div className="space-y-1">
                            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Participation Format
                            </label>
                            <select
                                {...register("format")}
                                className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium"
                            >
                                <option value="INDIVIDUAL">👤 Individual (Singles)</option>
                                <option value="DOUBLES">👥 Doubles (Pairs)</option>
                                <option value="TEAM">🛡️ Team (Group)</option>
                            </select>
                        </div>

                        {/* Gender Category */}
                        <div className="space-y-1">
                            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Gender Category
                            </label>
                            <select
                                {...register("gender")}
                                className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium"
                            >
                                <option value="MALE">Men Only (Male)</option>
                                <option value="FEMALE">Women Only (Female)</option>
                                <option value="MIXED">Mixed (Men + Women)</option>
                                <option value="OPEN">Open (All)</option>
                            </select>
                        </div>

                        {/* Result Type */}
                        <div className="space-y-1">
                            <label className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                                Outcome Criteria
                            </label>
                            <select
                                {...register("resultType")}
                                className="w-full h-9 px-2.5 rounded-lg border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium"
                            >
                                <option value="SCORE">Points / Goals (High wins)</option>
                                <option value="TIME">Time (Lowest wins)</option>
                                <option value="DISTANCE">Distance (Highest wins)</option>
                            </select>
                        </div>
                    </div>

                    {/* Unit Label */}
                    {/* <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Measurement Unit (Optional)
                        </label>
                        <div className="relative">
                            <Gauge className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                            <Input
                                {...register("unit")}
                                placeholder="e.g. points, seconds, metres, sets, kg"
                                className="pl-9 h-10 text-xs rounded-xl"
                            />
                        </div>
                    </div> */}

                    {/* Description */}
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            Rules & Notes (Optional)
                        </label>
                        <textarea
                            {...register("description")}
                            rows={2}
                            placeholder="Provide specific tournament rules, equipment requirements, or time limits..."
                            className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                        />
                    </div>

                    {/* Status Toggle */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                Active Catalog Status
                            </p>
                            <p className="text-[11px] text-slate-500">
                                When active, federations can create tournaments under this event / discipline
                            </p>
                        </div>
                        <input
                            type="checkbox"
                            {...register("isActive")}
                            className="h-4 w-4 rounded accent-purple-600 cursor-pointer"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2.5 pt-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            disabled={isSubmitting || isLoading}
                            className="h-10 px-4 text-xs font-bold rounded-xl cursor-pointer"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSubmitting || isLoading}
                            className="h-10 px-5 text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-xl gap-1.5 cursor-pointer shadow-xs"
                        >
                            {isSubmitting || isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <CheckCircle2 className="h-4 w-4" />
                            )}
                            <span>{eventToEdit ? "Update Event" : "Create Event"}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
