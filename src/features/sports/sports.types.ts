// src/features/sports/sports.types.ts

export interface Sport {
    _id: string;
    id?: string;
    name: string;
    slug?: string;
    shortName: string;
    description?: string;
    image?: string;
    icon?: string;
    isActive: boolean;
    eventsCount?: number;
    federationsCount?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateSportRequest {
    name: string;
    shortName: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

export interface UpdateSportRequest {
    name?: string;
    shortName?: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

export interface SportsFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    isActive?: boolean | string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}

export interface SportsListResponse {
    sports: Sport[];
    pagination?: PaginationMeta;
}
