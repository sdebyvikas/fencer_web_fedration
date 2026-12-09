import { useState } from "react";
import { ShieldCheck, Check, X, Clock, FileText, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const INITIAL_REQUESTS = [
  {
    id: "req-1",
    type: "Tournament Sanction License",
    sport: "Cricket 🏏",
    applicant: "Pune District Cricket Association",
    details: "Seeking state endorsement for Pune Premier Trophy (Dec 2026)",
    submittedAt: "Today, 10:15 AM",
    status: "Pending",
  },
  {
    id: "req-2",
    type: "Club Affiliation Renewal",
    sport: "Badminton 🏸",
    applicant: "Apex Smash Badminton Academy, Hubballi",
    details: "Annual certification & ground facility clearance",
    submittedAt: "Yesterday, 04:30 PM",
    status: "Pending",
  },
  {
    id: "req-3",
    type: "National Referee License",
    sport: "Chess ♟️",
    applicant: "Manish Kulkarni (Senior Arbiter)",
    details: "FIDE Arbiter upgrade & endorsement approval",
    submittedAt: "2 days ago",
    status: "Pending",
  },
];

export default function ApprovalsPage() {
  const [requests, setRequests] = useState(INITIAL_REQUESTS);

  const handleAction = (id: string, action: "Approved" | "Rejected") => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-heading flex items-center gap-2.5">
          <ShieldCheck className="h-7 w-7 text-primary" />
          Sanctions & Approvals Queue
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Review tournament sanction licenses, club affiliation renewals, and referee certifications.
        </p>
      </div>

      <div className="space-y-4">
        {requests.length === 0 ? (
          <Card className="rounded-2xl border border-dashed border-border/80 p-8 text-center bg-card">
            <ShieldCheck className="mx-auto h-12 w-12 text-emerald-500 mb-2" />
            <h3 className="text-base font-bold text-foreground">All Clear!</h3>
            <p className="text-xs text-muted-foreground mt-1">
              No pending approval requests in the queue right now.
            </p>
          </Card>
        ) : (
          requests.map((req) => (
            <Card
              key={req.id}
              className="rounded-2xl border border-border/80 bg-card p-5 shadow-xs hover:border-primary/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-primary/10 px-2 py-0.5 text-xs font-bold text-primary">
                    {req.type}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">
                    {req.sport}
                  </span>
                </div>
                <h4 className="text-base font-bold text-foreground">{req.applicant}</h4>
                <p className="text-xs text-muted-foreground">{req.details}</p>
                <p className="text-[11px] text-muted-foreground/80 flex items-center gap-1 pt-1">
                  <Clock className="h-3 w-3" />
                  Submitted: {req.submittedAt}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0 border-t sm:border-t-0 pt-3 sm:pt-0">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleAction(req.id, "Rejected")}
                  className="rounded-xl text-xs text-destructive hover:bg-destructive/10"
                >
                  <X className="h-3.5 w-3.5 mr-1" />
                  Reject
                </Button>
                <Button
                  size="sm"
                  onClick={() => handleAction(req.id, "Approved")}
                  className="rounded-xl text-xs gap-1 font-semibold"
                >
                  <Check className="h-3.5 w-3.5" />
                  Approve & Grant
                </Button>
              </div>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
