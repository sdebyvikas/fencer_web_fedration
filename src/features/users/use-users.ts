import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/react-query";
import {
    UserItem,
    CreateUserRequest,
    UpdateUserRequest,
    UsersFilterParams,
    UsersListResponse,
} from "./users.types";
import { usersService } from "./users.service";

// 1. Query: List users with filters
export const useUsers = (params?: UsersFilterParams, enabled: boolean = true) => {
    return useQuery<UsersListResponse, Error>({
        queryKey: QUERY_KEYS.USERS.list(params as Record<string, unknown>),
        queryFn: () => usersService.getAll(params),
        enabled,
        staleTime: 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

// 2. Query: Single User Details
export const useUserDetails = (id?: string) => {
    return useQuery<UserItem, Error>({
        queryKey: QUERY_KEYS.USERS.detail(id || ""),
        queryFn: () => usersService.getById(id!),
        enabled: !!id,
        staleTime: 60 * 1000,
    });
};

// 3. Mutation: Create User
export const useCreateUser = () => {
    const queryClient = useQueryClient();

    return useMutation<UserItem, Error, CreateUserRequest>({
        mutationFn: (data) => usersService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.all });
        },
    });
};

// 4. Mutation: Update User
export const useUpdateUser = () => {
    const queryClient = useQueryClient();

    return useMutation<UserItem, Error, { id: string; data: UpdateUserRequest }>({
        mutationFn: ({ id, data }) => usersService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.all });
            queryClient.invalidateQueries({
                queryKey: QUERY_KEYS.USERS.detail(variables.id),
            });
        },
    });
};

// 5. Mutation: Delete User
export const useDeleteUser = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>({
        mutationFn: (id) => usersService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.all });
        },
    });
};
