import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Trophy, Users, Medal } from "lucide-react";
import { StatCard } from "@/components/shared/stat-card";
import { updateParticipants, updateWinners } from "./domain";
import { useStaticTournaments } from "./use-static-tournaments";
import {
  CreatedTournamentsTable,
  type TournamentAction,
} from "./components/created-tournaments-table";
import { CreateTournamentModal } from "./components/create-tournament-modal";
import { TournamentDetailsModal } from "./components/tournament-details-modal";
import { TournamentParticipantsModal } from "./components/tournament-participants-modal";
import { TournamentWinnersModal } from "./components/tournament-winners-modal";
import { TournamentCertificatesModal } from "./components/tournament-certificates-modal";

interface StaticTournamentsViewProps {
  storageScope: string;
  createOpen: boolean;
  onCloseCreate: () => void;
}

export function StaticTournamentsView({
  storageScope,
  createOpen,
  onCloseCreate,
}: StaticTournamentsViewProps) {
  const { records, storageError, create, update } =
    useStaticTournaments(storageScope);
  const [selection, setSelection] = useState<{
    action: TournamentAction;
    id: string;
  } | null>(null);
  const onAction = useCallback(
    (action: TournamentAction, id: string) => setSelection({ action, id }),
    [],
  );
  const tournament = records.find((record) => record.id === selection?.id);
  const close = () => setSelection(null);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard
          title="Created Tournaments"
          value={records.length}
          icon={Trophy}
          color="sky"
        />
        <StatCard
          title="Total Registrations"
          value={records.reduce(
            (total, record) => total + record.participants.length,
            0,
          )}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Results Recorded"
          value={records.filter((record) => record.winners.length).length}
          icon={Medal}
          color="emerald"
        />
      </div>
      <p className="text-xs text-muted-foreground">
        Sample tournaments and changes are saved in this browser.
      </p>
      {storageError && (
        <p
          role="alert"
          className="rounded-xl border border-destructive/30 p-4 text-sm text-destructive"
        >
          {storageError}
        </p>
      )}
      <CreatedTournamentsTable records={records} onAction={onAction} />
      {createOpen && (
        <CreateTournamentModal
          onClose={onCloseCreate}
          onSave={(draft) => {
            create(draft);
            onCloseCreate();
            toast.success("Tournament created. Add participants to continue.");
          }}
        />
      )}
      {tournament && selection?.action === "details" && (
        <TournamentDetailsModal tournament={tournament} onClose={close} />
      )}
      {tournament && selection?.action === "participants" && (
        <TournamentParticipantsModal
          tournament={tournament}
          onClose={close}
          onSave={(participants) => {
            update(tournament.id, (current) =>
              updateParticipants(current, participants),
            );
            close();
            toast.success("Participants saved.");
          }}
        />
      )}
      {tournament && selection?.action === "winners" && (
        <TournamentWinnersModal
          tournament={tournament}
          onClose={close}
          onSave={(winners) => {
            update(tournament.id, (current) => updateWinners(current, winners));
            close();
            toast.success(
              winners.length
                ? "Results saved. Certificates are ready."
                : "Results cleared.",
            );
          }}
        />
      )}
      {tournament &&
        tournament.winners.length > 0 &&
        selection?.action === "certificates" && (
          <TournamentCertificatesModal
            tournament={tournament}
            onClose={close}
          />
        )}
    </div>
  );
}
