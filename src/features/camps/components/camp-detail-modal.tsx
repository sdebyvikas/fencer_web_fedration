import { useState, useEffect } from "react";
import {
  X,
  Calendar,
  MapPin,
  Users,
  Award,
  Save,
  Check,
  Search,
  ArrowRight,
  ShieldCheck,
  FileSpreadsheet,
  Layers,
  FileText,
  UserCheck,
  CheckCircle2,
  Clock,
  AlertCircle,
  Building2,
  Phone,
  Mail,
  Flame,
  Target,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { toast } from "sonner";
import { useCampsData } from "../camps.store";
import { EditCampModal } from "./edit-camp-modal";
import type {
  CampEvent,
  EvaluationVerdict,
  PlayerEvaluation,
} from "../camps.types";
import { cn, formatDate } from "@/lib/utils";

interface CampDetailModalProps {
  camp: CampEvent | null;
  isOpen: boolean;
  onClose: () => void;
}

const VERDICT_STYLES: Record<
  EvaluationVerdict,
  { label: string; badge: string; color: string }
> = {
  SELECTED: {
    label: "Selected",
    badge:
      "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    color: "text-emerald-600",
  },
  STANDBY: {
    label: "Standby",
    badge:
      "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    color: "text-amber-600",
  },
  REJECTED: {
    label: "Not Selected",
    badge: "bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30",
    color: "text-rose-600",
  },
  PENDING: {
    label: "Pending",
    badge: "bg-muted text-muted-foreground border-border",
    color: "text-muted-foreground",
  },
};

export function CampDetailModal({
  camp: initialCamp,
  isOpen,
  onClose,
}: CampDetailModalProps) {
  const {
    camps,
    updatePlayerEvaluation,
    updateCampStatus,
    playersPool,
    coaches,
  } = useCampsData();
  const [activeTab, setActiveTab] = useState<
    "DETAILS" | "BATCHES" | "SCORESHEET"
  >("DETAILS");
  const [searchFilter, setSearchFilter] = useState("");
  const [verdictFilter, setVerdictFilter] = useState<"ALL" | EvaluationVerdict>(
    "ALL",
  );

  // Edit Modal state
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeCamp, setActiveCamp] = useState<CampEvent | null>(initialCamp);

  // Local state for editable evaluations
  const [evaluations, setEvaluations] = useState<PlayerEvaluation[]>([]);

  // Sync activeCamp with props or store changes
  useEffect(() => {
    if (!initialCamp) return;
    const freshCamp = camps.find((c) => c.id === initialCamp.id) || initialCamp;
    setActiveCamp(freshCamp);
  }, [initialCamp, camps]);

  // Sync evaluations when activeCamp opens or updates
  useEffect(() => {
    if (!activeCamp) return;

    if (activeCamp.evaluations && activeCamp.evaluations.length > 0) {
      setEvaluations(activeCamp.evaluations);
    } else {
      // Auto populate if empty from player pool
      const generated: PlayerEvaluation[] = activeCamp.playerIds.map(
        (pid: string) => {
          const playerObj = playersPool.find((p) => p.id === pid);
          let assignedCoachName = "Unassigned";
          let assignedCoachId = "";

          activeCamp.coachAssignments?.forEach((a) => {
            if (a.playerIds.includes(pid)) {
              assignedCoachName = a.coachName;
              assignedCoachId = a.coachId;
            }
          });

          return {
            playerId: pid,
            playerName: playerObj?.name || `Athlete #${pid}`,
            playerClub: playerObj?.club || playerObj?.district || "State Club",
            playerAge: playerObj?.age,
            playerGender: playerObj?.gender,
            coachId: assignedCoachId,
            coachName: assignedCoachName,
            fitnessScore: undefined,
            skillScore: undefined,
            attendancePercentage: 100,
            verdict: "PENDING",
            remarks: "",
            updatedAt: new Date().toISOString(),
          };
        },
      );
      setEvaluations(generated);
    }
  }, [activeCamp, playersPool]);

  if (!isOpen || !activeCamp) return null;

  const camp = activeCamp;

  // Handle Score Change
  const handleScoreChange = (
    playerId: string,
    field: keyof PlayerEvaluation,
    value: any,
  ) => {
    setEvaluations((prev) =>
      prev.map((item) =>
        item.playerId === playerId ? { ...item, [field]: value } : item,
      ),
    );
  };

  const handleSaveEvaluation = (playerId: string) => {
    const target = evaluations.find((e) => e.playerId === playerId);
    if (!target) return;

    updatePlayerEvaluation(camp.id, playerId, target);
    toast.success(`Evaluation for ${target.playerName} updated!`);
  };

  const handleSaveAllEvaluations = () => {
    evaluations.forEach((evalItem) => {
      updatePlayerEvaluation(camp.id, evalItem.playerId, evalItem);
    });
    toast.success("All athlete scorecards saved successfully!");
  };

  const handleToggleCampStatus = () => {
    const nextStatus = camp.status === "COMPLETED" ? "ONGOING" : "COMPLETED";
    updateCampStatus(camp.id, nextStatus);
    toast.success(`Camp marked as ${nextStatus}!`);
  };

  const selectedCount = evaluations.filter(
    (e) => e.verdict === "SELECTED",
  ).length;
  const standbyCount = evaluations.filter(
    (e) => e.verdict === "STANDBY",
  ).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative flex h-[92vh] max-h-[900px] w-full max-w-5xl flex-col rounded-2xl border border-border bg-card shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden">
        {/* Header Banner */}
        <div className="border-b border-border/80 bg-gradient-to-r from-primary/10 via-card to-card p-6 shrink-0">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
                    camp.status === "ONGOING"
                      ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                      : camp.status === "COMPLETED"
                        ? "bg-blue-500/15 text-blue-600 dark:text-blue-400"
                        : "bg-amber-500/15 text-amber-600 dark:text-amber-400",
                  )}
                >
                  ● {camp.status}
                </span>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  {camp.category.replace(/_/g, " ")}
                </span>
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-foreground">
                {camp.name}
              </h2>

              <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap pt-1">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  {camp.venue}, {camp.city}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  {formatDate(camp.startDate)} – {formatDate(camp.endDate)}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5 text-primary" />
                  {camp.totalAthletes} Athletes • {camp.coachesCount} Coaches
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors cursor-pointer shrink-0"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-border/60 text-xs">
            <div className="rounded-xl bg-card/60 p-2 border border-border/70">
              <span className="text-[10px] text-muted-foreground font-semibold uppercase">
                Selected
              </span>
              <p className="text-sm font-extrabold text-emerald-600">
                {selectedCount} Athletes
              </p>
            </div>
            <div className="rounded-xl bg-card/60 p-2 border border-border/70">
              <span className="text-[10px] text-muted-foreground font-semibold uppercase">
                Standby
              </span>
              <p className="text-sm font-extrabold text-amber-500">
                {standbyCount} Athletes
              </p>
            </div>
            <div className="rounded-xl bg-card/60 p-2 border border-border/70">
              <span className="text-[10px] text-muted-foreground font-semibold uppercase">
                Total Roster
              </span>
              <p className="text-sm font-extrabold text-foreground">
                {camp.totalAthletes} Players
              </p>
            </div>
            <div className="flex items-center justify-end">
              <Button
                size="sm"
                variant={camp.status === "COMPLETED" ? "outline" : "default"}
                onClick={handleToggleCampStatus}
                className="rounded-xl text-xs font-bold w-full"
              >
                {camp.status === "COMPLETED"
                  ? "Reopen Camp"
                  : "Mark Camp Completed"}
              </Button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-border px-6 py-2 bg-muted/20 gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab("SCORESHEET")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer",
              activeTab === "SCORESHEET"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            📝 Evaluation & Assessment Scoresheet
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("BATCHES")}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-bold transition-all cursor-pointer",
              activeTab === "BATCHES"
                ? "bg-primary text-primary-foreground shadow-xs"
                : "text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            🧑‍🏫 Coach-Player Mapping Matrix
          </button>
        </div>

        {/* Scrollable Tab Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* ================= TAB 1: SCORESHEET ================= */}
          {activeTab === "SCORESHEET" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground">
                    Player Performance & Recommendation Scoresheet
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    Coaches evaluate fitness benchmarks (out of 100), skill
                    rating (out of 10), and provide selection verdicts.
                  </p>
                </div>

                <Button
                  size="sm"
                  onClick={handleSaveAllEvaluations}
                  className="rounded-xl gap-2 text-xs font-bold shadow-xs cursor-pointer shrink-0"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save All Changes</span>
                </Button>
              </div>

              {/* Editable Scores Table */}
              <div className="rounded-2xl border border-border/80 overflow-hidden bg-card">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-muted/50 text-muted-foreground font-bold border-b border-border/70 uppercase text-[10px]">
                      <tr>
                        <th className="p-3.5">Athlete</th>
                        <th className="p-3.5">Assigned Coach</th>
                        <th className="p-3.5 w-24">Fitness (100)</th>
                        <th className="p-3.5 w-24">Skill (10)</th>
                        <th className="p-3.5 w-44">Final Verdict</th>
                        <th className="p-3.5">Coach Remarks</th>
                        <th className="p-3.5 text-right w-16">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {evaluations.length === 0 ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="p-8 text-center text-muted-foreground"
                          >
                            No athletes enrolled in this camp.
                          </td>
                        </tr>
                      ) : (
                        evaluations.map((evalItem) => {
                          return (
                            <tr
                              key={evalItem.playerId}
                              className="hover:bg-muted/30 transition-colors"
                            >
                              {/* Athlete Name */}
                              <td className="p-3.5">
                                <p className="font-bold text-foreground">
                                  {evalItem.playerName}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                  {evalItem.playerClub}
                                </p>
                              </td>

                              {/* Assigned Coach */}
                              <td className="p-3.5 font-medium text-foreground">
                                <span className="inline-flex items-center gap-1 rounded-md bg-muted px-2 py-0.5 text-[11px]">
                                  🧑‍🏫 {evalItem.coachName}
                                </span>
                              </td>

                              {/* Fitness Score */}
                              <td className="p-3.5">
                                <Input
                                  type="number"
                                  min={0}
                                  max={100}
                                  placeholder="0-100"
                                  value={evalItem.fitnessScore ?? ""}
                                  onChange={(e) =>
                                    handleScoreChange(
                                      evalItem.playerId,
                                      "fitnessScore",
                                      e.target.value === ""
                                        ? undefined
                                        : Number(e.target.value),
                                    )
                                  }
                                  className="h-8 rounded-lg text-xs font-bold"
                                />
                              </td>

                              {/* Skill Score */}
                              <td className="p-3.5">
                                <Input
                                  type="number"
                                  min={0}
                                  max={10}
                                  step={0.1}
                                  placeholder="0-10"
                                  value={evalItem.skillScore ?? ""}
                                  onChange={(e) =>
                                    handleScoreChange(
                                      evalItem.playerId,
                                      "skillScore",
                                      e.target.value === ""
                                        ? undefined
                                        : Number(e.target.value),
                                    )
                                  }
                                  className="h-8 rounded-lg text-xs font-bold"
                                />
                              </td>

                              {/* Final Verdict */}
                              <td className="p-3.5">
                                <select
                                  value={evalItem.verdict}
                                  onChange={(e) =>
                                    handleScoreChange(
                                      evalItem.playerId,
                                      "verdict",
                                      e.target.value as EvaluationVerdict,
                                    )
                                  }
                                  className={cn(
                                    "w-full rounded-lg border px-2.5 py-1 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-primary",
                                    VERDICT_STYLES[evalItem.verdict]?.badge ||
                                      "",
                                  )}
                                >
                                  <option value="SELECTED">🟢 SELECTED</option>
                                  <option value="STANDBY">🟡 STANDBY</option>
                                  <option value="REJECTED">
                                    🔴 NOT SELECTED
                                  </option>
                                  <option value="PENDING">⚪ PENDING</option>
                                </select>
                              </td>

                              {/* Remarks */}
                              <td className="p-3.5">
                                <Input
                                  placeholder="Notes & feedback..."
                                  value={evalItem.remarks || ""}
                                  onChange={(e) =>
                                    handleScoreChange(
                                      evalItem.playerId,
                                      "remarks",
                                      e.target.value,
                                    )
                                  }
                                  className="h-8 rounded-lg text-xs"
                                />
                              </td>

                              {/* Save Individual */}
                              <td className="p-3.5 text-right">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  onClick={() =>
                                    handleSaveEvaluation(evalItem.playerId)
                                  }
                                  className="h-7 w-7 rounded-lg text-primary hover:bg-primary/10"
                                  title="Save this row"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                </Button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ================= TAB 2: COACH-PLAYER MAPPING BATCHES ================= */}
          {activeTab === "BATCHES" && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-foreground">
                  Coach-Wise Assigned Athlete Batches
                </h3>
                <p className="text-xs text-muted-foreground">
                  Overview of all participating coaches and their assigned
                  training squads.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {camp.coachAssignments.map((assignment) => {
                  return (
                    <Card
                      key={assignment.coachId}
                      className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs space-y-3"
                    >
                      <div className="flex items-center justify-between border-b border-border/60 pb-3">
                        <div>
                          <h4 className="text-sm font-bold text-foreground">
                            🧑‍🏫 {assignment.coachName}
                          </h4>
                          <p className="text-xs font-semibold text-primary">
                            {assignment.coachSpecialization ||
                              assignment.assignedRole}
                          </p>
                        </div>
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
                          {assignment.playerIds.length} Athletes
                        </span>
                      </div>

                      {/* Players List */}
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {assignment.playerIds.map((pid) => {
                          const evalObj = evaluations.find(
                            (e) => e.playerId === pid,
                          );
                          const playerObj = playersPool.find(
                            (p) => p.id === pid,
                          );

                          return (
                            <div
                              key={pid}
                              className="flex items-center justify-between rounded-xl bg-muted/40 p-2.5 text-xs"
                            >
                              <div>
                                <p className="font-bold text-foreground">
                                  {playerObj?.name ||
                                    evalObj?.playerName ||
                                    pid}
                                </p>
                                <p className="text-[10px] text-muted-foreground">
                                  {playerObj?.club ||
                                    evalObj?.playerClub ||
                                    "Club"}{" "}
                                  • Rank #{playerObj?.ranking || "-"}
                                </p>
                              </div>

                              <span
                                className={cn(
                                  "rounded-md border px-2 py-0.5 text-[10px] font-bold uppercase",
                                  VERDICT_STYLES[evalObj?.verdict || "PENDING"]
                                    ?.badge,
                                )}
                              >
                                {evalObj?.verdict || "PENDING"}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-2 border-t border-border/80 px-6 py-4 bg-muted/10 shrink-0">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="rounded-xl text-xs font-semibold cursor-pointer"
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
