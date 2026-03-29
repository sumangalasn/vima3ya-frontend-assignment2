import React, { memo } from "react";
import { useNavigate } from "react-router-dom";

const UserCard = memo(function UserCard({ user, isFav, onToggleFav }) {
  const navigate = useNavigate();

  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  const colors = [
    "from-blue-500 to-indigo-600",
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-cyan-500 to-sky-600",
  ];
  const color = colors[user.id % colors.length];

  return (
    <div
      onClick={() => navigate(`/users/${user.id}`)}
      className="glass-card glass-card-hover rounded-xl p-5 flex flex-col gap-4 group animate-fade-up cursor-pointer"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white text-xs font-bold font-display tracking-wider flex-shrink-0`}>
            {initials}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-100 font-display leading-tight">{user.name}</p>
            <p className="text-xs text-slate-500 mt-0.5 font-mono truncate max-w-[160px]">{user.email}</p>
          </div>
        </div>

        {/* Favorite button — stop propagation so click doesn't open detail */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFav(user.id); }}
          aria-label={isFav ? "Remove from favorites" : "Add to favorites"}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
            isFav
              ? "bg-amber-400/15 text-amber-400 hover:bg-amber-400/25"
              : "bg-white/5 text-slate-600 hover:bg-white/10 hover:text-slate-400 opacity-0 group-hover:opacity-100"
          }`}
        >
          <svg className="w-4 h-4" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
        </button>
      </div>

      <div className="border-t border-white/5" />

      {/* Details */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <svg className="w-3.5 h-3.5 text-electric flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          <span className="truncate">{user.address.city}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <svg className="w-3.5 h-3.5 text-electric flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
          </svg>
          <span className="truncate">{user.company.name}</span>
        </div>
      </div>

      {/* Tags + View hint */}
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          <span className="tag-pill text-[10px] px-2 py-0.5 rounded-full">#{user.username}</span>
          {isFav && (
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 font-mono">★ saved</span>
          )}
        </div>
        <span className="text-[10px] text-slate-700 group-hover:text-electric transition-colors font-mono">
          view →
        </span>
      </div>
    </div>
  );
});

export default UserCard;
