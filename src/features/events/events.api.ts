// src/features/events/events.api.ts
import { apiClient, API_ENDPOINTS } from "@/lib/api";
import { ApiResponse } from "@/types/api";
import {
    EventItem,
    CreateEventRequest,
    UpdateEventRequest,
    EventsFilterParams,
    EventsListResponse,
} from "./events.types";

export const eventsApi = {
    // 1. Get All Events (GET /events)
    getAll(params?: EventsFilterParams) {
        return apiClient.get<ApiResponse<EventsListResponse | EventItem[]>>(
            API_ENDPOINTS.EVENTS.LIST(),
            { params }
        );
    },

    // 2. Get Event By ID (GET /events/:id)
    getById(id: string) {
        return apiClient.get<ApiResponse<EventItem>>(
            API_ENDPOINTS.EVENTS.UPDATE(id)
        );
    },

    // 3. Create New Event (POST /events)
    create(data: CreateEventRequest) {
        return apiClient.post<ApiResponse<EventItem>>(
            API_ENDPOINTS.EVENTS.CREATE,
            data
        );
    },

    // 4. Update Event (PATCH /events/:id)
    update(id: string, data: UpdateEventRequest) {
        return apiClient.patch<ApiResponse<EventItem>>(
            API_ENDPOINTS.EVENTS.UPDATE(id),
            data
        );
    },

    // 5. Delete Event (DELETE /events/:id)
    delete(id: string) {
        return apiClient.delete<ApiResponse<null>>(
            API_ENDPOINTS.EVENTS.DELETE(id)
        );
    },
};
