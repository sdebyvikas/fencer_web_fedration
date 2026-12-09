// src/features/sports/sports.service.ts
import { sportsApi } from "./sports.api";
import {
    Sport,
    CreateSportRequest,
    UpdateSportRequest,
    SportsFilterParams,
    SportsListResponse,
} from "./sports.types";

export const sportsService = {
    // 1. Get All Sports with pagination normalization
    async getAll(params?: SportsFilterParams): Promise<SportsListResponse> {
        const response = await sportsApi.getAll(params);
        const data = response.data;
        const meta = (response as any).meta;

        if (Array.isArray(data)) {
            return {
                sports: data,
                pagination: meta || {
                    page: params?.page || 1,
                    limit: params?.limit || data.length,
                    total: data.length,
                    totalPages: 1,
                },
            };
        }

        return {
            sports: (data as any)?.sports || [],
            pagination: (data as any)?.pagination || meta,
        };
    },

    // 2. Get By ID
    async getById(id: string): Promise<Sport> {
        const response = await sportsApi.getById(id);
        return response.data;
    },

    // 3. Create Sport
    async create(data: CreateSportRequest): Promise<Sport> {
        const response = await sportsApi.create(data);
        return response.data;
    },

    // 4. Update Sport
    async update(id: string, data: UpdateSportRequest): Promise<Sport> {
        const response = await sportsApi.update(id, data);
        return response.data;
    },

    // 5. Delete Sport
    async delete(id: string): Promise<void> {
        await sportsApi.delete(id);
    },
};
