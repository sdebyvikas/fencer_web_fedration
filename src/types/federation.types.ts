export type SportType =
  | "all"
  | "cricket"
  | "chess"
  | "badminton"
  | "football"
  | "table-tennis";

export type RoleType =
  | "SUPER_ADMIN"
  | "FEDERATION_ADMIN"
  | "STATE_ADMIN"
  | "DSO_ADMIN"
  | "CLUB_ADMIN"
  | "SCHOOL_ADMIN";

export interface Federation {
  id: string;
  name: string;
  sport: SportType;
  shortCode: string;
  description: string;
  logo: string;
  badgeEmoji: string;
  themeColor: string;
  statesCount: number;
  clubsCount: number;
  athletesCount: number;
  tournamentsCount: number;
}

export interface StateAssociation {
  id: string;
  name: string;
  state: string;
  sport: SportType;
  federationId: string;
  badgeEmoji: string;
  districtsCount: number;
  clubsCount: number;
  athletesCount: number;
  activeTournaments: number;
}
