import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useUsers } from "../context/UsersContext";

export default function UserDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { users, isFavorite, toggleFavorite } = useUsers();

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="text-5xl mb-4">🔍</div>
        <p className="text-slate-300 font-display font-semibold text-lg">User not found</p>
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 text-sm text-electric hover:underline"
        >
          ← Back to Dashboard
        </button>
      </div>
    );
  }

  const colors = [
    "from-blue-500 to-indigo-600",
    "from-violet-500 to-purple-600",
    "from-emerald-500 to-teal-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-cyan-500 to-sky-600",
  ];
  const color = colors[user.id % colors.length];
  const initials = user.name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase();
  const isFav = isFavorite(user.id);

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6 animate-fade-up">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-slate-500 hover:text-slate-200 transition-colors group"
      >
        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back
      </button>

      {/* Profile header */}
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white text-xl font-bold font-display flex-shrink-0`}>
          {initials}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-display text-xl font-bold text-slate-100">{user.name}</h1>
              <p className="text-sm text-slate-500 font-mono mt-0.5">@{user.username}</p>
            </div>
            <button
              onClick={() => toggleFavorite(user.id)}
              className={`flex items-center gap-1.5 text-xs px-3 py-2 rounded-lg border transition-all duration-200 flex-shrink-0 ${
                isFav
                  ? "bg-amber-400/15 border-amber-400/30 text-amber-400"
                  : "border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20"
              }`}
            >
              <svg className="w-3.5 h-3.5" fill={isFav ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
              </svg>
              {isFav ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>

      {/* Detail grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Contact */}
        <div className="glass-card rounded-xl p-5 space-y-4 stagger-1 animate-fade-up">
          <h2 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Contact</h2>
          <InfoRow icon="✉️" label="Email" value={user.email} mono />
          <InfoRow icon="📞" label="Phone" value={user.phone} mono />
          <InfoRow icon="🌐" label="Website" value={user.website} mono />
        </div>

        {/* Address */}
        <div className="glass-card rounded-xl p-5 space-y-4 stagger-2 animate-fade-up">
          <h2 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Address</h2>
          <InfoRow icon="🏠" label="Street" value={`${user.address.street}, ${user.address.suite}`} />
          <InfoRow icon="📍" label="City" value={user.address.city} />
          <InfoRow icon="🗺️" label="Zipcode" value={user.address.zipcode} mono />
        </div>

        {/* Company */}
        <div className="glass-card rounded-xl p-5 space-y-4 stagger-3 animate-fade-up sm:col-span-2">
          <h2 className="text-xs font-mono text-slate-500 uppercase tracking-widest">Company</h2>
          <InfoRow icon="🏢" label="Name" value={user.company.name} />
          <InfoRow icon="💬" label="Catchphrase" value={`"${user.company.catchPhrase}"`} />
          <InfoRow icon="⚙️" label="BS" value={user.company.bs} />
        </div>
      </div>

      {/* Geo coords */}
      <div className="glass-card rounded-xl p-5 stagger-4 animate-fade-up">
        <h2 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">Geolocation</h2>
        <div className="flex gap-6">
          <div>
            <p className="text-xs text-slate-600 mb-1">Latitude</p>
            <p className="font-mono text-sm text-electric">{user.address.geo.lat}</p>
          </div>
          <div>
            <p className="text-xs text-slate-600 mb-1">Longitude</p>
            <p className="font-mono text-sm text-electric">{user.address.geo.lng}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, mono }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] text-slate-600 uppercase tracking-wide font-mono">{label}</p>
        <p className={`text-sm text-slate-300 mt-0.5 truncate ${mono ? "font-mono text-xs" : ""}`}>{value}</p>
      </div>
    </div>
  );
}
