// src/features/state-units/components/view-state-drilldown-modal.tsx
import { useState } from "react";
import {
  X,
  MapPin,
  GraduationCap,
  School,
  Trophy,
  Users,
  Mail,
  Phone,
  Building2,
  FileText,
  UserCheck,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  Layers,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useClubsList } from "@/features/clubs";
import { useSchoolsList } from "@/features/schools";
import { useFederationTournaments } from "@/features/tournaments";
import { useFederationPlayers } from "@/features/players";
import { cn } from "@/lib/utils";

interface ViewStateDrilldownModalProps {
  isOpen: boolean;
  onClose: () => void;
  stateItem: {
    _id: string;
    id?: string;
    name: string;
    code?: string;
    contactEmail?: string;
    contactPhone?: string;
    presidentName?: string;
    secretaryName?: string;
    registrationNumber?: string;
    address?: string;
    isActive?: boolean;
    playerCount?: number;
  } | null;
}

type TabType = "overview" | "clubs" | "schools" | "tournaments" | "athletes";

export function ViewStateDrilldownModal({
  isOpen,
  onClose,
  stateItem,
}: ViewStateDrilldownModalProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");

  // Fetch state-specific or global datasets (Federation read-only)
  const { data: clubsData, isLoading: isLoadingClubs } = useClubsList(
    { stateId: stateItem?._id },
    isOpen && !!stateItem,
    true
  );
  const { data: schoolsData, isLoading: isLoadingSchools } = useSchoolsList(
    { stateId: stateItem?._id },
    isOpen && !!stateItem,
    true
  );
  const { data: tournamentsData, isLoading: isLoadingTournaments } =
    useFederationTournaments({ limit: 100 });
  const { data: playersData, isLoading: isLoadingPlayers } =
    useFederationPlayers({ limit: 100 });

  if (!isOpen || !stateItem) return null;

  const stateName = stateItem.name;
  const stateCode = stateItem.code || "IN";

  // Filter entities by this state
  const stateClubs = (clubsData?.clubs || []).filter(
    (c) =>
      (c.state || "").toLowerCase() === stateName.toLowerCase() ||
      ((c as any).stateId && ((c as any).stateId === stateItem._id || (c as any).stateId === stateItem.id)),
  );

  const stateSchools = (schoolsData?.schools || []).filter(
    (s) =>
      (s.state || "").toLowerCase() === stateName.toLowerCase() ||
      ((s as any).stateId && ((s as any).stateId === stateItem._id || (s as any).stateId === stateItem.id)),
  );

  const stateTournaments = (tournamentsData?.tournaments || []).filter((t) => {
    const tVenueState =
      typeof t.venue === "object" && t.venue !== null
        ? (t.venue as any).state || (t.venue as any).city || ""
        : String(t.venue || "");
    return (
      tVenueState.toLowerCase().includes(stateName.toLowerCase()) ||
      t.stateId === stateItem._id ||
      t.stateId === stateItem.id
    );
  });

  const statePlayers = (playersData?.players || []).filter((p) => {
    const pState =
      typeof p.state === "object" && p.state !== null
        ? (p.state as any).name
        : String(p.state || "");
    return (
      pState.toLowerCase().includes(stateName.toLowerCase()) ||
      p.stateId === stateItem._id ||
      p.stateId === stateItem.id
    );
  });

  const totalAthletes =
    stateItem.playerCount !== undefined
      ? stateItem.playerCount
      : statePlayers.length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-background/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-card rounded-2xl border border-border/80 shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-border/60 bg-muted/20 flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-lg font-black text-primary border border-primary/20 shadow-xs">
              {stateCode}
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-black text-foreground font-heading">
                  {stateName} State Association
                </h2>
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  AFFILIATED UNIT
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-2">
                <span>Code: <strong>{stateCode}</strong></span>
                <span>•</span>
                <span>Affiliated to National Federation</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-4 bg-muted/40 border-b border-border/60">
          <div className="bg-card p-3 rounded-xl border border-border/60 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-muted-foreground">Clubs</div>
              <div className="text-base font-black text-foreground">{stateClubs.length}</div>
            </div>
          </div>

          <div className="bg-card p-3 rounded-xl border border-border/60 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <School className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-muted-foreground">Schools</div>
              <div className="text-base font-black text-foreground">{stateSchools.length}</div>
            </div>
          </div>

          <div className="bg-card p-3 rounded-xl border border-border/60 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <Trophy className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-muted-foreground">Tournaments</div>
              <div className="text-base font-black text-foreground">{stateTournaments.length}</div>
            </div>
          </div>

          <div className="bg-card p-3 rounded-xl border border-border/60 flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <div className="text-[11px] font-semibold text-muted-foreground">Athletes</div>
              <div className="text-base font-black text-foreground">{totalAthletes}</div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-4 pt-3 border-b border-border/60 overflow-x-auto bg-card">
          <button
            type="button"
            onClick={() => setActiveTab("overview")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap",
              activeTab === "overview"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Building2 className="h-3.5 w-3.5" />
            <span>State Profile</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("clubs")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap",
              activeTab === "clubs"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <GraduationCap className="h-3.5 w-3.5" />
            <span>Registered Clubs ({stateClubs.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("schools")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap",
              activeTab === "schools"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <School className="h-3.5 w-3.5" />
            <span>Schools Directory ({stateSchools.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("tournaments")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap",
              activeTab === "tournaments"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Trophy className="h-3.5 w-3.5" />
            <span>Tournaments ({stateTournaments.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("athletes")}
            className={cn(
              "px-3.5 py-2 text-xs font-bold rounded-t-xl border-b-2 transition-all flex items-center gap-1.5 whitespace-nowrap",
              activeTab === "athletes"
                ? "border-primary text-primary bg-primary/5"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Athletes Roster ({statePlayers.length})</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Official Contact Info */}
                <Card className="p-4 rounded-xl border border-border/80 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 text-primary" />
                    Official Communications
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Official Email:</span>
                      <span className="font-semibold text-foreground truncate max-w-[200px]">
                        {stateItem.contactEmail || "contact@" + stateName.toLowerCase() + ".sports.org"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Contact Phone:</span>
                      <span className="font-semibold text-foreground">
                        {stateItem.contactPhone || "+91 98765 00000"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Affiliation Status:</span>
                      <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                        Active & Recognized
                      </span>
                    </div>
                  </div>
                </Card>

                {/* Governance & Officials */}
                <Card className="p-4 rounded-xl border border-border/80 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    <UserCheck className="h-3.5 w-3.5 text-primary" />
                    Association Office Bearers
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">President:</span>
                      <span className="font-semibold text-foreground">
                        {stateItem.presidentName || "State President Office"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">General Secretary:</span>
                      <span className="font-semibold text-foreground">
                        {stateItem.secretaryName || "General Secretary"}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">Registration No:</span>
                      <span className="font-mono text-xs font-bold text-foreground">
                        {stateItem.registrationNumber || `SAA-${stateCode}-AFF-2024`}
                      </span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Hierarchy Flow Banner */}
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-xs text-muted-foreground space-y-1">
                <div className="font-bold text-foreground flex items-center gap-2">
                  <Layers className="h-4 w-4 text-primary" />
                  Hierarchy & Authority Chain
                </div>
                <p>
                  This State Unit has the authority to affiliate local clubs, register schools, appoint District Sports Officers (DSO), and conduct sanctioned State Championships.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: CLUBS */}
          {activeTab === "clubs" && (
            <div className="space-y-3">
              {stateClubs.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-xl">
                  <GraduationCap className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">No clubs affiliated in this state yet.</p>
                  <p className="text-xs text-muted-foreground mt-1">Clubs are registered through the State Association portal.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stateClubs.map((club) => (
                    <Card key={club.id || club._id} className="p-4 rounded-xl border border-border/80 bg-card/60">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-sm text-foreground">{club.name}</h4>
                          <span className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3 text-primary" />
                            {club.district || "District Chapter"}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-md">
                          {club.licenseNo || "CERTIFIED"}
                        </span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Athletes: <strong className="text-foreground">{club.athleteCount || 0}</strong></span>
                        <span>Contact: <strong className="text-foreground">{club.contactPerson || "Incharge"}</strong></span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: SCHOOLS */}
          {activeTab === "schools" && (
            <div className="space-y-3">
              {stateSchools.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-xl">
                  <School className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">No schools registered in this state yet.</p>
                  <p className="text-xs text-muted-foreground mt-1">Schools register via State or District portals.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {stateSchools.map((sch) => (
                    <Card key={sch.id || sch._id} className="p-4 rounded-xl border border-border/80 bg-card/60">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-sm text-foreground">{sch.name}</h4>
                          <span className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3 text-primary" />
                            {sch.district || "District"} • {sch.board || "CBSE"}
                          </span>
                        </div>
                        <span className="text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 px-2 py-0.5 rounded-md">
                          AFFILIATED
                        </span>
                      </div>
                      <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Sports Incharge: <strong className="text-foreground">{sch.sportsIncharge || "N/A"}</strong></span>
                        <span>Phone: <strong className="text-foreground">{sch.phone || "N/A"}</strong></span>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: TOURNAMENTS */}
          {activeTab === "tournaments" && (
            <div className="space-y-3">
              {stateTournaments.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-border rounded-xl">
                  <Trophy className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm font-semibold text-foreground">No state tournaments scheduled.</p>
                  <p className="text-xs text-muted-foreground mt-1">State Association organizes state-level events.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {stateTournaments.map((t) => (
                    <Card key={t._id || t.id} className="p-4 rounded-xl border border-border/80 flex items-center justify-between">
                      <div>
                        <h4 className="font-bold text-sm text-foreground">{t.name || t.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-primary" />
                            {t.startDate ? new Date(t.startDate).toLocaleDateString() : "Upcoming"}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3 text-primary" />
                            {typeof t.venue === "object" ? t.venue?.name : t.venue || "State Sports Complex"}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-bold bg-primary/10 text-primary px-2.5 py-1 rounded-lg">
                        {t.status || "SCHEDULED"}
                      </span>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: ATHLETES */}
          {activeTab === "athletes" && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-card border border-border/80 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-foreground">Total State Registered Roster</h4>
                  <p className="text-xs text-muted-foreground">Athletes registered under affiliated clubs and schools in {stateName}</p>
                </div>
                <div className="text-2xl font-black text-primary font-heading">
                  {totalAthletes} <span className="text-xs font-normal text-muted-foreground">Archers</span>
                </div>
              </div>

              {statePlayers.length > 0 && (
                <div className="space-y-2">
                  {statePlayers.slice(0, 10).map((player) => (
                    <div
                      key={player._id || player.id}
                      className="p-3 rounded-xl border border-border/60 bg-muted/20 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 font-bold text-primary">
                          {player.firstName?.[0] || "P"}
                        </span>
                        <div>
                          <span className="font-bold text-foreground">
                            {player.firstName} {player.lastName}
                          </span>
                          <p className="text-[11px] text-muted-foreground">
                            Gender: {player.gender || "Open"} • Status: {player.status || "Active"}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono font-semibold text-muted-foreground">
                        {(player as any).uid || (player._id || player.id || "").slice(0, 8)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-border/60 bg-muted/20 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">
            Federation Governance Portal • {stateName} State Unit
          </span>
          <Button variant="outline" onClick={onClose} className="rounded-xl">
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
