import { combineReducers, configureStore } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import preferencesReducer from "./slices/preferencesSlice";
import contentReducer from "./slices/contentSlice";

const preferencesPersistConfig = {
  key: "preferences",
  storage,
  whitelist: ["categories", "darkMode"],
};

// Only favoriteIds needs to survive a reload - the feed itself is
// re-fetched fresh each session.
const contentPersistConfig = {
  key: "content",
  storage,
  whitelist: ["favoriteIds"],
};

const rootReducer = combineReducers({
  preferences: persistReducer(preferencesPersistConfig, preferencesReducer),
  content: persistReducer(contentPersistConfig, contentReducer),
});

export function makeStore() {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  });
}

export const store = makeStore();
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
