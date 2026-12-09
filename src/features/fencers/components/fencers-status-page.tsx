import {
  ArrowRightLeft,
  BadgeCheck,
  Ban,
  CheckCircle2,
  ChevronRight,
  Clock3,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import { FENCER_STATUS_CONFIG } from "../fencers.constants";
import type { FencerStatus } from "../fencers.types";
import { FencersList } from "./fencers-list";

const STATUS_ICONS: Record<FencerStatus, { icon: LucideIcon; color: string }> =
  {
    PENDING: { icon: Clock3, color: "text-amber-600" },
    VERIFIED: { icon: BadgeCheck, color: "text-sky-600" },
    REJECTED: { icon: XCircle, color: "text-rose-600" },
    APPROVED: { icon: CheckCircle2, color: "text-emerald-600" },
    MIGRATED: { icon: ArrowRightLeft, color: "text-purple-600" },
    BLOCKED: { icon: Ban, color: "text-slate-600" },
  };

interface FencersStatusPageProps {
  status: FencerStatus;
}

export function FencersStatusPage({ status }: FencersStatusPageProps) {
  const { label } = FENCER_STATUS_CONFIG[status];
  const { icon: Icon, color } = STATUS_ICONS[status];
  const title = `${label} Fencers`;

  return (
    <div className="space-y-6 font-sans">
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs text-muted-foreground"
      >
        <Link to="/dashboard" className="hover:text-primary">
          Home
        </Link>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span>Fencers</span>
        <ChevronRight className="h-3 w-3" aria-hidden="true" />
        <span aria-current="page" className="font-medium text-foreground">
          {title}
        </span>
      </nav>
      <div>
        <h1 className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl dark:text-foreground font-heading">
          <Icon className={`h-7 w-7 ${color}`} /> {title}
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-muted-foreground">
          Review {label.toLowerCase()} fencers and filter by name or gender.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Showing sample records.
        </p>
      </div>
      <FencersList key={status} fixedStatus={status} />
    </div>
  );
}
