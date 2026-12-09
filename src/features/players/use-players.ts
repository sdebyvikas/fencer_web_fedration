import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    PlayersFilterParams,
    AthletesFilterParams,
    AddAthleteRequest,
    BulkAddAthletesRequest,
    PlayerStatus,
    AthleteStatus,
} from "./players.types";
import { playersService } from "./players.service";
import { apiClient } from "@/lib/api";

export const FED_QUERY_KEYS = {
    PLAYERS: ["fed-players"] as const,
    ATHLETES: ["fed-athletes"] as const,
    STATES: ["states-list"] as const,
};

// 1. Hook: Get Players List
export const useFederationPlayers = (params?: PlayersFilterParams) => {
    return useQuery({
        queryKey: [...FED_QUERY_KEYS.PLAYERS, params],
        queryFn: () => playersService.getPlayers(params),
        staleTime: 60 * 1000,
    });
};

// 2. Hook: Get Athletes List
export const useFederationAthletes = (params?: AthletesFilterParams) => {
    return useQuery({
        queryKey: [...FED_QUERY_KEYS.ATHLETES, params],
        queryFn: () => playersService.getAthletes(params),
        staleTime: 60 * 1000,
    });
};

// 3. Hook: Set Player Status Toggle
export const useSetPlayerStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, status }: { id: string; status: PlayerStatus }) =>
            playersService.setPlayerStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.PLAYERS });
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.ATHLETES });
        },
    });
};

// 4. Hook: Add / Promote Athlete
export const useAddAthlete = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: AddAthleteRequest) => playersService.addAthlete(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.PLAYERS });
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.ATHLETES });
        },
    });
};

// 5. Hook: Bulk Upload Athletes
export const useBulkAddAthletes = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: BulkAddAthletesRequest) => playersService.bulkAddAthletes(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.PLAYERS });
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.ATHLETES });
        },
    });
};

// 6. Hook: Update Athlete (Status / Notes)
export const useUpdateAthlete = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: { status?: AthleteStatus; source?: string; notes?: string } }) =>
            playersService.updateAthlete(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FED_QUERY_KEYS.ATHLETES });
        },
    });
};

// 7. Hook: Get States List (Lookup for names & dropdowns)
export const useStatesList = () => {
    return useQuery({
        queryKey: FED_QUERY_KEYS.STATES,
        queryFn: async () => {
            const res = await apiClient.get<any>("/states?limit=100");
            const data = res.data;
            if (Array.isArray(data)) return data;
            if (data?.data && Array.isArray(data.data)) return data.data;
            if (data?.data?.states && Array.isArray(data.data.states)) return data.data.states;
            if (data?.states && Array.isArray(data.states)) return data.states;
            return [];
        },
        staleTime: 5 * 60 * 1000,
    });
};
