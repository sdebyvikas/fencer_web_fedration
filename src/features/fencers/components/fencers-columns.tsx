import type { ColumnDef } from "@tanstack/react-table";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Fencer } from "../fencers.types";
import { FENCER_STATUS_CONFIG } from "../fencers.constants";
import { cn } from "@/lib/utils";

export function getFencersColumns(
  onView: (fencer: Fencer) => void,
): ColumnDef<Fencer>[] {
  return [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex min-w-[180px] items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-xs font-semibold text-[#0284c7] dark:bg-sky-950/50">
            {row.original.name
              .split(" ")
              .map((part) => part[0])
              .slice(0, 2)
              .join("")}
          </div>
          <span className="font-medium text-slate-900 dark:text-foreground">
            {row.original.name}
          </span>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ getValue }) => (
        <span className="text-slate-500 dark:text-muted-foreground">
          {getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ getValue }) => (
        <span className="whitespace-nowrap text-slate-700 dark:text-slate-300">
          {getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "username",
      header: "Username",
      cell: ({ getValue }) => (
        <span className="font-mono text-slate-700 dark:text-slate-300">
          {getValue<string>()}
        </span>
      ),
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }) => {
        const status = FENCER_STATUS_CONFIG[row.original.status];
        return (
          <span
            className={cn(
              "inline-flex rounded-full border px-2.5 py-1 text-[11px] font-semibold",
              status.className,
            )}
          >
            {status.label}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Action",
      enableSorting: false,
      cell: ({ row }) => (
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => onView(row.original)}
          aria-label={`View ${row.original.name}`}
          className="gap-1.5 rounded-xl border-emerald-200 text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:text-emerald-400 dark:hover:bg-emerald-950/40"
        >
          <Eye className="h-3.5 w-3.5" /> View
        </Button>
      ),
    },
  ];
}
