import { useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import {
  Trophy,
  Search,
  Plus,
  Calendar,
  MapPin,
  Loader2,
  DollarSign,
  Eye,
  Edit2,
  Trash2,
  CheckCircle2,
  Sparkles,
  Swords,
  Award,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import {
  Tournament,
  useFederationTournaments,
  useDeleteTournament,
  AddTournamentModal,
  ViewTournamentModal,
  TournamentOperationsHub,
} from "@/features/tournaments";
import { useAuthStore } from "@/features/auth/store/auth.store";
import { useStatesList } from "@/features/players";
import { SchoolEventsHub } from "@/features/schools/components/school-events-hub";
import { MatchesTab } from "@/features/matches/components/matches-tab";
import { cn, formatDate } from "@/lib/utils";
import { StaticTournamentsView } from "@/features/tournaments/static-view";

export default function TournamentsPage() {
  const user = useAuthStore((state) => state.user);

  // If logged in as School Admin -> show School Events, Matches & Results Hub
  if (user?.role === "SCHOOL_ADMIN") {
    return <SchoolEventsHub />;
  }

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [levelFilter, setLevelFilter] = useState<string>("ALL");
  const [selectedState, setSelectedState] = useState<string>("ALL");

  // Modals & Operations State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeList, setActiveList] = useState<"HOST" | "CREATE">("HOST");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [tournamentToEdit, setTournamentToEdit] = useState<Tournament | null>(
    null,
  );
  const [viewingTournament, setViewingTournament] = useState<Tournament | null>(
    null,
  );
  const [operatingTournament, setOperatingTournament] =
    useState<Tournament | null>(null);

  // TanStack Query Hooks
  const { data, isLoading } = useFederationTournaments(
    { limit: 100 },
    activeList === "HOST",
  );
  const deleteMutation = useDeleteTournament();
  const { data: statesData = [] } = useStatesList();

  const tournaments = data?.tournaments || [];

  // Filter logic
  const filtered = tournaments.filter((t) => {
    const nameMatch = (t.name || t.title || "")
      .toLowerCase()
      .includes(search.toLowerCase());
    const venueName =
      typeof t.venue === "object" && t.venue !== null
        ? t.venue.name
        : String(t.venue || "");
    const venueMatch = venueName.toLowerCase().includes(search.toLowerCase());
    const statusMatch = statusFilter === "ALL" || t.status === statusFilter;
    const levelMatch =
      levelFilter === "ALL" || (t as any).level === levelFilter;

    const tVenueState =
      typeof t.venue === "object" && t.venue !== null
        ? (t.venue as any).state || (t.venue as any).city || ""
        : String(t.venue || "");
    const tStateName = (t as any).state
      ? typeof (t as any).state === "object"
        ? (t as any).state?.name || ""
        : String((t as any).state || "")
      : "";

    const stateMatch =
      selectedState === "ALL" ||
      tVenueState.toLowerCase().includes(selectedState.toLowerCase()) ||
      tStateName.toLowerCase().includes(selectedState.toLowerCase()) ||
      t.stateId === selectedState;

    return (nameMatch || venueMatch) && statusMatch && levelMatch && stateMatch;
  });

  // Handle Delete
  const handleDeleteTournament = async (t: Tournament) => {
    const id = t._id || t.id || "";
    if (
      window.confirm(
        `Are you sure you want to cancel & delete tournament "${t.name || t.title}"?`,
      )
    ) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success(
          `Tournament "${t.name || t.title}" deleted successfully!`,
        );
      } catch (err: any) {
        toast.error(
          err?.response?.data?.message ||
            err?.message ||
            "Failed to delete tournament",
        );
      }
    }
  };

  // Calculations for KPI Cards
  const ongoingCount = tournaments.filter((t) => t.status === "ONGOING").length;
  const publishedCount = tournaments.filter(
    (t) => t.status === "PUBLISHED",
  ).length;
  const totalPrizeSum = tournaments.reduce(
    (acc, curr) => acc + (Number(curr.prizePool) || 0),
    0,
  );

  // Status Badge Helper
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ONGOING":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-950/50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-700 dark:text-amber-300 border border-amber-300/60 animate-pulse">
            ● Live Ongoing
          </span>
        );
      case "PUBLISHED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-300 border border-emerald-300/60">
            ● Published
          </span>
        );
      case "COMPLETED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 dark:bg-sky-950/50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-sky-700 dark:text-sky-300 border border-sky-300/60">
            ● Completed
          </span>
        );
      case "CANCELLED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-rose-700 dark:text-rose-300 border border-rose-300/60">
            ● Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-slate-700 dark:text-slate-300 border border-slate-300/60">
            ● Draft
          </span>
        );
    }
  };

  // If Operations Mode is active -> show Full Operations Hub (Seeding, Groups, Knockout Bracket & Direct Results)
  if (operatingTournament) {
    return (
      <TournamentOperationsHub
        tournament={operatingTournament}
        onBack={() => setOperatingTournament(null)}
      />
    );
  }

  return (
    <div className="space-y-6 font-sans">
      {/* 1. Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight flex items-center gap-2.5">
            <span>Tournaments & Matches Center</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
            Sanction national championships, set prize pools, manage seeding,
            brackets, and monitor live match results.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="outline"
            onClick={() => {
              setActiveList("CREATE");
              setIsCreateModalOpen(true);
            }}
            className="h-10 rounded-xl gap-2 font-bold border-indigo-200 dark:border-indigo-800 text-[#4f46e5] dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 cursor-pointer shadow-2xs"
          >
            <Trophy className="h-4 w-4" />
            <span>Create Tournament</span>
          </Button>

          <Button
            onClick={() => {
              setActiveList("HOST");
              setTournamentToEdit(null);
              setIsAddModalOpen(true);
            }}
            className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Host Tournament</span>
          </Button>
        </div>
      </div>

      <Tabs.Root
        value={activeList}
        onValueChange={(value) =>
          setActiveList(value === "CREATE" ? "CREATE" : "HOST")
        }
        className="space-y-6"
      >
        <Tabs.List
          aria-label="Tournament lists"
          className="flex gap-2 border-b border-border pb-2"
        >
          <Tabs.Tab
            value="HOST"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground data-active:bg-primary data-active:text-primary-foreground"
          >
            Host List
          </Tabs.Tab>
          <Tabs.Tab
            value="CREATE"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground data-active:bg-primary data-active:text-primary-foreground"
          >
            Create List
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="HOST" className="space-y-6">
          {/* Top KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600 font-bold">
                <Trophy className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Total Sanctioned
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
                  {tournaments.length}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 font-bold">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Published Events
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
                  {publishedCount}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600 font-bold">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Live Ongoing
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
                  {ongoingCount}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-xs flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600 font-bold">
                <DollarSign className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Total Prize Pool
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-foreground font-heading">
                  ₹
                  {totalPrizeSum > 0
                    ? (totalPrizeSum / 100000).toFixed(1) + "L"
                    : "0"}
                </p>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search tournaments by name or stadium..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9.5 h-10 rounded-xl bg-white dark:bg-card text-xs"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              {/* Level Filter */}
              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-semibold cursor-pointer"
              >
                <option value="ALL">All Levels</option>
                <option value="NATIONAL">National Championships</option>
                <option value="STATE">State Tournaments</option>
                <option value="DISTRICT">District Tournaments</option>
              </select>

              {/* State Filter */}
              {statesData.length > 0 && (
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="h-10 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-semibold cursor-pointer"
                >
                  <option value="ALL">All States ({tournaments.length})</option>
                  {statesData.map((s: any) => (
                    <option key={s._id || s.id} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </select>
              )}

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="h-10 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card px-3 text-xs font-medium cursor-pointer"
              >
                <option value="ALL">All Statuses</option>
                <option value="PUBLISHED">Published</option>
                <option value="ONGOING">Live Ongoing</option>
                <option value="COMPLETED">Completed</option>
                <option value="DRAFT">Draft</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Tournaments Cards */}
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-card rounded-2xl border border-slate-200">
              <Loader2 className="h-8 w-8 animate-spin text-[#0284c7] mb-2" />
              <p className="text-xs text-slate-500">
                Loading tournaments from server...
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 bg-white dark:bg-card rounded-2xl border border-slate-200 text-center p-6 space-y-3">
              <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-500 flex items-center justify-center">
                <Trophy className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                  No Tournaments Found
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  No tournaments match your filter. Host your first championship
                  event!
                </p>
              </div>
              <Button
                onClick={() => {
                  setTournamentToEdit(null);
                  setIsAddModalOpen(true);
                }}
                className="h-9 px-4 rounded-xl text-xs font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white cursor-pointer"
              >
                + Host Tournament
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filtered.map((tourney) => {
                const venueName =
                  typeof tourney.venue === "object" && tourney.venue !== null
                    ? `${tourney.venue.name}, ${tourney.venue.city}`
                    : String(tourney.venue || "Venue TBA");

                return (
                  <Card
                    key={tourney._id || tourney.id}
                    className="rounded-2xl border border-slate-200 dark:border-border bg-white dark:bg-card p-5 shadow-2xs hover:border-sky-500/40 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 dark:bg-amber-950/50 text-2xl border border-amber-200">
                        🏆
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3
                            onClick={() => setViewingTournament(tourney)}
                            className="font-extrabold text-base text-slate-900 dark:text-foreground hover:text-sky-600 dark:hover:text-sky-400 cursor-pointer transition-colors"
                          >
                            {tourney.name || tourney.title}
                          </h3>
                          {getStatusBadge(tourney.status)}
                        </div>

                        <p className="text-xs text-slate-500 dark:text-muted-foreground mt-1.5 flex flex-wrap items-center gap-3">
                          <span className="flex items-center gap-1 font-bold text-sky-600 dark:text-sky-400">
                            <Award className="h-3.5 w-3.5" />
                            {tourney.level || "NATIONAL"}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-slate-400" />
                            {formatDate(tourney.startDate, "medium")} -{" "}
                            {formatDate(tourney.endDate, "medium")}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-slate-400" />
                            {venueName}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-5 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100 dark:border-border">
                      <div className="text-left md:text-right">
                        <p className="text-[10px] text-slate-400 font-semibold uppercase">
                          Prize Pool
                        </p>
                        <p className="text-sm sm:text-base font-black text-amber-600 dark:text-amber-400 font-heading">
                          {tourney.prizePool
                            ? `₹${Number(tourney.prizePool).toLocaleString("en-IN")}`
                            : "Trophy"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          onClick={() => setOperatingTournament(tourney)}
                          className="h-8 px-3 rounded-xl font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs gap-1.5 cursor-pointer shadow-xs"
                          title="Manage Seeding, Groups & Knockout Draws"
                        >
                          <span>Draws & Results</span>
                        </Button>

                        <button
                          onClick={() => setViewingTournament(tourney)}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer transition-colors"
                          title="View Tournament"
                        >
                          <Eye className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => {
                            setTournamentToEdit(tourney);
                            setIsAddModalOpen(true);
                          }}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer transition-colors"
                          title="Edit Tournament"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>

                        <button
                          onClick={() => handleDeleteTournament(tourney)}
                          className="flex h-8 w-8 items-center justify-center rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 cursor-pointer transition-colors"
                          title="Cancel Tournament"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </Tabs.Panel>
        <Tabs.Panel value="CREATE">
          <StaticTournamentsView
            key={user?.federationId || user?.id || "demo"}
            storageScope={user?.federationId || user?.id || "demo"}
            createOpen={isCreateModalOpen}
            onCloseCreate={() => setIsCreateModalOpen(false)}
          />
        </Tabs.Panel>
      </Tabs.Root>

      {/* 4. Modals */}
      <AddTournamentModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setTournamentToEdit(null);
        }}
        tournamentToEdit={tournamentToEdit}
      />

      <ViewTournamentModal
        isOpen={!!viewingTournament}
        onClose={() => setViewingTournament(null)}
        tournament={viewingTournament}
        onEdit={(t) => {
          setTournamentToEdit(t);
          setIsAddModalOpen(true);
        }}
      />
    </div>
  );
}
