import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    Federation,
    CreateFederationRequest,
    UpdateFederationRequest,
    FederationsFilterParams,
    FederationsListResponse,
} from "./federation.types";

export const federationsApi = {
    // 1. Get All Federations (GET /federations)
    getAll(params?: FederationsFilterParams) {
        return apiClient.get<ApiResponse<FederationsListResponse | Federation[]>>(
            API_ENDPOINTS.FEDERATIONS.LIST,
            { params }
        );
    },

    // 2. Get Federation By ID (GET /federations/:id)
    getById(id: string) {
        return apiClient.get<ApiResponse<Federation>>(
            API_ENDPOINTS.FEDERATIONS.DETAILS(id)
        );
    },

    // 3. Create New Federation (POST /federations)
    create(data: CreateFederationRequest) {
        return apiClient.post<ApiResponse<{ federation: Federation; adminUser?: any } | Federation>>(
            API_ENDPOINTS.FEDERATIONS.CREATE,
            data
        );
    },

    // 4. Update Federation (PATCH /federations/:id)
    update(id: string, data: UpdateFederationRequest) {
        return apiClient.patch<ApiResponse<Federation>>(
            API_ENDPOINTS.FEDERATIONS.UPDATE(id),
            data
        );
    },

    // 5. Delete Federation (DELETE /federations/:id?hard=false)
    delete(id: string, hard: boolean = false) {
        return apiClient.delete<ApiResponse<null>>(
            `${API_ENDPOINTS.FEDERATIONS.DELETE(id)}?hard=${hard}`
        );
    },
};
