import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Users,
  Award,
  Plus,
  FileSpreadsheet,
  Eye,
  Search,
  Loader2,
  CheckCircle2,
  Lock,
  ShieldAlert,
  Building2,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table/data-table";
import {
  Player,
  Athlete,
  RankedAthlete,
  AthleteLeaderboardPodium,
  useFederationPlayers,
  useFederationAthletes,
  useSetPlayerStatus,
  AddAthleteModal,
  BulkUploadModal,
  ViewPlayerModal,
} from "@/features/players";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { cn } from "@/lib/utils";

export default function PlayersPage() {
  const user = useAuthStore((state) => state.user);

  const isSuperAdmin = user?.role === "SUPER_ADMIN";
  const isFederationAdmin = user?.role === "FEDERATION_ADMIN";
  const isStateAdmin = user?.role === "STATE_ADMIN";

  // Only Federation Admin & Super Admin have athlete addition rights
  const canAddAthletes = isFederationAdmin || isSuperAdmin;
  const userState = user?.state || "Karnataka";

  const [activeTab, setActiveTab] = useState<"PLAYERS" | "ATHLETES">("PLAYERS");

  // Modals
  const [isAddAthleteOpen, setIsAddAthleteOpen] = useState(false);
  const [isBulkUploadOpen, setIsBulkUploadOpen] = useState(false);
  const [viewingPlayer, setViewingPlayer] = useState<Player | null>(null);

  // TanStack Query Hooks
  const { data: playersData, isLoading: isLoadingPlayers } =
    useFederationPlayers({ limit: 100 });
  const { data: athletesData, isLoading: isLoadingAthletes } =
    useFederationAthletes({ limit: 100 });

  const setStatusMutation = useSetPlayerStatus();

  const allPlayers = playersData?.players || [];
  const allAthletes = athletesData?.athletes || [];

  // Filter players & athletes to own state if State Admin
  const players = useMemo(() => {
    if (canAddAthletes) return allPlayers;
    return allPlayers.filter((p) => {
      const stateVal =
        typeof p.state === "object" && p.state !== null
          ? (p.state as any).name
          : (p.state as string);
      if (!stateVal) return true;
      return (
        stateVal.toLowerCase().includes(userState.toLowerCase()) ||
        userState.toLowerCase().includes(stateVal.toLowerCase())
      );
    });
  }, [allPlayers, canAddAthletes, userState]);

  const athletes = useMemo(() => {
    if (canAddAthletes) return allAthletes;
    return allAthletes.filter((a) => {
      const p = a.player;
      if (!p) return true;
      const stateVal =
        typeof p.state === "object" && p.state !== null
          ? (p.state as any).name
          : (p.state as string);
      if (!stateVal) return true;
      return (
        stateVal.toLowerCase().includes(userState.toLowerCase()) ||
        userState.toLowerCase().includes(stateVal.toLowerCase())
      );
    });
  }, [allAthletes, canAddAthletes, userState]);

  // Toggle Player Status (Only for Federation / Super Admin)
  const handleToggleStatus = async (player: Player) => {
    if (!canAddAthletes) {
      toast.info(
        "Only the National Federation has permission to update athlete status.",
      );
      return;
    }
    const newStatus = player.status === "ACTIVE" ? "INACTIVE" : "ACTIVE";
    try {
      await setStatusMutation.mutateAsync({
        id: player._id,
        status: newStatus,
      });
      toast.success(`${player.firstName}'s status updated to ${newStatus}`);
    } catch (err: any) {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          "Failed to update status",
      );
    }
  };

  const handleSelectPodiumAthlete = (ath: RankedAthlete) => {
    const matchedPlayer = allPlayers.find(
      (p) =>
        p.firstName.toLowerCase() === ath.firstName.toLowerCase() &&
        p.lastName.toLowerCase() === ath.lastName.toLowerCase(),
    );
    if (matchedPlayer) {
      setViewingPlayer(matchedPlayer);
    } else {
      setViewingPlayer({
        _id: ath.id,
        firstName: ath.firstName,
        lastName: ath.lastName,
        email: ath.email,
        gender: "MALE",
        state: ath.state,
        city: ath.district,
        isAthlete: true,
        status: ath.status,
      } as Player);
    }
  };

  // 1. Players Table Columns
  const playerColumns = useMemo<ColumnDef<Player>[]>(
    () => [
      {
        id: "rank",
        header: () => <div className="text-center">Rank</div>,
        cell: ({ row }) => {
          const rank = (row.original as any).rank || row.index + 1;
          return (
            <div className="flex items-center justify-center">
              <span className="text-xs font-bold text-slate-400">#{rank}</span>
            </div>
          );
        },
      },
      {
        accessorKey: "name",
        header: "PLAYER",
        cell: ({ row }) => {
          const p = row.original;
          return (
            <div className="flex items-center gap-2.5 min-w-[180px]">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/50 text-sky-600 font-bold text-xs shrink-0">
                {p.firstName.charAt(0)}
                {p.lastName?.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-900 dark:text-foreground text-[13px]">
                  {p.firstName} {p.lastName}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {p.email}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "gender",
        header: "GENDER / DOB",
        cell: ({ row }) => (
          <div className="flex flex-col text-[12px]">
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {row.original.gender}
            </span>
            <span className="text-[11px] text-slate-500">
              {row.original.dob || "-"}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "city",
        header: "LOCATION",
        cell: ({ row }) => (
          <span className="text-slate-700 dark:text-slate-300 text-xs">
            {row.original.city || userState}{" "}
            {row.original.pincode ? `(${row.original.pincode})` : ""}
          </span>
        ),
      },
      {
        id: "athleteStatus",
        header: "LICENSE",
        cell: ({ row }) =>
          row.original.isAthlete ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/40 px-2.5 py-0.5 text-[11px] font-bold text-amber-600 border border-amber-200">
              <Award className="h-3 w-3" />
              <span>Certified Athlete</span>
            </span>
          ) : (
            <span className="text-[11px] text-slate-400 font-medium">
              Standard Player
            </span>
          ),
      },
      {
        accessorKey: "status",
        header: () => <div className="text-center">STATUS</div>,
        cell: ({ row }) => {
          const isActive = row.original.status === "ACTIVE";
          if (!canAddAthletes) {
            return (
              <div className="text-center">
                {isActive ? (
                  <span className="inline-block rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                    Active
                  </span>
                ) : (
                  <span className="inline-block rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                    Inactive
                  </span>
                )}
              </div>
            );
          }

          return (
            <div className="text-center">
              <button
                onClick={() => handleToggleStatus(row.original)}
                className="cursor-pointer transition-transform active:scale-95"
                title="Click to toggle status"
              >
                {isActive ? (
                  <span className="inline-block rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                    Active
                  </span>
                ) : (
                  <span className="inline-block rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                    Inactive
                  </span>
                )}
              </button>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">ACTIONS</div>,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1.5">
            <button
              onClick={() => setViewingPlayer(row.original)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
              title="View Player Profile"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    [canAddAthletes, userState],
  );

  // 2. Athletes Table Columns
  const athleteColumns = useMemo<ColumnDef<Athlete>[]>(
    () => [
      {
        id: "rank",
        header: () => <div className="text-center">RANK</div>,
        cell: ({ row }) => {
          const rank = (row.original as any).rank || row.index + 1;
          return (
            <div className="flex items-center justify-center">
              {rank === 1 ? (
                <span className="inline-flex items-center justify-center gap-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 px-2 py-0.5 text-xs font-black text-amber-500">
                  🥇 1
                </span>
              ) : rank === 2 ? (
                <span className="inline-flex items-center justify-center gap-0.5 rounded-lg bg-slate-300/20 border border-slate-400/40 px-2 py-0.5 text-xs font-black text-slate-400">
                  🥈 2
                </span>
              ) : rank === 3 ? (
                <span className="inline-flex items-center justify-center gap-0.5 rounded-lg bg-amber-700/15 border border-amber-700/30 px-2 py-0.5 text-xs font-black text-amber-600 dark:text-amber-400">
                  🥉 3
                </span>
              ) : (
                <span className="inline-flex items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-xs font-bold text-slate-500 dark:text-slate-400">
                  #{rank}
                </span>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "player",
        header: "ATHLETE",
        cell: ({ row }) => {
          const a = row.original;
          const name = a.player
            ? `${a.player.firstName} ${a.player.lastName}`
            : "Athlete #" + a._id.slice(-6);
          const email = a.player?.email || "-";
          return (
            <div className="flex items-center gap-2.5 min-w-[180px]">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 dark:bg-amber-950/50 text-amber-600 font-bold text-xs shrink-0">
                <Award className="h-4 w-4" />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-900 dark:text-foreground text-[13px]">
                  {name}
                </span>
                <span className="text-[11px] text-slate-500 font-mono">
                  {email}
                </span>
              </div>
            </div>
          );
        },
      },
      {
        accessorKey: "source",
        header: "SELECTION SOURCE",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md">
            {row.original.source}
          </span>
        ),
      },
      {
        accessorKey: "notes",
        header: "NOTES",
        cell: ({ row }) => (
          <span className="text-xs text-slate-600 dark:text-slate-400 line-clamp-1 max-w-[200px]">
            {row.original.notes || "-"}
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: () => <div className="text-center">STATUS</div>,
        cell: ({ row }) => (
          <div className="text-center">
            <span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-600 border border-emerald-200">
              {row.original.status}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "CERTIFIED DATE",
        cell: ({ row }) => (
          <span className="text-slate-500 text-xs whitespace-nowrap">
            {row.original.createdAt
              ? new Date(row.original.createdAt).toLocaleDateString()
              : "-"}
          </span>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">ACTIONS</div>,
        cell: ({ row }) => {
          const p = row.original.player;
          if (!p) return null;
          return (
            <div className="flex items-center justify-end gap-1.5">
              <button
                onClick={() => setViewingPlayer(p)}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
                title="View Athlete Profile"
              >
                <Eye className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        },
      },
    ],
    [],
  );

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Header with Quick Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight flex items-center gap-2.5">
            <Users className="h-7 w-7 text-[#0284c7]" />
            <span>
              {isStateAdmin
                ? `${userState} State Athletes Registry (View Only)`
                : "Athletes & Players Registry"}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
            {isStateAdmin
              ? `Viewing licensed athletes and state roster for ${userState}. Certified by the National Federation.`
              : "Manage sport-specific player registrations, verify credentials, and license certified athletes."}
          </p>
        </div>

        {/* Action Buttons: Only for Federation & Super Admin */}
        {canAddAthletes ? (
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsBulkUploadOpen(true)}
              variant="outline"
              className="h-10 rounded-xl gap-2 font-bold border-slate-200 text-slate-700 bg-white hover:bg-slate-50 shadow-2xs cursor-pointer"
            >
              <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
              <span>Bulk Upload</span>
            </Button>

            <Button
              onClick={() => setIsAddAthleteOpen(true)}
              className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Add Athlete</span>
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-2xl border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs text-primary font-bold">
            <Lock className="h-4 w-4" />
            <span>National Federation Managed Roster</span>
          </div>
        )}
      </div>

      {/* State Admin Notice Banner */}
      {isStateAdmin && (
        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-4 flex items-center gap-3 text-xs text-blue-900 dark:text-blue-200">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-600 font-bold">
            <Building2 className="h-4 w-4" />
          </div>
          <div>
            <p className="font-bold">
              State Association View Mode ({userState})
            </p>
            <p className="text-muted-foreground mt-0.5">
              Athlete registrations and official license issuances are
              maintained by the National Federation. State Association
              administrators have verified read-only access to state player
              dossiers and scorecards.
            </p>
          </div>
        </div>
      )}

      {/* 2. LIVE ATHLETE LEADERBOARD & PODIUM (National, State, District) */}
      <AthleteLeaderboardPodium onSelectAthlete={handleSelectPodiumAthlete} />

      {/* 3. Top KPI Counters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600 font-bold">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {isStateAdmin
                ? `${userState} Registered Players`
                : "Total Registered Players"}
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {players.length}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600 font-bold">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              {isStateAdmin
                ? `${userState} Licensed Athletes`
                : "Licensed Athletes"}
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {athletes.length}
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 font-bold">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500">
              Active Players
            </p>
            <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
              {players.filter((p) => p.status === "ACTIVE").length}
            </p>
          </div>
        </div>
      </div>

      {/* 4. Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-border gap-6">
        <button
          onClick={() => setActiveTab("PLAYERS")}
          className={cn(
            "pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer",
            activeTab === "PLAYERS"
              ? "border-sky-600 text-sky-600 dark:text-sky-400"
              : "border-transparent text-slate-400 hover:text-slate-600",
          )}
        >
          <Users className="h-4 w-4" />
          <span>All Players ({players.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("ATHLETES")}
          className={cn(
            "pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 cursor-pointer",
            activeTab === "ATHLETES"
              ? "border-amber-500 text-amber-600 dark:text-amber-400"
              : "border-transparent text-slate-400 hover:text-slate-600",
          )}
        >
          <Award className="h-4 w-4" />
          <span>Licensed Athletes ({athletes.length})</span>
        </button>
      </div>

      {/* 4. Live DataTable */}
      {isLoadingPlayers || isLoadingAthletes ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-card rounded-2xl border border-slate-200">
          <Loader2 className="h-8 w-8 animate-spin text-[#0284c7] mb-2" />
          <p className="text-xs text-slate-500">
            Loading records from server...
          </p>
        </div>
      ) : activeTab === "PLAYERS" ? (
        <DataTable
          columns={playerColumns}
          data={players}
          searchPlaceholder="Search players by name, email or city..."
          pageSize={10}
        />
      ) : (
        <DataTable
          columns={athleteColumns}
          data={athletes}
          searchPlaceholder="Search licensed athletes..."
          pageSize={10}
        />
      )}

      {/* 5. Modals (Only for Federation/Super Admin) */}
      {canAddAthletes && (
        <>
          <AddAthleteModal
            isOpen={isAddAthleteOpen}
            onClose={() => setIsAddAthleteOpen(false)}
          />
          <BulkUploadModal
            isOpen={isBulkUploadOpen}
            onClose={() => setIsBulkUploadOpen(false)}
          />
        </>
      )}
      <ViewPlayerModal
        isOpen={!!viewingPlayer}
        player={viewingPlayer}
        onClose={() => setViewingPlayer(null)}
      />
    </div>
  );
}
