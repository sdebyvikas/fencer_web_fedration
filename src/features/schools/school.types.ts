// src/features/schools/school.types.ts

export type SchoolBoard = "CBSE" | "ICSE" | "STATE_BOARD" | "IB";
export type SchoolStatus = "AFFILIATED" | "VERIFICATION_PENDING";

export interface SchoolItem {
  _id: string;
  id?: string;
  state: string;
  name: string;
  district: string;
  board: SchoolBoard;
  sportsIncharge: string;
  email: string;
  phone: string;
  sportsOffered?: string[];
  studentsCount: number;
  status: SchoolStatus;
  affiliationNo: string;
  adminUser?: string;
  createdAt: string;
  updatedAt?: string;
}

export type SchoolProfile = SchoolItem;

export interface CreateSchoolRequest {
  name: string;
  district: string;
  board: SchoolBoard;
  sportsIncharge: string;
  email: string;
  phone: string;
  sportsOffered?: string[];
  affiliationNo?: string;
  status?: SchoolStatus;
  admin?: {
    email: string;
    password: string;
  };
}

export interface UpdateSchoolRequest {
  board?: SchoolBoard;
  sportsIncharge?: string;
  email?: string;
  phone?: string;
  sportsOffered?: string[];
  status?: SchoolStatus;
}

export interface UpdateSchoolProfileRequest {
  board?: SchoolBoard;
  sportsIncharge?: string;
  email?: string;
  phone?: string;
  sportsOffered?: string[];
}

export interface SchoolsFilterParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  stateId?: string;
  district?: string;
  board?: string;
  status?: string;
}

export interface SchoolsListResponse {
  schools: SchoolItem[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}

// --- Student Athlete Types ---
export type StudentAgeGroup = "U14" | "U16" | "U19";
export type StudentGender = "MALE" | "FEMALE";
export type MedicalStatus = "CLEARED" | "PENDING_CHECK";
export type ConsentStatus = "SIGNED" | "PENDING";

export interface StudentItem {
  _id: string;
  id?: string;
  school: string;
  state: string;
  studentId: string;
  name: string;
  grade: string;
  ageGroup: StudentAgeGroup;
  sport: string;
  gender: StudentGender;
  medicalStatus: MedicalStatus;
  consentStatus: ConsentStatus;
  tournamentsCount: number;
  createdAt: string;
  updatedAt?: string;
}

export interface CreateStudentRequest {
  studentId?: string;
  name: string;
  grade: string;
  ageGroup: StudentAgeGroup;
  sport: string;
  gender: StudentGender;
  medicalStatus?: MedicalStatus;
  consentStatus?: ConsentStatus;
}

export interface UpdateStudentRequest {
  name?: string;
  grade?: string;
  ageGroup?: StudentAgeGroup;
  sport?: string;
  gender?: StudentGender;
  medicalStatus?: MedicalStatus;
  consentStatus?: ConsentStatus;
}

export interface StudentsFilterParams {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  ageGroup?: string;
  gender?: string;
  medicalStatus?: string;
  consentStatus?: string;
}

export interface StudentsListResponse {
  students: StudentItem[];
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
  };
}
