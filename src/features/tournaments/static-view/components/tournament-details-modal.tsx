import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/utils";
import { POSITION_DETAILS } from "../domain";
import type { StaticTournament } from "../types";
import { StaticModal } from "./static-modal";

export function TournamentDetailsModal({
  tournament,
  onClose,
}: {
  tournament: StaticTournament;
  onClose: () => void;
}) {
  return (
    <StaticModal
      title={tournament.name}
      description="Completed historical tournament"
      onClose={onClose}
      footer={
        <Button type="button" variant="outline" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-6">
        <dl className="grid grid-cols-2 gap-4 text-sm">
          {[
            ["Sport", tournament.sport],
            ["Level", tournament.level],
            ["Gender", tournament.gender],
            ["Category", tournament.category],
            ["Conducted Date", formatDate(tournament.conductedDate)],
            ["Venue / City", tournament.venue || "-"],
            ["Status", "Completed"],
            ["Participants", String(tournament.participants.length)],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div>
          <h3 className="mb-3 text-sm font-bold">Results</h3>
          {tournament.winners.length ? (
            <ol className="space-y-2">
              {[...tournament.winners]
                .sort((a, b) => a.position - b.position)
                .map((winner) => (
                  <li
                    key={winner.position}
                    className="rounded-xl border border-border p-3 text-sm"
                  >
                    <span className="font-semibold">
                      {POSITION_DETAILS[winner.position].place}
                    </span>{" "}
                    ·{" "}
                    {
                      tournament.participants.find(
                        (participant) =>
                          participant.id === winner.participantId,
                      )?.name
                    }
                    {POSITION_DETAILS[winner.position].medal &&
                      ` · ${POSITION_DETAILS[winner.position].medal}`}
                  </li>
                ))}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">
              Pending — add winners to record results.
            </p>
          )}
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold">Registered Participants</h3>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {tournament.participants.map((participant) => (
              <li key={participant.id} className="rounded-lg bg-muted/40 p-3">
                {participant.name}
                <span className="mt-1 block font-mono text-xs text-muted-foreground">
                  {participant.username}
                </span>
              </li>
            ))}
          </ul>
          {!tournament.participants.length && (
            <p className="text-sm text-muted-foreground">
              No participants added yet.
            </p>
          )}
        </div>
      </div>
    </StaticModal>
  );
}
