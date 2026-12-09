import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { Menu } from "@base-ui/react/menu";
import { ChevronDown, Eye, FileBadge2, Medal, UserPlus } from "lucide-react";
import { DataTable } from "@/components/shared/data-table/data-table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";
import type { StaticTournament } from "../types";

export type TournamentAction =
  "details" | "participants" | "winners" | "certificates";

function TournamentActions({
  tournament,
  onAction,
}: {
  tournament: StaticTournament;
  onAction: (action: TournamentAction, id: string) => void;
}) {
  const itemClass =
    "flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs outline-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:cursor-default data-disabled:opacity-40";

  return (
    <Menu.Root>
      <Menu.Trigger
        render={<Button type="button" variant="outline" size="sm" />}
        aria-label={`Actions for ${tournament.name}`}
        className="whitespace-nowrap"
      >
        Actions <ChevronDown className="h-3.5 w-3.5" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={6} className="z-50">
          <Menu.Popup className="min-w-48 rounded-xl border border-border bg-popover p-1.5 text-popover-foreground shadow-lg outline-none">
            <Menu.Item
              className={itemClass}
              onClick={() => onAction("details", tournament.id)}
            >
              <Eye className="h-4 w-4" /> View Details
            </Menu.Item>
            <Menu.Item
              className={itemClass}
              onClick={() => onAction("participants", tournament.id)}
            >
              <UserPlus className="h-4 w-4" /> Add Participants
            </Menu.Item>
            <Menu.Item
              className={itemClass}
              disabled={!tournament.participants.length}
              title={
                !tournament.participants.length
                  ? "Add participants first"
                  : undefined
              }
              onClick={() => onAction("winners", tournament.id)}
            >
              <Medal className="h-4 w-4" />
              {tournament.winners.length ? "Edit Winners" : "Add Winners"}
            </Menu.Item>
            <Menu.Item
              className={itemClass}
              disabled={!tournament.winners.length}
              title={
                !tournament.winners.length
                  ? "Save winners before generating certificates"
                  : undefined
              }
              onClick={() => onAction("certificates", tournament.id)}
            >
              <FileBadge2 className="h-4 w-4" /> Certificates
            </Menu.Item>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

export function CreatedTournamentsTable({
  records,
  onAction,
}: {
  records: StaticTournament[];
  onAction: (action: TournamentAction, id: string) => void;
}) {
  const [search, setSearch] = useState("");
  const filteredRecords = useMemo(
    () =>
      records.filter((record) =>
        [
          record.name,
          record.sport,
          record.level,
          record.gender,
          record.category,
          record.conductedDate,
          record.venue,
        ]
          .join(" ")
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [records, search],
  );
  const columns = useMemo<ColumnDef<StaticTournament>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Tournament",
        cell: ({ row }) => (
          <div className="min-w-44 max-w-64 space-y-1.5">
            <p className="font-semibold leading-relaxed break-words">
              {row.original.name}
            </p>
            <p className="text-[11px] leading-relaxed text-muted-foreground">
              {row.original.sport} &middot; {row.original.level}
            </p>
            <span className="inline-flex rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-400">
              Completed
            </span>
          </div>
        ),
      },
      {
        id: "division",
        accessorFn: (record) => `${record.gender} ${record.category}`,
        header: "Division",
        cell: ({ row }) => (
          <div className="space-y-1 whitespace-nowrap">
            <p className="font-medium">{row.original.category}</p>
            <p className="text-[11px] text-muted-foreground">
              {row.original.gender}
            </p>
          </div>
        ),
      },
      {
        accessorKey: "conductedDate",
        header: "Date / Venue",
        cell: ({ row, getValue }) => (
          <div className="min-w-32 max-w-44 space-y-1">
            <p className="whitespace-nowrap font-medium">
              {formatDate(getValue<string>())}
            </p>
            <p className="text-[11px] leading-relaxed break-words text-muted-foreground">
              {row.original.venue || "-"}
            </p>
          </div>
        ),
      },
      {
        id: "participants",
        accessorFn: (record) => record.participants.length,
        header: "Participants",
        cell: ({ getValue }) => (
          <span className="inline-flex min-w-8 items-center justify-center rounded-lg bg-sky-500/10 px-2.5 py-1.5 font-semibold tabular-nums text-sky-700 dark:text-sky-400">
            {getValue<number>()}
          </span>
        ),
      },
      {
        id: "results",
        accessorFn: (record) =>
          record.winners.length ? "Recorded" : "Pending",
        header: "Results",
        cell: ({ row }) => (
          <div className="space-y-1.5 whitespace-nowrap">
            <span
              className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${row.original.winners.length ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "bg-amber-500/10 text-amber-700 dark:text-amber-400"}`}
            >
              {row.original.winners.length ? "Recorded" : "Pending"}
            </span>
            {!!row.original.winners.length && (
              <p className="text-[11px] text-muted-foreground">
                {row.original.winners.length} places recorded
              </p>
            )}
          </div>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        cell: ({ row }) => (
          <TournamentActions tournament={row.original} onAction={onAction} />
        ),
      },
    ],
    [onAction],
  );

  const exportRecords = () => {
    const rows = [
      [
        "Tournament",
        "Sport",
        "Level",
        "Gender",
        "Category",
        "Conducted Date",
        "Venue",
        "Participants",
        "Results",
      ],
      ...filteredRecords.map((record) => [
        record.name,
        record.sport,
        record.level,
        record.gender,
        record.category,
        record.conductedDate,
        record.venue,
        String(record.participants.length),
        record.winners.length ? "Recorded" : "Pending",
      ]),
    ];
    const csv = rows
      .map((row) =>
        row
          .map(
            (value) =>
              `"${(/^[=+@\-\t\r\n]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`,
          )
          .join(","),
      )
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8;" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "created-tournaments.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };
  return (
    <DataTable
      columns={columns}
      data={filteredRecords}
      showSearch={false}
      toolbarContent={
        <Input
          aria-label="Search created tournaments"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search created tournaments..."
          className="h-11 max-w-sm rounded-xl bg-card text-xs"
        />
      }
      pageSize={10}
      pageSizeOptions={[10, 25, 50]}
      recordLabel="Tournaments"
      onExport={exportRecords}
    />
  );
}
