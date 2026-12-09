import { useMemo, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { errorMessage, isEligibleParticipant } from "../domain";
import { STATIC_PARTICIPANTS } from "../mock-data";
import type { StaticTournament, TournamentParticipant } from "../types";
import { StaticModal, controlClass } from "./static-modal";

interface ParticipantsModalProps {
  tournament: StaticTournament;
  onClose: () => void;
  onSave: (participants: TournamentParticipant[]) => void;
}

export function TournamentParticipantsModal({
  tournament,
  onClose,
  onSave,
}: ParticipantsModalProps) {
  const [selected, setSelected] = useState(() =>
    tournament.participants.map((participant) => participant.id),
  );
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const candidates = useMemo(
    () => [
      ...tournament.participants.filter(
        (participant) =>
          !STATIC_PARTICIPANTS.some(
            (candidate) => candidate.id === participant.id,
          ),
      ),
      ...STATIC_PARTICIPANTS.filter((participant) =>
        isEligibleParticipant(tournament, participant),
      ),
    ],
    [tournament],
  );
  const filtered = candidates.filter((participant) =>
    `${participant.name} ${participant.username} ${participant.association}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );
  const winnerIds = new Set(
    tournament.winners.map((winner) => winner.participantId),
  );
  const submit = (event: FormEvent) => {
    event.preventDefault();
    try {
      onSave(
        candidates.filter((participant) => selected.includes(participant.id)),
      );
    } catch (reason) {
      setError(errorMessage(reason));
    }
  };

  return (
    <StaticModal
      title="Add Participants"
      description={`${tournament.name} · ${tournament.gender} · ${tournament.category}`}
      onClose={onClose}
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="static-participants">
            Save Participants ({selected.length})
          </Button>
        </>
      }
    >
      <form id="static-participants" onSubmit={submit} className="space-y-4">
        <Input
          aria-label="Search participants"
          placeholder="Search fencers by name, username or association..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className={controlClass}
        />
        <p className="text-xs text-muted-foreground">
          Select from sample Fencers. Only participants matching this
          tournament's gender are listed. Assigned winners stay selected until
          their result is changed or cleared.
        </p>
        <div className="max-h-96 overflow-auto rounded-xl border border-border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted">
              <tr>
                <th className="p-3">Select</th>
                <th className="p-3">Fencer</th>
                <th className="p-3">Gender</th>
                <th className="p-3">Association</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((participant) => (
                <tr key={participant.id} className="hover:bg-muted/30">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      aria-label={`Select ${participant.name}`}
                      checked={selected.includes(participant.id)}
                      disabled={winnerIds.has(participant.id)}
                      className="h-4 w-4 accent-primary"
                      onChange={(event) =>
                        setSelected(
                          event.target.checked
                            ? [...selected, participant.id]
                            : selected.filter((id) => id !== participant.id),
                        )
                      }
                    />
                  </td>
                  <td className="p-3">
                    <p className="font-semibold">{participant.name}</p>
                    <p className="mt-1 font-mono text-muted-foreground">
                      {participant.username}
                    </p>
                  </td>
                  <td className="p-3">
                    {participant.gender === "MALE" ? "Male" : "Female"}
                  </td>
                  <td className="p-3 text-muted-foreground">
                    {participant.association}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!filtered.length && (
            <p className="p-8 text-center text-sm text-muted-foreground">
              No matching fencers.
            </p>
          )}
        </div>
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
      </form>
    </StaticModal>
  );
}
