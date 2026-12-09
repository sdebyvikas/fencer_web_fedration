// src/features/dashboard/components/federation-hero-banner.tsx
import React from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Plus,
  Activity,
  MapPin,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
  Target,
  Flame,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface FederationHeroBannerProps {
  federationName?: string;
  userName?: string;
  role?: string;
  totalStates?: number;
  totalTournaments?: number;
}

export function FederationHeroBanner({
  federationName = "Archery Federation of India",
  userName = "Federation President",
  role = "FEDERATION ADMIN",
  totalStates = 28,
  totalTournaments = 18,
}: FederationHeroBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0b1329] p-6 sm:p-8 text-white shadow-2xl">
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 -bottom-20 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-40 w-40 rounded-full bg-emerald-500/10 blur-2xl" />

      {/* Decorative Target rings in background */}
      <div className="pointer-events-none absolute -right-12 -bottom-12 opacity-10">
        <div className="flex h-64 w-64 items-center justify-center rounded-full border-4 border-white/20">
          <div className="flex h-48 w-48 items-center justify-center rounded-full border-4 border-white/30">
            <div className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white/40">
              <div className="h-16 w-16 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left column: Federation Identity & Welcome */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          {/* Official Federation Gold Emblem */}
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-primary/25 border border-primary/40 px-2.5 py-0.5 text-[11px] font-black uppercase tracking-wider text-blue-300">
                {role.replace("_", " ")}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live Telemetry & Sync
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-slate-400 font-medium">
                <ShieldCheck className="h-3.5 w-3.5 text-blue-400" />
                World Archery & IOA Affiliated
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white font-heading">
              {federationName}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Welcome back,{" "}
              <span className="font-bold text-white">{userName}</span>.
              Overseeing{" "}
              <span className="font-bold text-amber-400">
                {totalStates} State Chapters
              </span>
              , grassroots pipelines, and{" "}
              <span className="font-bold text-emerald-400">
                {totalTournaments} National Tournaments
              </span>{" "}
              across India.
            </p>
          </div>
        </div>

        {/* Right column: Federation Quick Action Controls */}
        <div className="flex flex-wrap items-center gap-3 self-start lg:self-center">
          <Button
            asChild
            className="gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-primary to-indigo-600 px-5 py-5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50 hover:opacity-95 transition-all cursor-pointer border border-blue-400/30"
          >
            <Link to="/tournaments">
              <Plus className="h-4 w-4" />
              <span>Host Tournament</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="gap-2 rounded-2xl border-slate-700 bg-slate-900/80 px-4 py-5 text-sm font-bold text-slate-200 hover:bg-slate-800 hover:text-white hover:border-slate-600 transition-all cursor-pointer"
          >
            <Link to="/players">
              {/* <Sparkles className="h-4 w-4 text-amber-400" /> */}
              <span>Athletes Registry</span>
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
