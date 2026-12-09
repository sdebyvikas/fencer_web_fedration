import { RotateCcw, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FENCER_STATUS_CONFIG } from "../fencers.constants";
import type {
  FencerFilters,
  FencerGender,
  FencerStatus,
} from "../fencers.types";

interface FencersFiltersProps {
  value: FencerFilters;
  fixedStatus?: FencerStatus;
  onChange: (filters: FencerFilters) => void;
  onReset: () => void;
}

export function FencersFilters({
  value,
  fixedStatus,
  onChange,
  onReset,
}: FencersFiltersProps) {
  const controlClass =
    "h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-xs text-slate-700 shadow-2xs dark:bg-card dark:border-border dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary/20";

  return (
    <>
      <label className="relative min-w-[200px] flex-1 sm:max-w-xs">
        <span className="sr-only">Filter By Name</span>
        <Search
          aria-hidden="true"
          className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        />
        <Input
          value={value.name}
          placeholder="Filter By Name"
          className={`${controlClass} pl-10`}
          onChange={(event) => onChange({ ...value, name: event.target.value })}
        />
      </label>
      <label className="min-w-[140px]">
        <span className="sr-only">Gender</span>
        <select
          value={value.gender}
          className={controlClass}
          onChange={(event) =>
            onChange({
              ...value,
              gender: event.target.value as FencerGender | "",
            })
          }
        >
          <option value="">All Genders</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
        </select>
      </label>
      <label className="min-w-[140px]">
        <span className="sr-only">Status</span>
        <select
          value={fixedStatus ?? value.status}
          disabled={Boolean(fixedStatus)}
          title={
            fixedStatus
              ? `This page shows ${FENCER_STATUS_CONFIG[fixedStatus].label.toLowerCase()} fencers only`
              : undefined
          }
          className={controlClass}
          onChange={(event) =>
            onChange({
              ...value,
              status: event.target.value as FencerStatus | "",
            })
          }
        >
          {!fixedStatus && <option value="">All Statuses</option>}
          {Object.entries(FENCER_STATUS_CONFIG)
            .filter(([status]) => !fixedStatus || status === fixedStatus)
            .map(([status, config]) => (
              <option key={status} value={status}>
                {config.label}
              </option>
            ))}
        </select>
      </label>
      <Button
        type="button"
        variant="outline"
        onClick={onReset}
        className="h-11 gap-2 rounded-xl text-xs"
      >
        <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
      </Button>
    </>
  );
}
