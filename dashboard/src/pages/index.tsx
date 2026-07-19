import Head from "next/head";
import { useCallback, useEffect, useMemo, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SettingsPanel from "../components/SettingsPanel";
import ContentGrid from "../components/ContentGrid";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { useInfiniteScroll } from "../hooks/useInfiniteScroll";
import {
  loadContent,
  toggleFavorite,
  reorderItems,
} from "../store/slices/contentSlice";
import { filterBySearch } from "../lib/api";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const [activeSection, setActiveSection] = useState("feed");

  const { items, favoriteIds, searchQuery, status, error, page, hasMore } =
    useAppSelector((s) => s.content);

  useEffect(() => {
    if (items.length === 0) {
      dispatch(loadContent({ page: 0 }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadMore = useCallback(() => {
    if (status !== "loading" && hasMore) {
      dispatch(loadContent({ page: page + 1 }));
    }
  }, [dispatch, status, hasMore, page]);

  const sentinelRef = useInfiniteScroll(
    handleLoadMore,
    activeSection === "feed" && hasMore,
  );

  const filteredItems = useMemo(
    () => filterBySearch(items, searchQuery),
    [items, searchQuery],
  );

  const trendingItems = useMemo(
    () => [...filteredItems].slice(0, 6),
    [filteredItems],
  );

  const favoriteItems = useMemo(
    () => items.filter((i) => favoriteIds.includes(i.id)),
    [items, favoriteIds],
  );

  function handleReorder(fromId: string, toId: string) {
    dispatch(reorderItems({ fromId, toId }));
  }

  return (
    <>
      <Head>
        <title>Personalized Content Dashboard</title>
      </Head>
      <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
        <Sidebar activeSection={activeSection} onSelect={setActiveSection} />

        <div className="flex min-h-screen flex-1 flex-col">
          <Header />

          <main className="flex-1 space-y-6 p-4 md:p-6">
            {activeSection === "feed" && (
              <section>
                <h1 className="mb-4 text-xl font-bold">Your Feed</h1>
                <ContentGrid
                  items={filteredItems}
                  favoriteIds={favoriteIds}
                  status={status}
                  error={error}
                  onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
                  onReorder={handleReorder}
                  draggable
                  emptyLabel="No results match your search or preferences yet."
                />
                <div ref={sentinelRef} className="h-4" />
              </section>
            )}

            {activeSection === "trending" && (
              <section>
                <h1 className="mb-4 text-xl font-bold">Trending Now</h1>
                <ContentGrid
                  items={trendingItems}
                  favoriteIds={favoriteIds}
                  status={status}
                  error={error}
                  onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
                  emptyLabel="Nothing trending right now."
                />
              </section>
            )}

            {activeSection === "favorites" && (
              <section>
                <h1 className="mb-4 text-xl font-bold">Favorites</h1>
                <ContentGrid
                  items={favoriteItems}
                  favoriteIds={favoriteIds}
                  status="succeeded"
                  error={null}
                  onToggleFavorite={(id) => dispatch(toggleFavorite(id))}
                  emptyLabel="Star some cards to see them here."
                />
              </section>
            )}

            {activeSection === "settings" && (
              <section>
                <h1 className="mb-4 text-xl font-bold">Settings</h1>
                <SettingsPanel />
              </section>
            )}
          </main>
        </div>
      </div>
    </>
  );
}
