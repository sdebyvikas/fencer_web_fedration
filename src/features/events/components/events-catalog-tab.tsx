// src/features/events/components/events-catalog-tab.tsx
import { useState, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
    Layers,
    Search,
    Plus,
    Loader2,
    Edit2,
    Trash2,
    Eye,
    Users,
    Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DataTable } from "@/components/shared/data-table/data-table";
import { useEvents, useDeleteEvent } from "../use-events";
import type { EventItem } from "../events.types";
import type { Sport } from "@/features/sports";
import { toast } from "sonner";
import { useConfirm } from "@/hooks/use-confirm";

interface EventsCatalogTabProps {
    sportsList: Sport[];
    onAddEvent: (sportId?: string) => void;
    onEditEvent: (event: EventItem) => void;
    onViewEvent: (event: EventItem) => void;
}

export function EventsCatalogTab({
    sportsList,
    onAddEvent,
    onEditEvent,
    onViewEvent,
}: EventsCatalogTabProps) {
    const { confirm, ConfirmDialog } = useConfirm();
    const [search, setSearch] = useState("");
    const [selectedSport, setSelectedSport] = useState<string>("ALL");
    const [selectedFormat, setSelectedFormat] = useState<string>("ALL");
    const [selectedGender, setSelectedGender] = useState<string>("ALL");

    // TanStack Query Hook
    const { data: eventsData, isLoading } = useEvents({
        limit: 100,
        sportId: selectedSport === "ALL" ? undefined : selectedSport,
    });
    const deleteMutation = useDeleteEvent();

    const rawEvents = eventsData?.events || [];

    // Sports mapping for quick name resolution
    const sportsMap = useMemo(() => {
        const map = new Map<string, Sport>();
        sportsList.forEach((s) => {
            const id = s._id || s.id;
            if (id) map.set(id, s);
        });
        return map;
    }, [sportsList]);

    // Client Filter logic for instant UX
    const filteredEvents = useMemo(() => {
        return rawEvents.filter((evt) => {
            const titleMatch = evt.title.toLowerCase().includes(search.toLowerCase());
            const sportName =
                typeof evt.sport === "object"
                    ? evt.sport.name
                    : sportsMap.get(evt.sport)?.name || evt.sportName || "";
            const sportMatch = sportName.toLowerCase().includes(search.toLowerCase());

            const matchesFormat =
                selectedFormat === "ALL" || evt.format === selectedFormat;
            const matchesGender =
                selectedGender === "ALL" || evt.gender === selectedGender;

            return (titleMatch || sportMatch) && matchesFormat && matchesGender;
        });
    }, [rawEvents, search, selectedFormat, selectedGender, sportsMap]);

    // Delete Action
    const handleDelete = async (evt: EventItem) => {
        const id = evt._id || evt.id;
        if (!id) return;

        const isConfirmed = await confirm({
            title: "Delete Event / Discipline",
            description: `Are you sure you want to delete "${evt.title}"? This action cannot be undone.`,
            confirmText: "Delete Event",
            cancelText: "Cancel",
            variant: "destructive",
        });

        if (!isConfirmed) return;

        try {
            await deleteMutation.mutateAsync(id);
            toast.success(`Event "${evt.title}" deleted successfully.`);
        } catch (err: any) {
            toast.error(
                err?.response?.data?.message || err?.message || "Failed to delete event."
            );
        }
    };

    // Gender Badge Helper
    const renderGenderBadge = (gender: EventItem["gender"]) => {
        const map = {
            MALE: { label: "Men", bg: "bg-blue-50 text-blue-700 border-blue-200" },
            FEMALE: { label: "Women", bg: "bg-pink-50 text-pink-700 border-pink-200" },
            MIXED: { label: "Mixed", bg: "bg-purple-50 text-purple-700 border-purple-200" },
            OPEN: { label: "Open", bg: "bg-slate-100 text-slate-700 border-slate-200" },
        };
        const item = map[gender] || map.OPEN;
        return (
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${item.bg}`}>
                {item.label}
            </span>
        );
    };

    // Format Helper
    const renderFormatBadge = (format: EventItem["format"]) => {
        return (
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {format === "INDIVIDUAL"
                    ? "👤 Singles"
                    : format === "DOUBLES"
                        ? "👥 Doubles"
                        : "🛡️ Team"}
            </span>
        );
    };

    // Columns definition
    const columns = useMemo<ColumnDef<EventItem>[]>(
        () => [
            {
                accessorKey: "title",
                header: "EVENT / DISCIPLINE",
                enableSorting: true,
                cell: ({ row }) => {
                    const sportName =
                        typeof row.original.sport === "object"
                            ? row.original.sport.name
                            : sportsMap.get(row.original.sport)?.name ||
                            row.original.sportName ||
                            "Sport";
                    return (
                        <div className="flex flex-col">
                            <span className="font-bold text-slate-900 dark:text-foreground text-xs">
                                {row.original.title}
                            </span>
                            <span className="text-[11px] text-purple-600 dark:text-purple-400 font-semibold">
                                {sportName}
                            </span>
                        </div>
                    );
                },
            },
            {
                accessorKey: "format",
                header: "FORMAT",
                enableSorting: true,
                cell: ({ row }) => renderFormatBadge(row.original.format),
            },
            {
                accessorKey: "gender",
                header: "GENDER",
                enableSorting: true,
                cell: ({ row }) => renderGenderBadge(row.original.gender),
            },
            {
                accessorKey: "resultType",
                header: "SCORING",
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="flex flex-col text-[11px]">
                        <span className="font-bold text-slate-800 dark:text-slate-200 capitalize">
                            {row.original.resultType.toLowerCase()}
                        </span>
                        {row.original.unit && (
                            <span className="font-mono text-[10px] text-slate-400">
                                Unit: {row.original.unit}
                            </span>
                        )}
                    </div>
                ),
            },
            {
                id: "status",
                accessorFn: (row) => (row.isActive ? "Active" : "Inactive"),
                header: () => <div className="text-center">STATUS</div>,
                enableSorting: true,
                cell: ({ row }) => (
                    <div className="text-center">
                        {row.original.isActive ? (
                            <span className="inline-block rounded-full bg-[#e6f9ed] px-2.5 py-0.5 text-[10px] font-bold text-[#16a34a] border border-[#bbf7d0]">
                                Active
                            </span>
                        ) : (
                            <span className="inline-block rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[10px] font-bold text-[#dc2626] border border-[#fecaca]">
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
                        <button
                            onClick={() => onViewEvent(row.original)}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                            title="View Details"
                        >
                            <Eye className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={() => onEditEvent(row.original)}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-slate-100 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                            title="Edit Event"
                        >
                            <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original)}
                            className="h-7 w-7 rounded-lg border border-slate-200 hover:bg-rose-50 text-rose-500 hover:border-rose-200 flex items-center justify-center transition-colors cursor-pointer"
                            title="Delete Event"
                        >
                            <Trash2 className="h-3.5 w-3.5" />
                        </button>
                    </div>
                ),
            },
        ],
        [sportsMap]
    );

    // KPI calculations
    const totalEvents = rawEvents.length;
    const individualCount = rawEvents.filter((e) => e.format === "INDIVIDUAL").length;
    const teamCount = rawEvents.filter((e) => e.format === "TEAM" || e.format === "DOUBLES").length;

    return (
        <div className="space-y-4">
            {/* 1. KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center">
                        <Layers className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Events / Disciplines</p>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-foreground">{totalEvents}</h3>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center">
                        <Users className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Singles / Individual</p>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-foreground">{individualCount}</h3>
                    </div>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                        <Target className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Doubles & Teams</p>
                        <h3 className="text-xl font-extrabold text-slate-900 dark:text-foreground">{teamCount}</h3>
                    </div>
                </div>
            </div>

            {/* 2. Filters Bar */}
            <div className="p-4 rounded-2xl bg-white dark:bg-card border border-slate-200 dark:border-border flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="flex flex-1 flex-wrap items-center gap-2.5 w-full">
                    {/* Search */}
                    <div className="relative flex-1 min-w-[200px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                        <Input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search events or sports..."
                            className="pl-9 h-9 text-xs rounded-xl"
                        />
                    </div>

                    {/* Sport Filter */}
                    <select
                        value={selectedSport}
                        onChange={(e) => setSelectedSport(e.target.value)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                    >
                        <option value="ALL">All Sports</option>
                        {sportsList.map((s) => (
                            <option key={s._id || s.id} value={s._id || s.id}>
                                {s.name} ({s.shortName})
                            </option>
                        ))}
                    </select>

                    {/* Format Filter */}
                    <select
                        value={selectedFormat}
                        onChange={(e) => setSelectedFormat(e.target.value)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                    >
                        <option value="ALL">All Formats</option>
                        <option value="INDIVIDUAL">Singles</option>
                        <option value="DOUBLES">Doubles</option>
                        <option value="TEAM">Team</option>
                    </select>

                    {/* Gender Filter */}
                    <select
                        value={selectedGender}
                        onChange={(e) => setSelectedGender(e.target.value)}
                        className="h-9 px-3 rounded-xl border border-slate-200 dark:border-border bg-white dark:bg-card text-xs font-medium cursor-pointer"
                    >
                        <option value="ALL">All Genders</option>
                        <option value="MALE">Men Only</option>
                        <option value="FEMALE">Women Only</option>
                        <option value="MIXED">Mixed</option>
                        <option value="OPEN">Open</option>
                    </select>
                </div>

                {/* Create Event Button */}
                <Button
                    onClick={() => onAddEvent(selectedSport !== "ALL" ? selectedSport : undefined)}
                    className="h-9 px-4 text-xs font-bold bg-[#7c3aed] hover:bg-[#6d28d9] text-white rounded-xl gap-1.5 shrink-0 cursor-pointer shadow-xs"
                >
                    <Plus className="h-4 w-4" />
                    <span>Create Event / Discipline</span>
                </Button>
            </div>

            {/* 3. DataTable */}
            {isLoading ? (
                <div className="flex h-64 items-center justify-center rounded-2xl border border-slate-200 bg-white dark:bg-card">
                    <Loader2 className="h-8 w-8 animate-spin text-[#7c3aed]" />
                </div>
            ) : (
                <DataTable
                    columns={columns}
                    data={filteredEvents}
                    searchPlaceholder="Search events..."
                    pageSize={10}
                />
            )}

            {ConfirmDialog}
        </div>
    );
}
