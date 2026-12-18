import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as authService from "../services/authService";

// Only the user's id is kept in the browser, never the passcode.
// On refresh the full user is loaded again from the API.
const STORAGE_KEY = "fit99-user-id";
const AuthContext = createContext(null);

function readSavedId() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch (error) {
    return null;
  }
}

function saveId(id) {
  try {
    if (id) localStorage.setItem(STORAGE_KEY, String(id));
    else localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // Storage blocked: the session simply ends on refresh.
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(readSavedId()));
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  // Restore the session after a refresh.
  useEffect(() => {
    const savedId = readSavedId();
    if (!savedId) return undefined;

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    authService
      .getUser(savedId, { signal: controller.signal })
      .then((found) => setUser(found))
      .catch((err) => {
        if (err.name === "AbortError") return;
        if (err.status === 404) saveId(null); // account was deleted
        else setError(err); // server down: keep the id and offer Retry
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  const login = useCallback(async (phone, passcode) => {
    const found = await authService.login(phone, passcode);
    saveId(found.id);
    setError(null);
    setUser(found);
    return found;
  }, []);

  const register = useCallback((data) => authService.register(data), []);

  const logout = useCallback(() => {
    saveId(null);
    setUser(null);
  }, []);

  const updateUser = useCallback(
    async (changes) => {
      const updated = await authService.updateUser(user.id, changes);
      setUser(updated);
      return updated;
    },
    [user]
  );

  const retry = useCallback(() => setAttempt((count) => count + 1), []);

  const value = useMemo(
    () => ({ user, loading, error, login, register, logout, updateUser, retry }),
    [user, loading, error, login, register, logout, updateUser, retry]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>.");
  return context;
}
