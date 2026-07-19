import { motion } from "framer-motion";
import Image from "next/image";
import { ContentItem } from "../lib/types";

interface ContentCardProps {
  item: ContentItem;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  draggable?: boolean;
  onDragStart?: (id: string) => void;
  onDrop?: (id: string) => void;
}

const sourceBadge: Record<ContentItem["source"], string> = {
  news: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  recommendation:
    "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  social: "bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-300",
};

export default function ContentCard({
  item,
  isFavorite,
  onToggleFavorite,
  draggable = false,
  onDragStart,
  onDrop,
}: ContentCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      draggable={draggable}
      onDragStart={() => onDragStart?.(item.id)}
      onDragOver={(e) => e.preventDefault()}
      onDrop={() => onDrop?.(item.id)}
      className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md dark:border-gray-800 dark:bg-gray-900 transition-shadow"
    >
      <div className="relative h-40 w-full">
        <Image
          src={item.imageUrl}
          alt={item.title}
          fill
          unoptimized
          className="object-cover"
        />
        <span
          className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-xs font-medium ${sourceBadge[item.source]}`}
        >
          {item.category}
        </span>
        <button
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          onClick={() => onToggleFavorite(item.id)}
          className="absolute right-2 top-2 rounded-full bg-white/90 p-1.5 text-lg leading-none shadow dark:bg-gray-900/90"
        >
          {isFavorite ? "★" : "☆"}
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-2 font-semibold text-gray-900 dark:text-gray-100">
          {item.title}
        </h3>
        <p className="line-clamp-3 text-sm text-gray-600 dark:text-gray-400">
          {item.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs text-gray-400">
            {item.author ?? new Date(item.publishedAt).toLocaleDateString()}
          </span>
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-700"
          >
            {item.ctaLabel}
          </a>
        </div>
      </div>
    </motion.div>
  );
}
