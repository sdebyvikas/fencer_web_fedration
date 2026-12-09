import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    Tournament,
    CreateTournamentPayload,
    UpdateTournamentPayload,
    TournamentFilterParams,
} from "./tournaments.types";

export const tournamentsApi = {
    // 1. Get Tournaments List (Federation Scoped)
    getTournaments(params?: TournamentFilterParams) {
        return apiClient.get<ApiResponse<{ tournaments: Tournament[]; pagination?: any } | Tournament[]>>(
            API_ENDPOINTS.FEDERATION_PORTAL.TOURNAMENTS.LIST,
            { params }
        );
    },

    // 2. Get Tournament By ID
    getTournamentById(id: string) {
        return apiClient.get<ApiResponse<Tournament>>(
            API_ENDPOINTS.FEDERATION_PORTAL.TOURNAMENTS.DETAILS(id)
        );
    },

    // 3. Create / Host New Tournament
    createTournament(data: CreateTournamentPayload) {
        return apiClient.post<ApiResponse<Tournament>>(
            API_ENDPOINTS.FEDERATION_PORTAL.TOURNAMENTS.CREATE,
            data
        );
    },

    // 4. Update Tournament (Dates, Venue, Rules, Status)
    updateTournament(id: string, data: UpdateTournamentPayload) {
        return apiClient.patch<ApiResponse<Tournament>>(
            API_ENDPOINTS.FEDERATION_PORTAL.TOURNAMENTS.UPDATE(id),
            data
        );
    },

    // 5. Delete / Cancel Tournament
    deleteTournament(id: string) {
        return apiClient.delete<ApiResponse<{ message: string }>>(
            API_ENDPOINTS.FEDERATION_PORTAL.TOURNAMENTS.DELETE(id)
        );
    },
};
