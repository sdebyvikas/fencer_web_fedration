// src/features/clubs/club.types.ts

export interface ClubItem {
  _id: string;
  id?: string;
  state: string;
  sport: string;
  sportName: string;
  name: string;
  district: string;
  licenseNo: string;
  athleteCount: number;
  status: "AFFILIATED" | "RENEWAL_PENDING" | "SUSPENDED";
  contactPerson?: string;
  email?: string;
  adminUser?: string;
  hasLogin?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export type ClubProfile = ClubItem;

export interface CreateClubRequest {
  sportId: string;
  name: string;
  district: string;
  licenseNo: string;
  athleteCount?: number;
  status?: "AFFILIATED" | "RENEWAL_PENDING" | "SUSPENDED";
  contactPerson?: string;
  admin?: {
    email: string;
    password: string;
  };
}

export interface UpdateClubRequest {
  sportId?: string;
  name?: string;
  district?: string;
  licenseNo?: string;
  athleteCount?: number;
  status?: "AFFILIATED" | "RENEWAL_PENDING" | "SUSPENDED";
  contactPerson?: string;
}

export interface UpdateClubProfileRequest {
  contactPerson?: string;
  athleteCount?: number;
}

export interface ClubsFilterParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  stateId?: string;
  sportId?: string;
  district?: string;
  status?: string;
}

export interface ClubsListResponse {
  clubs: ClubItem[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}
