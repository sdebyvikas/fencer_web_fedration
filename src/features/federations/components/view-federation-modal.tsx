import {
    X,
    Building2,
    Globe,
    Mail,
    Phone,
    Trophy,
    Calendar,
    Clock,
    CheckCircle2,
    XCircle,
    ExternalLink,
    Tag,
    FileText,
    Loader2,
    Shield,
    Hash,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFederation } from "../use-federations";

interface ViewFederationModalProps {
    isOpen: boolean;
    onClose: () => void;
    federationId: string | null;
    onEdit?: () => void;
}

export function ViewFederationModal({
    isOpen,
    onClose,
    federationId,
    onEdit,
}: ViewFederationModalProps) {
    // 📡 Fetch Full Federation Details from Backend: GET /federations/:id
    const { data: federation, isLoading, isError } = useFederation(federationId || undefined);

    if (!isOpen || !federationId) return null;

    // Helper to format dates
    const formatDate = (dateString?: string) => {
        if (!dateString) return "-";
        try {
            return new Date(dateString).toLocaleString("en-US", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
            });
        } catch {
            return dateString;
        }
    };

    // Extract sport name safely
    const sportName =
        federation?.sportName ||
        (typeof federation?.sport === "object" ? federation?.sport?.name : federation?.sport) ||
        "General";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div
                className="relative w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* 1. Modal Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/50 dark:bg-muted/20">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400">
                            <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-base font-bold text-slate-900 dark:text-foreground">
                                    Federation Overview
                                </h2>
                                {federation?.code && (
                                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-border">
                                        {federation.code}
                                    </span>
                                )}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5">
                                Complete registered governing body details
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted hover:text-slate-600 transition-colors cursor-pointer"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>

                {/* 2. Modal Body */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6 font-sans">
                    {isLoading ? (
                        <div className="flex flex-col items-center justify-center py-16">
                            <Loader2 className="h-8 w-8 animate-spin text-[#0284c7] mb-3" />
                            <p className="text-xs font-semibold text-slate-500">Loading federation metadata...</p>
                        </div>
                    ) : isError || !federation ? (
                        <div className="flex flex-col items-center justify-center py-12 text-center">
                            <XCircle className="h-10 w-10 text-rose-500 mb-2" />
                            <p className="text-sm font-bold text-slate-800 dark:text-foreground">
                                Failed to load details
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                Could not retrieve federation details from server.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Primary Hero Header Card */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-sky-50/70 to-indigo-50/40 dark:from-sky-950/20 dark:to-indigo-950/10 border border-sky-100 dark:border-sky-900/30">
                                {federation.logo ? (
                                    <img
                                        src={federation.logo}
                                        alt={federation.name}
                                        className="h-16 w-16 rounded-2xl object-cover border border-slate-200 dark:border-border bg-white shadow-xs shrink-0"
                                    />
                                ) : (
                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500 text-white font-extrabold text-xl shadow-xs shrink-0">
                                        {federation.name.substring(0, 2).toUpperCase()}
                                    </div>
                                )}

                                <div className="flex-1 min-w-0">
                                    <div className="flex flex-wrap items-center gap-2 mb-1">
                                        <h3 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                            {federation.name}
                                        </h3>
                                        {federation.isActive ? (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                                                <CheckCircle2 className="h-3 w-3" />
                                                <span>Active</span>
                                            </span>
                                        ) : (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                                                <XCircle className="h-3 w-3" />
                                                <span>Inactive</span>
                                            </span>
                                        )}
                                    </div>

                                    {/* Slug & Sport Badge */}
                                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                        <span className="inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded-md bg-white dark:bg-card border border-slate-200 dark:border-border text-slate-700 dark:text-slate-300">
                                            <Trophy className="h-3 w-3 text-amber-500" />
                                            <span>{sportName}</span>
                                        </span>
                                        {federation.slug && (
                                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
                                                slug: {federation.slug}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Section 1: Description */}
                            {federation.description && (
                                <div className="p-4 rounded-xl bg-slate-50/80 dark:bg-muted/30 border border-slate-100 dark:border-border space-y-1">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
                                        <FileText className="h-3.5 w-3.5 text-[#0284c7]" />
                                        <span>Description & Mandate</span>
                                    </div>
                                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                                        {federation.description}
                                    </p>
                                </div>
                            )}

                            {/* Section 2: Contact & Portal Info Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* Official Email */}
                                <div className="p-3.5 rounded-xl border border-slate-100 dark:border-border bg-white dark:bg-card space-y-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Mail className="h-3 w-3 text-sky-500" />
                                        Official Email
                                    </span>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200 break-all">
                                        {federation.contactEmail ? (
                                            <a
                                                href={`mailto:${federation.contactEmail}`}
                                                className="hover:text-sky-600 hover:underline"
                                            >
                                                {federation.contactEmail}
                                            </a>
                                        ) : (
                                            "-"
                                        )}
                                    </p>
                                </div>

                                {/* Official Phone */}
                                <div className="p-3.5 rounded-xl border border-slate-100 dark:border-border bg-white dark:bg-card space-y-1">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Phone className="h-3 w-3 text-sky-500" />
                                        Contact Phone
                                    </span>
                                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                        {federation.contactPhone ? (
                                            <a
                                                href={`tel:${federation.contactPhone}`}
                                                className="hover:text-sky-600 hover:underline font-mono"
                                            >
                                                {federation.contactPhone}
                                            </a>
                                        ) : (
                                            "-"
                                        )}
                                    </p>
                                </div>

                                {/* Portal Website URL */}
                                <div className="p-3.5 rounded-xl border border-slate-100 dark:border-border bg-white dark:bg-card space-y-1 sm:col-span-2">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Globe className="h-3 w-3 text-sky-500" />
                                        Portal / Website
                                    </span>
                                    {federation.portalUrl ? (
                                        <a
                                            href={
                                                federation.portalUrl.startsWith("http")
                                                    ? federation.portalUrl
                                                    : `https://${federation.portalUrl}`
                                            }
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-xs font-bold text-[#0284c7] hover:underline"
                                        >
                                            <span>{federation.portalUrl}</span>
                                            <ExternalLink className="h-3 w-3" />
                                        </a>
                                    ) : (
                                        <p className="text-xs text-slate-400">Not configured</p>
                                    )}
                                </div>
                            </div>

                            {/* Section 3: Admin & Identifiers */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* Admin Details Card */}
                                <div className="p-3.5 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 dark:bg-muted/20 space-y-1.5 sm:col-span-2">
                                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Shield className="h-3 w-3 text-indigo-500" />
                                        Assigned Administrator
                                    </span>
                                    {federation.admin?.firstName || federation.admin?.email ? (
                                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pt-0.5">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-bold text-xs">
                                                    {federation.admin.firstName?.charAt(0) || "A"}
                                                </div>
                                                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                                    {federation.admin.firstName} {federation.admin.lastName}
                                                </p>
                                            </div>
                                            <span className="text-xs text-slate-600 dark:text-slate-400 font-mono">
                                                {federation.admin.email}
                                            </span>
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-between text-xs text-slate-400 italic py-0.5">
                                            <span>Admin account data pending backend sync</span>
                                            <span className="text-[10px] font-mono not-italic px-2 py-0.5 rounded bg-slate-200/60 dark:bg-muted text-slate-600 dark:text-slate-400">
                                                PENDING
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* System Mongo ID */}
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Hash className="h-2.5 w-2.5" />
                                        System ID
                                    </span>
                                    <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300 truncate">
                                        {federation._id || federation.id}
                                    </p>
                                </div>

                                {/* Sport ID */}
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Tag className="h-2.5 w-2.5" />
                                        Sport ID
                                    </span>
                                    <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300 truncate">
                                        {typeof federation.sport === "string"
                                            ? federation.sport
                                            : federation.sportId || federation.sport?._id || "-"}
                                    </p>
                                </div>

                                {/* Created At */}
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Calendar className="h-2.5 w-2.5" />
                                        Created On
                                    </span>
                                    <p className="text-[11px] text-slate-700 dark:text-slate-300">
                                        {formatDate(federation.createdAt)}
                                    </p>
                                </div>

                                {/* Updated At */}
                                <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/40 dark:bg-muted/10 space-y-0.5">
                                    <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                        <Clock className="h-2.5 w-2.5" />
                                        Last Updated
                                    </span>
                                    <p className="text-[11px] text-slate-700 dark:text-slate-300">
                                        {formatDate(federation.updatedAt)}
                                    </p>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* 3. Modal Footer */}
                <div className="flex items-center justify-between border-t border-slate-100 dark:border-border px-6 py-3.5 bg-slate-50/50 dark:bg-muted/20">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        className="h-9 px-4 text-xs font-bold rounded-xl cursor-pointer"
                    >
                        Close
                    </Button>

                    {onEdit && federation && (
                        <Button
                            type="button"
                            onClick={() => {
                                onClose();
                                onEdit();
                            }}
                            className="h-9 px-4 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl cursor-pointer"
                        >
                            Edit Federation
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
}
