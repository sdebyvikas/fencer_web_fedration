import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { federationProfileApi } from "./federation-profile.api";
import { UpdateFederationProfilePayload } from "./federation-profile.types";

export const FEDERATION_PROFILE_QUERY_KEYS = {
    ME: ["federation-me"] as const,
};

export const useFederationProfile = () => {
    return useQuery({
        queryKey: FEDERATION_PROFILE_QUERY_KEYS.ME,
        queryFn: async () => {
            const response = await federationProfileApi.getProfile();
            return response.data;
        },
        staleTime: 5 * 60 * 1000,
    });
};

export const useUpdateFederationProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UpdateFederationProfilePayload) => federationProfileApi.updateProfile(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: FEDERATION_PROFILE_QUERY_KEYS.ME });
        },
    });
};
