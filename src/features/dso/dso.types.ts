// src/features/dso/dso.types.ts

export interface DsoProfile {
  _id: string;
  id?: string;
  state: string;
  sport: string;
  sportName: string;
  name: string;
  district: string;
  contactPerson: string;
  phone: string;
  registrationNumber: string;
  status: "ACTIVE" | "PENDING_VERIFICATION" | "SUSPENDED";
  email?: string;
  adminUser?: string;
  athletesCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateDsoProfileRequest {
  contactPerson?: string;
  phone?: string;
}
