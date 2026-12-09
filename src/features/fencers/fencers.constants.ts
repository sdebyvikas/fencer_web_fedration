import type { FencerStatus } from "./fencers.types";

export const FENCER_STATUS_CONFIG: Record<
  FencerStatus,
  { label: string; className: string }
> = {
  PENDING: {
    label: "Pending",
    className:
      "bg-amber-500/10 text-amber-700 border-amber-500/25 dark:text-amber-400",
  },
  VERIFIED: {
    label: "Verified",
    className: "bg-sky-500/10 text-sky-700 border-sky-500/25 dark:text-sky-400",
  },
  REJECTED: {
    label: "Rejected",
    className:
      "bg-rose-500/10 text-rose-700 border-rose-500/25 dark:text-rose-400",
  },
  APPROVED: {
    label: "Approved",
    className:
      "bg-emerald-500/10 text-emerald-700 border-emerald-500/25 dark:text-emerald-400",
  },
  BLOCKED: {
    label: "Blocked",
    className:
      "bg-slate-500/10 text-slate-700 border-slate-500/25 dark:text-slate-400",
  },
  MIGRATED: {
    label: "Migrated",
    className:
      "bg-purple-500/10 text-purple-700 border-purple-500/25 dark:text-purple-400",
  },
};
