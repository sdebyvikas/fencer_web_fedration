import { usersApi } from "./users.api";
import {
    UserItem,
    CreateUserRequest,
    UpdateUserRequest,
    UsersFilterParams,
    UsersListResponse,
} from "./users.types";

export const usersService = {
    // 1. Get All Users with pagination normalization
    async getAll(params?: UsersFilterParams): Promise<UsersListResponse> {
        const response = await usersApi.getAll(params);
        const data = response.data;
        const meta = (response as any).meta;

        if (Array.isArray(data)) {
            return {
                users: data,
                pagination: meta || {
                    page: params?.page || 1,
                    limit: params?.limit || data.length,
                    total: data.length,
                    totalPages: 1,
                },
            };
        }

        return {
            users: (data as any)?.users || [],
            pagination: (data as any)?.pagination || meta,
        };
    },

    // 2. Get User By ID
    async getById(id: string): Promise<UserItem> {
        const response = await usersApi.getById(id);
        return response.data;
    },

    // 3. Create User
    async create(data: CreateUserRequest): Promise<UserItem> {
        const response = await usersApi.create(data);
        return response.data;
    },

    // 4. Update User
    async update(id: string, data: UpdateUserRequest): Promise<UserItem> {
        const response = await usersApi.update(id, data);
        return response.data;
    },

    // 5. Delete User
    async delete(id: string): Promise<void> {
        await usersApi.delete(id);
    },
};
