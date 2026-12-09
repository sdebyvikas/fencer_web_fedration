import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Trophy, Calendar, MapPin, DollarSign, Users, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Tournament,
    CreateTournamentPayload,
} from "../tournaments.types";
import { tournamentSchema, type TournamentFormValues } from "../tournament-form.schema";
import { useCreateTournament, useUpdateTournament } from "../use-tournaments";
import { useStatesList } from "@/features/players";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AddTournamentModalProps {
    isOpen: boolean;
    onClose: () => void;
    tournamentToEdit?: Tournament | null;
}

export function AddTournamentModal({ isOpen, onClose, tournamentToEdit }: AddTournamentModalProps) {
    const createMutation = useCreateTournament();
    const updateMutation = useUpdateTournament();
    const { data: statesList = [], isLoading: isLoadingStates } = useStatesList();

    const isEditing = !!tournamentToEdit;

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<TournamentFormValues>({
        resolver: zodResolver(tournamentSchema),
        defaultValues: {
            name: "",
            description: "",
            venue: "",
            stateId: "",
            startDate: "",
            endDate: "",
            registrationDeadline: "",
            status: "PUBLISHED",
            level: "NATIONAL",
            prizePool: "500000",
            entryFee: "1500",
            maxParticipants: "64",
            rules: "Standard official tournament rules and guidelines apply.",
        },
    });

    // Populate values when editing
    useEffect(() => {
        if (tournamentToEdit) {
            setValue("name", tournamentToEdit.name || tournamentToEdit.title || "");
            setValue("description", tournamentToEdit.description || "");
            setValue(
                "venue",
                typeof tournamentToEdit.venue === "object" && tournamentToEdit.venue !== null
                    ? `${tournamentToEdit.venue.name}, ${tournamentToEdit.venue.city}`
                    : String(tournamentToEdit.venue || "")
            );
            setValue("stateId", tournamentToEdit.stateId || "");
            setValue("startDate", tournamentToEdit.startDate ? tournamentToEdit.startDate.split("T")[0] : "");
            setValue("endDate", tournamentToEdit.endDate ? tournamentToEdit.endDate.split("T")[0] : "");
            setValue(
                "registrationDeadline",
                tournamentToEdit.registrationDeadline ? tournamentToEdit.registrationDeadline.split("T")[0] : ""
            );
            setValue("status", tournamentToEdit.status || "PUBLISHED");
            setValue("level", tournamentToEdit.level || "NATIONAL");
            setValue("prizePool", tournamentToEdit.prizePool ? String(tournamentToEdit.prizePool) : "0");
            setValue("entryFee", tournamentToEdit.entryFee ? String(tournamentToEdit.entryFee) : "0");
            setValue(
                "maxParticipants",
                tournamentToEdit.maxParticipants ? String(tournamentToEdit.maxParticipants) : "64"
            );
            setValue("rules", tournamentToEdit.rules || "");
        } else {
            reset({
                name: "",
                description: "",
                venue: "",
                stateId: "",
                startDate: "",
                endDate: "",
                registrationDeadline: "",
                status: "PUBLISHED",
                level: "NATIONAL",
                prizePool: "500000",
                entryFee: "1500",
                maxParticipants: "64",
                rules: "Standard official tournament rules and guidelines apply.",
            });
        }
    }, [tournamentToEdit, setValue, reset, isOpen]);

    if (!isOpen) return null;

    const onSubmit = async (values: TournamentFormValues) => {
        try {
            const payload: CreateTournamentPayload = {
                name: values.name.trim(),
                description: values.description.trim(),
                venue: values.venue.trim(),
                stateId: values.stateId || undefined,
                startDate: new Date(values.startDate).toISOString(),
                endDate: new Date(values.endDate).toISOString(),
                registrationDeadline: values.registrationDeadline
                    ? new Date(values.registrationDeadline).toISOString()
                    : undefined,
                status: values.status,
                level: values.level || "NATIONAL",
                prizePool: values.prizePool ? Number(values.prizePool) : 0,
                entryFee: values.entryFee ? Number(values.entryFee) : 0,
                maxParticipants: values.maxParticipants ? Number(values.maxParticipants) : undefined,
                rules: values.rules || undefined,
            };

            if (isEditing && tournamentToEdit) {
                await updateMutation.mutateAsync({
                    id: tournamentToEdit._id || tournamentToEdit.id || "",
                    data: payload,
                });
                toast.success(`Tournament "${values.name}" updated successfully!`);
            } else {
                await createMutation.mutateAsync(payload);
                toast.success(`Tournament "${values.name}" hosted successfully!`);
            }

            reset();
            onClose();
        } catch (err: any) {
            const msg =
                err?.response?.data?.error?.details?.[0]?.message ||
                err?.response?.data?.error?.message ||
                err?.response?.data?.message ||
                err?.message ||
                "Failed to save tournament";
            toast.error(msg);
        }
    };

    const isPending = isSubmitting || createMutation.isPending || updateMutation.isPending;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-3xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 font-bold">
                            <Trophy className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                {isEditing ? "Edit Tournament Details" : "Host New Tournament"}
                            </h2>
                            <p className="text-xs text-slate-500">
                                Configure sanction, dates, arena venue, state association, and prize pool.
                            </p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Form Body */}
                <form onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">
                    {/* Section 1: Basic Info */}
                    <div className="space-y-3">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                            1. Basic Tournament Information
                        </h3>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Tournament Name *
                            </label>
                            <Input
                                {...register("name")}
                                placeholder="e.g. Karnataka Open Chess Championship 2026"
                                className={cn("h-10 text-xs rounded-xl", errors.name && "border-rose-500")}
                            />
                            {errors.name && <p className="text-[11px] text-rose-500 font-medium">{errors.name.message}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Status *
                                </label>
                                <select
                                    {...register("status")}
                                    className={cn(
                                        "h-10 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-medium cursor-pointer",
                                        errors.status && "border-rose-500"
                                    )}
                                >
                                    <option value="PUBLISHED">Published (Official)</option>
                                    <option value="DRAFT">Draft / Unannounced</option>
                                    <option value="ONGOING">Live Ongoing</option>
                                    <option value="COMPLETED">Completed</option>
                                    <option value="CANCELLED">Cancelled</option>
                                </select>

                                {errors.status && <p className="text-[11px] text-rose-500 font-medium">{errors.status.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Level / Scope
                                </label>
                                <select
                                    {...register("level")}
                                    className="h-10 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-medium cursor-pointer"
                                >
                                    <option value="NATIONAL">National Championship</option>
                                    <option value="STATE">State Championship</option>
                                    <option value="ZONAL">Zonal / Regional Cup</option>
                                    <option value="DISTRICT">District Level</option>
                                    <option value="OPEN">All-India Open Trophy</option>
                                    <option value="INTERNATIONAL">International Sanctioned</option>
                                </select>
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Description *
                            </label>
                            <textarea
                                {...register("description")}
                                rows={2}
                                placeholder="Open + age category rapid and classical event"
                                className={cn(
                                    "w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card p-3 text-xs resize-none outline-none focus:ring-1 focus:ring-sky-500",
                                    errors.description && "border-rose-500"
                                )}
                            />
                            {errors.description && (
                                <p className="text-[11px] text-rose-500 font-medium">{errors.description.message}</p>
                            )}
                        </div>
                    </div>

                    {/* Section 2: Schedule & Dates */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-border">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                            2. Tournament Dates & Deadlines
                        </h3>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Start Date *
                                </label>
                                <Input
                                    {...register("startDate")}
                                    type="date"
                                    className={cn("h-10 text-xs rounded-xl", errors.startDate && "border-rose-500")}
                                />
                                {errors.startDate && <p className="text-[11px] text-rose-500 font-medium">{errors.startDate.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    End Date *
                                </label>
                                <Input
                                    {...register("endDate")}
                                    type="date"
                                    className={cn("h-10 text-xs rounded-xl", errors.endDate && "border-rose-500")}
                                />
                                {errors.endDate && <p className="text-[11px] text-rose-500 font-medium">{errors.endDate.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Registration Cutoff
                                </label>
                                <Input
                                    {...register("registrationDeadline")}
                                    type="date"
                                    className="h-10 text-xs rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Section 3: Arena & State Association */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-border">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                            3. Stadium & State Association
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Stadium / Venue Location *
                                </label>
                                <Input
                                    {...register("venue")}
                                    placeholder="e.g. Kanteerava Indoor Stadium, Bengaluru"
                                    className={cn("h-10 text-xs rounded-xl", errors.venue && "border-rose-500")}
                                />
                                {errors.venue && <p className="text-[11px] text-rose-500 font-medium">{errors.venue.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    State Association (Affiliation)
                                </label>
                                <select
                                    {...register("stateId")}
                                    disabled={isLoadingStates}
                                    className="h-10 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-medium cursor-pointer"
                                >
                                    <option value="">{isLoadingStates ? "Loading states..." : "-- Optional / All-India --"}</option>
                                    {statesList.map((st: any) => (
                                        <option key={st._id} value={st._id}>
                                            {st.name} ({st.code})
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Section 4: Prize Pool & Financials */}
                    <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-border">
                        <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                            4. Prize Pool & Financials (Optional)
                        </h3>

                        <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Total Prize Pool (₹)
                                </label>
                                <Input
                                    {...register("prizePool")}
                                    type="number"
                                    placeholder="500000"
                                    className="h-10 text-xs font-mono rounded-xl"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Entry Fee (₹)
                                </label>
                                <Input
                                    {...register("entryFee")}
                                    type="number"
                                    placeholder="1500"
                                    className="h-10 text-xs font-mono rounded-xl"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Max Draw Slots
                                </label>
                                <Input
                                    {...register("maxParticipants")}
                                    type="number"
                                    placeholder="64"
                                    className="h-10 text-xs font-mono rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 dark:border-border">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={onClose}
                            className="h-9 px-4 text-xs font-semibold rounded-xl"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isPending}
                            className="h-9 px-5 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer shadow-xs"
                        >
                            {isPending ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin mr-1.5" />
                            ) : (
                                <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                            )}
                            {isEditing ? "Save Changes" : "Host Tournament"}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
