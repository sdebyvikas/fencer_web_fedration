// src/features/state-units/state-sub-users.store.ts
import type { RoleType, SportType } from "@/types/federation.types";
import type { User } from "@/features/auth/types/user.types";

export type SubUserRole = "DSO_ADMIN" | "CLUB_ADMIN" | "SCHOOL_ADMIN";

export interface SubUserUnit {
  id: string;
  name: string;
  role: SubUserRole;
  district: string;
  state: string;
  contactPerson: string;
  email: string;
  password: string;
  phone: string;
  sport: SportType;
  status: "ACTIVE" | "PENDING_VERIFICATION" | "SUSPENDED";
  createdAt: string;
  athletesCount: number;
  badgeEmoji: string;
  registrationNumber?: string;
}

const STORAGE_KEY = "axeplay_state_sub_users";

export const INITIAL_SUB_USERS: SubUserUnit[] = [
  {
    id: "sub-dso-mysuru",
    name: "Mysuru District Sports Authority (DSO)",
    role: "DSO_ADMIN",
    district: "Mysuru",
    state: "Karnataka",
    contactPerson: "Ramesh Kumar (District Sports Officer)",
    email: "dso.mysuru@axeplay.sports",
    password: "password123",
    phone: "+91 98450 12345",
    sport: "badminton",
    status: "ACTIVE",
    createdAt: "2024-03-01",
    athletesCount: 1450,
    badgeEmoji: "🏸",
    registrationNumber: "DSO-KA-MYS-001",
  },
  {
    id: "sub-club-bengaluru",
    name: "Bengaluru Smashers Elite Academy",
    role: "CLUB_ADMIN",
    district: "Bengaluru Urban",
    state: "Karnataka",
    contactPerson: "David Coach (Head Coach)",
    email: "club.bengaluru@axeplay.sports",
    password: "password123",
    phone: "+91 98450 98765",
    sport: "badminton",
    status: "ACTIVE",
    createdAt: "2024-03-10",
    athletesCount: 120,
    badgeEmoji: "🏸",
    registrationNumber: "CLUB-KA-BLR-042",
  },
  {
    id: "sub-school-greenwood",
    name: "Greenwood High International School",
    role: "SCHOOL_ADMIN",
    district: "Bengaluru Urban",
    state: "Karnataka",
    contactPerson: "Sunita Rao (Sports Director)",
    email: "school.greenwood@axeplay.sports",
    password: "password123",
    phone: "+91 98450 54321",
    sport: "badminton",
    status: "ACTIVE",
    createdAt: "2024-03-15",
    athletesCount: 85,
    badgeEmoji: "🏫",
    registrationNumber: "SCH-KA-BLR-109",
  },
  {
    id: "sub-dso-belagavi",
    name: "Belagavi District Sports Office",
    role: "DSO_ADMIN",
    district: "Belagavi",
    state: "Karnataka",
    contactPerson: "Anil Patil (DSO Incharge)",
    email: "dso.belagavi@axeplay.sports",
    password: "password123",
    phone: "+91 98450 24680",
    sport: "badminton",
    status: "ACTIVE",
    createdAt: "2024-04-01",
    athletesCount: 820,
    badgeEmoji: "🏸",
    registrationNumber: "DSO-KA-BEL-002",
  },
];

export const getStoredSubUsers = (): SubUserUnit[] => {
  if (typeof window === "undefined") return INITIAL_SUB_USERS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SUB_USERS));
      return INITIAL_SUB_USERS;
    }
    return JSON.parse(raw);
  } catch {
    return INITIAL_SUB_USERS;
  }
};

export const saveSubUsers = (users: SubUserUnit[]) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
};

export const createSubUser = (data: Omit<SubUserUnit, "id" | "createdAt" | "status" | "athletesCount" | "badgeEmoji">): SubUserUnit => {
  const current = getStoredSubUsers();
  const badgeEmoji = data.role === "DSO_ADMIN" ? "🏛️" : data.role === "CLUB_ADMIN" ? "🏸" : "🏫";
  const newSubUser: SubUserUnit = {
    ...data,
    id: `sub-${data.role.toLowerCase()}-${Date.now()}`,
    createdAt: new Date().toISOString().split("T")[0],
    status: "ACTIVE",
    athletesCount: 0,
    badgeEmoji,
  };
  const updated = [newSubUser, ...current];
  saveSubUsers(updated);
  return newSubUser;
};

export const deleteSubUser = (id: string): SubUserUnit[] => {
  const current = getStoredSubUsers();
  const updated = current.filter((u) => u.id !== id);
  saveSubUsers(updated);
  return updated;
};

export const findSubUserByCredentials = (email: string, password: string): User | null => {
  const users = getStoredSubUsers();
  const match = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!match) return null;

  return {
    id: match.id,
    name: match.name,
    firstName: match.contactPerson.split(" ")[0],
    lastName: match.contactPerson.split(" ").slice(1).join(" "),
    email: match.email,
    role: match.role,
    status: match.status,
    phone: match.phone,
    sport: match.sport,
    state: match.state,
    stateAssociationName: `${match.state} Sports Association`,
    badgeEmoji: match.badgeEmoji,
    isActive: match.status === "ACTIVE",
    createdAt: match.createdAt,
  };
};

export const findSubUserByEmail = (email: string): User | null => {
  const users = getStoredSubUsers();
  const match = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );
  if (!match) return null;

  return {
    id: match.id,
    name: match.name,
    firstName: match.contactPerson.split(" ")[0],
    lastName: match.contactPerson.split(" ").slice(1).join(" "),
    email: match.email,
    role: match.role,
    status: match.status,
    phone: match.phone,
    sport: match.sport,
    state: match.state,
    stateAssociationName: `${match.state} Sports Association`,
    badgeEmoji: match.badgeEmoji,
    isActive: match.status === "ACTIVE",
    createdAt: match.createdAt,
  };
};

