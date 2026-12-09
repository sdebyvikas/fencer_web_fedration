// src/features/state-units/state-units.types.ts
export type SubUnitRoleType = "DSO" | "CLUB" | "SCHOOL";

export interface SubUnitItem {
  id: string;
  _id?: string;
  role: SubUnitRoleType;
  name: string;
  district: string;
  state: string;
  contactPerson: string;
  email?: string;
  phone?: string;
  sportName?: string;
  status: string;
  registrationNumber?: string;
  licenseNo?: string;
  affiliationNo?: string;
  hasLogin: boolean;
  createdAt: string;
}

export interface SubUnitAdminCredentials {
  email: string;
  password: string;
}

export interface CreateDsoRequest {
  sportId: string;
  name: string;
  district: string;
  contactPerson: string;
  phone: string;
  registrationNumber?: string;
  status?: "ACTIVE" | "PENDING_VERIFICATION" | "SUSPENDED";
  admin?: SubUnitAdminCredentials;
}

export interface CreateClubRequest {
  sportId: string;
  name: string;
  district: string;
  licenseNo: string;
  athleteCount?: number;
  status?: "AFFILIATED" | "RENEWAL_PENDING" | "SUSPENDED";
  contactPerson?: string;
  admin?: SubUnitAdminCredentials;
}

export interface CreateSchoolRequest {
  name: string;
  district: string;
  board: "CBSE" | "ICSE" | "STATE_BOARD" | "IB";
  sportsIncharge: string;
  email: string;
  phone: string;
  sportsOffered?: string[];
  affiliationNo?: string;
  status?: "AFFILIATED" | "VERIFICATION_PENDING";
  admin?: SubUnitAdminCredentials;
}

export interface DsoItem {
  _id: string;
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

export interface DsoFilterParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  district?: string;
  status?: string;
}

export interface StateAssociationItem {
  _id: string;
  id?: string;
  name: string;
  code?: string;
  sportId?: string;
  sportName?: string;
  contactEmail?: string;
  contactPhone?: string;
  presidentName?: string;
  secretaryName?: string;
  registrationNumber?: string;
  address?: string;
  isActive?: boolean;
  clubsCount?: number;
  schoolsCount?: number;
  tournamentsCount?: number;
  athletesCount?: number;
  dsoCount?: number;
  createdAt?: string;
}

export interface CreateStateAssociationRequest {
  name: string;
  code: string;
  sportId?: string;
  contactEmail: string;
  contactPhone: string;
  presidentName?: string;
  secretaryName?: string;
  registrationNumber?: string;
  address?: string;
  admin?: {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
    phone?: string;
  };
}
