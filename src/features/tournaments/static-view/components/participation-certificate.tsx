import { getCertificateAward } from "../domain";
import type { StaticTournament, TournamentParticipant } from "../types";
import { TournamentCertificateArtwork } from "./tournament-certificate-artwork";

export function ParticipationCertificate({
  tournament,
  participant,
}: {
  tournament: StaticTournament;
  participant: TournamentParticipant;
}) {
  const award = getCertificateAward(tournament, participant.id);
  if (award.kind !== "PARTICIPATION")
    throw new Error("This participant has a merit certificate.");
  return (
    <TournamentCertificateArtwork
      tournament={tournament}
      participant={participant}
      award={award}
    />
  );
}
