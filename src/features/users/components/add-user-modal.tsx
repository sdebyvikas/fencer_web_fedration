import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    X,
    UserPlus,
    Mail,
    Lock,
    Phone,
    Building2,
    MapPin,
    CheckCircle2,
    Loader2,
    Eye,
    EyeOff,
    Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createUserSchema, type CreateUserFormValues } from "../users.schema";
import type { UserItem, UserRole } from "../users.types";
import { useFederations } from "@/features/federations";
import { useStatesList } from "@/features/players";

interface AddUserModalProps {
    isOpen: boolean;
    onClose: () => void;
    userToEdit?: UserItem | null;
    onSubmitSuccess: (data: CreateUserFormValues, id?: string) => Promise<void> | void;
    isLoading?: boolean;
}

export function AddUserModal({
    isOpen,
    onClose,
    userToEdit,
    onSubmitSuccess,
    isLoading = false,
}: AddUserModalProps) {
    const [showPassword, setShowPassword] = useState(false);

    // Live options for scopes
    const { data: federationsData } = useFederations({ limit: 100 });
    const { data: statesList = [] } = useStatesList();

    const federations = federationsData?.federations || [];

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<CreateUserFormValues>({
        resolver: zodResolver(createUserSchema),
        defaultValues: {
            email: "",
            password: "",
            role: "FEDERATION",
            firstName: "",
            lastName: "",
            phone: "",
            status: "ACTIVE",
            federationId: "",
            stateId: "",
        },
    });

    const selectedRole = watch("role");

    useEffect(() => {
        if (userToEdit) {
            const fedId =
                typeof userToEdit.federationId === "object"
                    ? userToEdit.federationId._id
                    : userToEdit.federationId || "";

            const stId =
                typeof userToEdit.stateId === "object"
                    ? userToEdit.stateId._id
                    : userToEdit.stateId || "";

            reset({
                email: userToEdit.email,
                password: "●●●●●●", // placeholder for edit
                role: userToEdit.role,
                firstName: userToEdit.firstName,
                lastName: userToEdit.lastName,
                phone: userToEdit.phone || "",
                status: userToEdit.status,
                federationId: fedId,
                stateId: stId,
            });
        } else {
            reset({
                email: "",
                password: "",
                role: "FEDERATION",
                firstName: "",
                lastName: "",
                phone: "",
                status: "ACTIVE",
                federationId: "",
                stateId: "",
            });
        }
    }, [userToEdit, isOpen, reset]);

    if (!isOpen) return null;

    // Generate random secure password helper
    const handleGeneratePassword = () => {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$";
        let pwd = "";
        for (let i = 0; i < 10; i++) {
            pwd += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setValue("password", pwd);
        setShowPassword(true);
    };

    const handleFormSubmit = async (data: CreateUserFormValues) => {
        const id = userToEdit?._id || userToEdit?.id;
        await onSubmitSuccess(data, id);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-xl rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden max-h-[92vh] overflow-y-auto">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/30">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
                            <UserPlus className="h-4.5 w-4.5" />
                        </div>
                        <div>
                            <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                {userToEdit ? "Edit Platform User" : "Create Platform User"}
                            </h2>
                            <p className="text-xs text-slate-500">
                                {userToEdit
                                    ? "Update user credentials, role and affiliation"
                                    : "Generate login credentials and assign federation/state access"}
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
                    {/* 1. Role Selector Cards */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                            User Role & Access Scope <span className="text-rose-500">*</span>
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                            {[
                                { role: "FEDERATION", label: "Federation", icon: Building2, desc: "National Body" },
                                { role: "STATE", label: "State Unit", icon: MapPin, desc: "State Chapter" },
                                // { role: "ADMIN", label: "Super Admin", icon: Sparkles, desc: "Platform Admin" },
                            ].map((item) => {
                                const isSelected = selectedRole === item.role;
                                const Icon = item.icon;
                                return (
                                    <button
                                        key={item.role}
                                        type="button"
                                        disabled={!!userToEdit}
                                        onClick={() => {
                                            setValue("role", item.role as UserRole);
                                            setValue("federationId", "");
                                            setValue("stateId", "");
                                        }}
                                        className={`p-2.5 rounded-xl border text-left flex flex-col transition-all cursor-pointer ${isSelected
                                            ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20"
                                            : "border-slate-200 dark:border-border hover:bg-slate-50 dark:hover:bg-muted/40"
                                            } ${userToEdit ? "opacity-60 cursor-not-allowed" : ""}`}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            <span className="text-xs font-bold">{item.label}</span>
                                            <Icon className={`h-3.5 w-3.5 ${isSelected ? "text-blue-600" : "text-slate-400"}`} />
                                        </div>
                                        <span className="text-[10px] text-slate-400 mt-0.5">{item.desc}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* 2. Dynamic Scope Selector (Federation Dropdown / State Dropdown) */}
                    {selectedRole === "FEDERATION" && (
                        <div className="space-y-1 animate-in fade-in duration-150">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                Assigned Federation <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                <select
                                    {...register("federationId")}
                                    className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                                >
                                    <option value="">-- Choose Federation --</option>
                                    {federations.map((fed) => (
                                        <option key={fed._id || fed.id} value={fed._id || fed.id}>
                                            {fed.name} ({fed.code})
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {errors.federationId && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.federationId.message}
                                </p>
                            )}
                        </div>
                    )}

                    {selectedRole === "STATE" && (
                        <div className="space-y-1 animate-in fade-in duration-150">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                Assigned State Unit <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                <select
                                    {...register("stateId")}
                                    className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                                >
                                    <option value="">-- Choose State --</option>
                                    {(statesList as any[]).map((st) => (
                                        <option key={st._id || st.id} value={st._id || st.id}>
                                            {st.name} {st.code ? `(${st.code})` : ""}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            {errors.stateId && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.stateId.message}
                                </p>
                            )}
                        </div>
                    )}

                    {/* 3. First & Last Name */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                First Name <span className="text-rose-500">*</span>
                            </label>
                            <Input
                                {...register("firstName")}
                                placeholder="e.g. Ramesh"
                                className="h-10 text-xs rounded-xl"
                            />
                            {errors.firstName && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.firstName.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                Last Name <span className="text-rose-500">*</span>
                            </label>
                            <Input
                                {...register("lastName")}
                                placeholder="e.g. Kumar"
                                className="h-10 text-xs rounded-xl"
                            />
                            {errors.lastName && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.lastName.message}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* 4. Email & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                Official Email (Login ID) <span className="text-rose-500">*</span>
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                <Input
                                    {...register("email")}
                                    disabled={!!userToEdit}
                                    type="email"
                                    placeholder="official@domain.org"
                                    className="pl-9 h-10 text-xs rounded-xl disabled:opacity-60"
                                />
                            </div>
                            {errors.email && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                Contact Phone
                            </label>
                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                <Input
                                    {...register("phone")}
                                    placeholder="+91 98765 43210"
                                    className="pl-9 h-10 text-xs rounded-xl"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 5. Password (Only in Create Mode) */}
                    {!userToEdit && (
                        <div className="space-y-1">
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-slate-700 dark:text-slate-200">
                                    Initial Password <span className="text-rose-500">*</span>
                                </label>
                                <button
                                    type="button"
                                    onClick={handleGeneratePassword}
                                    className="text-[11px] font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
                                >
                                    <Sparkles className="h-3 w-3" />
                                    <span>Generate Password</span>
                                </button>
                            </div>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                <Input
                                    {...register("password")}
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Minimum 6 characters"
                                    className="pl-9 pr-9 h-10 text-xs rounded-xl"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                                >
                                    {showPassword ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-[11px] text-rose-500 font-medium">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>
                    )}

                    {/* 6. Account Status */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                Active Account Status
                            </p>
                            <p className="text-[11px] text-slate-500">
                                User can log into the platform when active
                            </p>
                        </div>
                        <select
                            {...register("status")}
                            className="h-8 px-2.5 rounded-lg border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-bold cursor-pointer"
                        >
                            <option value="ACTIVE">ACTIVE</option>
                            <option value="INACTIVE">INACTIVE</option>
                        </select>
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
                            className="h-10 px-5 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl gap-1.5 cursor-pointer shadow-xs"
                        >
                            {isSubmitting || isLoading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <CheckCircle2 className="h-4 w-4" />
                            )}
                            <span>{userToEdit ? "Update User" : "Create User"}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
