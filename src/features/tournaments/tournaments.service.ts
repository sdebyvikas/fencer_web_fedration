import { tournamentsApi } from "./tournaments.api";
import {
    Tournament,
    CreateTournamentPayload,
    UpdateTournamentPayload,
    TournamentFilterParams,
} from "./tournaments.types";

export const tournamentsService = {
    async getTournaments(params?: TournamentFilterParams): Promise<{ tournaments: Tournament[]; total: number }> {
        const response = await tournamentsApi.getTournaments(params);
        const data = response.data;
        if (Array.isArray(data)) {
            return { tournaments: data, total: data.length };
        }
        return {
            tournaments: (data as any)?.tournaments || [],
            total: (data as any)?.pagination?.total || (data as any)?.tournaments?.length || 0,
        };
    },

    async getTournamentById(id: string): Promise<Tournament> {
        const response = await tournamentsApi.getTournamentById(id);
        return (response.data as any)?.tournament || response.data;
    },

    async createTournament(data: CreateTournamentPayload): Promise<Tournament> {
        const response = await tournamentsApi.createTournament(data);
        return (response.data as any)?.tournament || response.data;
    },

    async updateTournament(id: string, data: UpdateTournamentPayload): Promise<Tournament> {
        const response = await tournamentsApi.updateTournament(id, data);
        return (response.data as any)?.tournament || response.data;
    },

    async deleteTournament(id: string): Promise<void> {
        await tournamentsApi.deleteTournament(id);
    },
};
