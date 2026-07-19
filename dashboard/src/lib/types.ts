export type ContentCategory =
  | "technology"
  | "sports"
  | "finance"
  | "entertainment"
  | "health"
  | "movies"
  | "science";

export type ContentSource = "news" | "recommendation" | "social";

export type ContentMode = "feed" | "trending";

export interface ContentItem {
  id: string;
  source: ContentSource;
  category: ContentCategory;
  title: string;
  description: string;
  imageUrl: string;
  url: string;
  author?: string;
  publishedAt: string;
  ctaLabel: string; // eg. "Read More" | "Play Now" | "View Post"
}

export interface FetchContentParams {
  categories: ContentCategory[];
  query?: string;
  page?: number;
  mode?: ContentMode;
}
