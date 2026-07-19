// import { ContentCategory, ContentItem, FetchContentParams } from "./types";

// const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
// const NEWS_API_BASE = "https://newsapi.org/v2/top-headlines";

// const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
// const OMDB_API_BASE = "https://www.omdbapi.com/";

// function mockItems(
// source: ContentItem["source"],
// category: ContentCategory,
// page: number,
// count = 6,
// ): ContentItem[] {
// const ctaBySource: Record<ContentItem["source"], string> = {
//     news: "Read More",
//     recommendation: "Play Now",
//     social: "View Post",
// };

// return Array.from({ length: count }).map((_, i) => {
//     const idx = page * count + i;
//     return {
//     id: `${source}-${category}-${idx}`,
//     source,
//     category,
//     title: `${capitalize(category)} ${sourceLabel(source)} #${idx + 1}`,
//     description:
//         source === "news"
//         ? `A quick summary of a ${category} story making headlines today. Tap through for the full report.`
//         : source === "recommendation"
//             ? `Recommended for you based on your interest in ${category}.`
//             : `Trending post tagged #${category} from the community.`,
//     imageUrl: `https://picsum.photos/seed/${source}-${category}-${idx}/400/240`,
//     url: "#",
//     author: source === "social" ? `@${category}_fan${idx}` : undefined,
//     publishedAt: new Date(Date.now() - idx * 3600_000).toISOString(),
//     ctaLabel: ctaBySource[source],
//     };
// });
// }

// function sourceLabel(source: ContentItem["source"]) {
// if (source === "news") return "Headline";
// if (source === "recommendation") return "Pick";
// return "Post";
// }

// function capitalize(s: string) {
// return s.charAt(0).toUpperCase() + s.slice(1);
// }

// async function fetchRealNews(
// categories: ContentCategory[],
// page: number,
// query = "",
// ): Promise<ContentItem[]> {
// if (!NEWS_API_KEY || categories.length === 0) {
//     return categories.flatMap((c) => mockItems("news", c, page));
// }

// try {
//     const category = categories[0];
//     const url = query.trim()
//     ? `${NEWS_API_BASE}?q=${encodeURIComponent(query)}&language=en&page=${page + 1}&apiKey=${NEWS_API_KEY}`
//     : `${NEWS_API_BASE}?category=${category}&language=en&page=${page + 1}&apiKey=${NEWS_API_KEY}`;

//     const res = await fetch(url);
//     if (!res.ok) throw new Error(`NewsAPI error ${res.status}`);

//     const data = await res.json();

//     console.log(data);

//     const articles = (data.articles ?? []) as any[];
//     if (articles.length === 0) return mockItems("news", category, page);

//     return articles.map((a, idx) => ({
//     id: `news-${category}-${page}-${idx}-${a.url ?? idx}`,
//     source: "news" as const,
//     category,
//     title: a.title ?? "Untitled",
//     description: a.description ?? "",
//     imageUrl:
//         a.urlToImage ?? `https://picsum.photos/seed/news-${idx}/400/240`,
//     url: a.url ?? "#",
//     author: a.author ?? a.source?.name,
//     publishedAt: a.publishedAt ?? new Date().toISOString(),
//     ctaLabel: "Read More",
//     }));
// } catch (err) {
//     console.warn("Falling back to mock news data:", err);
//     return categories.flatMap((c) => mockItems("news", c, page));
// }
// }

// async function fetchRecommendations(
// categories: ContentCategory[],
// page: number,
// ): Promise<ContentItem[]> {
// await simulateNetworkDelay();
// return categories
//     .filter((c) => c !== "movies")
//     .flatMap((c) => mockItems("recommendation", c, page, 4));
// }

// async function fetchSocialPosts(
// categories: ContentCategory[],
// page: number,
// ): Promise<ContentItem[]> {
// await simulateNetworkDelay();
// return categories
//     .filter((c) => c !== "movies")
//     .flatMap((c) => mockItems("social", c, page, 4));
// }

// async function fetchMovies(
// categories: ContentCategory[],
// page: number,
// query = "",
// ): Promise<ContentItem[]> {
// if (!categories.includes("movies") || !OMDB_API_KEY) {
//     return categories.includes("movies")
//     ? mockItems("recommendation", "movies", page, 4)
//     : [];
// }

// try {
//     console.log("lets try fetch movies from OMDB API");
//     const search = query.trim() || "movie";

//     const res = await fetch(
//     `${OMDB_API_BASE}?s=${encodeURIComponent(search)}&page=${page + 1}&apikey=${OMDB_API_KEY}`,
//     );
//     const data = await res.json();
//     if (data.Response === "False") console.log("Not got movies");

//     const results = (data.Search ?? []) as any[];
//     return results.map((m, idx) => ({
//     id: `movies-${page}-${idx}-${m.imdbID}`,
//     source: "recommendation" as const,
//     category: "movies" as const,
//     title: m.Title ?? "Untitled",
//     description: `${m.Year} · ${m.Type}`,
//     imageUrl:
//         m.Poster !== "N/A"
//         ? m.Poster
//         : `https://picsum.photos/seed/movies-${idx}/400/240`,
//     url: `https://www.imdb.com/title/${m.imdbID}/`,
//     publishedAt: new Date(Date.now() - idx * 3600_000).toISOString(),
//     ctaLabel: "View Details",
//     }));
// } catch (err) {
//     console.log("didnt get movies from  omdb");
//     console.warn("Falling back to mock movie data:", err);
//     return mockItems("recommendation", "movies", page, 4);
// }
// }

// function simulateNetworkDelay(ms = 300) {
// return new Promise((resolve) => setTimeout(resolve, ms));
// }

// export async function fetchDashboardContent({
// categories,
// query = "",

// page = 0,
// }: FetchContentParams): Promise<ContentItem[]> {
// const safeCategories: ContentCategory[] = categories.length
//     ? categories
//     : ["technology"];

// const [news, recs, social, movies] = await Promise.all([
//     fetchRealNews(safeCategories, page, query),
//     fetchMovies(safeCategories, page, query),
//     fetchRecommendations(safeCategories, page),
//     fetchSocialPosts(safeCategories, page),
// ]);

// console.log({
//     news,
//     recs,
//     social,
//     movies,
// });

// const merged: ContentItem[] = [];
// const max = Math.max(news.length, recs.length, social.length, movies.length);
// for (let i = 0; i < max; i++) {
//     if (news[i]) merged.push(news[i]);
//     if (recs[i]) merged.push(recs[i]);
//     if (social[i]) merged.push(social[i]);
//     if (movies[i]) merged.push(movies[i]);
// }
// return merged;
// }

// export function filterBySearch(
// items: ContentItem[],
// query: string,
// ): ContentItem[] {
// if (!query.trim()) return items;
// const q = query.toLowerCase();
// return items.filter(
//     (item) =>
//     item.title.toLowerCase().includes(q) ||
//     item.description.toLowerCase().includes(q) ||
//     item.category.toLowerCase().includes(q),
// );
// }

import { ContentCategory, ContentItem, FetchContentParams } from "./types";

const NEWS_API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;
const NEWS_API_BASE = "https://newsapi.org/v2/top-headlines";

const OMDB_API_KEY = process.env.NEXT_PUBLIC_OMDB_API_KEY;
const OMDB_API_BASE = "https://www.omdbapi.com/";

function mockItems(
  source: ContentItem["source"],
  category: ContentCategory,
  page: number,
  count = 6,
): ContentItem[] {
  const ctaBySource: Record<ContentItem["source"], string> = {
    news: "Read More",
    recommendation: "View Details",
    social: "View Post",
  };

  return Array.from({ length: count }).map((_, i) => {
    const idx = page * count + i;

    return {
      id: `mock-${source}-${category}-${idx}`,
      source,
      category,
      title: `${capitalize(category)} ${source} ${idx + 1}`,
      description:
        source === "news"
          ? `Latest ${category} updates and trending stories.`
          : `Popular ${category} content picked for you.`,
      imageUrl: `https://picsum.photos/seed/${source}-${category}-${idx}/400/240`,
      url: "#",
      author: source === "social" ? `@${category}_community` : undefined,
      publishedAt: new Date(Date.now() - idx * 3600000).toISOString(),
      ctaLabel: ctaBySource[source],
    };
  });
}

function capitalize(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

async function fetchRealNews(
  categories: ContentCategory[],
  page: number,
  query = "",
): Promise<ContentItem[]> {
  if (!NEWS_API_KEY || categories.length === 0) {
    return categories.flatMap((c) => mockItems("news", c, page));
  }

  try {
    const category = categories[0];

    const url = query.trim()
      ? `${NEWS_API_BASE}?q=${encodeURIComponent(query)}&language=en&page=${page + 1}&apiKey=${NEWS_API_KEY}`
      : `${NEWS_API_BASE}?category=${category}&language=en&page=${page + 1}&apiKey=${NEWS_API_KEY}`;

    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`NewsAPI error ${res.status}`);
    }

    const data = await res.json();

    const articles = data.articles ?? [];

    if (!articles.length) {
      return mockItems("news", category, page);
    }

    return articles.map((a: any, idx: number) => ({
      id: `news-${category}-${page}-${idx}-${a.url ?? idx}`,
      source: "news" as const,
      category,
      title: a.title ?? "Untitled",
      description: a.description ?? "",
      imageUrl: a.urlToImage ?? "",
      url: a.url ?? "",
      author: a.author ?? a.source?.name,
      publishedAt: a.publishedAt ?? new Date().toISOString(),
      ctaLabel: "Read More",
    }));
  } catch (err) {
    console.warn("News fetch failed:", err);
    return categories.flatMap((c) => mockItems("news", c, page));
  }
}

async function fetchRecommendations(
  categories: ContentCategory[],
  page: number,
): Promise<ContentItem[]> {
  // If user selected categories, don't show recommendations
  if (categories.length > 0) {
    return [];
  }

  const defaultCategories: ContentCategory[] = [
    "technology",
    "sports",
    "entertainment",
    "science",
  ];

  return defaultCategories.flatMap((c) =>
    mockItems("recommendation", c, page, 4),
  );
}

async function fetchSocialPosts(
  categories: ContentCategory[],
  page: number,
): Promise<ContentItem[]> {
  const usable: ContentCategory[] =
    categories.length > 0
      ? categories
      : ["technology", "sports", "entertainment"];

  return usable.flatMap((category) => mockItems("social", category, page, 4));
}

async function fetchMovies(
  categories: ContentCategory[],
  page: number,
  query = "",
): Promise<ContentItem[]> {
  if (!categories.includes("movies") || !OMDB_API_KEY) {
    return categories.includes("movies")
      ? mockItems("recommendation", "movies", page, 4)
      : [];
  }

  try {
    const search = query.trim() || "movie";

    const res = await fetch(
      `${OMDB_API_BASE}?s=${encodeURIComponent(search)}&page=${page + 1}&apikey=${OMDB_API_KEY}`,
    );

    const data = await res.json();

    if (data.Response === "False") {
      return [];
    }

    const results = data.Search ?? [];

    return results.map((m: any, idx: number) => ({
      id: `movies-${page}-${idx}-${m.imdbID}`,
      source: "recommendation" as const,
      category: "movies" as const,
      title: m.Title ?? "Untitled",
      description: `${m.Year} · ${m.Type}`,
      imageUrl: m.Poster !== "N/A" ? m.Poster : "",
      url: `https://www.imdb.com/title/${m.imdbID}/`,
      publishedAt: new Date(Date.now() - idx * 3600_000).toISOString(),
      ctaLabel: "View Details",
    }));
  } catch (err) {
    console.warn("Movie fetch failed:trying mock items", err);
    return mockItems("recommendation", "movies", page, 4);
  }
}

export async function fetchDashboardContent({
  categories,
  query = "",
  page = 0,
}: FetchContentParams): Promise<ContentItem[]> {
  const safeCategories: ContentCategory[] =
    categories.length > 0 ? categories : ["technology"];

  const [news, recs, social, movies] = await Promise.all([
    fetchRealNews(safeCategories, page, query),
    fetchMovies(safeCategories, page, query),
    fetchRecommendations(safeCategories, page),
    fetchSocialPosts(safeCategories, page),
  ]);

  const merged: ContentItem[] = [];

  const max = Math.max(news.length, recs.length, social.length, movies.length);

  for (let i = 0; i < max; i++) {
    if (news[i]) merged.push(news[i]);
    if (recs[i]) merged.push(recs[i]);
    if (social[i]) merged.push(social[i]);
    if (movies[i]) merged.push(movies[i]);
  }

  return merged;
}

export function filterBySearch(
  items: ContentItem[],
  query: string,
): ContentItem[] {
  if (!query.trim()) return items;

  const q = query.toLowerCase();

  return items.filter(
    (item) =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q),
  );
}
