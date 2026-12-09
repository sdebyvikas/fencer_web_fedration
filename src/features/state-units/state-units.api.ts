// src/features/state-units/state-units.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import type {
  SubUnitItem,
  CreateDsoRequest,
  CreateClubRequest,
  CreateSchoolRequest,
  DsoItem,
  DsoFilterParams,
} from "./state-units.types";

export const stateUnitsApi = {
  // 1. Get Unified Sub-Units (GET /state/sub-units)
  getSubUnits() {
    return apiClient.get<ApiResponse<SubUnitItem[]>>(
      API_ENDPOINTS.STATE_PORTAL.SUB_UNITS.LIST
    );
  },

  // 2. Delete Sub-Unit & Linked Login (DELETE /state/sub-units/:role/:id)
  deleteSubUnit(role: string, id: string) {
    return apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.STATE_PORTAL.SUB_UNITS.DELETE(role, id)
    );
  },

  // 3. Create DSO Office (+ optional login) (POST /state/dso)
  createDso(data: CreateDsoRequest) {
    return apiClient.post<ApiResponse<{ dso: DsoItem; adminUser?: any }>>(
      API_ENDPOINTS.STATE_PORTAL.DSO.CREATE,
      data
    );
  },

  // 4. Create Club / Affiliate Club (+ optional login) (POST /state/clubs)
  createClub(data: CreateClubRequest) {
    return apiClient.post<ApiResponse<{ club: any; adminUser?: any }>>(
      API_ENDPOINTS.STATE_PORTAL.CLUBS.CREATE,
      data
    );
  },

  // 5. Create School / Affiliate School (+ optional login) (POST /state/schools)
  createSchool(data: CreateSchoolRequest) {
    return apiClient.post<ApiResponse<{ school: any; adminUser?: any }>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.CREATE,
      data
    );
  },

  // 6. Get DSOs List (GET /state/dso)
  getDsoList(params?: DsoFilterParams) {
    return apiClient.get<ApiResponse<DsoItem[]>>(
      API_ENDPOINTS.STATE_PORTAL.DSO.LIST,
      { params }
    );
  },

  // 7. Get DSO by ID (GET /state/dso/:id)
  getDsoById(id: string) {
    return apiClient.get<ApiResponse<DsoItem>>(
      API_ENDPOINTS.STATE_PORTAL.DSO.DETAILS(id)
    );
  },

  // 8. Update DSO (PATCH /state/dso/:id)
  updateDso(id: string, data: Partial<CreateDsoRequest>) {
    return apiClient.patch<ApiResponse<DsoItem>>(
      API_ENDPOINTS.STATE_PORTAL.DSO.UPDATE(id),
      data
    );
  },

  // 9. Delete DSO (DELETE /state/dso/:id)
  deleteDso(id: string) {
    return apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.STATE_PORTAL.DSO.DELETE(id)
    );
  },

  // 10. Federation: Get All States (GET /states)
  getStates() {
    return apiClient.get<ApiResponse<any>>(API_ENDPOINTS.STATES.LIST);
  },

  // 11. Federation: Create / Onboard State Association (POST /states)
  createStateAssociation(data: any) {
    return apiClient.post<ApiResponse<any>>(API_ENDPOINTS.STATES.CREATE, data);
  },

  // 12. Federation: Get State Details (GET /states/:id)
  getStateDetails(id: string) {
    return apiClient.get<ApiResponse<any>>(API_ENDPOINTS.STATES.DETAILS(id));
  },
};
