// src/features/users/components/view-user-modal.tsx
import { X, Shield, Building2, MapPin, Mail, Phone, Calendar, Clock, Copy, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { UserItem } from "../users.types";
import { toast } from "sonner";

interface ViewUserModalProps {
    user: UserItem | null;
    onClose: () => void;
    onEdit?: (user: UserItem) => void;
}

export function ViewUserModal({ user, onClose, onEdit }: ViewUserModalProps) {
    const [copied, setCopied] = useState(false);

    if (!user) return null;

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        toast.success("Email copied to clipboard!");
        setTimeout(() => setCopied(false), 2000);
    };

    const getRoleBadge = (role: string) => {
        switch (role) {
            case "ADMIN":
                return { label: "👑 Super Admin", bg: "bg-purple-50 text-purple-700 border-purple-200" };
            case "FEDERATION":
                return { label: "🏢 Federation Official", bg: "bg-blue-50 text-blue-700 border-blue-200" };
            case "STATE":
                return { label: "🏛️ State Unit Official", bg: "bg-emerald-50 text-emerald-700 border-emerald-200" };
            default:
                return { label: "🏃 Athlete / Player", bg: "bg-cyan-50 text-cyan-700 border-cyan-200" };
        }
    };

    const roleInfo = getRoleBadge(user.role);

    const scopeName =
        user.role === "FEDERATION"
            ? typeof user.federationId === "object"
                ? user.federationId.name
                : "Assigned Federation"
            : user.role === "STATE"
                ? typeof user.stateId === "object"
                    ? user.stateId.name
                    : "Assigned State Unit"
                : "Global Platform Access";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/60 dark:bg-muted/30">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-black text-sm">
                            {(user.firstName?.[0] || "U") + (user.lastName?.[0] || "")}
                        </div>
                        <div>
                            <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                                {user.firstName} {user.lastName}
                            </h2>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${roleInfo.bg}`}>
                                {roleInfo.label}
                            </span>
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
                <div className="p-6 space-y-3.5 text-xs">
                    {/* Status & Scope */}
                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-muted/30 border border-slate-100 dark:border-border flex items-center justify-between">
                        <div className="space-y-0.5">
                            <span className="text-[10px] uppercase font-bold text-slate-400">Assigned Scope</span>
                            <p className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                                {user.role === "FEDERATION" && <Building2 className="h-3.5 w-3.5 text-blue-600" />}
                                {user.role === "STATE" && <MapPin className="h-3.5 w-3.5 text-emerald-600" />}
                                {user.role === "ADMIN" && <Shield className="h-3.5 w-3.5 text-purple-600" />}
                                <span>{scopeName}</span>
                            </p>
                        </div>
                        <div>
                            {user.status === "ACTIVE" ? (
                                <span className="rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[10px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                                    ● Active
                                </span>
                            ) : (
                                <span className="rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[10px] font-bold text-[#dc2626] border border-[#fecaca]">
                                    ● Inactive
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Email */}
                    <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 flex items-center justify-between">
                        <div className="space-y-0.5">
                            <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                                <Mail className="h-3 w-3" /> Email (Login ID)
                            </span>
                            <p className="font-medium text-slate-800 dark:text-slate-200">{user.email}</p>
                        </div>
                        <button
                            onClick={() => handleCopy(user.email)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="Copy Email"
                        >
                            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                    </div>

                    {/* Phone */}
                    <div className="p-3 rounded-xl border border-slate-100 dark:border-border bg-slate-50/50 space-y-0.5">
                        <span className="text-[10px] uppercase font-bold text-slate-400 flex items-center gap-1">
                            <Phone className="h-3 w-3" /> Contact Phone
                        </span>
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                            {user.phone || "No phone provided"}
                        </p>
                    </div>

                    {/* Timestamps */}
                    <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] text-slate-400">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Created: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}</span>
                        </div>
                        <div className="flex items-center gap-1.5 justify-end">
                            <Clock className="h-3.5 w-3.5" />
                            <span>Last Login: {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleDateString() : "Never"}</span>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="border-t border-slate-100 dark:border-border px-6 py-3 bg-slate-50/60 dark:bg-muted/30 flex justify-end gap-2">
                    {onEdit && (
                        <Button
                            size="sm"
                            onClick={() => {
                                onClose();
                                onEdit(user);
                            }}
                            className="h-9 px-4 text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white rounded-xl cursor-pointer"
                        >
                            Edit User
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
