// src/features/schools/schools.service.ts
import { schoolsApi } from "./schools.api";
import type {
  SchoolItem,
  SchoolProfile,
  CreateSchoolRequest,
  UpdateSchoolRequest,
  UpdateSchoolProfileRequest,
  SchoolsFilterParams,
  SchoolsListResponse,
  StudentItem,
  CreateStudentRequest,
  UpdateStudentRequest,
  StudentsFilterParams,
  StudentsListResponse,
} from "./school.types";

export const schoolsService = {
  // --- Federation Scoped (Read-Only Cross-State) ---
  async getFederationAll(params?: SchoolsFilterParams): Promise<SchoolsListResponse> {
    const response = await schoolsApi.getFederationAll(params);
    const data = response.data;
    const meta = (response as any).meta;

    if (Array.isArray(data)) {
      return {
        schools: data,
        pagination: meta || {
          page: params?.page || 1,
          limit: params?.limit || data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    }

    return {
      schools: (data as any)?.schools || (data as any)?.data || [],
      pagination: (data as any)?.pagination || meta,
    };
  },

  async getFederationById(id: string): Promise<SchoolItem> {
    const response = await schoolsApi.getFederationById(id);
    return response.data;
  },

  // --- Schools (State Admin) ---
  async getAll(params?: SchoolsFilterParams): Promise<SchoolsListResponse> {
    const response = await schoolsApi.getAll(params);
    const data = response.data;
    const meta = (response as any).meta;

    if (Array.isArray(data)) {
      return {
        schools: data,
        pagination: meta || {
          page: params?.page || 1,
          limit: params?.limit || data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    }

    return {
      schools: (data as any)?.schools || (data as any)?.data || [],
      pagination: (data as any)?.pagination || meta,
    };
  },

  async getById(id: string): Promise<SchoolItem> {
    const response = await schoolsApi.getById(id);
    return response.data;
  },

  async create(data: CreateSchoolRequest): Promise<SchoolItem> {
    const response = await schoolsApi.create(data);
    const result = response.data;
    if ((result as any)?.school) {
      return (result as any).school;
    }
    return result as unknown as SchoolItem;
  },

  async update(id: string, data: UpdateSchoolRequest): Promise<SchoolItem> {
    const response = await schoolsApi.update(id, data);
    return response.data;
  },

  async delete(id: string): Promise<void> {
    await schoolsApi.delete(id);
  },

  // --- School Profile (School Admin) ---
  async getMe(): Promise<SchoolProfile> {
    const response = await schoolsApi.getMe();
    return response.data;
  },

  async updateMe(data: UpdateSchoolProfileRequest): Promise<SchoolProfile> {
    const response = await schoolsApi.updateMe(data);
    return response.data;
  },

  // --- Student Athletes (School Admin) ---
  async getStudents(params?: StudentsFilterParams): Promise<StudentsListResponse> {
    const response = await schoolsApi.getStudents(params);
    const data = response.data;
    const meta = (response as any).meta;

    if (Array.isArray(data)) {
      return {
        students: data,
        pagination: meta || {
          page: params?.page || 1,
          limit: params?.limit || data.length,
          total: data.length,
          totalPages: 1,
        },
      };
    }

    return {
      students: (data as any)?.students || (data as any)?.data || [],
      pagination: (data as any)?.pagination || meta,
    };
  },

  async getStudentById(id: string): Promise<StudentItem> {
    const response = await schoolsApi.getStudentById(id);
    return response.data;
  },

  async createStudent(data: CreateStudentRequest): Promise<StudentItem> {
    const response = await schoolsApi.createStudent(data);
    return response.data;
  },

  async updateStudent(id: string, data: UpdateStudentRequest): Promise<StudentItem> {
    const response = await schoolsApi.updateStudent(id, data);
    return response.data;
  },

  async deleteStudent(id: string): Promise<void> {
    await schoolsApi.deleteStudent(id);
  },
};
