import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { errorMessage, POSITION_DETAILS } from "../domain";
import type { Position, StaticTournament, TournamentWinner } from "../types";
import { StaticModal, controlClass } from "./static-modal";

export function TournamentWinnersModal({
  tournament,
  onClose,
  onSave,
}: {
  tournament: StaticTournament;
  onClose: () => void;
  onSave: (winners: TournamentWinner[]) => void;
}) {
  const [picks, setPicks] = useState(() =>
    [1, 2, 3, 4].map(
      (position) =>
        tournament.winners.find((winner) => winner.position === position)
          ?.participantId ?? "",
    ),
  );
  const [error, setError] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    const winners = picks.flatMap((id, index) =>
      id ? [{ participantId: id, position: (index + 1) as Position }] : [],
    );
    try {
      onSave(winners);
    } catch (reason) {
      setError(errorMessage(reason));
    }
  };
  return (
    <StaticModal
      title="Add / Edit Winners"
      description={`${tournament.name} · Select winners from the ${tournament.participants.length} added participants.`}
      onClose={onClose}
      footer={
        <>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              setPicks(["", "", "", ""]);
              setError("");
            }}
          >
            Clear Results
          </Button>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="submit"
            form="static-winners"
            disabled={!tournament.participants.length}
          >
            Save Results
          </Button>
        </>
      }
    >
      <form id="static-winners" onSubmit={submit} className="space-y-4">
        <p className="text-xs text-muted-foreground">
          Assign positions in order. Each fencer can hold one position. Leave
          unused lower places empty. Clear all and save to return results to
          Pending.
        </p>
        {([1, 2, 3, 4] as const).map((position) => {
          const details = POSITION_DETAILS[position];
          return (
            <label
              key={position}
              className="flex flex-col gap-2 rounded-xl border border-border p-4 text-sm font-semibold"
            >
              {details.place}
              {details.medal ? ` / ${details.medal} Medal` : " / Merit"}
              <select
                aria-label={details.place}
                value={picks[position - 1]}
                disabled={!tournament.participants.length}
                className={controlClass}
                required={position === 1 && picks.some(Boolean)}
                onChange={(event) =>
                  setPicks(
                    picks.map((value, index) =>
                      index === position - 1 ? event.target.value : value,
                    ),
                  )
                }
              >
                <option value="">Not Assigned</option>
                {tournament.participants.map((participant) => (
                  <option
                    key={participant.id}
                    value={participant.id}
                    disabled={picks.some(
                      (id, index) =>
                        id === participant.id && index !== position - 1,
                    )}
                  >
                    {participant.name} ({participant.username})
                  </option>
                ))}
              </select>
            </label>
          );
        })}
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
    </StaticModal>
  );
}
