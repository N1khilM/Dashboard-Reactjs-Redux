import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContentCategory } from "../../lib/types";

export interface PreferencesState {
  categories: ContentCategory[];
  darkMode: boolean;
}

const initialState: PreferencesState = {
  categories: ["technology", "sports"],
  darkMode: false,
};

const preferencesSlice = createSlice({
  name: "preferences",
  initialState,
  reducers: {
    toggleCategory(state, action: PayloadAction<ContentCategory>) {
      const category = action.payload;
      if (state.categories.includes(category)) {
        state.categories = state.categories.filter((c) => c !== category);
      } else {
        state.categories.push(category);
      }
    },
    setCategories(state, action: PayloadAction<ContentCategory[]>) {
      state.categories = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
  },
});

export const { toggleCategory, setCategories, toggleDarkMode } =
  preferencesSlice.actions;
export default preferencesSlice.reducer;
