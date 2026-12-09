// src/features/clubs/clubs.service.ts
import { clubsApi } from "./clubs.api";
import type {
  ClubItem,
  ClubProfile,
  CreateClubRequest,
  UpdateClubRequest,
  UpdateClubProfileRequest,
  ClubsFilterParams,
  ClubsListResponse,
} from "./club.types";

export const clubsService = {
  // --- Federation Scoped (Read-Only Cross-State) ---
  async getFederationAll(params?: ClubsFilterParams): Promise<ClubsListResponse> {
    const response = await clubsApi.getFederationAll(params);
    const data = response.data;
    const meta = (response as any).meta;

    if (Array.isArray(data)) {
      return {
        clubs: data,
        pagination: meta || {
          page: params?.page || 1,
          limit: params?.limit || data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    }

    return {
      clubs: (data as any)?.clubs || (data as any)?.data || [],
      pagination: (data as any)?.pagination || meta,
    };
  },

  async getFederationById(id: string): Promise<ClubItem> {
    const response = await clubsApi.getFederationById(id);
    return response.data;
  },

  // --- State Portal Scoped ---
  async getAll(params?: ClubsFilterParams): Promise<ClubsListResponse> {
    const response = await clubsApi.getAll(params);
    const data = response.data;
    const meta = (response as any).meta;

    if (Array.isArray(data)) {
      return {
        clubs: data,
        pagination: meta || {
          page: params?.page || 1,
          limit: params?.limit || data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    }

    return {
      clubs: (data as any)?.clubs || (data as any)?.data || [],
      pagination: (data as any)?.pagination || meta,
    };
  },

  async getById(id: string): Promise<ClubItem> {
    const response = await clubsApi.getById(id);
    return response.data;
  },

  async create(data: CreateClubRequest): Promise<ClubItem> {
    const response = await clubsApi.create(data);
    const result = response.data;
    if ((result as any)?.club) {
      return (result as any).club;
    }
    return result as unknown as ClubItem;
  },

  async update(id: string, data: UpdateClubRequest): Promise<ClubItem> {
    const response = await clubsApi.update(id, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await clubsApi.delete(id);
  },

  async getMe(): Promise<ClubProfile> {
    const response = await clubsApi.getMe();
    return response.data;
  },

  async updateMe(data: UpdateClubProfileRequest): Promise<ClubProfile> {
    const response = await clubsApi.updateMe(data);
    return response.data;
  },
};
