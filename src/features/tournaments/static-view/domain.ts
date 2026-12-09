import { z } from "zod";
import { CATEGORIES, GENDERS, LEVELS, SPORTS } from "./types";
import type {
  CertificateAward,
  Position,
  StaticTournament,
  TournamentDraft,
  TournamentParticipant,
  TournamentWinner,
} from "./types";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Enter a valid conducted date.")
  .refine((value) => {
    const date = new Date(`${value}T00:00:00Z`);
    return (
      !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
    );
  }, "Enter a valid conducted date.");

export const tournamentDraftSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Tournament name must have at least 2 characters.")
    .max(120),
  sport: z.enum(SPORTS),
  level: z.enum(LEVELS),
  gender: z.enum(GENDERS),
  category: z.enum(CATEGORIES),
  conductedDate: dateSchema,
  venue: z.string().trim().max(150),
});

const participantSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  username: z.string().min(1),
  gender: z.enum(["MALE", "FEMALE"]),
  association: z.string(),
});
const tournamentSchema = tournamentDraftSchema.extend({
  id: z.string().min(1),
  status: z.literal("COMPLETED"),
  createdAt: z.string().datetime(),
  participants: z.array(participantSchema),
  winners: z
    .array(
      z.object({
        participantId: z.string().min(1),
        position: z.union([
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
        ]),
      }),
    )
    .max(4),
});

export const POSITION_DETAILS: Record<
  Position,
  { place: string; medal: string | null }
> = {
  1: { place: "First Place", medal: "Gold" },
  2: { place: "Second Place", medal: "Silver" },
  3: { place: "Third Place", medal: "Bronze" },
  4: { place: "Fourth Place", medal: null },
};

export function todayDate(): string {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function validateTournament(tournament: unknown): StaticTournament {
  const parsed = tournamentSchema.parse(tournament);
  const ids = parsed.participants.map((participant) => participant.id);
  if (new Set(ids).size !== ids.length)
    throw new Error("A participant can only be added once.");
  if (
    parsed.participants.some(
      (participant) => !isEligibleParticipant(parsed, participant),
    )
  )
    throw new Error("Participant gender does not match this tournament.");
  const winnerIds = parsed.winners.map((winner) => winner.participantId);
  if (new Set(winnerIds).size !== winnerIds.length)
    throw new Error("Each winner must be a different participant.");
  if (winnerIds.some((id) => !ids.includes(id)))
    throw new Error("Select winners from this tournament's participants.");
  const positions = parsed.winners.map((winner) => winner.position).sort();
  if (positions.some((position, index) => position !== index + 1))
    throw new Error("Assign positions in order, starting with First Place.");
  return parsed;
}

export function createStaticTournament(
  draft: TournamentDraft,
): StaticTournament {
  const parsed = tournamentDraftSchema.parse(draft);
  if (parsed.conductedDate > todayDate())
    throw new Error("A completed tournament cannot have a future date.");
  return validateTournament({
    ...parsed,
    id: crypto.randomUUID(),
    status: "COMPLETED",
    createdAt: new Date().toISOString(),
    participants: [],
    winners: [],
  });
}

export function isEligibleParticipant(
  tournament: TournamentDraft,
  participant: TournamentParticipant,
): boolean {
  return (
    tournament.gender === "Mixed" ||
    tournament.gender.toUpperCase() === participant.gender
  );
}

export function updateParticipants(
  tournament: StaticTournament,
  participants: TournamentParticipant[],
): StaticTournament {
  if (
    tournament.winners.some(
      (winner) =>
        !participants.some(
          (participant) => participant.id === winner.participantId,
        ),
    )
  ) {
    throw new Error(
      "Change or clear the winner's position before removing that participant.",
    );
  }
  return validateTournament({ ...tournament, participants });
}

export function updateWinners(
  tournament: StaticTournament,
  winners: TournamentWinner[],
): StaticTournament {
  return validateTournament({ ...tournament, winners });
}

export function getCertificateAward(
  tournament: StaticTournament,
  participantId: string,
): CertificateAward {
  if (
    !tournament.participants.some(
      (participant) => participant.id === participantId,
    )
  )
    throw new Error("Participant is not registered in this tournament.");
  if (!tournament.winners.length)
    throw new Error(
      "Save the tournament results before generating certificates.",
    );
  const winner = tournament.winners.find(
    (entry) => entry.participantId === participantId,
  );
  return winner
    ? {
        kind: "MERIT",
        position: winner.position,
        ...POSITION_DETAILS[winner.position],
      }
    : { kind: "PARTICIPATION", place: null, medal: null };
}

export function certificateNumber(
  tournament: StaticTournament,
  participant: TournamentParticipant,
): string {
  const award = getCertificateAward(tournament, participant.id);
  return `TC-${tournament.id
    .replace(/[^a-zA-Z0-9]/g, "")
    .slice(-12)
    .toUpperCase()}-${participant.username}-${award.kind === "MERIT" ? "M" : "P"}`;
}

export function errorMessage(error: unknown): string {
  return error instanceof z.ZodError
    ? error.issues[0]?.message || "Check the entered details."
    : error instanceof Error
      ? error.message
      : "Could not save changes. Please try again.";
}
