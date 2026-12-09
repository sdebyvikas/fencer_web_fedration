// src/features/sports/use-sports.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/react-query";
import {
    Sport,
    CreateSportRequest,
    UpdateSportRequest,
    SportsFilterParams,
    SportsListResponse,
} from "./sports.types";
import { sportsService } from "./sports.service";

// 1. Query: List all sports
export const useSports = (params?: SportsFilterParams, enabled: boolean = true) => {
    return useQuery<SportsListResponse, Error>({
        queryKey: QUERY_KEYS.SPORTS.list(params as Record<string, unknown>),
        queryFn: () => sportsService.getAll(params),
        enabled,
        staleTime: 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

// 2. Mutation: Create Sport
export const useCreateSport = () => {
    const queryClient = useQueryClient();

    return useMutation<Sport, Error, CreateSportRequest>({
        mutationFn: (data) => sportsService.create(data),
        onSuccess: () => {
            // Auto refresh the sports table!
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
        },
    });
};

// 3. Mutation: Update Sport
export const useUpdateSport = () => {
    const queryClient = useQueryClient();

    return useMutation<Sport, Error, { id: string; data: UpdateSportRequest }>({
        mutationFn: ({ id, data }) => sportsService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
            queryClient.invalidateQueries({
                queryKey: QUERY_KEYS.SPORTS.detail(variables.id),
            });
        },
    });
};

// 4. Mutation: Delete Sport
export const useDeleteSport = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>({
        mutationFn: (id) => sportsService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
        },
    });
};
