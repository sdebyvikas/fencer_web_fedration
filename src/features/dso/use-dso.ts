// src/features/dso/use-dso.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { dsoService } from "./dso.service";
import type { UpdateDsoProfileRequest } from "./dso.types";

export const DSO_PROFILE_QUERY_KEY = ["dso-profile-me"] as const;

export function useDsoProfile(enabled: boolean = true) {
  return useQuery({
    queryKey: DSO_PROFILE_QUERY_KEY,
    queryFn: () => dsoService.getMe(),
    enabled,
    staleTime: 1000 * 60 * 3,
  });
}

export function useUpdateDsoProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateDsoProfileRequest) => dsoService.updateMe(data),
    onSuccess: (updated) => {
      queryClient.setQueryData(DSO_PROFILE_QUERY_KEY, updated);
    },
  });
}
