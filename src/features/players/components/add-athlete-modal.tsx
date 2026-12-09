import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Award, UserCheck, UserPlus, Loader2, CheckCircle2, Eye, EyeOff, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFederationPlayers, useAddAthlete } from "../use-players";
import {
    promotePlayerSchema,
    newAthleteSchema,
    type PromotePlayerFormValues,
    type NewAthleteFormValues,
} from "../player-form.schema";
import { apiClient } from "@/lib/api";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface AddAthleteModalProps {
    isOpen: boolean;
    onClose: () => void;
}

interface StateOption {
    _id: string;
    name: string;
    code: string;
}

export function AddAthleteModal({ isOpen, onClose }: AddAthleteModalProps) {
    const [mode, setMode] = useState<"PROMOTE" | "NEW">("PROMOTE");
    const [showPassword, setShowPassword] = useState(false);
    const [states, setStates] = useState<StateOption[]>([]);
    const [isLoadingStates, setIsLoadingStates] = useState(false);

    // TanStack Query Hooks
    const { data: playersData } = useFederationPlayers({ limit: 100 });
    const addAthleteMutation = useAddAthlete();

    // 📡 Fetch States list for dropdown: GET /states
    useEffect(() => {
        if (isOpen) {
            setIsLoadingStates(true);
            apiClient
                .get<{ success: boolean; data: { states?: StateOption[] } | StateOption[] }>("/states?limit=50")
                .then((res) => {
                    const data = res.data;
                    if (Array.isArray(data)) {
                        setStates(data);
                    } else if ((data as any)?.states) {
                        setStates((data as any).states);
                    }
                })
                .catch(() => {
                    // Fallback popular states if network is offline
                    setStates([
                        { _id: "st-ka", name: "Karnataka", code: "KA" },
                        { _id: "st-mh", name: "Maharashtra", code: "MH" },
                        { _id: "st-tn", name: "Tamil Nadu", code: "TN" },
                        { _id: "st-dl", name: "Delhi", code: "DL" },
                    ]);
                })
                .finally(() => setIsLoadingStates(false));
        }
    }, [isOpen]);

    // 1. Promote Mode Form (React Hook Form + Zod)
    const {
        register: registerPromote,
        handleSubmit: handlePromoteSubmit,
        reset: resetPromote,
        formState: { errors: promoteErrors, isSubmitting: isPromoteSubmitting },
    } = useForm<PromotePlayerFormValues>({
        resolver: zodResolver(promotePlayerSchema),
        defaultValues: {
            playerId: "",
            source: "FEDERATION_DIRECT",
            notes: "Direct nomination by national governing federation",
        },
    });

    // 2. New Athlete Mode Form (React Hook Form + Zod)
    const {
        register: registerNew,
        handleSubmit: handleNewSubmit,
        reset: resetNew,
        formState: { errors: newErrors, isSubmitting: isNewSubmitting },
    } = useForm<NewAthleteFormValues>({
        resolver: zodResolver(newAthleteSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            email: "",
            password: "PlayPass123", // Has min 8 chars, 1 uppercase, 1 lowercase
            stateId: "",
            gender: "MALE",
            dob: "2005-01-01",
            fatherName: "",
            motherName: "",
            address: "",
            city: "",
            pincode: "560001",
            aadhaarNumber: "",
            source: "BATTERY_TEST",
            notes: "Passed district battery fitness test with qualifying grade",
        },
    });

    if (!isOpen) return null;

    const unpromotedPlayers = (playersData?.players || []).filter((p) => !p.isAthlete);

    // Submit Promote Player
    const onPromote = async (values: PromotePlayerFormValues) => {
        try {
            await addAthleteMutation.mutateAsync({
                playerId: values.playerId,
                source: values.source,
                notes: values.notes,
            });
            toast.success("Player successfully promoted and certified as Athlete!");
            resetPromote();
            onClose();
        } catch (err: any) {
            const msg =
                err?.response?.data?.error?.details?.[0]?.message ||
                err?.response?.data?.error?.message ||
                err?.response?.data?.message ||
                err?.message ||
                "Failed to promote athlete.";
            toast.error(msg);
        }
    };

    // Submit New Player + Athlete
    const onRegisterNew = async (values: NewAthleteFormValues) => {
        try {
            await addAthleteMutation.mutateAsync({
                newPlayer: {
                    firstName: values.firstName,
                    lastName: values.lastName,
                    email: values.email,
                    password: values.password,
                    stateId: values.stateId,
                    gender: values.gender,
                    dob: values.dob,
                    fatherName: values.fatherName,
                    motherName: values.motherName,
                    address: values.address,
                    city: values.city,
                    pincode: values.pincode,
                    aadhaarNumber: values.aadhaarNumber,
                },
                source: values.source,
                notes: values.notes,
            });
            toast.success("New athlete registered and certified successfully!");
            resetNew();
            onClose();
        } catch (err: any) {
            const msg =
                err?.response?.data?.error?.details?.[0]?.message ||
                err?.response?.data?.error?.message ||
                err?.response?.data?.message ||
                err?.message ||
                "Failed to register athlete.";
            toast.error(msg);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200 font-sans">
            <div
                className="relative w-full max-w-xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
                            <Award className="h-5 w-5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                Add Certified Athlete
                            </h2>
                            <p className="text-xs text-slate-500">
                                Grant official federation athlete license and credentials
                            </p>
                        </div>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer">
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-slate-100 dark:border-border px-6 pt-3 gap-3 bg-slate-50/20">
                    <button
                        type="button"
                        onClick={() => setMode("PROMOTE")}
                        className={cn(
                            "pb-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer",
                            mode === "PROMOTE"
                                ? "border-sky-600 text-sky-600 dark:text-sky-400"
                                : "border-transparent text-slate-400 hover:text-slate-600"
                        )}
                    >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Promote Existing Player</span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setMode("NEW")}
                        className={cn(
                            "pb-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-1.5 cursor-pointer",
                            mode === "NEW"
                                ? "border-sky-600 text-sky-600 dark:text-sky-400"
                                : "border-transparent text-slate-400 hover:text-slate-600"
                        )}
                    >
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>Register New Player & Athlete</span>
                    </button>
                </div>

                {/* Form Body */}
                <div className="flex-1 overflow-y-auto p-6">
                    {mode === "PROMOTE" ? (
                        <form onSubmit={handlePromoteSubmit(onPromote)} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Select Registered Player *
                                </label>
                                <select
                                    {...registerPromote("playerId")}
                                    className={cn(
                                        "h-10 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-medium cursor-pointer",
                                        promoteErrors.playerId && "border-rose-500"
                                    )}
                                >
                                    <option value="">-- Choose player from registry --</option>
                                    {unpromotedPlayers.map((p) => (
                                        <option key={p._id} value={p._id}>
                                            {p.firstName} {p.lastName} ({p.email}) - {p.city || "India"}
                                        </option>
                                    ))}
                                </select>
                                {promoteErrors.playerId && (
                                    <p className="text-[11px] text-rose-500 font-medium">{promoteErrors.playerId.message}</p>
                                )}
                                {unpromotedPlayers.length === 0 && (
                                    <p className="text-[11px] text-amber-500 mt-1">
                                        All current players are already certified athletes or no players found.
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                        Selection Source *
                                    </label>
                                    <select
                                        {...registerPromote("source")}
                                        className="h-10 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs cursor-pointer"
                                    >
                                        <option value="FEDERATION_DIRECT">Federation Direct Nomination</option>
                                        <option value="BATTERY_TEST">Battery Fitness Test</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                        Endorsement Notes *
                                    </label>
                                    <Input
                                        placeholder="e.g. State-level gold medalist"
                                        {...registerPromote("notes")}
                                        className={cn("h-10 text-xs rounded-xl", promoteErrors.notes && "border-rose-500")}
                                    />
                                    {promoteErrors.notes && (
                                        <p className="text-[11px] text-rose-500 font-medium">{promoteErrors.notes.message}</p>
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-4">
                                <Button type="button" variant="outline" onClick={onClose} className="h-9 rounded-xl text-xs">
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isPromoteSubmitting || addAthleteMutation.isPending}
                                    className="h-9 px-4 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer"
                                >
                                    {addAthleteMutation.isPending ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" />
                                    ) : (
                                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                    )}
                                    Promote to Athlete
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <form onSubmit={handleNewSubmit(onRegisterNew)} className="space-y-4">
                            {/* Personal Details */}
                            <div className="space-y-3">
                                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                    1. Basic & Account Credentials
                                </h3>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">First Name *</label>
                                        <Input
                                            {...registerNew("firstName")}
                                            placeholder="Asha"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.firstName && "border-rose-500")}
                                        />
                                        {newErrors.firstName && <p className="text-[10px] text-rose-500">{newErrors.firstName.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Last Name *</label>
                                        <Input
                                            {...registerNew("lastName")}
                                            placeholder="Verma"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.lastName && "border-rose-500")}
                                        />
                                        {newErrors.lastName && <p className="text-[10px] text-rose-500">{newErrors.lastName.message}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Email *</label>
                                        <Input
                                            {...registerNew("email")}
                                            type="email"
                                            placeholder="asha.verma@example.com"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.email && "border-rose-500")}
                                        />
                                        {newErrors.email && <p className="text-[10px] text-rose-500">{newErrors.email.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Login Password * (Min 8, 1 Upper, 1 Lower)</label>
                                        <div className="relative">
                                            <Input
                                                {...registerNew("password")}
                                                type={showPassword ? "text" : "password"}
                                                placeholder="PlayPass123"
                                                className={cn("h-9 text-xs pr-8 rounded-xl", newErrors.password && "border-rose-500")}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                            >
                                                {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                            </button>
                                        </div>
                                        {newErrors.password && <p className="text-[10px] text-rose-500">{newErrors.password.message}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Family & Identity */}
                            <div className="space-y-3 pt-2 border-t">
                                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                    2. Guardian & Demographics
                                </h3>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Father's Name *</label>
                                        <Input
                                            {...registerNew("fatherName")}
                                            placeholder="Suresh Kumar"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.fatherName && "border-rose-500")}
                                        />
                                        {newErrors.fatherName && <p className="text-[10px] text-rose-500">{newErrors.fatherName.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Mother's Name *</label>
                                        <Input
                                            {...registerNew("motherName")}
                                            placeholder="Lata Kumar"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.motherName && "border-rose-500")}
                                        />
                                        {newErrors.motherName && <p className="text-[10px] text-rose-500">{newErrors.motherName.message}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Gender *</label>
                                        <select
                                            {...registerNew("gender")}
                                            className="h-9 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-2 text-xs"
                                        >
                                            <option value="MALE">Male</option>
                                            <option value="FEMALE">Female</option>
                                            <option value="OPEN">Open</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Date of Birth *</label>
                                        <Input
                                            {...registerNew("dob")}
                                            type="date"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.dob && "border-rose-500")}
                                        />
                                        {newErrors.dob && <p className="text-[10px] text-rose-500">{newErrors.dob.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">State Association *</label>
                                        <select
                                            {...registerNew("stateId")}
                                            disabled={isLoadingStates}
                                            className={cn(
                                                "h-9 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-2 text-xs cursor-pointer",
                                                newErrors.stateId && "border-rose-500"
                                            )}
                                        >
                                            <option value="">{isLoadingStates ? "Loading states..." : "-- Select State --"}</option>
                                            {states.map((st) => (
                                                <option key={st._id} value={st._id}>
                                                    {st.name} ({st.code})
                                                </option>
                                            ))}
                                        </select>
                                        {newErrors.stateId && <p className="text-[10px] text-rose-500">{newErrors.stateId.message}</p>}
                                    </div>
                                </div>
                            </div>

                            {/* Address & Verification */}
                            <div className="space-y-3 pt-2 border-t">
                                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                                    3. Address & Licensing
                                </h3>

                                <div className="space-y-1">
                                    <label className="text-xs font-semibold">Full Residential Address *</label>
                                    <Input
                                        {...registerNew("address")}
                                        placeholder="12, MG Road, Indiranagar"
                                        className={cn("h-9 text-xs rounded-xl", newErrors.address && "border-rose-500")}
                                    />
                                    {newErrors.address && <p className="text-[10px] text-rose-500">{newErrors.address.message}</p>}
                                </div>

                                <div className="grid grid-cols-3 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">City *</label>
                                        <Input
                                            {...registerNew("city")}
                                            placeholder="Bengaluru"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.city && "border-rose-500")}
                                        />
                                        {newErrors.city && <p className="text-[10px] text-rose-500">{newErrors.city.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">PIN Code (6 digits) *</label>
                                        <Input
                                            {...registerNew("pincode")}
                                            placeholder="560038"
                                            maxLength={6}
                                            className={cn("h-9 text-xs rounded-xl font-mono", newErrors.pincode && "border-rose-500")}
                                        />
                                        {newErrors.pincode && <p className="text-[10px] text-rose-500">{newErrors.pincode.message}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Aadhaar (12 digits) *</label>
                                        <Input
                                            {...registerNew("aadhaarNumber")}
                                            placeholder="123456789012"
                                            maxLength={12}
                                            className={cn("h-9 text-xs rounded-xl font-mono", newErrors.aadhaarNumber && "border-rose-500")}
                                        />
                                        {newErrors.aadhaarNumber && <p className="text-[10px] text-rose-500">{newErrors.aadhaarNumber.message}</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Selection Source *</label>
                                        <select
                                            {...registerNew("source")}
                                            className="h-9 w-full rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-2 text-xs"
                                        >
                                            <option value="BATTERY_TEST">Battery Fitness Test</option>
                                            <option value="FEDERATION_DIRECT">Federation Direct Nomination</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-xs font-semibold">Selection Notes *</label>
                                        <Input
                                            {...registerNew("notes")}
                                            placeholder="e.g. Passed battery test with score 94"
                                            className={cn("h-9 text-xs rounded-xl", newErrors.notes && "border-rose-500")}
                                        />
                                        {newErrors.notes && <p className="text-[10px] text-rose-500">{newErrors.notes.message}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-3 border-t">
                                <Button type="button" variant="outline" onClick={onClose} className="h-9 rounded-xl text-xs">
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={isNewSubmitting || addAthleteMutation.isPending}
                                    className="h-9 px-5 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer"
                                >
                                    {addAthleteMutation.isPending ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin mr-1" />
                                    ) : (
                                        <CheckCircle2 className="h-3.5 w-3.5 mr-1" />
                                    )}
                                    Create & License Athlete
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
