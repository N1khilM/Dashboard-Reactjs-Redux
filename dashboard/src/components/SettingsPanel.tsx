import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { toggleCategory } from "../store/slices/preferencesSlice";
import { categoryOptions } from "../store/slices/contentSlice";
import { resetContent, loadContent } from "../store/slices/contentSlice";

export default function SettingsPanel() {
  const dispatch = useAppDispatch();
  const categories = useAppSelector((s) => s.preferences.categories);

  function handleToggle(category: (typeof categoryOptions)[number]) {
    dispatch(toggleCategory(category));
    dispatch(resetContent());
    dispatch(loadContent({ page: 0 }));
  }

  return (
    <div className="max-w-xl rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
      <h2 className="mb-1 text-lg font-semibold">Content Preferences</h2>
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        Pick the topics you want in your feed. Changes save automatically.
      </p>
      <div className="flex flex-wrap gap-2">
        {categoryOptions.map((category) => {
          const active = categories.includes(category);
          return (
            <button
              key={category}
              onClick={() => handleToggle(category)}
              className={`rounded-full border px-4 py-1.5 text-sm capitalize transition-colors ${
                active
                  ? "border-brand-600 bg-brand-600 text-white"
                  : "border-gray-300 text-gray-600 hover:border-brand-400 dark:border-gray-700 dark:text-gray-300"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}
