import React, { useState, useMemo, useCallback } from "react";
import { useUsers } from "../context/UsersContext";
import { useFilteredUsers } from "../hooks/useFilteredUsers";
import UserCard from "../components/UserCard";
import SearchFilterBar from "../components/SearchFilterBar";
import { SkeletonGrid } from "../components/Skeleton";

export default function DashboardPage({ onlyFavs = false }) {
  const { users, loading, error, favorites, toggleFavorite, isFavorite } = useUsers();
  const [search, setSearch] = useState("");
  const [city, setCity] = useState("");
  const [company, setCompany] = useState("");
  const [favsOnly, setFavsOnly] = useState(onlyFavs);

  // Derive unique city/company lists once
  const cities = useMemo(
    () => [...new Set(users.map((u) => u.address.city))].sort(),
    [users]
  );
  const companies = useMemo(
    () => [...new Set(users.map((u) => u.company.name))].sort(),
    [users]
  );

  const filtered = useFilteredUsers(users, {
    search,
    city,
    company,
    onlyFavs: favsOnly,
    favorites,
  });

  // Stable callback — won't cause UserCard re-renders
  const handleToggle = useCallback(
    (id) => toggleFavorite(id),
    [toggleFavorite]
  );

  // Stats
  const stats = useMemo(() => ({
    total: users.length,
    favCount: favorites.size,
    cityCount: cities.length,
    coCount: companies.length,
  }), [users, favorites, cities, companies]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Stats bar */}
      {!loading && !error && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 animate-fade-up">
          {[
            { label: "Total Users", value: stats.total, icon: "👥" },
            { label: "Saved", value: stats.favCount, icon: "★" },
            { label: "Cities", value: stats.cityCount, icon: "📍" },
            { label: "Companies", value: stats.coCount, icon: "🏢" },
          ].map(({ label, value, icon }, i) => (
            <div
              key={label}
              className={`glass-card rounded-xl px-4 py-3 flex items-center gap-3 stagger-${i + 1} animate-fade-up`}
            >
              <span className="text-xl">{icon}</span>
              <div>
                <p className="text-lg font-bold font-display text-slate-100">{value}</p>
                <p className="text-[11px] text-slate-500">{label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search & Filters */}
      {!loading && !error && (
        <div className="animate-fade-up stagger-2">
          <SearchFilterBar
            search={search} setSearch={setSearch}
            city={city} setCity={setCity}
            company={company} setCompany={setCompany}
            onlyFavs={favsOnly} setOnlyFavs={setFavsOnly}
            cities={cities}
            companies={companies}
            resultCount={filtered.length}
            totalCount={users.length}
          />
        </div>
      )}

      {/* Loading */}
      {loading && <SkeletonGrid count={6} />}

      {/* Error */}
      {error && (
        <div className="glass-card rounded-2xl p-12 text-center animate-fade-in">
          <div className="text-4xl mb-3">⚠️</div>
          <p className="text-slate-300 font-display font-semibold">Failed to load users</p>
          <p className="text-slate-600 text-sm mt-1 font-mono">{error}</p>
        </div>
      )}

      {/* Grid */}
      {!loading && !error && (
        <>
          {filtered.length === 0 ? (
            <div className="glass-card rounded-2xl p-16 text-center animate-fade-in">
              <div className="text-4xl mb-4">🔍</div>
              <p className="text-slate-300 font-display font-semibold">No users found</p>
              <p className="text-slate-600 text-sm mt-1">
                Try adjusting your search or filters
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((user) => (
                <UserCard
                  key={user.id}
                  user={user}
                  isFav={isFavorite(user.id)}
                  onToggleFav={handleToggle}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
