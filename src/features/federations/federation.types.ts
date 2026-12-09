
export interface FederationAdmin {
    firstName: string;
    lastName: string;
    email: string;
    password?: string;
}

export interface PopulatedSport {
    _id: string;
    name: string;
    shortName: string;
    image?: string;
}

export interface Federation {
    _id: string;
    id?: string;
    name: string;
    slug?: string; // 👈 Added
    code: string;
    sportId?: string;
    sport?: string | PopulatedSport;
    sportName?: string; // 👈 Added
    portalUrl?: string;
    logo?: string;
    description?: string;
    contactEmail: string;
    contactPhone: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
    admin?: FederationAdmin;
    athletesCount?: number;
    playersCount?: number;
    tournamentsCount?: number;
}

export interface CreateFederationRequest {
    name: string;
    code: string;
    sportId: string;
    portalUrl?: string;
    logo?: string;
    description: string;
    contactEmail: string;
    contactPhone: string;
    isActive?: boolean;
    admin: FederationAdmin;
}

export interface UpdateFederationRequest {
    name?: string;
    code?: string;
    portalUrl?: string;
    logo?: string;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    isActive?: boolean;
}

export interface FederationsFilterParams {
    page?: number;
    limit?: number;
    search?: string;
    sport?: string;
    isActive?: boolean | string;
    sort?: string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}

export interface FederationsListResponse {
    federations: Federation[];
    pagination?: PaginationMeta;
}
