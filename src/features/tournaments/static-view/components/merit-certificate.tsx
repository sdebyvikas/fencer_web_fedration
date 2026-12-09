import { getCertificateAward } from "../domain";
import type { StaticTournament, TournamentParticipant } from "../types";
import { TournamentCertificateArtwork } from "./tournament-certificate-artwork";

export function MeritCertificate({
  tournament,
  participant,
}: {
  tournament: StaticTournament;
  participant: TournamentParticipant;
}) {
  const award = getCertificateAward(tournament, participant.id);
  if (award.kind !== "MERIT")
    throw new Error("This participant does not have a merit position.");
  return (
    <TournamentCertificateArtwork
      tournament={tournament}
      participant={participant}
      award={award}
    />
  );
}
