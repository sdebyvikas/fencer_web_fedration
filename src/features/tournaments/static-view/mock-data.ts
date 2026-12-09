import { MOCK_FENCERS } from "@/features/fencers/fencers.mock";
import type { StaticTournament, TournamentParticipant } from "./types";

export const STATIC_PARTICIPANTS: TournamentParticipant[] = MOCK_FENCERS.map(
  ({ id, name, username, gender, association }) => ({
    id,
    name,
    username,
    gender,
    association,
  }),
);

export const INITIAL_STATIC_TOURNAMENTS: StaticTournament[] = [
  {
    id: "demo-open-2026",
    name: "Demo Senior Open Championship 2026",
    sport: "Badminton",
    level: "Open Championship",
    gender: "Mixed",
    category: "Senior",
    conductedDate: "2026-11-20",
    venue: "Indoor Sports Arena, Delhi",
    status: "COMPLETED",
    createdAt: "2026-11-21T10:00:00.000Z",
    participants: STATIC_PARTICIPANTS.slice(0, 8),
    winners: [
      { participantId: STATIC_PARTICIPANTS[0].id, position: 1 },
      { participantId: STATIC_PARTICIPANTS[1].id, position: 2 },
      { participantId: STATIC_PARTICIPANTS[2].id, position: 3 },
      { participantId: STATIC_PARTICIPANTS[3].id, position: 4 },
    ],
  },
  {
    id: "demo-state-2026",
    name: "Demo State U17 Championship 2026",
    sport: "Archery",
    level: "State Level",
    gender: "Male",
    category: "U17",
    conductedDate: "2026-10-14",
    venue: "Sports Complex, Pune",
    status: "COMPLETED",
    createdAt: "2026-10-15T10:00:00.000Z",
    participants: STATIC_PARTICIPANTS.filter(
      (participant) => participant.gender === "MALE",
    ).slice(0, 6),
    winners: [],
  },
];
