import React, { useCallback } from "react";
import { useUsers } from "../context/UsersContext";
import UserCard from "../components/UserCard";

export default function FavoritesPage() {
  const { users, favorites, toggleFavorite, isFavorite } = useUsers();

  const favUsers = users.filter((u) => favorites.has(u.id));

  const handleToggle = useCallback(
    (id) => toggleFavorite(id),
    [toggleFavorite]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="animate-fade-up">
        <h2 className="font-display text-xl font-700 text-slate-100 tracking-tight">
          Saved Users
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          {favUsers.length === 0
            ? "No users saved yet"
            : `${favUsers.length} user${favUsers.length !== 1 ? "s" : ""} saved — persisted across sessions`}
        </p>
      </div>

      {favUsers.length === 0 ? (
        <div className="glass-card rounded-2xl p-16 text-center animate-fade-in">
          <div className="text-5xl mb-4">★</div>
          <p className="text-slate-300 font-display font-semibold">No favorites yet</p>
          <p className="text-slate-600 text-sm mt-2">
            Star users on the Dashboard to save them here
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fade-up stagger-1">
          {favUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isFav={isFavorite(user.id)}
              onToggleFav={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
