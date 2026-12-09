import { federationsApi } from "./federations.api";
import {
    Federation,
    CreateFederationRequest,
    UpdateFederationRequest,
    FederationsFilterParams,
    FederationsListResponse,
} from "./federation.types";

export const federationsService = {
    // 1. Get All Federations with pagination normalization
    async getAll(params?: FederationsFilterParams): Promise<FederationsListResponse> {
        const response = await federationsApi.getAll(params);
        const data = response.data;
        const meta = (response as any).meta;

        if (Array.isArray(data)) {
            return {
                federations: data,
                pagination: meta || {
                    page: params?.page || 1,
                    limit: params?.limit || data.length,
                    total: data.length,
                    totalPages: 1,
                },
            };
        }

        return {
            federations: (data as any)?.federations || (data as any)?.data || [],
            pagination: (data as any)?.pagination || meta,
        };
    },

    // 2. Get By ID
    async getById(id: string): Promise<Federation> {
        const response = await federationsApi.getById(id);
        return response.data;
    },

    // 3. Create Federation
    async create(data: CreateFederationRequest): Promise<Federation> {
        const response = await federationsApi.create(data);
        const result = response.data;
        if ((result as any)?.federation) {
            return (result as any).federation;
        }
        return result as Federation;
    },

    // 4. Update Federation
    async update(id: string, data: UpdateFederationRequest): Promise<Federation> {
        const response = await federationsApi.update(id, data);
        return response.data;
    },

    // 5. Delete Federation
    async delete(id: string, hard?: boolean): Promise<void> {
        await federationsApi.delete(id, hard);
    },
};
