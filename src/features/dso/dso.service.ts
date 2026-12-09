// src/features/dso/dso.service.ts
import { dsoApi } from "./dso.api";
import type { DsoProfile, UpdateDsoProfileRequest } from "./dso.types";

export const dsoService = {
  async getMe(): Promise<DsoProfile> {
    const response = await dsoApi.getMe();
    return response.data;
  },

  async updateMe(data: UpdateDsoProfileRequest): Promise<DsoProfile> {
    const response = await dsoApi.updateMe(data);
    return response.data;
  },
};
