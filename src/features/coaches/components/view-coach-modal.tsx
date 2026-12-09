// src/features/coaches/components/view-coach-modal.tsx
import React from "react";
import {
  X,
  Award,
  User,
  Mail,
  Phone,
  Calendar,
  Building2,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Sparkles,
  Printer,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CoachItem } from "../coaches.types";

interface ViewCoachModalProps {
  isOpen: boolean;
  onClose: () => void;
  coach: CoachItem | null;
}

export function ViewCoachModal({ isOpen, onClose, coach }: ViewCoachModalProps) {
  if (!isOpen || !coach) return null;

  const getLevelBadge = (level: string) => {
    const formatted = level.replace(/_/g, " ");
    if (level.includes("NIS") || level.includes("PRO") || level.includes("L3") || level.includes("A")) {
      return {
        label: `${formatted} (Master / Senior)`,
        color: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
      };
    }
    if (level.includes("L2") || level.includes("B")) {
      return {
        label: `${formatted} (National Level)`,
        color: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
      };
    }
    if (level.includes("L1") || level.includes("C")) {
      return {
        label: `${formatted} (State / Club Level)`,
        color: "bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30",
      };
    }
    return {
      label: formatted,
      color: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    };
  };

  const badge = getLevelBadge(coach.certificationLevel);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-3xl border border-border bg-card shadow-2xl overflow-hidden my-8">
        {/* Accreditation Card Header (Deep Slate & Gold) */}
        <div className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-[#0b1329] p-6 text-white border-b border-slate-800">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/20 blur-2xl" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-widest">
              <Award className="h-4 w-4" />
              <span>National Federation Coach Accreditation</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="text-slate-400 hover:text-white rounded-xl"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 text-slate-950 font-black text-2xl shadow-lg">
              {coach.firstName.charAt(0)}
              {coach.lastName.charAt(0)}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-extrabold text-white font-heading">
                  {coach.firstName} {coach.lastName}
                </h3>
                <span className="rounded-md bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-black text-emerald-400">
                  {coach.status}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                {coach.role.replace(/_/g, " ")} &bull; {coach.experienceYears} Years Exp.
              </p>
              <p className="font-mono text-[11px] text-amber-300 mt-1 font-bold">
                License: {coach.licenseNumber}
              </p>
            </div>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 space-y-5 text-xs">
          {/* Certification Badge Pill */}
          <div className={cn("p-3 rounded-2xl border flex items-center gap-2.5", badge.color)}>
            <Award className="h-5 w-5 shrink-0" />
            <div>
              <p className="text-[10px] font-black uppercase tracking-wide opacity-80">Official Accreditation</p>
              <p className="font-bold text-xs">{badge.label}</p>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground text-[11px]">Primary Discipline:</span>
              <p className="font-bold text-foreground mt-0.5">{coach.primaryDiscipline.replace(/_/g, " ")}</p>
            </div>

            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground text-[11px]">State Association:</span>
              <p className="font-bold text-foreground mt-0.5">{coach.state}</p>
            </div>

            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground text-[11px]">Assigned Academy:</span>
              <p className="font-bold text-foreground mt-0.5">{coach.assignedAcademy || "National Squad"}</p>
            </div>

            <div className="p-3 rounded-2xl bg-muted/40 border border-border/60">
              <span className="text-muted-foreground text-[11px]">License Valid Till:</span>
              <p className="font-bold text-foreground mt-0.5">{coach.licenseExpiryDate || "2028-12-31"}</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="p-3 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Mail className="h-3.5 w-3.5 text-primary" />
                Email:
              </span>
              <span className="font-mono font-bold text-foreground">{coach.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-emerald-500" />
                Phone:
              </span>
              <span className="font-mono font-bold text-foreground">{coach.phone}</span>
            </div>
            {coach.aadhaarNumber && (
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
                  Aadhaar Verification:
                </span>
                <span className="font-mono font-bold text-foreground">
                  XXXXXXXX{coach.aadhaarNumber.slice(-4)} &bull; Verified
                </span>
              </div>
            )}
          </div>

          {/* Achievements */}
          {coach.achievements && (
            <div className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
              <span className="text-amber-700 dark:text-amber-400 font-extrabold flex items-center gap-1.5 text-[11px]">
                <Sparkles className="h-3.5 w-3.5" />
                Key Achievements & Honors
              </span>
              <p className="text-slate-700 dark:text-slate-300 mt-1 leading-relaxed text-xs">
                {coach.achievements}
              </p>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={onClose}
              className="rounded-xl text-xs font-semibold"
            >
              Close
            </Button>
            <Button
              size="sm"
              onClick={() => window.print()}
              className="rounded-xl text-xs font-bold gap-1.5 bg-primary text-white"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print License Card</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
