export type CampStatus = "DRAFT" | "UPCOMING" | "ONGOING" | "COMPLETED" | "CANCELLED";

export type CampCategory =
  | "SELECTION_CAMP"
  | "HIGH_PERFORMANCE_TRAINING"
  | "FITNESS_ASSESSMENT"
  | "SKILL_DEVELOPMENT"
  | "PRE_NATIONAL_CAMP";

export type EvaluationVerdict = "SELECTED" | "STANDBY" | "REJECTED" | "PENDING";

export interface Coach {
  id: string;
  name: string;
  email: string;
  phone: string;
  sport: string;
  specialization: string; // e.g., "Head Coach", "Fitness & Conditioning", "Technical Evaluator", "Field Specialist"
  experienceYears: number;
  certifications?: string[];
  avatar?: string;
  status: "ACTIVE" | "INACTIVE";
  assignedCampsCount?: number;
  stateId?: string;
  stateName?: string;
  createdAt: string;
}

export interface CampCoachAssignment {
  coachId: string;
  coachName: string;
  coachSpecialization?: string;
  assignedRole: string; // e.g. "Lead Evaluator", "Fitness Trainer"
  playerIds: string[]; // List of player IDs assigned to this coach
}

export interface PlayerEvaluation {
  playerId: string;
  playerName: string;
  playerClub?: string;
  playerAge?: number;
  playerGender?: string;
  coachId: string;
  coachName: string;
  fitnessScore?: number; // 0 - 100
  skillScore?: number; // 0 - 10
  attendancePercentage?: number; // 0 - 100
  verdict: EvaluationVerdict;
  remarks?: string;
  updatedAt?: string;
}

export interface CampEvent {
  id: string;
  name: string;
  sport: string;
  category: CampCategory;
  venue: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  status: CampStatus;
  description: string;
  maxCapacity?: number;
  totalAthletes: number;
  coachesCount: number;
  playerIds: string[];
  coachAssignments: CampCoachAssignment[];
  evaluations: PlayerEvaluation[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateCampPayload {
  name: string;
  sport: string;
  category: CampCategory;
  venue: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  description: string;
  maxCapacity?: number;
  playerIds: string[];
  coachAssignments: {
    coachId: string;
    assignedRole: string;
    playerIds: string[];
  }[];
}

export interface CampFilterParams {
  search?: string;
  status?: CampStatus | "ALL";
  category?: CampCategory | "ALL";
  sport?: string;
}
