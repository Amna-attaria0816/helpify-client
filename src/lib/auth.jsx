// Holds the logged-in user. On load it asks /auth/me to confirm a stored token is still valid.
import { createContext, useContext, useEffect, useState, useCallback } from "react";
import api, { TOKEN_KEY } from "./api.js";

const Ctx = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return setReady(true);
    api
      .get("/auth/me")
      .then((r) => setUser(r.data.user))
      .catch(() => localStorage.removeItem(TOKEN_KEY))
      .finally(() => setReady(true));
  }, []);

  const finish = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
    return data.user;
  };

  const login = async (email, password) => finish((await api.post("/auth/login", { email, password })).data);
  const register = async (payload) => finish((await api.post("/auth/register", payload)).data);
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  // Re-reads the user, e.g. after an admin approves a provider (isVerified changes on the server).
  const refresh = useCallback(async () => {
    try { setUser((await api.get("/auth/me")).data.user); } catch { /* token may have expired; the next request will redirect */ }
  }, []);

  return <Ctx.Provider value={{ user, ready, login, register, logout, refresh }}>{children}</Ctx.Provider>;
}

export const useAuth = () => useContext(Ctx);

export const homeFor = (role) =>
  role === "Admin" ? "/admin" : role === "Provider" ? "/provider" : "/app";
