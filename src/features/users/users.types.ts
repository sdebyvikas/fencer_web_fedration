export type UserRole = "ADMIN" | "FEDERATION" | "STATE" | "PLAYER";
export type UserStatus = "ACTIVE" | "INACTIVE";

export interface ScopePopulated {
    _id: string;
    name: string;
    code?: string;
}

export interface UserItem {
    _id: string;
    id?: string;
    email: string;
    role: UserRole;
    status: UserStatus;
    firstName: string;
    lastName: string;
    phone?: string;
    federationId?: string | ScopePopulated;
    stateId?: string | ScopePopulated;
    lastLoginAt?: string;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateUserRequest {
    email: string;
    password: string;
    role: UserRole;
    firstName: string;
    lastName: string;
    phone?: string;
    status?: UserStatus;
    federationId?: string;
    stateId?: string;
}

export interface UpdateUserRequest {
    firstName?: string;
    lastName?: string;
    phone?: string;
    status?: UserStatus;
    role?: UserRole;
    federationId?: string;
    stateId?: string;
}

export interface UsersFilterParams {
    search?: string;
    role?: string;
    status?: string;
    federationId?: string;
    stateId?: string;
    page?: number;
    limit?: number;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}

export interface UsersListResponse {
    users: UserItem[];
    pagination?: PaginationMeta;
}
