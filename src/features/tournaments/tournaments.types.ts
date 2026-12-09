export type TournamentStatus =
    | "DRAFT"
    | "PUBLISHED"
    | "ONGOING"
    | "COMPLETED"
    | "CANCELLED";

export type TournamentLevel = "NATIONAL" | "STATE" | "DISTRICT" | "OPEN" | "ZONAL" | "INTERNATIONAL";

export interface TournamentVenue {
    name: string;
    city: string;
    state?: string;
    address?: string;
}

export interface Tournament {
    _id: string;
    id?: string;
    name: string;
    title?: string;
    slug?: string;
    code?: string;
    federationId?: string;
    sportId?: string;
    sportName?: string;
    stateId?: string;
    description?: string;
    banner?: string;
    level: TournamentLevel;
    status: TournamentStatus;
    startDate: string;
    endDate: string;
    registrationDeadline?: string;
    venue: TournamentVenue | string;
    prizePool?: number | string;
    entryFee?: number | string;
    maxParticipants?: number;
    participantsCount?: number;
    teamsCount?: number;
    matchesCount?: number;
    rules?: string;
    categories?: string[];
    createdAt?: string;
    updatedAt?: string;

    // Direct Results & Podium (for completed/past events)
    isHistorical?: boolean;
    podium?: {
        champion?: PodiumWinner;
        runnerUp?: PodiumWinner;
        jointThird?: PodiumWinner[];
    };
    resultSheetUrl?: string;
    gazetteDocUrl?: string;
}

export interface CreateTournamentPayload {
    name: string;
    description: string;
    venue: string | TournamentVenue;
    stateId?: string;
    startDate: string;
    endDate: string;
    status: TournamentStatus;
    level?: TournamentLevel;
    registrationDeadline?: string;
    prizePool?: number | string;
    entryFee?: number | string;
    maxParticipants?: number;
    rules?: string;
    banner?: string;
    isHistorical?: boolean;
    podium?: {
        champion?: PodiumWinner;
        runnerUp?: PodiumWinner;
        jointThird?: PodiumWinner[];
    };
    resultSheetUrl?: string;
    gazetteDocUrl?: string;
}

export type UpdateTournamentPayload = Partial<CreateTournamentPayload>;

export interface TournamentFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    status?: TournamentStatus;
    level?: TournamentLevel;
}

// -------------------------------------------------------------
// Tournament Operations & Seeding Models
// -------------------------------------------------------------
export interface SeedingAthlete {
    id: string;
    athleteNumber?: number;
    name: string;
    state: string;
    rankingPoints: number;
    calculatedSeed?: number | null;
    finalSeed?: number | null;
    status: "SEEDED" | "NON_SEEDED" | "REJECTED";
    avatarUrl?: string;
    isManualOverride?: boolean;
}

export interface SeedingConfig {
    seedingMethod: "RANKING_BASED" | "MANUAL" | "RANDOM";
    rankingSource: "PUBLISHED_RANKING" | "LIVE_RADAR" | "STATE_RANKING";
    numberOfSeeds: number;
    seedingDate: string;
    status: "DRAFT" | "PUBLISHED";
    lastUpdated?: string;
}

export interface TournamentGroup {
    id: string;
    name: string; // "Group A", "Group B", etc.
    players: (SeedingAthlete | { id: string; name: string; isPending: boolean; position: number })[];
}

// -------------------------------------------------------------
// Knockout Bracket & Direct Results Models
// -------------------------------------------------------------
export interface BracketPlayer {
    id: string;
    name: string;
    state?: string;
    seedNumber?: number | null;
    isBye?: boolean;
    score?: string;
    isWinner?: boolean;
}

export interface BracketMatch {
    id: string;
    roundIndex: number; // 0: R32, 1: R16, 2: QF, 3: SF, 4: Final
    roundName: string;
    matchIndex: number;
    player1: BracketPlayer | null;
    player2: BracketPlayer | null;
    winner: BracketPlayer | null;
    score?: string;
    status: "PENDING" | "READY" | "IN_PROGRESS" | "COMPLETED";
    nextMatchId?: string;
    nextMatchSlot?: 1 | 2;
}

export interface PodiumWinner {
    playerId?: string;
    playerName: string;
    state: string;
    pointsAwarded: number;
    position: "CHAMPION" | "RUNNER_UP" | "THIRD";
}

