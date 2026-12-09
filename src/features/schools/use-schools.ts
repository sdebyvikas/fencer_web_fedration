// src/features/schools/use-schools.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { schoolsService } from "./schools.service";
import type {
  SchoolsFilterParams,
  CreateSchoolRequest,
  UpdateSchoolRequest,
  UpdateSchoolProfileRequest,
  StudentsFilterParams,
  CreateStudentRequest,
  UpdateStudentRequest,
  SchoolsListResponse,
} from "./school.types";

export const SCHOOLS_QUERY_KEYS = {
  all: ["schools"] as const,
  lists: () => [...SCHOOLS_QUERY_KEYS.all, "list"] as const,
  list: (params?: SchoolsFilterParams) =>
    [...SCHOOLS_QUERY_KEYS.lists(), params] as const,
  fedList: (params?: SchoolsFilterParams) =>
    ["federation-schools-list", params] as const,
  details: () => [...SCHOOLS_QUERY_KEYS.all, "detail"] as const,
  detail: (id: string) => [...SCHOOLS_QUERY_KEYS.details(), id] as const,
  profile: ["school-profile"] as const,
  students: ["school-students"] as const,
  studentsList: (params?: StudentsFilterParams) =>
    [...SCHOOLS_QUERY_KEYS.students, "list", params] as const,
  studentDetail: (id: string) =>
    [...SCHOOLS_QUERY_KEYS.students, "detail", id] as const,
};

// 1. Hook: Get Schools List (switches between Federation and State portal based on isFederation)
export function useSchoolsList(
  params?: SchoolsFilterParams,
  enabled: boolean = true,
  isFederation: boolean = false
) {
  return useQuery<SchoolsListResponse, Error>({
    queryKey: isFederation
      ? SCHOOLS_QUERY_KEYS.fedList(params)
      : SCHOOLS_QUERY_KEYS.list(params),
    queryFn: () =>
      isFederation
        ? schoolsService.getFederationAll(params)
        : schoolsService.getAll(params),
    staleTime: 5 * 60 * 1000,
    enabled,
  });
}

// 2. Hook: Get Federation Schools List specifically (/federation/schools)
export function useFederationSchools(
  params?: SchoolsFilterParams,
  enabled: boolean = true
) {
  return useQuery<SchoolsListResponse, Error>({
    queryKey: SCHOOLS_QUERY_KEYS.fedList(params),
    queryFn: () => schoolsService.getFederationAll(params),
    staleTime: 5 * 60 * 1000,
    enabled,
  });
}

// 3. Hook: Get Single Federation School Detail (/federation/schools/:id)
export function useFederationSchool(id: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["federation-school-detail", id],
    queryFn: () => schoolsService.getFederationById(id),
    enabled: enabled && !!id,
  });
}

// 4. Hook: Get State School Detail (/state/schools/:id)
export function useSchool(id: string) {
  return useQuery({
    queryKey: SCHOOLS_QUERY_KEYS.detail(id),
    queryFn: () => schoolsService.getById(id),
    enabled: !!id,
  });
}

// 5. Hook: Create School (State Admin only)
export function useCreateSchool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSchoolRequest) => schoolsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCHOOLS_QUERY_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: ["federation-schools-list"] });
      queryClient.invalidateQueries({ queryKey: ["state-sub-units"] });
    },
  });
}

// 6. Hook: Update School (State Admin only)
export function useUpdateSchool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateSchoolRequest }) =>
      schoolsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: SCHOOLS_QUERY_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: ["federation-schools-list"] });
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: ["state-sub-units"] });
    },
  });
}

// 7. Hook: Delete School (State Admin only)
export function useDeleteSchool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => schoolsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCHOOLS_QUERY_KEYS.lists() });
      queryClient.invalidateQueries({ queryKey: ["federation-schools-list"] });
      queryClient.invalidateQueries({ queryKey: ["state-sub-units"] });
    },
  });
}

// --- School Profile (School Admin) ---
export function useSchoolProfile(enabled: boolean = true) {
  return useQuery({
    queryKey: SCHOOLS_QUERY_KEYS.profile,
    queryFn: () => schoolsService.getMe(),
    staleTime: 5 * 60 * 1000,
    enabled,
  });
}

export function useUpdateSchoolProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateSchoolProfileRequest) =>
      schoolsService.updateMe(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SCHOOLS_QUERY_KEYS.profile });
    },
  });
}

// --- Student Athletes (School Admin) ---
export function useStudentsList(params?: StudentsFilterParams, enabled: boolean = true) {
  return useQuery({
    queryKey: SCHOOLS_QUERY_KEYS.studentsList(params),
    queryFn: () => schoolsService.getStudents(params),
    staleTime: 5 * 60 * 1000,
    enabled,
  });
}

export function useStudent(id: string) {
  return useQuery({
    queryKey: SCHOOLS_QUERY_KEYS.studentDetail(id),
    queryFn: () => schoolsService.getStudentById(id),
    enabled: !!id,
  });
}

export function useCreateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateStudentRequest) =>
      schoolsService.createStudent(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.students,
      });
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.profile,
      });
    },
  });
}

export function useUpdateStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateStudentRequest }) =>
      schoolsService.updateStudent(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.students,
      });
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.studentDetail(variables.id),
      });
    },
  });
}

export function useDeleteStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => schoolsService.deleteStudent(id),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.students,
      });
      queryClient.invalidateQueries({
        queryKey: SCHOOLS_QUERY_KEYS.profile,
      });
    },
  });
}
