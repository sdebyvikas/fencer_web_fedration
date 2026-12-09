// src/features/state-units/use-state-units.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { stateUnitsService } from "./state-units.service";
import type {
  CreateDsoRequest,
  CreateClubRequest,
  CreateSchoolRequest,
  DsoFilterParams,
} from "./state-units.types";

export const STATE_UNITS_QUERY_KEY = ["state-units"] as const;
export const DSO_LIST_QUERY_KEY = ["state-dso-list"] as const;

export function useSubUnits(enabled: boolean = true) {
  return useQuery({
    queryKey: STATE_UNITS_QUERY_KEY,
    queryFn: () => stateUnitsService.getSubUnits(),
    enabled,
    staleTime: 1000 * 60 * 3, // 3 minutes
  });
}

export function useDeleteSubUnit() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ role, id }: { role: string; id: string }) =>
      stateUnitsService.deleteSubUnit(role, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STATE_UNITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: DSO_LIST_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["state-clubs-list"] });
      queryClient.invalidateQueries({ queryKey: ["state-schools-list"] });
    },
  });
}

export function useCreateDso() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateDsoRequest) => stateUnitsService.createDso(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STATE_UNITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: DSO_LIST_QUERY_KEY });
    },
  });
}

export function useCreateClub() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateClubRequest) => stateUnitsService.createClub(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STATE_UNITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["state-clubs-list"] });
    },
  });
}

export function useCreateSchool() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateSchoolRequest) => stateUnitsService.createSchool(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: STATE_UNITS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["state-schools-list"] });
    },
  });
}

export function useDsoList(params?: DsoFilterParams, enabled: boolean = true) {
  return useQuery({
    queryKey: [...DSO_LIST_QUERY_KEY, params],
    queryFn: () => stateUnitsService.getDsoList(params),
    enabled,
  });
}

export function useCreateStateAssociation() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => stateUnitsService.createStateAssociation(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["states"] });
      queryClient.invalidateQueries({ queryKey: STATE_UNITS_QUERY_KEY });
    },
  });
}

export function useStateDetails(stateId?: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["state-details", stateId],
    queryFn: () => (stateId ? stateUnitsService.getStateDetails(stateId) : null),
    enabled: Boolean(stateId) && enabled,
    staleTime: 1000 * 60 * 3,
  });
}
