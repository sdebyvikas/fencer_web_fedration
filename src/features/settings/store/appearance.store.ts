import { store } from "@/store";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setMode as setModeAction,
  setAccentColor as setAccentColorAction,
  resetAppearance as resetAction,
} from "@/store/slices/appearance.slice";
import type {
  AccentColor,
  ThemeMode,
} from "../types/appearance.types";

export interface AppearanceStoreReturn {
  mode: ThemeMode;
  accentColor: AccentColor;
  setMode: (mode: ThemeMode) => void;
  setAccentColor: (color: AccentColor) => void;
  reset: () => void;
}

export function useAppearanceStore(): AppearanceStoreReturn;
export function useAppearanceStore<T>(
  selector: (state: AppearanceStoreReturn) => T
): T;
export function useAppearanceStore<T>(
  selector?: (state: AppearanceStoreReturn) => T
) {
  const dispatch = useAppDispatch();
  const appearance = useAppSelector((state) => state.appearance);

  const fullState: AppearanceStoreReturn = {
    mode: appearance.mode,
    accentColor: appearance.accentColor,
    setMode: (mode: ThemeMode) => dispatch(setModeAction(mode)),
    setAccentColor: (color: AccentColor) => dispatch(setAccentColorAction(color)),
    reset: () => dispatch(resetAction()),
  };

  if (selector) {
    return selector(fullState);
  }

  return fullState;
}

useAppearanceStore.getState = (): AppearanceStoreReturn => ({
  ...store.getState().appearance,
  setMode: (mode: ThemeMode) => store.dispatch(setModeAction(mode)),
  setAccentColor: (color: AccentColor) => store.dispatch(setAccentColorAction(color)),
  reset: () => store.dispatch(resetAction()),
});