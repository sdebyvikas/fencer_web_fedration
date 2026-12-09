// src/pages/state-units/state-units-page.tsx
import { useState } from "react";
import {
  MapPin,
  Search,
  Users,
  Mail,
  Phone,
  Loader2,
  KeyRound,
  Globe2,
  Plus,
  Eye,
  Building2,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStatesList } from "@/features/players";
import { useFederationSummaryReport } from "@/features/dashboard";
import { useAuthStore } from "@/features/auth/store/auth.store";
import {
  SubUsersManagementView,
  AddStateAssociationModal,
  ViewStateDrilldownModal,
} from "@/features/state-units";
import { cn } from "@/lib/utils";

interface StateItem {
  _id: string;
  name: string;
  code?: string;
  contactEmail?: string;
  contactPhone?: string;
  presidentName?: string;
  secretaryName?: string;
  registrationNumber?: string;
  address?: string;
  isActive?: boolean;
}

export default function StateUnitsPage() {
  const user = useAuthStore((state) => state.user);
  const isStateAdmin = user?.role === "STATE_ADMIN";
  const isFederationAdmin =
    user?.role === "FEDERATION_ADMIN" || user?.role === "SUPER_ADMIN";

  const [activeTab, setActiveTab] = useState<"sub-logins" | "states-directory">(
    isStateAdmin ? "sub-logins" : "states-directory",
  );
  const [search, setSearch] = useState("");

  // Modals state
  const [isAddStateModalOpen, setIsAddStateModalOpen] = useState(false);
  const [selectedStateForDrilldown, setSelectedStateForDrilldown] = useState<
    (StateItem & { playerCount?: number }) | null
  >(null);

  // 1. Live States List from API (GET /states)
  const {
    data = [],
    isLoading: isLoadingStates,
    refetch: refetchStates,
  } = useStatesList();
  const states = (data || []) as StateItem[];

  // 2. Live Federation Summary for State Players Count (GET /federation/reports/summary)
  const { data: summary } = useFederationSummaryReport();

  const stateCountsMap = new Map<string, number>();
  summary?.playersByState?.forEach((item) => {
    stateCountsMap.set(item.stateId, item.count);
  });

  const filtered = states.filter(
    (s: StateItem) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      (s.code && s.code.toLowerCase().includes(search.toLowerCase())),
  );

  const activeStateName = user?.state || "Karnataka";
  const activeSport = user?.sport || "archery";

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
            <MapPin className="h-7 w-7 text-primary" />
            <span>
              {isStateAdmin
                ? `${activeStateName} State Unit & District Logins`
                : "State Associations & District Units"}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            {isFederationAdmin
              ? "Oversee affiliated state associations, drill down into state clubs & schools, and onboard new state units."
              : "Manage district sports officers (DSO), affiliated clubs, schools, and state governance records."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {isFederationAdmin && (
            <Button
              onClick={() => setIsAddStateModalOpen(true)}
              className="rounded-xl font-bold gap-2 shadow-sm"
            >
              <Plus className="h-4 w-4" />
              <span>Onboard State Unit</span>
            </Button>
          )}

          {/* Tab Switcher Pills (If State Admin or Multiple Views) */}
          {isStateAdmin && (
            <div className="flex items-center gap-1.5 bg-muted/70 p-1.5 rounded-2xl border border-border/80 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab("sub-logins")}
                className={cn(
                  "flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  activeTab === "sub-logins"
                    ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <KeyRound className="h-3.5 w-3.5 text-primary" />
                <span>District & Sub-Logins</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("states-directory")}
                className={cn(
                  "flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  activeTab === "states-directory"
                    ? "bg-card text-foreground shadow-xs ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <Globe2 className="h-3.5 w-3.5 text-primary" />
                <span>All States Directory</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* View Content */}
      {activeTab === "sub-logins" && isStateAdmin ? (
        <SubUsersManagementView
          stateName={activeStateName}
          sport={activeSport}
        />
      ) : (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search state (e.g. Rajasthan, RJ, Maharashtra)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 h-10 rounded-xl"
              />
            </div>
            <div className="text-xs text-muted-foreground font-medium">
              Showing <strong>{filtered.length}</strong> of{" "}
              <strong>{states.length}</strong> Affiliated States
            </div>
          </div>

          {isLoadingStates ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-card">
              <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
              <h3 className="text-base font-bold text-foreground">
                No State Associations Found
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Click "Onboard State Unit" above to register a new state
                association.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((state: StateItem) => {
                const playerCount = stateCountsMap.get(state._id) || 0;

                return (
                  <Card
                    key={state._id}
                    className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/50 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-base font-extrabold text-primary border border-primary/20 group-hover:scale-105 transition-transform">
                            {state.code || "IN"}
                          </span>
                          <div>
                            <h3 className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">
                              {state.name}
                            </h3>
                            <span className="text-[11px] text-muted-foreground">
                              State Code:{" "}
                              <strong className="text-foreground">
                                {state.code || "N/A"}
                              </strong>
                            </span>
                          </div>
                        </div>

                        <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          AFFILIATED
                        </span>
                      </div>

                      <div className="mt-4 space-y-1.5 text-xs text-muted-foreground">
                        {state.contactEmail && (
                          <p className="flex items-center gap-2 truncate">
                            <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span className="truncate">
                              {state.contactEmail}
                            </span>
                          </p>
                        )}
                        {state.contactPhone && (
                          <p className="flex items-center gap-2">
                            <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
                            <span>{state.contactPhone}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-border/60 space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-muted-foreground flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5 text-primary" />
                          Registered Roster:
                        </span>
                        <span className="font-extrabold text-foreground text-sm">
                          {playerCount} Archers
                        </span>
                      </div>

                      {/* Drill-down View Button */}
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          setSelectedStateForDrilldown({
                            ...state,
                            playerCount,
                          })
                        }
                        className="w-full rounded-xl text-xs font-bold gap-1.5 bg-muted hover:bg-primary hover:text-primary-foreground transition-all cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View State Units & Hierarchy</span>
                        <ChevronRight className="h-3.5 w-3.5 ml-auto opacity-70" />
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Onboard State Association Modal */}
      <AddStateAssociationModal
        isOpen={isAddStateModalOpen}
        onClose={() => setIsAddStateModalOpen(false)}
        onSuccess={() => refetchStates()}
      />

      {/* State Hierarchy Drill-Down Modal */}
      <ViewStateDrilldownModal
        isOpen={Boolean(selectedStateForDrilldown)}
        onClose={() => setSelectedStateForDrilldown(null)}
        stateItem={selectedStateForDrilldown}
      />
    </div>
  );
}
