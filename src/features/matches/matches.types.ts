// src/features/matches/matches.types.ts

export type MatchType = "QUICK" | "PRACTICE";
export type MatchResult = "WIN" | "LOSS" | "DRAW";

export interface Match {
    _id: string;
    player: string;
    user: string;
    federation: string;
    state: string;
    sport: string;
    sportName: string;
    firstName: string;
    lastName: string;
    type: MatchType;
    result: MatchResult;
    playerScore?: number;
    opponentScore?: number;
    opponentName?: string;
    playedAt?: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
}

export interface MatchFilterParams {
    page?: number;
    limit?: number;
    sort?: string;
    playerId?: string;
    stateId?: string;
    type?: MatchType;
    result?: MatchResult;
    from?: string;
    to?: string;
}
