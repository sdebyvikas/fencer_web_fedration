// src/features/auth/hooks/use-logout.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "../services/auth.service";

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, void>({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      // Clear all TanStack query cache on logout
      queryClient.clear();
    },
  });
};
