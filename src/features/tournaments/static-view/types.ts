export const SPORTS = [
  "Badminton",
  "Archery",
  "Shooting",
  "Table Tennis",
] as const;
export const LEVELS = [
  "National",
  "State Level",
  "District",
  "Open Championship",
] as const;
export const GENDERS = ["Male", "Female", "Mixed"] as const;
export const CATEGORIES = ["U13", "U17", "U19", "Senior"] as const;

export interface TournamentDraft {
  name: string;
  sport: (typeof SPORTS)[number];
  level: (typeof LEVELS)[number];
  gender: (typeof GENDERS)[number];
  category: (typeof CATEGORIES)[number];
  conductedDate: string;
  venue: string;
}

export interface TournamentParticipant {
  id: string;
  name: string;
  username: string;
  gender: "MALE" | "FEMALE";
  association: string;
}

export type Position = 1 | 2 | 3 | 4;
export interface TournamentWinner {
  participantId: string;
  position: Position;
}

export interface StaticTournament extends TournamentDraft {
  id: string;
  status: "COMPLETED";
  createdAt: string;
  participants: TournamentParticipant[];
  winners: TournamentWinner[];
}

export type CertificateAward =
  | { kind: "MERIT"; position: Position; place: string; medal: string | null }
  | { kind: "PARTICIPATION"; place: null; medal: null };
