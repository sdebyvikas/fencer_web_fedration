import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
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

export const playersApi = {
    // 1. List Players (my sport)
    getPlayers(params?: PlayersFilterParams) {
        return apiClient.get<ApiResponse<{ players: Player[]; pagination?: any } | Player[]>>(
            API_ENDPOINTS.FEDERATION_PORTAL.PLAYERS.LIST,
            { params }
        );
    },

    // 2. Get Player By ID
    getPlayerById(id: string) {
        return apiClient.get<ApiResponse<Player>>(
            API_ENDPOINTS.FEDERATION_PORTAL.PLAYERS.DETAILS(id)
        );
    },

    // 3. Set Player Status (ACTIVE | INACTIVE)
    setPlayerStatus(id: string, status: PlayerStatus) {
        return apiClient.patch<ApiResponse<Player>>(
            API_ENDPOINTS.FEDERATION_PORTAL.PLAYERS.SET_STATUS(id),
            { status }
        );
    },

    // 4. List Athletes (my sport)
    getAthletes(params?: AthletesFilterParams) {
        return apiClient.get<ApiResponse<{ athletes: Athlete[]; pagination?: any } | Athlete[]>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ATHLETES.LIST,
            { params }
        );
    },

    // 5. Get Athlete By ID
    getAthleteById(id: string) {
        return apiClient.get<ApiResponse<Athlete>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ATHLETES.DETAILS(id)
        );
    },

    // 6. Add / Promote Athlete (Single)
    addAthlete(data: AddAthleteRequest) {
        return apiClient.post<ApiResponse<Athlete>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ATHLETES.CREATE,
            data
        );
    },

    // 7. Bulk Add Athletes (Excel / CSV Rows)
    bulkAddAthletes(data: BulkAddAthletesRequest) {
        return apiClient.post<ApiResponse<BulkUploadResponse>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ATHLETES.BULK,
            data
        );
    },

    // 8. Update Athlete (Status, Source, Notes)
    updateAthlete(id: string, data: { status?: AthleteStatus; source?: string; notes?: string }) {
        return apiClient.patch<ApiResponse<Athlete>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ATHLETES.UPDATE(id),
            data
        );
    },
};
