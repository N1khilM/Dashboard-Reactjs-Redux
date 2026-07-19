import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ContentItem, ContentCategory } from "../../lib/types";
import { fetchDashboardContent } from "../../lib/api";
import type { RootState } from "../store";

export interface ContentState {
  items: ContentItem[];
  favoriteIds: string[];
  searchQuery: string;
  page: number;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  hasMore: boolean;
}

const initialState: ContentState = {
  items: [],
  favoriteIds: [],
  searchQuery: "",
  page: 0,
  status: "idle",
  error: null,
  hasMore: true,
};

export const loadContent = createAsyncThunk<
  { items: ContentItem[]; page: number },
  { page?: number } | undefined,
  { state: RootState }
>("content/loadContent", async (arg, { getState }) => {
  const page = arg?.page ?? 0;

  const { categories } = getState().preferences;
  const { searchQuery } = getState().content;

  const items = await fetchDashboardContent({
    categories,
    query: searchQuery,
    page,
  });

  return { items, page };
});

const contentSlice = createSlice({
  name: "content",
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    toggleFavorite(state, action: PayloadAction<string>) {
      const id = action.payload;
      if (state.favoriteIds.includes(id)) {
        state.favoriteIds = state.favoriteIds.filter((f) => f !== id);
      } else {
        state.favoriteIds.push(id);
      }
    },
    reorderItems(
      state,
      action: PayloadAction<{ fromId: string; toId: string }>,
    ) {
      const { fromId, toId } = action.payload;
      const fromIndex = state.items.findIndex((i) => i.id === fromId);
      const toIndex = state.items.findIndex((i) => i.id === toId);
      if (fromIndex === -1 || toIndex === -1) return;
      const [moved] = state.items.splice(fromIndex, 1);
      state.items.splice(toIndex, 0, moved);
    },
    resetContent(state) {
      state.items = [];
      state.page = 0;
      state.hasMore = true;
      state.status = "idle";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadContent.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadContent.fulfilled, (state, action) => {
        state.status = "succeeded";
        const { items, page } = action.payload;
        state.items = page === 0 ? items : [...state.items, ...items];
        state.page = page;
        // Simple cap so infinite scroll in a demo doesn't run forever.
        state.hasMore = page < 4;
      })
      .addCase(loadContent.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message ?? "Failed to load content";
      });
  },
});

export const { setSearchQuery, toggleFavorite, reorderItems, resetContent } =
  contentSlice.actions;
export default contentSlice.reducer;

export const categoryOptions: ContentCategory[] = [
  "technology",
  "sports",
  "finance",
  "entertainment",
  "health",
  "movies",
  "science",
];
