// src/features/matches/use-matches.ts
import { useQuery } from "@tanstack/react-query";
import { federationMatchesApi } from "./matches.api";
import { Match, MatchFilterParams } from "./matches.types";

export const MATCHES_QUERY_KEYS = {
    LIST: (params?: MatchFilterParams) => ["federation-matches", params] as const,
    DETAILS: (id?: string) => ["federation-matches", id] as const,
};

export const useFederationMatches = (params?: MatchFilterParams) => {
    return useQuery<{ matches: Match[]; total: number }>({
        queryKey: MATCHES_QUERY_KEYS.LIST(params),
        queryFn: async () => {
            const response = await federationMatchesApi.getMatches(params);
            const data = response.data;
            if (Array.isArray(data)) {
                return { matches: data, total: data.length };
            }
            return {
                matches: (data as any)?.data || (data as any)?.matches || [],
                total: (data as any)?.meta?.total || (data as any)?.total || 0,
            };
        },
        staleTime: 60 * 1000,
    });
};

export const useMatchDetails = (id?: string) => {
    return useQuery({
        queryKey: MATCHES_QUERY_KEYS.DETAILS(id),
        queryFn: async () => {
            if (!id) return null;
            const response = await federationMatchesApi.getMatchById(id);
            return response.data;
        },
        enabled: !!id,
    });
};
