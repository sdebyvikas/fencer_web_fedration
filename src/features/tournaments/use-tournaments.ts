import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    TournamentFilterParams,
    CreateTournamentPayload,
    UpdateTournamentPayload,
} from "./tournaments.types";
import { tournamentsService } from "./tournaments.service";

export const TOURNAMENT_QUERY_KEYS = {
    LIST: ["federation-tournaments"] as const,
    DETAIL: (id?: string) => ["federation-tournaments", id] as const,
};

// 1. Hook: Get Tournaments List (with enabled guard for role protection)
export const useFederationTournaments = (params?: TournamentFilterParams, enabled: boolean = true) => {
    return useQuery({
        queryKey: [...TOURNAMENT_QUERY_KEYS.LIST, params],
        queryFn: () => tournamentsService.getTournaments(params),
        enabled,
        staleTime: 60 * 1000,
    });
};

// 2. Hook: Get Single Tournament Details
export const useTournament = (id?: string) => {
    return useQuery({
        queryKey: TOURNAMENT_QUERY_KEYS.DETAIL(id),
        queryFn: () => (id ? tournamentsService.getTournamentById(id) : null),
        enabled: !!id,
    });
};

// 3. Hook: Create Tournament
export const useCreateTournament = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: CreateTournamentPayload) => tournamentsService.createTournament(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TOURNAMENT_QUERY_KEYS.LIST });
        },
    });
};

// 4. Hook: Update Tournament
export const useUpdateTournament = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateTournamentPayload }) =>
            tournamentsService.updateTournament(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: TOURNAMENT_QUERY_KEYS.LIST });
            queryClient.invalidateQueries({ queryKey: TOURNAMENT_QUERY_KEYS.DETAIL(variables.id) });
        },
    });
};

// 5. Hook: Delete Tournament
export const useDeleteTournament = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => tournamentsService.deleteTournament(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: TOURNAMENT_QUERY_KEYS.LIST });
        },
    });
};
