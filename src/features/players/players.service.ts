// src/features/players/players.service.ts
import { playersApi } from "./players.api";
import {
    Player,
    Athlete,
    AddAthleteRequest,
    BulkAddAthletesRequest,
    BulkUploadResponse,
    PlayersFilterParams,
    AthletesFilterParams,
    PlayerStatus,
    AthleteStatus,
} from "./players.types";

export const playersService = {
    // 1. Get All Players
    async getPlayers(params?: PlayersFilterParams): Promise<{ players: Player[]; total: number }> {
        const response = await playersApi.getPlayers(params);
        const data = response.data;
        if (Array.isArray(data)) {
            return { players: data, total: data.length };
        }
        return {
            players: (data as any)?.players || [],
            total: (data as any)?.pagination?.total || (data as any)?.players?.length || 0,
        };
    },

    // 2. Get Player By ID
    async getPlayerById(id: string): Promise<Player> {
        const response = await playersApi.getPlayerById(id);
        return (response.data as any)?.player || response.data;
    },

    // 3. Set Player Status
    async setPlayerStatus(id: string, status: PlayerStatus): Promise<Player> {
        const response = await playersApi.setPlayerStatus(id, status);
        return response.data;
    },

    // 4. Get All Athletes
    async getAthletes(params?: AthletesFilterParams): Promise<{ athletes: Athlete[]; total: number }> {
        const response = await playersApi.getAthletes(params);
        const data = response.data;
        if (Array.isArray(data)) {
            return { athletes: data, total: data.length };
        }
        return {
            athletes: (data as any)?.athletes || [],
            total: (data as any)?.pagination?.total || (data as any)?.athletes?.length || 0,
        };
    },

    // 5. Add / Promote Athlete
    async addAthlete(data: AddAthleteRequest): Promise<Athlete> {
        const response = await playersApi.addAthlete(data);
        return response.data;
    },

    // 6. Bulk Add Athletes
    async bulkAddAthletes(data: BulkAddAthletesRequest): Promise<BulkUploadResponse> {
        const response = await playersApi.bulkAddAthletes(data);
        return response.data;
    },

    // 7. Update Athlete
    async updateAthlete(id: string, data: { status?: AthleteStatus; source?: string; notes?: string }): Promise<Athlete> {
        const response = await playersApi.updateAthlete(id, data);
        return response.data;
    },
};
