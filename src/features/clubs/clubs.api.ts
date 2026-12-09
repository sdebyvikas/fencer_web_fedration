// src/features/clubs/clubs.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import type {
  ClubItem,
  ClubProfile,
  CreateClubRequest,
  UpdateClubRequest,
  UpdateClubProfileRequest,
  ClubsFilterParams,
} from "./club.types";

export const clubsApi = {
  // --- Federation Portal Scoped Endpoints (Federation Admin: Cross-State Read-Only) ---
  getFederationAll(params?: ClubsFilterParams) {
    return apiClient.get<ApiResponse<ClubItem[]>>(
      API_ENDPOINTS.FEDERATION_PORTAL.CLUBS.LIST,
      { params }
    );
  },

  getFederationById(id: string) {
    return apiClient.get<ApiResponse<ClubItem>>(
      API_ENDPOINTS.FEDERATION_PORTAL.CLUBS.DETAILS(id)
    );
  },

  // --- State Portal Scoped Endpoints (State Admin) ---
  getAll(params?: ClubsFilterParams) {
    return apiClient.get<ApiResponse<ClubItem[]>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.LIST,
      { params }
    );
  },

  getById(id: string) {
    return apiClient.get<ApiResponse<ClubItem>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.DETAILS(id)
    );
  },

  create(data: CreateClubRequest) {
    return apiClient.post<ApiResponse<{ club: ClubItem; adminUser?: any }>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.CREATE,
      data
    );
  },

  update(id: string, data: UpdateClubRequest) {
    return apiClient.patch<ApiResponse<ClubItem>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.UPDATE(id),
      data
    );
  },

  delete(id: string) {
    return apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.DELETE(id)
    );
  },

  // --- Club Portal (Own Profile) Endpoints ---
  getMe() {
    return apiClient.get<ApiResponse<ClubProfile>>(
      API_ENDPOINTS.CLUB_PORTAL.ME
    );
  },

  updateMe(data: UpdateClubProfileRequest) {
    return apiClient.patch<ApiResponse<ClubProfile>>(
      API_ENDPOINTS.CLUB_PORTAL.ME,
      data
    );
  },
};
