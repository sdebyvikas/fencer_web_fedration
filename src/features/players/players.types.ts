// src/features/players/players.types.ts

export type PlayerStatus = "ACTIVE" | "INACTIVE";
export type AthleteStatus = "ACTIVE" | "SUSPENDED" | "RETIRED";
export type AthleteSource = "FEDERATION_DIRECT" | "BATTERY_TEST";
export type GenderType = "MALE" | "FEMALE" | "MIXED" | "OPEN";

export interface PopulatedState {
    _id: string;
    name: string;
    code: string;
}

export interface Player {
    _id: string;
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    gender: GenderType;
    dob?: string;
    fatherName?: string;
    motherName?: string;
    stateId?: string;
    state?: string | PopulatedState;
    federationId?: string;
    city?: string;
    pincode?: string;
    address?: string;
    aadhaarNumber?: string;
    isAthlete: boolean;
    status: PlayerStatus;
    rank?: number;
    points?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface Athlete {
    _id: string;
    id?: string;
    playerId: string;
    player?: Player;
    federationId: string;
    source: AthleteSource;
    status: AthleteStatus;
    notes?: string;
    rank?: number;
    points?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface NewPlayerPayload {
    email: string;
    password?: string;
    firstName: string;
    lastName: string;
    stateId?: string;
    fatherName?: string;
    motherName?: string;
    dob?: string;
    gender?: GenderType;
    address?: string;
    city?: string;
    pincode?: string;
    aadhaarNumber?: string;
    phone?: string;
}

export interface AddAthleteRequest {
    playerId?: string;
    newPlayer?: NewPlayerPayload;
    source?: AthleteSource;
    notes?: string;
}

export interface BulkAddAthletesRequest {
    rows: AddAthleteRequest[];
}

export interface BulkUploadResponse {
    summary?: {
        total: number;
        created: number;
        failed: number;
    };
    created?: Athlete[];
    errors?: Array<{ row: number; message: string }>;
}

export interface PlayersFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    stateId?: string;
    isAthlete?: boolean;
    status?: PlayerStatus;
}

export interface AthletesFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    stateId?: string;
    status?: AthleteStatus;
    source?: AthleteSource;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export type LeaderboardScope = "NATIONAL" | "STATE" | "DISTRICT";
export type RankMovement = "UP" | "DOWN" | "SAME";

export interface RankedAthlete {
    id: string;
    _id?: string;
    player?: string | Player;
    user?: string;
    federation?: string;
    rank: number;
    prevRank?: number;
    movement: RankMovement;
    movementValue?: number;
    firstName: string;
    lastName: string;
    email: string;
    avatar?: string;
    sport: string;
    sportName?: string;
    discipline: string;
    state: string;
    stateCode: string;
    district: string;
    points: number;
    goldMedals: number;
    silverMedals: number;
    bronzeMedals: number;
    tournamentsPlayed: number;
    winRate: number; // e.g. 88%
    status: "ACTIVE" | "INACTIVE";
    source?: AthleteSource | string;
    notes?: string;
    promotedBy?: string;
    promotedAt?: string;
    createdAt?: string;
    updatedAt?: string;
    licenseNumber: string;
}

