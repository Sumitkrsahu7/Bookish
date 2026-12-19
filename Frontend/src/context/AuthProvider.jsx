import { useCallback, useEffect, useState } from "react";
import { AuthContext } from "./useAuth";
import api from "../lib/api";

const STORAGE_KEY = "bookish_auth";

function readStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { user: null, token: null };
    const parsed = JSON.parse(raw);
    if (parsed && parsed.user && parsed.token) {
      return { user: parsed.user, token: parsed.token };
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
  return { user: null, token: null };
}

export default function AuthProvider({ children }) {
  const initial = readStoredAuth();
  const [authUser, setAuthUser] = useState(initial.user);
  const [token, setToken] = useState(initial.token);

  const login = useCallback((user, authToken) => {
    setAuthUser(user);
    setToken(authToken);
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user, token: authToken })
    );
    localStorage.removeItem("Users");
  }, []);

  const logout = useCallback(() => {
    setAuthUser(null);
    setToken(null);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("Users");
  }, []);

  // Verify persisted session on mount if a token exists
  useEffect(() => {
    if (!token) return;
    let active = true;
    api
      .get("/user/me")
      .then((res) => {
        if (active && res.data?.user) {
          setAuthUser(res.data.user);
        }
      })
      .catch((err) => {
        if (active && err?.response?.status === 401) {
          logout();
        }
      });
    return () => {
      active = false;
    };
  }, [token, logout]);

  return (
    <AuthContext.Provider
      value={{
        authUser,
        token,
        isAuthenticated: Boolean(authUser && token),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
