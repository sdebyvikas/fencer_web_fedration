import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    UserItem,
    CreateUserRequest,
    UpdateUserRequest,
    UsersFilterParams,
    UsersListResponse,
} from "./users.types";

export const usersApi = {
    // 1. Get All Users (GET /users)
    getAll(params?: UsersFilterParams) {
        return apiClient.get<ApiResponse<UsersListResponse | UserItem[]>>(
            API_ENDPOINTS.USERS.LIST,
            { params }
        );
    },

    // 2. Get User By ID (GET /users/:id)
    getById(id: string) {
        return apiClient.get<ApiResponse<UserItem>>(
            API_ENDPOINTS.USERS.DETAILS(id)
        );
    },

    // 3. Create User (POST /users)
    create(data: CreateUserRequest) {
        return apiClient.post<ApiResponse<UserItem>>(
            API_ENDPOINTS.USERS.CREATE,
            data
        );
    },

    // 4. Update User (PATCH /users/:id)
    update(id: string, data: UpdateUserRequest) {
        return apiClient.patch<ApiResponse<UserItem>>(
            API_ENDPOINTS.USERS.UPDATE(id),
            data
        );
    },

    // 5. Delete User (DELETE /users/:id)
    delete(id: string) {
        return apiClient.delete<ApiResponse<null>>(
            API_ENDPOINTS.USERS.DELETE(id)
        );
    },
};
