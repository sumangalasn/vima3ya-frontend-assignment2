import { useMemo } from "react";
import { useDebounce } from "./useDebounce";

/**
 * Client-side filtering — never re-fetches from API.
 * Debounced search prevents work on every keystroke.
 */
export function useFilteredUsers(users, { search, city, company, onlyFavs, favorites }) {
  const debouncedSearch = useDebounce(search, 280);

  return useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();

    return users.filter((u) => {
      // Favorites filter
      if (onlyFavs && !favorites.has(u.id)) return false;

      // City filter
      if (city && u.address.city !== city) return false;

      // Company filter
      if (company && u.company.name !== company) return false;

      // Search by name or email
      if (q) {
        const name = u.name.toLowerCase();
        const email = u.email.toLowerCase();
        if (!name.includes(q) && !email.includes(q)) return false;
      }

      return true;
    });
  }, [users, debouncedSearch, city, company, onlyFavs, favorites]);
}
