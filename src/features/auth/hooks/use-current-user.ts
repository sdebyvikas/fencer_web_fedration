// src/features/auth/hooks/use-current-user.ts
import { useQuery } from "@tanstack/react-query";
import { authService } from "../services/auth.service";
import { QUERY_KEYS } from "@/lib/react-query";
import { authSession } from "@/lib/auth/auth-session";
import type { User } from "../types/user.types";
import { useAuthStore } from "../store/auth.store";

export const useCurrentUser = () => {
  const storeUser = useAuthStore((state) => state.user);
  const isAuthenticated = authSession.isAuthenticated();

  return useQuery<User, Error>({
    queryKey: QUERY_KEYS.AUTH.me(),
    queryFn: () => authService.getMe(),
    enabled: isAuthenticated,
    initialData: storeUser || undefined,
    staleTime: 5 * 60 * 1000, // 5 minutes fresh cache
    gcTime: 15 * 60 * 1000, // 15 minutes garbage collection
  });
};
