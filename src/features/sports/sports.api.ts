// src/features/sports/api/sports.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    Sport,
    CreateSportRequest,
    UpdateSportRequest,
    SportsFilterParams,
    SportsListResponse,
} from "./sports.types";

export const sportsApi = {
    // 1. Get All Sports
    getAll(params?: SportsFilterParams) {
        return apiClient.get<ApiResponse<SportsListResponse | Sport[]>>(
            API_ENDPOINTS.SPORTS.LIST,
            { params }
        );
    },

    // 2. Get Sport By ID
    getById(id: string) {
        return apiClient.get<ApiResponse<Sport>>(
            API_ENDPOINTS.SPORTS.DETAILS(id)
        );
    },

    // 3. Create New Sport (POST /sports)
    create(data: CreateSportRequest) {
        return apiClient.post<ApiResponse<Sport>>(
            API_ENDPOINTS.SPORTS.CREATE,
            data
        );
    },

    // 4. Update Sport (PATCH /sports/:id)
    update(id: string, data: UpdateSportRequest) {
        return apiClient.patch<ApiResponse<Sport>>(
            API_ENDPOINTS.SPORTS.UPDATE(id),
            data
        );
    },

    // 5. Delete Sport (DELETE /sports/:id)
    delete(id: string) {
        return apiClient.delete<ApiResponse<null>>(
            API_ENDPOINTS.SPORTS.DELETE(id)
        );
    },
};
