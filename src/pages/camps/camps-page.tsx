// src/pages/camps/camps-page.tsx
import { useState } from "react";
import { Tent, Users, UserCheck, Flame, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CampsListTab, CoachesListTab } from "@/features/camps";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { cn } from "@/lib/utils";

export default function CampsPage() {
  const [activeTab, setActiveTab] = useState<"CAMPS" | "COACHES">("CAMPS");
  const user = useAuthStore((state) => state.user);

  return (
    <div className="space-y-6">
      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          {/* <div className="flex items-center gap-2 mb-1">
            <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary uppercase">
              {user?.stateAssociationName || `${user?.state || "State"} Association`}
            </span>
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              State Portal
            </span>
          </div> */}

          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
            <span>Talent Identification</span>
            {/* <span className="text-xl">⛺</span> */}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl">
            Organize state selection trials, manage accredited coaches, map
            athletes to evaluator batches, and submit official performance
            scoresheets.
          </p>
        </div>
      </div>

      {/* 2. Main Tab Selector */}
      <div className="flex border-b border-border/80 gap-4">
        <button
          type="button"
          onClick={() => setActiveTab("CAMPS")}
          className={cn(
            "flex items-center gap-2 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer",
            activeTab === "CAMPS"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          <Tent className="h-4 w-4" />
          <span>All Camps & Events</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("COACHES")}
          className={cn(
            "flex items-center gap-2 pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer",
            activeTab === "COACHES"
              ? "border-primary text-primary"
              : "border-transparent text-muted-foreground hover:text-foreground",
          )}
        >
          <UserCheck className="h-4 w-4" />
          <span>Coaches Directory</span>
        </button>
      </div>

      {/* 3. Tab Content */}
      {activeTab === "CAMPS" ? <CampsListTab /> : <CoachesListTab />}
    </div>
  );
}
