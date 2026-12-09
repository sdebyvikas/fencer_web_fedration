import { ChevronRight, Clock3 } from "lucide-react";
import { Link } from "react-router-dom";
import { FencersList } from "@/features/fencers";

export default function PendingFencersPage() {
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
          Pending Fencers
        </span>
      </nav>
      <div>
        <h1 className="flex items-center gap-2.5 text-2xl font-extrabold tracking-tight text-[#0f172a] sm:text-3xl dark:text-foreground font-heading">
          <Clock3 className="h-7 w-7 text-amber-600" /> Pending Fencers
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm dark:text-muted-foreground">
          Review pending fencers and filter by name or gender.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">
          Showing sample records.
        </p>
      </div>
      <FencersList fixedStatus="PENDING" />
    </div>
  );
}
