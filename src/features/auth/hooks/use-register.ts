// src/features/auth/hooks/use-register.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import type { RegisterRequest, RegisterResponse } from "../types/auth.types";
import { QUERY_KEYS } from "@/lib/react-query";

export const useRegister = () => {
  const queryClient = useQueryClient();

  return useMutation<RegisterResponse, Error, RegisterRequest>({
    mutationFn: (data: RegisterRequest) => authService.register(data),
    onSuccess: (data) => {
      queryClient.setQueryData(QUERY_KEYS.AUTH.me(), data.user);
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH.all });
    },
  });
};
