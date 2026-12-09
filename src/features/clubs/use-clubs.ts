// src/features/clubs/use-clubs.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clubsService } from "./clubs.service";
import type {
  CreateClubRequest,
  UpdateClubRequest,
  UpdateClubProfileRequest,
  ClubsFilterParams,
  ClubsListResponse,
} from "./club.types";

export const CLUBS_QUERY_KEY = ["state-clubs-list"] as const;
export const FED_CLUBS_QUERY_KEY = ["federation-clubs-list"] as const;
export const CLUB_PROFILE_QUERY_KEY = ["club-profile-me"] as const;

// 1. Hook: Get Clubs List (automatically switches between /federation/clubs and /state/clubs based on isFederation)
export function useClubsList(
  params?: ClubsFilterParams,
  enabled: boolean = true,
  isFederation: boolean = false
) {
  return useQuery<ClubsListResponse, Error>({
    queryKey: isFederation
      ? [...FED_CLUBS_QUERY_KEY, params]
      : [...CLUBS_QUERY_KEY, params],
    queryFn: () =>
      isFederation
        ? clubsService.getFederationAll(params)
        : clubsService.getAll(params),
    enabled,
    staleTime: 1000 * 60 * 2,
  });
}

// 2. Hook: Get Federation Clubs specifically (/federation/clubs)
export function useFederationClubs(
  params?: ClubsFilterParams,
  enabled: boolean = true
) {
  return useQuery<ClubsListResponse, Error>({
    queryKey: [...FED_CLUBS_QUERY_KEY, params],
    queryFn: () => clubsService.getFederationAll(params),
    enabled,
    staleTime: 1000 * 60 * 2,
  });
}

// 3. Hook: Get Single Federation Club (/federation/clubs/:id)
export function useFederationClub(id: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["federation-club-detail", id],
    queryFn: () => clubsService.getFederationById(id),
    enabled: enabled && !!id,
  });
}

// 4. Hook: Get State Club Detail (/state/clubs/:id)
export function useClub(id: string, enabled: boolean = true) {
  return useQuery({
    queryKey: ["club-detail", id],
    queryFn: () => clubsService.getById(id),
    enabled: enabled && !!id,
  });
}

// 5. Hook: Create Club (State Admin only)
export function useCreateClub() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateClubRequest) => clubsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: FED_CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["state-units"] });
    },
  });
}

// 6. Hook: Update Club (State Admin only)
export function useUpdateClub() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateClubRequest }) =>
      clubsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: FED_CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["club-detail", variables.id] });
    },
  });
}

// 7. Hook: Delete Club (State Admin only)
export function useDeleteClub() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => clubsService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: FED_CLUBS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: ["state-units"] });
    },
  });
}

// 8. Hook: Club Profile (Club Admin only)
export function useClubProfile(enabled: boolean = true) {
  return useQuery({
    queryKey: CLUB_PROFILE_QUERY_KEY,
    queryFn: () => clubsService.getMe(),
    enabled,
    staleTime: 1000 * 60 * 3,
  });
}

// 9. Hook: Update Club Profile (Club Admin only)
export function useUpdateClubProfile() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateClubProfileRequest) => clubsService.updateMe(data),
    onSuccess: (updated) => {
      queryClient.setQueryData(CLUB_PROFILE_QUERY_KEY, updated);
    },
  });
}
