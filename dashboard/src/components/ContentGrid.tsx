import { AnimatePresence } from "framer-motion";
import { ContentItem } from "../lib/types";
import ContentCard from "./ContentCard";

interface ContentGridProps {
  items: ContentItem[];
  favoriteIds: string[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  onToggleFavorite: (id: string) => void;
  onReorder?: (fromId: string, toId: string) => void;
  emptyLabel?: string;
  draggable?: boolean;
}

export default function ContentGrid({
  items,
  favoriteIds,
  status,
  error,
  onToggleFavorite,
  onReorder,
  emptyLabel = "Nothing here yet.",
  draggable = false,
}: ContentGridProps) {
  if (status === "failed") {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
        Something went wrong loading content{error ? `: ${error}` : "."} Try
        refreshing.
      </div>
    );
  }

  if (status === "succeeded" && items.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 p-10 text-center text-sm text-gray-500 dark:border-gray-700 dark:text-gray-400">
        {emptyLabel}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <AnimatePresence>
        {items.map((item) => (
          <ContentCard
            key={item.id}
            item={item}
            isFavorite={favoriteIds.includes(item.id)}
            onToggleFavorite={onToggleFavorite}
            draggable={draggable}
            onDragStart={(id) => ((window as any).__dragId = id)}
            onDrop={(toId) => {
              const fromId = (window as any).__dragId;
              if (fromId && fromId !== toId) onReorder?.(fromId, toId);
            }}
          />
        ))}
      </AnimatePresence>

      {status === "loading" &&
        Array.from({ length: 3 }).map((_, i) => (
          <div
            key={`skeleton-${i}`}
            className="h-72 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800"
          />
        ))}
    </div>
  );
}
