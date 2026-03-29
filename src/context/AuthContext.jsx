import React, { createContext, useContext, useState, useCallback, useMemo } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const CREDENTIALS = { username: "admin", password: "password123" };
const AUTH_KEY = "adminOS_auth";

// ─── Context ──────────────────────────────────────────────────────────────────
const AuthContext = createContext(null);

// ─── Helper ───────────────────────────────────────────────────────────────────
function loadPersistedAuth() {
  try {
    const stored = localStorage.getItem(AUTH_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    /* ignore */
  }
  return { isLoggedIn: false, user: null };
}

// ─── Provider ────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [authState, setAuthState] = useState(loadPersistedAuth);

  const login = useCallback((username, password) => {
    if (
      username === CREDENTIALS.username &&
      password === CREDENTIALS.password
    ) {
      const user = {
        username,
        role: "Administrator",
        avatar: username.slice(0, 2).toUpperCase(),
        loginTime: new Date().toISOString(),
      };
      const next = { isLoggedIn: true, user };
      setAuthState(next);
      localStorage.setItem(AUTH_KEY, JSON.stringify(next));
      return { success: true };
    }
    return { success: false, error: "Invalid credentials. Please try again." };
  }, []);

  const logout = useCallback(() => {
    const next = { isLoggedIn: false, user: null };
    setAuthState(next);
    localStorage.removeItem(AUTH_KEY);
  }, []);

  const value = useMemo(
    () => ({ ...authState, login, logout }),
    [authState, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ─── Hook ────────────────────────────────────────────────────────────────────
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
