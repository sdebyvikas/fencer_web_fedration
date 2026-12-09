import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { userProfileApi } from "./federation-profile.api";
import { UpdateUserProfilePayload, ChangePasswordPayload } from "./federation-profile.types";
import { useAuthStore } from "@/features/auth/store/auth.store";

export const USER_PROFILE_QUERY_KEYS = {
    MY_PROFILE: (email?: string) => ["auth-me-profile", email || "current"] as const,
};

export const useMyProfile = () => {
    const user = useAuthStore((state) => state.user);

    return useQuery({
        queryKey: USER_PROFILE_QUERY_KEYS.MY_PROFILE(user?.email),
        queryFn: async () => {
            const response = await userProfileApi.getMyProfile();
            return response.data;
        },
        staleTime: 0, // Always fetch fresh data on user switch
        refetchOnMount: "always",
    });
};

export const useUpdateMyProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data: UpdateUserProfilePayload) => userProfileApi.updateMyProfile(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["auth-me-profile"] });
        },
    });
};

export const useChangePassword = () => {
    return useMutation({
        mutationFn: (data: ChangePasswordPayload) => userProfileApi.changePassword(data),
    });
};
