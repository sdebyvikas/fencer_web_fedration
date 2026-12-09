// src/pages/sports/sports-page.tsx
import { useState, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Plus,
  Trophy,
  Layers,
  Edit2,
  Trash2,
  Eye,
  Loader2,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/shared/data-table/data-table";
import { AddSportModal } from "@/features/sports/components/add-sport-modal";
import type { Sport, AddSportFormValues } from "@/features/sports";
import {
  useSports,
  useCreateSport,
  useUpdateSport,
  useDeleteSport,
} from "@/features/sports";
import {
  useEvents,
  useCreateEvent,
  useUpdateEvent,
  AddEventModal,
  ViewEventModal,
  EventsCatalogTab,
  type EventItem,
  type EventFormValues,
} from "@/features/events";
import { useConfirm } from "@/hooks/use-confirm";
import { cn } from "@/lib/utils";

export default function SportsPage() {
  const { confirm, ConfirmDialog } = useConfirm();
  const [activeTab, setActiveTab] = useState<"SPORTS" | "EVENTS">("SPORTS");

  // ==========================================
  // 🏆 1. TANSTACK QUERIES & MUTATIONS
  // ==========================================
  const { data: sportsData, isLoading: isLoadingSports } = useSports({ limit: 100 });
  const { data: eventsData } = useEvents({ limit: 100 });

  const createSportMutation = useCreateSport();
  const updateSportMutation = useUpdateSport();
  const deleteSportMutation = useDeleteSport();

  const createEventMutation = useCreateEvent();
  const updateEventMutation = useUpdateEvent();

  const rawSports = sportsData?.sports || [];
  const rawEvents = eventsData?.events || [];

  // ==========================================
  // 🎯 2. MODAL STATES
  // ==========================================
  const [isAddSportOpen, setIsAddSportOpen] = useState(false);
  const [sportToEdit, setSportToEdit] = useState<Sport | null>(null);

  const [isAddEventOpen, setIsAddEventOpen] = useState(false);
  const [eventToEdit, setEventToEdit] = useState<EventItem | null>(null);
  const [selectedSportForEvent, setSelectedSportForEvent] = useState<string>("");

  const [viewingSport, setViewingSport] = useState<Sport | null>(null);
  const [viewingEvent, setViewingEvent] = useState<EventItem | null>(null);

  // Compute live eventsCount for each sport
  const sports = useMemo(() => {
    return rawSports.map((s) => {
      const sportId = s._id || s.id;
      const count = rawEvents.filter((e) => {
        const parentId = typeof e.sport === "object" ? e.sport._id : e.sport;
        return parentId === sportId;
      }).length;

      return {
        ...s,
        eventsCount: s.eventsCount !== undefined ? s.eventsCount : count,
      };
    });
  }, [rawSports, rawEvents]);

  // ==========================================
  // 🏆 3. SPORTS CRUD HANDLERS
  // ==========================================
  const handleSaveSport = async (form: AddSportFormValues, id?: string) => {
    try {
      if (id) {
        await updateSportMutation.mutateAsync({
          id,
          data: {
            name: form.name,
            shortName: form.shortName.toUpperCase(),
            description: form.description,
            image: form.image,
            isActive: form.isActive,
          },
        });
        toast.success(`Sport "${form.name}" updated successfully!`);
      } else {
        await createSportMutation.mutateAsync({
          name: form.name,
          shortName: form.shortName.toUpperCase(),
          description: form.description,
          image: form.image,
          isActive: form.isActive,
        });
        toast.success(`Sport "${form.name}" created successfully!`);
      }
      setSportToEdit(null);
      setIsAddSportOpen(false);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to save sport.");
    }
  };

  const handleDeleteSport = async (sport: Sport) => {
    const id = sport._id || sport.id || "";
    const isConfirmed = await confirm({
      title: "Delete Master Sport",
      description: `Are you sure you want to delete "${sport.name}"? All associated events / disciplines will also be affected.`,
      confirmText: "Delete Sport",
      cancelText: "Cancel",
      variant: "destructive",
    });
    if (!isConfirmed) return;

    try {
      await deleteSportMutation.mutateAsync(id);
      toast.success(`Sport "${sport.name}" deleted successfully.`);
      if (viewingSport?._id === id || viewingSport?.id === id) {
        setViewingSport(null);
      }
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to delete sport.");
    }
  };

  // ==========================================
  // 🎮 4. EVENTS CRUD HANDLERS
  // ==========================================
  const handleSaveEvent = async (form: EventFormValues, id?: string) => {
    try {
      if (id) {
        await updateEventMutation.mutateAsync({
          id,
          data: {
            title: form.title,
            format: form.format,
            resultType: form.resultType,
            gender: form.gender,
            unit: form.unit,
            description: form.description,
            isActive: form.isActive,
          },
        });
        toast.success(`Event / Discipline updated successfully!`);
      } else {
        await createEventMutation.mutateAsync({
          sportId: form.sportId,
          title: form.title,
          format: form.format,
          resultType: form.resultType,
          gender: form.gender,
          unit: form.unit,
          description: form.description,
          isActive: form.isActive,
        });
        toast.success(`Event / Discipline created successfully!`);
      }
      setEventToEdit(null);
      setIsAddEventOpen(false);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || err?.message || "Failed to save event.");
    }
  };

  // Events of currently inspected sport
  const currentSportEvents = useMemo(() => {
    if (!viewingSport) return [];
    const sportId = viewingSport._id || viewingSport.id;
    return rawEvents.filter((e) => {
      const parentId = typeof e.sport === "object" ? e.sport._id : e.sport;
      return parentId === sportId;
    });
  }, [viewingSport, rawEvents]);

  // ==========================================
  // 📊 5. SPORTS TABLE COLUMNS
  // ==========================================
  const sportColumns = useMemo<ColumnDef<Sport>[]>(
    () => [
      {
        accessorKey: "shortName",
        header: "CODE",
        enableSorting: true,
        cell: ({ row }) => (
          <span className="font-mono font-bold text-slate-800 dark:text-slate-200 text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800">
            {row.original.shortName}
          </span>
        ),
      },
      {
        accessorKey: "name",
        header: "SPORT NAME",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="flex items-center gap-2.5">
            {row.original.image ? (
              <img
                src={row.original.image}
                alt={row.original.name}
                className="h-8 w-8 rounded-lg object-contain bg-slate-50 border border-slate-200 shrink-0"
              />
            ) : (
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-bold text-xs shrink-0">
                {row.original.name.substring(0, 2).toUpperCase()}
              </div>
            )}
            <div className="flex flex-col">
              <span className="font-semibold text-slate-900 dark:text-foreground text-[13px]">
                {row.original.name}
              </span>
              <span className="text-[11px] text-slate-400 line-clamp-1">
                {row.original.description || "Master sport category"}
              </span>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "eventsCount",
        header: "EVENTS / DISCIPLINES",
        enableSorting: true,
        cell: ({ row }) => {
          const count = row.original.eventsCount || 0;
          return (
            <button
              onClick={() => setViewingSport(row.original)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 px-2.5 py-1 rounded-lg border border-purple-200 transition-colors cursor-pointer"
              title="Click to view events / disciplines"
            >
              <Layers className="h-3 w-3" />
              <span>{count} Events </span>
            </button>
          );
        },
      },
      {
        id: "status",
        accessorFn: (row) => (row.isActive ? "Active" : "Inactive"),
        header: () => <div className="text-center">STATUS</div>,
        enableSorting: true,
        cell: ({ row }) => (
          <div className="text-center">
            {row.original.isActive ? (
              <span className="inline-block rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[11px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                Active
              </span>
            ) : (
              <span className="inline-block rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-bold text-[#dc2626] border border-[#fecaca]">
                Inactive
              </span>
            )}
          </div>
        ),
      },
      {
        id: "actions",
        header: () => <div className="text-right">ACTIONS</div>,
        cell: ({ row }) => (
          <div className="flex items-center justify-end gap-1.5">
            {/* Quick + Event Button */}
            <button
              onClick={() => {
                setSelectedSportForEvent(row.original._id || row.original.id || "");
                setEventToEdit(null);
                setIsAddEventOpen(true);
              }}
              className="text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 dark:bg-purple-950/40 border border-purple-200 transition-colors cursor-pointer flex items-center gap-1"
              title="Add Event / Discipline under this sport"
            >
              <Plus className="h-3 w-3" />
              <span>Event</span>
            </button>

            {/* View Modal */}
            <button
              onClick={() => setViewingSport(row.original)}
              className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="View Events"
            >
              <Eye className="h-3.5 w-3.5" />
            </button>

            {/* Edit Sport */}
            <button
              onClick={() => {
                setSportToEdit(row.original);
                setIsAddSportOpen(true);
              }}
              className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
              title="Edit Sport"
            >
              <Edit2 className="h-3.5 w-3.5" />
            </button>

            {/* Delete Sport */}
            <button
              onClick={() => handleDeleteSport(row.original)}
              className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-500 hover:border-rose-200 flex items-center justify-center transition-colors cursor-pointer"
              title="Delete Sport"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ),
      },
    ],
    []
  );

  return (
    <div className="space-y-5 font-sans">
      {/* 1. Header with Tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0f172a] dark:text-foreground font-heading tracking-tight flex items-center gap-2.5">
            <span>Sports & Events Catalog</span>
            {/* <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 dark:bg-purple-950/50 px-2.5 py-0.5 text-xs font-bold text-purple-700 dark:text-purple-300 border border-purple-200">
              <Sparkles className="h-3 w-3" /> Master
            </span> */}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-muted-foreground mt-0.5">
            Configure platform master sports and their category events / disciplines.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            onClick={() => {
              setSelectedSportForEvent("");
              setEventToEdit(null);
              setIsAddEventOpen(true);
            }}
            variant="outline"
            className="h-10 rounded-xl gap-2 font-bold border-purple-200 text-purple-700 bg-purple-50 hover:bg-purple-100 dark:bg-purple-950/40 cursor-pointer"
          >
            <Layers className="h-4 w-4" />
            <span>+ Add Event / Discipline</span>
          </Button>

          <Button
            onClick={() => {
              setSportToEdit(null);
              setIsAddSportOpen(true);
            }}
            className="h-10 rounded-xl gap-2 font-bold bg-[#0284c7] hover:bg-[#0369a1] text-white shadow-xs shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Sport</span>
          </Button>
        </div>
      </div>

      {/* 2. Top Navigation Tabs */}
      <div className="flex border-b border-slate-200 dark:border-border gap-6">
        <button
          onClick={() => setActiveTab("SPORTS")}
          className={cn(
            "flex items-center gap-2 py-3 px-1 border-b-2 font-bold text-xs transition-colors cursor-pointer",
            activeTab === "SPORTS"
              ? "border-sky-600 text-sky-600 dark:border-sky-400 dark:text-sky-400"
              : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          )}
        >
          <Trophy className="h-4 w-4" />
          <span>Sports Master Catalog ({sports.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("EVENTS")}
          className={cn(
            "flex items-center gap-2 py-3 px-1 border-b-2 font-bold text-xs transition-colors cursor-pointer",
            activeTab === "EVENTS"
              ? "border-purple-600 text-purple-600 dark:border-purple-400 dark:text-purple-400"
              : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200"
          )}
        >
          <Layers className="h-4 w-4" />
          <span>Events / Disciplines Catalog ({rawEvents.length})</span>
        </button>
      </div>

      {/* 3. Tab Contents */}
      {activeTab === "SPORTS" ? (
        isLoadingSports ? (
          <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:bg-card">
            <Loader2 className="h-8 w-8 animate-spin text-[#0284c7]" />
          </div>
        ) : (
          <DataTable
            columns={sportColumns}
            data={sports}
            searchPlaceholder="Search master sports..."
            pageSize={10}
          />
        )
      ) : (
        <EventsCatalogTab
          sportsList={sports}
          onAddEvent={(sportId) => {
            setSelectedSportForEvent(sportId || "");
            setEventToEdit(null);
            setIsAddEventOpen(true);
          }}
          onEditEvent={(event) => {
            setEventToEdit(event);
            setIsAddEventOpen(true);
          }}
          onViewEvent={(event) => {
            setViewingEvent(event);
          }}
        />
      )}

      {/* 4. Modal: View Sport Disciplines */}
      {viewingSport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-border px-6 py-4 bg-slate-50/70 dark:bg-muted/30 shrink-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-bold">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold text-slate-900 dark:text-foreground">
                      {viewingSport.name} ({viewingSport.shortName})
                    </h2>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200">
                      {currentSportEvents.length} Events / Disciplines
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {viewingSport.description || "Category disciplines & formats under this sport"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => {
                    setSelectedSportForEvent(viewingSport._id || viewingSport.id || "");
                    setEventToEdit(null);
                    setIsAddEventOpen(true);
                  }}
                  className="h-8 gap-1.5 text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-lg cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Event</span>
                </Button>
                <button
                  onClick={() => setViewingSport(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-muted transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto space-y-3 flex-1">
              {currentSportEvents.length === 0 ? (
                <div className="text-center py-10 space-y-3">
                  <Layers className="h-10 w-10 text-slate-300 mx-auto" />
                  <div>
                    <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                      No events / disciplines added yet for {viewingSport.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Create events like Men's Singles, Women's Doubles, Mixed Teams, 100m, etc.
                    </p>
                  </div>
                  <Button
                    onClick={() => {
                      setSelectedSportForEvent(viewingSport._id || viewingSport.id || "");
                      setEventToEdit(null);
                      setIsAddEventOpen(true);
                    }}
                    variant="outline"
                    className="h-9 text-xs font-bold border-purple-200 text-purple-700 rounded-xl cursor-pointer"
                  >
                    + Create First Event
                  </Button>
                </div>
              ) : (
                <div className="divide-y divide-slate-100 dark:divide-border/60 border border-slate-200 dark:border-border rounded-xl overflow-hidden">
                  {currentSportEvents.map((evt) => (
                    <div
                      key={evt._id || evt.id}
                      className="p-3.5 bg-white dark:bg-card hover:bg-slate-50/80 transition-colors flex items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <span className="font-bold text-xs text-slate-900 dark:text-foreground">
                          {evt.title}
                        </span>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <span className="font-semibold">{evt.format}</span>
                          <span>•</span>
                          <span className="capitalize">{evt.gender.toLowerCase()}</span>
                          <span>•</span>
                          <span className="capitalize">Scoring: {evt.resultType.toLowerCase()}</span>
                          {evt.unit && <span>(Unit: {evt.unit})</span>}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => {
                            setViewingSport(null);
                            setViewingEvent(evt);
                          }}
                          className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                          title="View Details"
                        >
                          <Eye className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => {
                            setEventToEdit(evt);
                            setIsAddEventOpen(true);
                          }}
                          className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors cursor-pointer"
                          title="Edit Event"
                        >
                          <Edit2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 dark:border-border px-6 py-3 bg-slate-50/50 flex justify-end shrink-0">
              <Button
                variant="outline"
                onClick={() => setViewingSport(null)}
                className="h-9 px-4 text-xs font-bold rounded-xl cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Modals */}
      <AddSportModal
        isOpen={isAddSportOpen}
        sportToEdit={sportToEdit}
        onClose={() => {
          setIsAddSportOpen(false);
          setSportToEdit(null);
        }}
        onSubmitSuccess={handleSaveSport}
      />

      <AddEventModal
        isOpen={isAddEventOpen}
        eventToEdit={eventToEdit}
        onClose={() => {
          setIsAddEventOpen(false);
          setEventToEdit(null);
        }}
        sportsList={sports}
        selectedSportId={selectedSportForEvent}
        onSubmitSuccess={handleSaveEvent}
      />

      <ViewEventModal
        event={viewingEvent}
        onClose={() => setViewingEvent(null)}
        onEdit={(evt) => {
          setEventToEdit(evt);
          setIsAddEventOpen(true);
        }}
      />

      {ConfirmDialog}
    </div>
  );
}
