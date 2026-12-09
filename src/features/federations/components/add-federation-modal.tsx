// src/features/federations/components/add-federation-modal.tsx
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
    X,
    Building2,
    UserCheck,
    Globe,
    Mail,
    Phone,
    ChevronDown,
    Upload,
    Eye,
    EyeOff,
    CheckCircle2,
    Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    addFederationSchema,
    type AddFederationFormValues,
} from "../federation-form.schema";
import type { Federation } from "../federation.types";
import { useSports } from "@/features/sports";
import { cn } from "@/lib/utils";

interface AddFederationModalProps {
    isOpen: boolean;
    onClose: () => void;
    federationToEdit?: Federation | null;
    onSubmitSuccess: (data: AddFederationFormValues, id?: string) => Promise<void> | void;
}

export function AddFederationModal({
    isOpen,
    onClose,
    federationToEdit,
    onSubmitSuccess,
}: AddFederationModalProps) {
    const [logoPreview, setLogoPreview] = useState<string | null>(null);
    const [showPassword, setShowPassword] = useState(false);

    // 🏆 Live Sports Fetch for Dynamic Dropdown
    const { data: sportsData, isLoading: isLoadingSports } = useSports({ limit: 100 });
    const availableSports = sportsData?.sports || [];

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<AddFederationFormValues>({
        resolver: zodResolver(addFederationSchema),
        defaultValues: {
            name: "",
            code: "",
            sportId: "",
            portalUrl: "",
            logo: "",
            description: "",
            contactEmail: "",
            contactPhone: "",
            isActive: true,
            admin: {
                firstName: "",
                lastName: "",
                email: "",
                password: "",
            },
        },
    });

    // Prefill data when in Edit Mode
    useEffect(() => {
        if (federationToEdit) {
            const sportIdValue =
                typeof federationToEdit.sport === "object"
                    ? federationToEdit.sport?._id
                    : federationToEdit.sportId || (federationToEdit.sport as string) || "";

            reset({
                name: federationToEdit.name || "",
                code: federationToEdit.code || "",
                sportId: sportIdValue,
                portalUrl: federationToEdit.portalUrl || "",
                logo: federationToEdit.logo || "",
                description: federationToEdit.description || "",
                contactEmail: federationToEdit.contactEmail || "",
                contactPhone: federationToEdit.contactPhone || "",
                isActive: federationToEdit.isActive ?? true,
                admin: {
                    firstName: federationToEdit.admin?.firstName || "",
                    lastName: federationToEdit.admin?.lastName || "",
                    email: federationToEdit.admin?.email || "",
                    password: "", // In edit mode, password is not required
                },
            });
            setLogoPreview(federationToEdit.logo || null);
        } else {
            reset({
                name: "",
                code: "",
                sportId: "",
                portalUrl: "",
                logo: "",
                description: "",
                contactEmail: "",
                contactPhone: "",
                isActive: true,
                admin: {
                    firstName: "",
                    lastName: "",
                    email: "",
                    password: "",
                },
            });
            setLogoPreview(null);
        }
    }, [federationToEdit, isOpen, reset]);

    if (!isOpen) return null;

    const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const result = reader.result as string;
                setLogoPreview(result);
                setValue("logo", result, { shouldValidate: true });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveLogo = () => {
        setLogoPreview(null);
        setValue("logo", "", { shouldValidate: true });
    };

    const handleFormSubmit = async (values: AddFederationFormValues) => {
        const cleanCode = (values.code || "fed").toLowerCase().trim();
        let finalLogoUrl = values.logo;

        // Auto fallback CDN image if empty or base64
        if (!finalLogoUrl || finalLogoUrl.startsWith("data:image")) {
            finalLogoUrl = `https://cdn.axeplay.com/fed/${cleanCode}.png`;
        }

        await onSubmitSuccess(
            {
                ...values,
                logo: finalLogoUrl,
                code: values.code.toUpperCase(),
            },
            federationToEdit?._id || federationToEdit?.id
        );
        reset();
        setLogoPreview(null);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
            <div
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* 1. Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div>
                        <h2 className="text-lg font-bold text-slate-900 dark:text-foreground flex items-center gap-2">
                            <Building2 className="h-5 w-5 text-[#0284c7]" />
                            <span>{federationToEdit ? "Edit Sports Federation" : "Add New Sports Federation"}</span>
                        </h2>
                        <p className="text-xs text-slate-500 mt-0.5">
                            {federationToEdit
                                ? "Update federation governing details and branding"
                                : "Register an official national apex governing council and assign its administrator."}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted hover:text-slate-600 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* 2. Form Body */}
                <form onSubmit={handleSubmit(handleFormSubmit)} className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* SECTION 1: FEDERATION DETAILS */}
                    <div>
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                            <Globe className="h-3.5 w-3.5 text-[#0284c7]" />
                            <span>Federation Information</span>
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* Name */}
                            <div className="sm:col-span-2 space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Federation Name *
                                </label>
                                <Input
                                    placeholder="e.g. All India Chess Federation"
                                    {...register("name")}
                                    className={cn("h-10 text-xs rounded-xl", errors.name && "border-red-500")}
                                />
                                {errors.name && <p className="text-[11px] font-medium text-red-500">{errors.name.message}</p>}
                            </div>

                            {/* Code */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Federation Code *
                                </label>
                                <Input
                                    placeholder="e.g. AICF"
                                    {...register("code")}
                                    className={cn("h-10 text-xs uppercase font-mono rounded-xl", errors.code && "border-red-500")}
                                />
                                {errors.code && <p className="text-[11px] font-medium text-red-500">{errors.code.message}</p>}
                            </div>

                            {/* Sport Discipline (Dynamic Dropdown) */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Sport Discipline *
                                </label>
                                <div className="relative">
                                    <select
                                        {...register("sportId")}
                                        disabled={!!federationToEdit || isLoadingSports}
                                        className={cn(
                                            "h-10 w-full appearance-none rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3.5 pr-8 text-xs font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-60 cursor-pointer",
                                            errors.sportId && "border-red-500"
                                        )}
                                    >
                                        <option value="">
                                            {isLoadingSports ? "Loading live sports..." : "Select a Sport..."}
                                        </option>
                                        {availableSports.map((sport) => (
                                            <option key={sport._id} value={sport._id}>
                                                {sport.name} ({sport.shortName})
                                            </option>
                                        ))}
                                    </select>
                                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                                </div>
                                {errors.sportId && <p className="text-[11px] font-medium text-red-500">{errors.sportId.message}</p>}
                            </div>

                            {/* Portal URL */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Portal / Website URL
                                </label>
                                <Input
                                    placeholder="https://chess.axeplay.com"
                                    {...register("portalUrl")}
                                    className="h-10 text-xs rounded-xl"
                                />
                            </div>

                            {/* Logo File Upload */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Federation Logo
                                </label>

                                {logoPreview ? (
                                    <div className="relative flex items-center gap-3 p-2 rounded-xl border border-slate-200 dark:border-border bg-slate-50 dark:bg-muted/40">
                                        <img
                                            src={logoPreview}
                                            alt="Logo preview"
                                            className="h-10 w-10 rounded-lg object-contain bg-white border border-slate-200 shadow-2xs"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-slate-800 dark:text-foreground truncate">
                                                Logo selected
                                            </p>
                                            <p className="text-[10px] text-slate-500">Ready to save</p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleRemoveLogo}
                                            className="h-7 w-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                                            title="Remove Logo"
                                        >
                                            <X className="h-4 w-4" />
                                        </button>
                                    </div>
                                ) : (
                                    <label className="flex items-center justify-center gap-2 h-10 px-3 rounded-xl border border-dashed border-slate-300 dark:border-border bg-slate-50/50 hover:bg-slate-100 dark:bg-muted/20 dark:hover:bg-muted/40 cursor-pointer transition-colors">
                                        <Upload className="h-4 w-4 text-slate-500" />
                                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                                            Upload Logo (PNG, JPG, WebP)
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/png, image/jpeg, image/svg+xml, image/webp"
                                            onChange={handleLogoUpload}
                                            className="hidden"
                                        />
                                    </label>
                                )}
                            </div>

                            {/* Contact Email */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Contact Email *
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                    <Input
                                        type="email"
                                        placeholder="contact@chessfed.org"
                                        {...register("contactEmail")}
                                        className={cn("pl-9 h-10 text-xs rounded-xl", errors.contactEmail && "border-red-500")}
                                    />
                                </div>
                                {errors.contactEmail && <p className="text-[11px] font-medium text-red-500">{errors.contactEmail.message}</p>}
                            </div>

                            {/* Contact Phone */}
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Contact Phone *
                                </label>
                                <div className="relative">
                                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                                    <Input
                                        placeholder="+91 98765 43210"
                                        {...register("contactPhone")}
                                        className={cn("pl-9 h-10 text-xs rounded-xl", errors.contactPhone && "border-red-500")}
                                    />
                                </div>
                                {errors.contactPhone && <p className="text-[11px] font-medium text-red-500">{errors.contactPhone.message}</p>}
                            </div>

                            {/* Description */}
                            <div className="sm:col-span-2 space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Description *
                                </label>
                                <textarea
                                    {...register("description")}
                                    rows={2}
                                    placeholder="Official governing body description..."
                                    className={cn(
                                        "w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card focus:outline-none focus:ring-2 focus:ring-sky-500/20",
                                        errors.description && "border-red-500"
                                    )}
                                />
                                {errors.description && <p className="text-[11px] font-medium text-red-500">{errors.description.message}</p>}
                            </div>
                        </div>
                    </div>

                    {/* SECTION 2: ADMIN CREDENTIALS */}
                    <div className="border-t border-slate-100 dark:border-border pt-4">
                        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-1.5">
                            <UserCheck className="h-3.5 w-3.5 text-[#0284c7]" />
                            <span>
                                {federationToEdit ? "Assigned Administrator Details" : "Assigned Administrator Account *"}
                            </span>
                        </h3>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    First Name *
                                </label>
                                <Input
                                    placeholder="Rajesh"
                                    {...register("admin.firstName")}
                                    className={cn("h-10 text-xs rounded-xl", errors.admin?.firstName && "border-red-500")}
                                />
                                {errors.admin?.firstName && <p className="text-[11px] font-medium text-red-500">{errors.admin.firstName.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Last Name *
                                </label>
                                <Input
                                    placeholder="Sharma"
                                    {...register("admin.lastName")}
                                    className={cn("h-10 text-xs rounded-xl", errors.admin?.lastName && "border-red-500")}
                                />
                                {errors.admin?.lastName && <p className="text-[11px] font-medium text-red-500">{errors.admin.lastName.message}</p>}
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                    Admin Login Email *
                                </label>
                                <Input
                                    type="email"
                                    placeholder="admin@chessfed.org"
                                    {...register("admin.email")}
                                    className={cn("h-10 text-xs rounded-xl", errors.admin?.email && "border-red-500")}
                                />
                                {errors.admin?.email && <p className="text-[11px] font-medium text-red-500">{errors.admin.email.message}</p>}
                            </div>

                            {!federationToEdit && (
                                <div className="space-y-1">
                                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                                        Password *
                                    </label>
                                    <div className="relative">
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            placeholder="••••••••"
                                            {...register("admin.password")}
                                            className={cn("h-10 text-xs pr-10 rounded-xl", errors.admin?.password && "border-red-500")}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                                        >
                                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                        </button>
                                    </div>
                                    {errors.admin?.password && <p className="text-[11px] font-medium text-red-500">{errors.admin.password.message}</p>}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Status Toggle */}
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border">
                        <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Active Status</p>
                            <p className="text-[11px] text-slate-500">Enable this federation on the platform</p>
                        </div>
                        <input
                            type="checkbox"
                            {...register("isActive")}
                            className="h-4 w-4 rounded accent-sky-600 cursor-pointer"
                        />
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-end gap-2.5 pt-2">
                        <Button type="button" variant="outline" onClick={onClose} className="h-10 px-4 text-xs font-bold rounded-xl cursor-pointer">
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="h-10 px-5 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl gap-1.5 cursor-pointer"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                            <span>{federationToEdit ? "Update Federation" : "Create Federation"}</span>
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
