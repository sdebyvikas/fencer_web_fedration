// src/features/auth/hooks/use-login.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import type { LoginRequest, LoginResponse } from "../types/auth.types";
import { QUERY_KEYS } from "@/lib/react-query";

export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: (data: LoginRequest) => authService.login(data),
    onSuccess: (data) => {
      // Prime the 'me' query cache with logged in user data
      queryClient.setQueryData(QUERY_KEYS.AUTH.me(), data.user);
      // Invalidate any dependent queries
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH.all });
    },
  });
};