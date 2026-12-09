

// 1. User & Admin Profile Types (GET /auth/me, PATCH /users/me)
export interface UserProfile {
    _id: string;
    email: string;
    role: "ADMIN" | "FEDERATION" | "STATE" | "DSO" | "PLAYER";
    status: "PENDING" | "ACTIVE" | "SUSPENDED";
    firstName: string;
    lastName: string;
    phone?: string;
    federationId?: string;
    stateId?: string;
    lastLoginAt?: string;
    createdAt: string;
    updatedAt: string;
}

export interface UpdateUserProfilePayload {
    firstName?: string;
    lastName?: string;
    phone?: string | null;
}

export interface ChangePasswordPayload {
    currentPassword: string;
    newPassword: string;
}

// 2. Federation Organization Types (GET /federation/me, PATCH /federation/me)
export interface FederationProfile {
    _id: string;
    name: string;
    slug: string;
    code: string;
    sport: string;
    sportName: string;
    portalUrl?: string;
    logo?: string;
    description?: string;
    contactEmail?: string;
    contactPhone?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface UpdateFederationProfilePayload {
    contactEmail?: string | null;
    contactPhone?: string | null;
    portalUrl?: string | null;
    logo?: string | null;
    description?: string | null;
}
