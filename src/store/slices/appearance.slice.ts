import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  AccentColor,
  ThemeMode,
} from "@/features/settings/types/appearance.types";

export interface AppearanceState {
  mode: ThemeMode;
  accentColor: AccentColor;
}

const initialState: AppearanceState = {
  mode: "dark",
  accentColor: "blue",
};

export const appearanceSlice = createSlice({
  name: "appearance",
  initialState,
  reducers: {
    setMode: (state, action: PayloadAction<ThemeMode>) => {
      state.mode = action.payload;
    },
    setAccentColor: (state, action: PayloadAction<AccentColor>) => {
      state.accentColor = action.payload;
    },
    resetAppearance: (state) => {
      state.mode = "dark";
      state.accentColor = "blue";
    },
  },
});

export const { setMode, setAccentColor, resetAppearance } =
  appearanceSlice.actions;
export default appearanceSlice.reducer;
