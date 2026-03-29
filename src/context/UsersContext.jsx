import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useMemo,
} from "react";

const UsersContext = createContext(null);
const FAVS_KEY = "adminOS_favorites";
const API_URL = "https://jsonplaceholder.typicode.com/users";

function loadFavs() {
  try {
    const stored = localStorage.getItem(FAVS_KEY);
    if (stored) return new Set(JSON.parse(stored));
  } catch {
    /* ignore */
  }
  return new Set();
}

export function UsersProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [favorites, setFavorites] = useState(loadFavs);
  const [hasFetched, setHasFetched] = useState(false);

  // Fetch once on mount
  useEffect(() => {
    if (hasFetched) return;
    setLoading(true);
    setHasFetched(true);

    fetch(API_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        setUsers(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [hasFetched]);

  // Persist favorites
  useEffect(() => {
    localStorage.setItem(FAVS_KEY, JSON.stringify([...favorites]));
  }, [favorites]);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (id) => favorites.has(id),
    [favorites]
  );

  const value = useMemo(
    () => ({ users, loading, error, favorites, toggleFavorite, isFavorite }),
    [users, loading, error, favorites, toggleFavorite, isFavorite]
  );

  return (
    <UsersContext.Provider value={value}>{children}</UsersContext.Provider>
  );
}

export function useUsers() {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error("useUsers must be used within UsersProvider");
  return ctx;
}
