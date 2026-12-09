// src/features/events/use-events.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS } from "@/lib/react-query";
import {
    EventItem,
    CreateEventRequest,
    UpdateEventRequest,
    EventsFilterParams,
    EventsListResponse,
} from "./events.types";
import { eventsService } from "./events.service";

// 1. Query: List all events with filters
export const useEvents = (params?: EventsFilterParams) => {
    return useQuery<EventsListResponse, Error>({
        queryKey: QUERY_KEYS.EVENTS.list(params as Record<string, unknown>),
        queryFn: () => eventsService.getAll(params),
        staleTime: 60 * 1000,
        gcTime: 10 * 60 * 1000,
    });
};

// 2. Query: Single Event Details
export const useEventDetails = (id?: string) => {
    return useQuery<EventItem, Error>({
        queryKey: QUERY_KEYS.EVENTS.detail(id || ""),
        queryFn: () => eventsService.getById(id!),
        enabled: !!id,
        staleTime: 60 * 1000,
    });
};

// 3. Mutation: Create Event
export const useCreateEvent = () => {
    const queryClient = useQueryClient();

    return useMutation<EventItem, Error, CreateEventRequest>({
        mutationFn: (data) => eventsService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENTS.all });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
        },
    });
};

// 4. Mutation: Update Event
export const useUpdateEvent = () => {
    const queryClient = useQueryClient();

    return useMutation<EventItem, Error, { id: string; data: UpdateEventRequest }>({
        mutationFn: ({ id, data }) => eventsService.update(id, data),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENTS.all });
            queryClient.invalidateQueries({
                queryKey: QUERY_KEYS.EVENTS.detail(variables.id),
            });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
        },
    });
};

// 5. Mutation: Delete Event
export const useDeleteEvent = () => {
    const queryClient = useQueryClient();

    return useMutation<void, Error, string>({
        mutationFn: (id) => eventsService.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.EVENTS.all });
            queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SPORTS.all });
        },
    });
};
