// src/features/state-units/state-units.service.ts
import { stateUnitsApi } from "./state-units.api";
import type {
  SubUnitItem,
  CreateDsoRequest,
  CreateClubRequest,
  CreateSchoolRequest,
  DsoItem,
  DsoFilterParams,
} from "./state-units.types";

export const stateUnitsService = {
  // 1. Get Unified Sub-Units
  async getSubUnits(): Promise<SubUnitItem[]> {
    const response = await stateUnitsApi.getSubUnits();
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    }
    return (data as any)?.data || [];
  },

  // 2. Delete Sub-Unit
  async deleteSubUnit(role: string, id: string): Promise<void> {
    await stateUnitsApi.deleteSubUnit(role, id);
  },

  // 3. Create DSO
  async createDso(data: CreateDsoRequest): Promise<{ dso: DsoItem; adminUser?: any }> {
    const response = await stateUnitsApi.createDso(data);
    return response.data;
  },

  // 4. Create Club
  async createClub(data: CreateClubRequest): Promise<{ club: any; adminUser?: any }> {
    const response = await stateUnitsApi.createClub(data);
    return response.data;
  },

  // 5. Create School
  async createSchool(data: CreateSchoolRequest): Promise<{ school: any; adminUser?: any }> {
    const response = await stateUnitsApi.createSchool(data);
    return response.data;
  },

  // 6. Get DSOs List
  async getDsoList(params?: DsoFilterParams): Promise<DsoItem[]> {
    const response = await stateUnitsApi.getDsoList(params);
    const data = response.data;
    if (Array.isArray(data)) {
      return data;
    }
    return (data as any)?.data || [];
  },

  // 7. Get DSO by ID
  async getDsoById(id: string): Promise<DsoItem> {
    const response = await stateUnitsApi.getDsoById(id);
    return response.data;
  },

  // 8. Update DSO
  async updateDso(id: string, data: Partial<CreateDsoRequest>): Promise<DsoItem> {
    const response = await stateUnitsApi.updateDso(id, data);
    return response.data;
  },

  // 9. Delete DSO
  async deleteDso(id: string): Promise<void> {
    await stateUnitsApi.deleteDso(id);
  },

  // 10. Create State Association
  async createStateAssociation(data: any): Promise<any> {
    const response = await stateUnitsApi.createStateAssociation(data);
    return response.data;
  },

  // 11. Get State Details
  async getStateDetails(id: string): Promise<any> {
    const response = await stateUnitsApi.getStateDetails(id);
    return response.data;
  },
};
