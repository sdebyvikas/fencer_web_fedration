// src/features/profile/federation-profile.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    UserProfile,
    UpdateUserProfilePayload,
    ChangePasswordPayload,
    FederationProfile,
    UpdateFederationProfilePayload,
} from "./federation-profile.types";

// 1. Universal User Profile API (Sabhi Roles ke liye)
export const userProfileApi = {
    // GET /api/v1/auth/me
    getMyProfile() {
        return apiClient.get<ApiResponse<UserProfile>>("/auth/me");
    },

    // PATCH /api/v1/users/me
    updateMyProfile(data: UpdateUserProfilePayload) {
        return apiClient.patch<ApiResponse<UserProfile>>("/users/me", data);
    },

    // POST /api/v1/users/me/change-password
    changePassword(data: ChangePasswordPayload) {
        return apiClient.post<ApiResponse<null>>("/users/me/change-password", data);
    },
};

// 2. Scoped Federation Branding API (Sirf Federation Role ke liye)
export const federationProfileApi = {
    // GET /api/v1/federation/me
    getProfile() {
        return apiClient.get<ApiResponse<FederationProfile>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ME
        );
    },

    // PATCH /api/v1/federation/me
    updateProfile(data: UpdateFederationProfilePayload) {
        return apiClient.patch<ApiResponse<FederationProfile>>(
            API_ENDPOINTS.FEDERATION_PORTAL.ME,
            data
        );
    },
};
