// src/features/schools/schools.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import type {
  SchoolItem,
  SchoolProfile,
  CreateSchoolRequest,
  UpdateSchoolRequest,
  UpdateSchoolProfileRequest,
  SchoolsFilterParams,
  StudentItem,
  CreateStudentRequest,
  UpdateStudentRequest,
  StudentsFilterParams,
} from "./school.types";

export const schoolsApi = {
  // --- Federation Portal Scoped Endpoints (Federation Admin: Cross-State Read-Only) ---
  getFederationAll(params?: SchoolsFilterParams) {
    return apiClient.get<ApiResponse<SchoolItem[]>>(
      API_ENDPOINTS.FEDERATION_PORTAL.SCHOOLS.LIST,
      { params }
    );
  },

  getFederationById(id: string) {
    return apiClient.get<ApiResponse<SchoolItem>>(
      API_ENDPOINTS.FEDERATION_PORTAL.SCHOOLS.DETAILS(id)
    );
  },

  // --- State Portal Scoped Endpoints (State Admin) ---
  getAll(params?: SchoolsFilterParams) {
    return apiClient.get<ApiResponse<SchoolItem[]>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.LIST,
      { params }
    );
  },

  getById(id: string) {
    return apiClient.get<ApiResponse<SchoolItem>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.DETAILS(id)
    );
  },

  create(data: CreateSchoolRequest) {
    return apiClient.post<ApiResponse<{ school: SchoolItem; adminUser?: any }>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.CREATE,
      data
    );
  },

  update(id: string, data: UpdateSchoolRequest) {
    return apiClient.patch<ApiResponse<SchoolItem>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.UPDATE(id),
      data
    );
  },

  delete(id: string) {
    return apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.STATE_PORTAL.SCHOOLS.DELETE(id)
    );
  },

  // --- School Portal Scoped Endpoints (School Admin Profile) ---
  getMe() {
    return apiClient.get<ApiResponse<SchoolProfile>>(
      API_ENDPOINTS.SCHOOL_PORTAL.ME
    );
  },

  updateMe(data: UpdateSchoolProfileRequest) {
    return apiClient.patch<ApiResponse<SchoolProfile>>(
      API_ENDPOINTS.SCHOOL_PORTAL.ME,
      data
    );
  },

  // --- School Portal Student Athletes Endpoints ---
  getStudents(params?: StudentsFilterParams) {
    return apiClient.get<ApiResponse<StudentItem[]>>(
      API_ENDPOINTS.SCHOOL_PORTAL.STUDENTS.LIST,
      { params }
    );
  },

  getStudentById(id: string) {
    return apiClient.get<ApiResponse<StudentItem>>(
      API_ENDPOINTS.SCHOOL_PORTAL.STUDENTS.DETAILS(id)
    );
  },

  createStudent(data: CreateStudentRequest) {
    return apiClient.post<ApiResponse<StudentItem>>(
      API_ENDPOINTS.SCHOOL_PORTAL.STUDENTS.CREATE,
      data
    );
  },

  updateStudent(id: string, data: UpdateStudentRequest) {
    return apiClient.patch<ApiResponse<StudentItem>>(
      API_ENDPOINTS.SCHOOL_PORTAL.STUDENTS.UPDATE(id),
      data
    );
  },

  deleteStudent(id: string) {
    return apiClient.delete<ApiResponse<null>>(
      API_ENDPOINTS.SCHOOL_PORTAL.STUDENTS.DELETE(id)
    );
  },
};
