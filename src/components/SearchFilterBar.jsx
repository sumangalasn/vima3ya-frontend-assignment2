import React from "react";

export default function SearchFilterBar({
  search, setSearch,
  city, setCity,
  company, setCompany,
  onlyFavs, setOnlyFavs,
  cities, companies,
  resultCount, totalCount,
}) {
  return (
    <div className="glass-card rounded-xl p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
      {/* Search */}
      <div className="relative flex-1 w-full">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
          />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or email…"
          className="input-field w-full pl-9 pr-4 py-2.5 rounded-lg text-sm font-body"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-600 hover:text-slate-400"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {/* City filter */}
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="input-field text-xs py-2.5 px-3 rounded-lg appearance-none cursor-pointer"
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Company filter */}
        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="input-field text-xs py-2.5 px-3 rounded-lg appearance-none cursor-pointer"
        >
          <option value="">All companies</option>
          {companies.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Favs toggle */}
        <button
          onClick={() => setOnlyFavs((v) => !v)}
          className={`flex items-center gap-1.5 text-xs px-3 py-2.5 rounded-lg border transition-all duration-200 ${
            onlyFavs
              ? "bg-amber-400/15 border-amber-400/30 text-amber-400"
              : "border-white/10 text-slate-500 hover:text-slate-300 hover:border-white/20"
          }`}
        >
          <svg className="w-3.5 h-3.5" fill={onlyFavs ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
          </svg>
          Saved
        </button>
      </div>

      {/* Count badge */}
      <div className="text-xs text-slate-600 whitespace-nowrap font-mono">
        <span className="text-slate-400">{resultCount}</span>
        <span> / {totalCount}</span>
      </div>
    </div>
  );
}
