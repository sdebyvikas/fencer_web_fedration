import { store } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setUser,
  login as loginAction,
  logout as logoutAction,
  switchDemoUser as switchDemoUserAction,
} from "@/store/slices/auth.slice";
import type { User } from "../types/user.types";

export interface AuthStoreReturn {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  login: (user: User) => void;
  logout: () => void;
  switchDemoUser: (userId: string) => void;
}

export function useAuthStore(): AuthStoreReturn;
export function useAuthStore<T>(
  selector: (state: AuthStoreReturn) => T
): T;
export function useAuthStore<T>(
  selector?: (state: AuthStoreReturn) => T
) {
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);

  const fullState: AuthStoreReturn = {
    user: auth.user,
    isAuthenticated: auth.isAuthenticated,
    setUser: (user: User | null) => dispatch(setUser(user)),
    login: (user: User) => dispatch(loginAction(user)),
    logout: () => dispatch(logoutAction()),
    switchDemoUser: (userId: string) => dispatch(switchDemoUserAction(userId)),
  };

  if (selector) {
    return selector(fullState);
  }

  return fullState;
}

// Support for non-hook callers (e.g. Axios interceptors, guards)
useAuthStore.getState = (): AuthStoreReturn => ({
  ...store.getState().auth,
  setUser: (user: User | null) => store.dispatch(setUser(user)),
  login: (user: User) => store.dispatch(loginAction(user)),
  logout: () => store.dispatch(logoutAction()),
  switchDemoUser: (userId: string) => store.dispatch(switchDemoUserAction(userId)),
});