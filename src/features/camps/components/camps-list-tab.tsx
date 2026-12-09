// src/features/camps/components/camps-list-tab.tsx
import { useState, useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import {
  Tent,
  Plus,
  Calendar,
  MapPin,
  Users,
  Award,
  Trash2,
  FileSpreadsheet,
  Flame,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable } from "@/components/shared/data-table/data-table";
import { useCampsData } from "../camps.store";
import { CreateCampWizardModal } from "./create-camp-wizard-modal";
import { EditCampModal } from "./edit-camp-modal";
import { CampDetailModal } from "./camp-detail-modal";
import type { CampEvent } from "../camps.types";
import { cn, formatDate } from "@/lib/utils";

export function CampsListTab() {
  const { camps, coaches, deleteCamp } = useCampsData();

  // Modals
  const [isCreateWizardOpen, setIsCreateWizardOpen] = useState(false);
  const [selectedCamp, setSelectedCamp] = useState<CampEvent | null>(null);
  const [editingCamp, setEditingCamp] = useState<CampEvent | null>(null);

  // Top KPI stats calculations
  const totalCamps = camps.length;
  const activeCamps = camps.filter((c) => c.status === "ONGOING").length;
  const totalAthletes = camps.reduce(
    (acc, c) => acc + (c.totalAthletes || 0),
    0,
  );
  const totalCoaches = coaches.length;

  const stats = [
    {
      title: "Total State Camps",
      value: totalCamps,
      icon: Tent,
      color: "amber" as const,
    },
    {
      title: "Active / Live Camps",
      value: activeCamps,
      icon: Flame,
      color: "emerald" as const,
    },
    {
      title: "Enrolled Athletes",
      value: totalAthletes,
      icon: Users,
      color: "sky" as const,
    },
    {
      title: "Coaches",
      value: totalCoaches,
      icon: Award,
      color: "purple" as const,
    },
  ];

  const handleDelete = (camp: CampEvent) => {
    if (confirm(`Are you sure you want to delete "${camp.name}"?`)) {
      deleteCamp(camp.id);
      toast.success("Camp deleted successfully");
    }
  };

  // DataTable Columns definition
  const columns = useMemo<ColumnDef<CampEvent>[]>(
    () => [
      {
        accessorKey: "name",
        header: "CAMP NAME",
        enableSorting: true,
        size: 320,
        cell: ({ row }) => (
          <span
            onClick={() => setSelectedCamp(row.original)}
            className="text-slate-900 dark:text-foreground text-xs sm:text-sm hover:text-primary transition-colors cursor-pointer block min-w-[280px] max-w-lg leading-snug font-bold"
          >
            {row.original.name}
          </span>
        ),
      },
      {
        accessorKey: "category",
        header: "CATEGORY & SPORT",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="flex flex-col whitespace-nowrap">
            <span className="font-semibold text-slate-800 dark:text-slate-200 text-xs">
              {row.original.category
                .replace(/_/g, " ")
                .toLowerCase()
                .replace(/\b\w/g, (l) => l.toUpperCase())}
            </span>
            <span className="text-[11px] text-muted-foreground mt-0.5">
              {row.original.sport}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "venue",
        header: "VENUE & LOCATION",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="flex flex-col text-xs max-w-[180px]">
            <span
              className="font-medium text-slate-800 dark:text-foreground truncate"
              title={row.original.venue}
            >
              {row.original.venue}
            </span>
            <span className="text-[11px] text-muted-foreground truncate">
              {row.original.city}, {row.original.state}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "startDate",
        header: "SCHEDULE",
        enableSorting: true,
        cell: ({ row }) => (
          <div className="flex flex-col text-xs whitespace-nowrap">
            <span className="font-medium text-slate-800 dark:text-foreground">
              {formatDate(row.original.startDate)}
            </span>
            <span className="text-[11px] text-muted-foreground">
              to {formatDate(row.original.endDate)}
            </span>
          </div>
        ),
      },
      {
        id: "coaches",
        header: "COACHES",
        cell: ({ row }) => {
          const coachFirstNames = row.original.coachAssignments.map(
            (a) => a.coachName.split(" ")[0],
          );
          const fullNames = row.original.coachAssignments.map(
            (a) => a.coachName,
          );
          if (coachFirstNames.length === 0)
            return (
              <span className="text-muted-foreground italic text-xs">None</span>
            );

          const display = coachFirstNames.slice(0, 2).join(", ");
          const remaining = coachFirstNames.length - 2;

          return (
            <div
              className="flex items-center gap-1.5 text-xs whitespace-nowrap"
              title={fullNames.join(", ")}
            >
              <span className="font-medium text-slate-800 dark:text-foreground">
                {display}
              </span>
              {remaining > 0 && (
                <span className="rounded-md bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">
                  +{remaining}
                </span>
              )}
            </div>
          );
        },
      },
      {
        accessorKey: "totalAthletes",
        header: "ROSTER",
        enableSorting: true,
        cell: ({ row }) => (
          <span className="font-semibold text-slate-800 dark:text-foreground text-xs whitespace-nowrap">
            {row.original.totalAthletes}{" "}
            <span className="text-muted-foreground font-normal">Athletes</span>
          </span>
        ),
      },
      {
        accessorKey: "status",
        header: "STATUS",
        enableSorting: true,
        cell: ({ row }) => {
          const s = row.original.status;
          const isOngoing = s === "ONGOING";
          const isCompleted = s === "COMPLETED";

          return (
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold border whitespace-nowrap",
                isOngoing
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20"
                  : isCompleted
                    ? "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/20"
                    : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20",
              )}
            >
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  isOngoing
                    ? "bg-emerald-500 animate-pulse"
                    : isCompleted
                      ? "bg-slate-500"
                      : "bg-amber-500",
                )}
              />
              {isOngoing ? "Ongoing" : isCompleted ? "Completed" : "Upcoming"}
            </span>
          );
        },
      },
      {
        id: "evaluation",
        header: "EVALUATION",
        cell: ({ row }) => {
          const total = row.original.evaluations.length;
          const evaluated = row.original.evaluations.filter(
            (e) => e.verdict !== "PENDING",
          ).length;

          if (total === 0)
            return (
              <span className="text-[11px] text-muted-foreground italic">
                Pending
              </span>
            );

          return (
            <div className="space-y-1 whitespace-nowrap">
              <span className="text-[11px] font-semibold text-foreground">
                {evaluated} / {total} Scored
              </span>
              <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full"
                  style={{ width: `${(evaluated / total) * 100}%` }}
                />
              </div>
            </div>
          );
        },
      },
      {
        id: "actions",
        header: () => <div className="text-right">ACTIONS</div>,
        cell: ({ row }) => {
          const camp = row.original;
          return (
            <div
              className="flex items-center justify-end gap-1.5 whitespace-nowrap"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Evaluate Details */}
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedCamp(camp)}
                className="rounded-lg h-7.5 px-2.5 gap-1.5 text-xs font-semibold hover:border-primary/50 cursor-pointer"
              >
                <FileSpreadsheet className="h-3.5 w-3.5 text-muted-foreground" />
                <span>Evaluate</span>
              </Button>

              {/* Edit Camp */}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => setEditingCamp(camp)}
                className="rounded-lg h-7.5 px-2 gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
                title="Edit Camp Details & Athletes"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Button>

              {/* Delete Camp */}
              <Button
                size="icon"
                variant="ghost"
                onClick={() => handleDelete(camp)}
                className="rounded-lg h-7.5 w-7.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 cursor-pointer"
                title="Delete Camp"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const filters = [
    {
      id: "status",
      label: "All Statuses",
      options: [
        { label: "Ongoing", value: "ONGOING" },
        { label: "Upcoming", value: "UPCOMING" },
        { label: "Completed", value: "COMPLETED" },
        { label: "Draft", value: "DRAFT" },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      {/* 1. Top KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 2. Actions Bar with Create CTA */}
      <div className="flex items-center justify-end gap-3">
        <Button
          onClick={() => setIsCreateWizardOpen(true)}
          className="rounded-xl gap-2 font-bold shadow-xs shrink-0 cursor-pointer h-10 px-4"
        >
          <Plus className="h-4 w-4" />
          <span>Create Camp Event</span>
        </Button>
      </div>

      {/* 3. Project Standard DataTable */}
      <DataTable
        columns={columns}
        data={camps}
        searchPlaceholder="Search camps by name, sport, venue..."
        filters={filters}
        pageSize={10}
      />

      {/* Create Camp Wizard Modal */}
      <CreateCampWizardModal
        isOpen={isCreateWizardOpen}
        onClose={() => setIsCreateWizardOpen(false)}
      />

      {/* Edit Camp Modal */}
      <EditCampModal
        camp={editingCamp}
        isOpen={!!editingCamp}
        onClose={() => setEditingCamp(null)}
      />

      {/* Camp Detail & Evaluation Scoresheet Modal */}
      <CampDetailModal
        camp={selectedCamp}
        isOpen={!!selectedCamp}
        onClose={() => setSelectedCamp(null)}
      />
    </div>
  );
}

