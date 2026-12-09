import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/react-query";
import {
    Federation,
    CreateFederationRequest,
    UpdateFederationRequest,
    FederationsFilterParams,
    FederationsListResponse,
} from "./federation.types";
import { federationsService } from "./federations.service";

// 1. Query: List all federations
export const useFederations = (params?: FederationsFilterParams, enabled: boolean = true) => {
    return useQuery<FederationsListResponse, Error>({
        queryKey: QUERY_KEYS.FEDERATIONS.list(params as Record<string, unknown>),
        queryFn: () => federationsService.getAll(params),
        enabled,
        staleTime: 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

// 2. Query: Single federation by ID
export const useFederation = (id?: string) => {
    return useQuery<Federation, Error>({
        queryKey: QUERY_KEYS.FEDERATIONS.detail(id || ""),
        queryFn: () => federationsService.getById(id!),
        enabled: !!id,
    });
};

// 3. Mutation: Create Federation
export const useCreateFederation = () => {
    const queryClient = useQueryClient();

    return useMutation<Federation, Error, CreateFederationRequest>({
        mutationFn: (data) => federationsService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.FEDERATIONS.all });
        },
    });
};

// 4. Mutation: Update Federation
export const useUpdateFederation = () => {
    const queryClient = useQueryClient();

    return useMutation<Federation, Error, { id: string; data: UpdateFederationRequest }>({
        mutationFn: ({ id, data }) => federationsService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.FEDERATIONS.all });
            queryClient.invalidateQueries({
                queryKey: QUERY_KEYS.FEDERATIONS.detail(variables.id),
            });
        },
    });
};

// 5. Mutation: Delete Federation
export const useDeleteFederation = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, { id: string; hard?: boolean }>({
        mutationFn: ({ id, hard }) => federationsService.delete(id, hard),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.FEDERATIONS.all });
        },
    });
};
