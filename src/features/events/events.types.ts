export type EventFormat = "INDIVIDUAL" | "DOUBLES" | "TEAM";
export type EventResultType = "SCORE" | "TIME" | "DISTANCE";
export type EventGender = "MALE" | "FEMALE" | "MIXED" | "OPEN";

export interface SportPopulated {
    _id: string;
    name: string;
    shortName?: string;
    image?: string;
}

export interface EventItem {
    _id: string;
    id?: string;
    sport: string | SportPopulated;
    sportName?: string;
    title: string;
    format: EventFormat;
    resultType: EventResultType;
    gender: EventGender;
    unit?: string;
    description?: string;
    image?: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface CreateEventRequest {
    sportId: string;
    title: string;
    format: EventFormat;
    resultType: EventResultType;
    gender: EventGender;
    unit?: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

export interface UpdateEventRequest {
    title?: string;
    format?: EventFormat;
    resultType?: EventResultType;
    gender?: EventGender;
    unit?: string;
    description?: string;
    image?: string;
    isActive?: boolean;
}

export interface EventsFilterParams {
    sportId?: string;
    format?: string;
    resultType?: string;
    gender?: string;
    search?: string;
    isActive?: boolean | string;
    page?: number;
    limit?: number;
    sort?: string;
}

export interface PaginationMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNextPage?: boolean;
    hasPrevPage?: boolean;
}

export interface EventsListResponse {
    events: EventItem[];
    pagination?: PaginationMeta;
}
