import { eventsApi } from "./events.api";
import {
    EventItem,
    CreateEventRequest,
    UpdateEventRequest,
    EventsFilterParams,
    EventsListResponse,
} from "./events.types";

export const eventsService = {
    // 1. Get All Events with normalization
    async getAll(params?: EventsFilterParams): Promise<EventsListResponse> {
        const response = await eventsApi.getAll(params);
        const data = response.data;
        const meta = (response as any).meta;

        if (Array.isArray(data)) {
            return {
                events: data,
                pagination: meta || {
                    page: params?.page || 1,
                    limit: params?.limit || data.length,
                    total: data.length,
                    totalPages: 1,
                },
            };
        }

        return {
            events: (data as any)?.events || [],
            pagination: (data as any)?.pagination || meta,
        };
    },

    // 2. Get Single Event By ID
    async getById(id: string): Promise<EventItem> {
        const response = await eventsApi.getById(id);
        return response.data;
    },

    // 3. Create Event
    async create(data: CreateEventRequest): Promise<EventItem> {
        const response = await eventsApi.create(data);
        return response.data;
    },

    // 4. Update Event
    async update(id: string, data: UpdateEventRequest): Promise<EventItem> {
        const response = await eventsApi.update(id, data);
        return response.data;
    },

    // 5. Delete Event
    async delete(id: string): Promise<void> {
        await eventsApi.delete(id);
    },
};
