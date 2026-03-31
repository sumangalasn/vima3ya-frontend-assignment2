
## 🗺️ Complete Flow Map
```
index.html
    ↓
main.jsx  (React mounts)
    ↓
App.jsx
    ├── AuthProvider     (loads localStorage → isLoggedIn?)
    ├── UsersProvider    (loads favorites from localStorage)
    └── BrowserRouter
            ↓
       ProtectedRoute
            ↓
    ┌───── false ─────────────────┐
    ↓                             ↓
LoginPage                      Layout
    ↓                        ┌────┴────┐
  submit                  Navbar   <Outlet>
    ↓                             ↓
AuthContext.login()      ┌────────┼────────┐
    ↓                    ↓        ↓        ↓
localStorage save   Dashboard Favorites UserDetail
    ↓                    ↓
navigate(/dashboard) useFilteredUsers
                         ↓
                     useDebounce
                         ↓
                     UserCard (memo)
                         ↓
                    click favorite → UsersContext
                         ↓
                    click card → /users/:id


# AdminOS — User Dashboard & Authentication

A production-grade React application featuring secure client-side authentication, global state management via Context API, and efficient user data handling from a public REST API.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?logo=react) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38BDF8?logo=tailwindcss) ![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript)

---

## Features

### ✅ Authentication & Security
- Dedicated login page with hardcoded credentials (`admin` / `password123`)
- Session persistence via `localStorage` — stay logged in after refresh
- Protected routes — unauthenticated users are redirected to login
- Show/hide password toggle
- Shake animation + clear error messages on invalid login attempts

### ✅ Global State Management
- `AuthContext` — tracks `isLoggedIn`, `user` profile, `login()` and `logout()` actions
- `UsersContext` — manages API data, loading/error states, and favorites
- Clean hook-based API: `useAuth()` and `useUsers()`
- No prop drilling — all state consumed directly via hooks

### ✅ Data Integration
- Fetches from `https://jsonplaceholder.typicode.com/users`
- Displays: Name, Email, Company, City
- Explicit loading skeletons and error state UI
- Favorite / unfavorite users with `localStorage` persistence

### ✅ Search, Filter & Performance
- Search by name or email (debounced — 280ms, no API re-fetches)
- Filter by City or Company via dropdown
- Toggle to show only favorited users
- `React.memo` on `UserCard` prevents unnecessary re-renders
- `useMemo` for all derived data (filtered list, city/company lists, stats)
- `useCallback` for stable event handlers

### ⭐ Bonus Challenges
- **Custom Hooks**: `useAuth()`, `useUsers()`, `useDebounce()`, `useFilteredUsers()`
- **Debouncing**: 280ms debounce on search input
- **Architecture**: Separated concerns — context, hooks, components, pages

---

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm 8+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sumangalasn/Vima3ya-frontend-assigment2/User-dashboard.git
cd adminOS-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app opens at **http://localhost:3000**

### Login Credentials
```
Username: admin
Password: password123
```

---

## Project Structure

```
src/
├── context/
│   ├── AuthContext.jsx      # Auth state: isLoggedIn, user, login(), logout()
│   └── UsersContext.jsx     # Users API data + favorites with localStorage
├── hooks/
│   ├── useDebounce.js       # Debounce hook (280ms default)
│   └── useFilteredUsers.js  # Client-side filter + debounced search
├── components/
│   ├── Navbar.jsx           # Top navigation with user info + sign out
│   ├── UserCard.jsx         # Memoized user card with favorite toggle
│   ├── SearchFilterBar.jsx  # Search input + city/company/favs filters
│   ├── Skeleton.jsx         # Shimmer loading placeholders
│   └── ProtectedRoute.jsx   # Auth guard wrapper
├── pages/
│   ├── LoginPage.jsx        # Login form with validation and animation
│   ├── DashboardPage.jsx    # Main grid view with stats
│   └── FavoritesPage.jsx    # Saved users view
├── App.jsx                  # Root with providers + page routing
├── index.js                 # React DOM entry
└── index.css                # Tailwind + custom design tokens
```

---

## Architecture Decisions

### Why two separate Contexts?
`AuthContext` and `UsersContext` are deliberately split:
- Auth state is global and needed everywhere (Navbar, ProtectedRoute)
- User data is only needed inside the authenticated shell
- `UsersProvider` wraps only the authenticated view, so unauthenticated renders never fetch data

### Preventing unnecessary re-renders
- `UserCard` is wrapped in `React.memo` — only re-renders when its `user`, `isFav`, or `onToggleFav` props change
- `onToggleFav` is stabilized with `useCallback` in parent components
- Filtered lists are computed with `useMemo` and only recompute when dependencies change
- Search is debounced so the filter memo doesn't run on every keystroke

### localStorage strategy
- Auth session: stored as JSON under `adminOS_auth`
- Favorites: stored as a JSON array under `adminOS_favorites`, rehydrated as a `Set` for O(1) lookup

### Scalability (10,000+ records)
For very large datasets, the next step would be:
1. **Virtualization** with `react-window` (already a dependency) — only render visible rows
2. **Web Worker** for filtering off the main thread
3. **Pagination or infinite scroll** to limit DOM nodes

---

## Build for Production

```bash
npm run build
```

Output goes to `/build` — ready to deploy to Vercel, Netlify, or any static host.
