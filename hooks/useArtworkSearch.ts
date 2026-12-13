import { useCallback, useEffect, useRef, useState } from "react";
import { Artwork, searchArtworks } from "../api/museum";

const PAGE_SIZE = 20;
export function useArtworkSearch() {
  const [query, setQuery] = useState("cat");
  const [items, setItems] = useState<Artwork[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controller = useRef<AbortController | null>(null);
  const offset = useRef(0);

  const runSearch = useCallback(async (term: string) => {
    controller.current?.abort();
    const nextController = new AbortController();
    controller.current = nextController;
    setLoading(true); setError(null); setItems([]); offset.current = 0;
    setQuery(term);
    try {
      const result = await searchArtworks(term, 0, PAGE_SIZE, nextController.signal);
      if (!nextController.signal.aborted) {
        setItems(result.items); setTotal(result.total); offset.current = result.items.length;
      }
    } catch (e) {
      if (!nextController.signal.aborted) setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      if (!nextController.signal.aborted) setLoading(false);
    }
  }, []);

  const loadMore = useCallback(async () => {
    if (loadingMore || loading || offset.current >= total || !query.trim()) return;
    setLoadingMore(true); setError(null);
    const nextController = new AbortController();
    controller.current?.abort(); controller.current = nextController;
    try {
      const result = await searchArtworks(query, offset.current, PAGE_SIZE, nextController.signal);
      if (!nextController.signal.aborted) {
        setItems((old) => [...old, ...result.items]);
        offset.current += result.items.length;
      }
    } catch (e) {
      if (!nextController.signal.aborted) setError(e instanceof Error ? e.message : "Could not load more artworks.");
    } finally {
      if (!nextController.signal.aborted) setLoadingMore(false);
    }
  }, [loading, loadingMore, query, total]);

  useEffect(() => () => controller.current?.abort(), []);
  return { query, setQuery, items, total, loading, loadingMore, error, runSearch, loadMore };
}