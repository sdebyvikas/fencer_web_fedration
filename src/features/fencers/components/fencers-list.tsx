import { useMemo, useState } from "react";
import { Users, Clock3, CheckCircle2, XCircle } from "lucide-react";
import { StatCard } from "@/components/shared/stat-card";
import { DataTable } from "@/components/shared/data-table/data-table";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { formatDate } from "@/lib/utils";
import { MOCK_FENCERS } from "../fencers.mock";
import { FENCER_STATUS_CONFIG } from "../fencers.constants";
import type { Fencer, FencerFilters, FencerStatus } from "../fencers.types";
import {
  createFencersCsv,
  EMPTY_FENCER_FILTERS,
  filterFencers,
} from "../fencers.utils";
import { getFencersColumns } from "./fencers-columns";
import { FencersFilters } from "./fencers-filters";

interface FencersListProps {
  records?: Fencer[];
  fixedStatus?: FencerStatus;
}

export function FencersList({
  records = MOCK_FENCERS,
  fixedStatus,
}: FencersListProps) {
  const [filters, setFilters] = useState<FencerFilters>(EMPTY_FENCER_FILTERS);
  const [viewingFencer, setViewingFencer] = useState<Fencer | null>(null);
  const columns = useMemo(() => getFencersColumns(setViewingFencer), []);
  const counts = useMemo(
    () => ({
      all: records.length,
      pending: records.filter((record) => record.status === "PENDING").length,
      approved: records.filter((record) => record.status === "APPROVED").length,
      rejected: records.filter((record) => record.status === "REJECTED").length,
    }),
    [records],
  );
  const filteredRecords = useMemo(
    () => filterFencers(records, filters, fixedStatus),
    [records, filters, fixedStatus],
  );

  const handleExport = () => {
    if (!filteredRecords.length) return;
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", createFencersCsv(filteredRecords)], {
        type: "text/csv;charset=utf-8;",
      }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `${fixedStatus?.toLowerCase() ?? "all"}-fencers.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="All Fencers"
          value={counts.all}
          icon={Users}
          color="sky"
        />
        <StatCard
          title="Pending Fencers"
          value={counts.pending}
          icon={Clock3}
          color="amber"
        />
        <StatCard
          title="Approved Fencers"
          value={counts.approved}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Rejected Fencers"
          value={counts.rejected}
          icon={XCircle}
          color="rose"
        />
      </div>
      <DataTable
        columns={columns}
        data={filteredRecords}
        showSearch={false}
        pageSize={100}
        pageSizeOptions={[10, 25, 50, 100]}
        recordLabel="Fencers"
        onExport={handleExport}
        toolbarContent={
          <FencersFilters
            value={filters}
            fixedStatus={fixedStatus}
            onChange={setFilters}
            onReset={() => setFilters(EMPTY_FENCER_FILTERS)}
          />
        }
      />
      <Sheet
        open={Boolean(viewingFencer)}
        onOpenChange={(open) => {
          if (!open) setViewingFencer(null);
        }}
      >
        <SheetContent className="w-full overflow-y-auto sm:max-w-md">
          <SheetHeader className="border-b border-border p-6">
            <SheetTitle>Fencer Details</SheetTitle>
            <SheetDescription>{viewingFencer?.name}</SheetDescription>
          </SheetHeader>
          {viewingFencer && (
            <dl className="grid grid-cols-1 gap-5 px-6 pb-6">
              {[
                ["Name", viewingFencer.name],
                ["Email", viewingFencer.email],
                ["Phone", viewingFencer.phone],
                ["Username", viewingFencer.username],
                ["Status", FENCER_STATUS_CONFIG[viewingFencer.status].label],
                ["Gender", viewingFencer.gender === "MALE" ? "Male" : "Female"],
                ["Association", viewingFencer.association],
                ["Registered Date", formatDate(viewingFencer.registeredAt)],
                ["Verification", viewingFencer.verificationStatus],
                ["Approval", viewingFencer.approvalStatus],
                ["Blocked", viewingFencer.isBlocked ? "Yes" : "No"],
                ["Migrated", viewingFencer.isMigrated ? "Yes" : "No"],
              ].map(([label, value]) => (
                <div key={label} className="space-y-1">
                  <dt className="text-xs text-muted-foreground">{label}</dt>
                  <dd className="break-words text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
