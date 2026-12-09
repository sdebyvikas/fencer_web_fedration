// src/features/matches/matches.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import { Match, MatchFilterParams } from "./matches.types";

export const federationMatchesApi = {
    // GET /api/v1/federation/matches
    getMatches(params?: MatchFilterParams) {
        return apiClient.get<ApiResponse<{ matches: Match[]; pagination?: any } | Match[]>>(
            API_ENDPOINTS.FEDERATION_PORTAL.MATCHES.LIST,
            { params }
        );
    },

    // GET /api/v1/federation/matches/:id
    getMatchById(id: string) {
        return apiClient.get<ApiResponse<Match>>(
            API_ENDPOINTS.FEDERATION_PORTAL.MATCHES.DETAILS(id)
        );
    },
};
