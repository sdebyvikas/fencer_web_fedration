// src/features/auth/types/user.types.ts
import type { RoleType, SportType } from "@/types/federation.types";

export type BackendRole =
  | "ADMIN"
  | "SUPER_ADMIN"
  | "FEDERATION"
  | "FEDERATION_ADMIN"
  | "STATE"
  | "STATE_ADMIN"
  | "DSO"
  | "DSO_ADMIN"
  | "CLUB"
  | "CLUB_ADMIN"
  | "SCHOOL"
  | "SCHOOL_ADMIN"
  | "PLAYER";

export type UserRole = RoleType | BackendRole;

export interface RawApiUser {
  _id?: string;
  id?: string;
  email: string;
  role: BackendRole | RoleType;
  status?: string;
  firstName?: string;
  lastName?: string;
  name?: string;
  phone?: string;
  sportId?: string;
  sport?: SportType;
  sportName?: string;
  federationId?: string;
  federationName?: string;
  stateId?: string;
  stateAssociationId?: string;
  stateAssociationName?: string;
  state?: string;
  dsoId?: string;
  clubId?: string;
  schoolId?: string;
  district?: string;
  registrationNumber?: string;
  licenseNo?: string;
  affiliationNo?: string;
  badgeEmoji?: string;
  avatar?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  firstName?: string;
  lastName?: string;
  email: string;
  role: RoleType;
  status?: string;
  phone?: string;
  sport?: SportType;
  sportId?: string;
  sportName?: string;
  federationId?: string;
  federationName?: string;
  stateId?: string;
  stateAssociationId?: string;
  stateAssociationName?: string;
  state?: string;
  dsoId?: string;
  clubId?: string;
  schoolId?: string;
  district?: string;
  registrationNumber?: string;
  licenseNo?: string;
  affiliationNo?: string;
  badgeEmoji?: string;
  avatar?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

/**
 * Normalizes backend user data to frontend User model
 */
export function normalizeUser(raw: RawApiUser): User {
  const id = raw._id || raw.id || "";
  const firstName = raw.firstName || "";
  const lastName = raw.lastName || "";
  const computedName =
    raw.name || [firstName, lastName].filter(Boolean).join(" ") || raw.email;

  // Map Backend roles to frontend RoleType
  let role: RoleType = "SUPER_ADMIN";
  if (raw.role === "FEDERATION" || raw.role === "FEDERATION_ADMIN") {
    role = "FEDERATION_ADMIN";
  } else if (raw.role === "STATE" || raw.role === "STATE_ADMIN") {
    role = "STATE_ADMIN";
  } else if (raw.role === "DSO" || raw.role === "DSO_ADMIN") {
    role = "DSO_ADMIN";
  } else if (raw.role === "CLUB" || raw.role === "CLUB_ADMIN") {
    role = "CLUB_ADMIN";
  } else if (raw.role === "SCHOOL" || raw.role === "SCHOOL_ADMIN") {
    role = "SCHOOL_ADMIN";
  } else if (raw.role === "ADMIN" || raw.role === "SUPER_ADMIN") {
    role = "SUPER_ADMIN";
  }

  const defaultBadgeEmoji =
    raw.badgeEmoji ||
    (role === "SUPER_ADMIN"
      ? "👑"
      : role === "FEDERATION_ADMIN"
        ? "🏆"
        : role === "STATE_ADMIN"
          ? "🏛️"
          : role === "DSO_ADMIN"
            ? "🏛️"
            : role === "CLUB_ADMIN"
              ? "🏸"
              : "🏫");

  return {
    id,
    _id: id,
    name: computedName,
    firstName: raw.firstName,
    lastName: raw.lastName,
    email: raw.email,
    role,
    status: raw.status || (raw.isActive ? "ACTIVE" : "INACTIVE"),
    phone: raw.phone,
    sport: raw.sport,
    sportId: raw.sportId,
    sportName: raw.sportName,
    federationId: raw.federationId,
    federationName: raw.federationName,
    stateId: raw.stateId || raw.stateAssociationId,
    stateAssociationId: raw.stateAssociationId || raw.stateId,
    stateAssociationName: raw.stateAssociationName,
    state: raw.state,
    dsoId: raw.dsoId,
    clubId: raw.clubId,
    schoolId: raw.schoolId,
    district: raw.district,
    registrationNumber: raw.registrationNumber,
    licenseNo: raw.licenseNo,
    affiliationNo: raw.affiliationNo,
    badgeEmoji: defaultBadgeEmoji,
    avatar: raw.avatar,
    isActive: raw.isActive ?? raw.status === "ACTIVE",
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
    lastLoginAt: raw.lastLoginAt,
  };
}