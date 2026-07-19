import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { useDebouncedValue } from "../hooks/useDebouncedValue";
import { toggleDarkMode } from "../store/slices/preferencesSlice";
import {
  setSearchQuery,
  resetContent,
  loadContent,
} from "../store/slices/contentSlice";

export default function Header() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.preferences.darkMode);
  const [rawQuery, setRawQuery] = useState("");
  const debouncedQuery = useDebouncedValue(rawQuery, 350);

  useEffect(() => {
    dispatch(setSearchQuery(debouncedQuery));
    dispatch(resetContent());
    dispatch(loadContent({ page: 0 }));
  }, [debouncedQuery, dispatch]);

  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white/80 px-4 py-3 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
      <div className="relative w-full max-w-md">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>
        <input
          value={rawQuery}
          onChange={(e) => setRawQuery(e.target.value)}
          placeholder="Search news, picks, posts..."
          className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-500 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          aria-label="Toggle dark mode"
          onClick={() => dispatch(toggleDarkMode())}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-700"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
          NM
        </div>
      </div>
    </header>
  );
}
