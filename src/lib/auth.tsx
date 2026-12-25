import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { api, USE_MOCK, type Role, type User } from "./api";
import { setAccessToken, setUnauthorizedHandler } from "./api/client";
import { demoUsers } from "./api/mock";

interface AuthState {
  user: User | null;
  ready: boolean;
  login: (email: string, password: string) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);
const DEMO_KEY = "careerbridge-demo-role";

export const portalPath: Record<Role, "/student" | "/company" | "/tpo" | "/admin"> = {
  student: "/student",
  company: "/company",
  tpo: "/tpo",
  super_admin: "/admin",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);

  // Real tokens stay in memory only (refresh is unconfirmed with the Flask contract).
  // Demo mode remembers the chosen demo role for the browser tab so reloads keep working.
  useEffect(() => {
    if (USE_MOCK) {
      const role = sessionStorage.getItem(DEMO_KEY) as Role | null;
      if (role && demoUsers[role]) setUser(demoUsers[role]);
    }
    setReady(true);
  }, []);

  const logout = useCallback(() => {
    setAccessToken(null);
    setUser(null);
    if (USE_MOCK) sessionStorage.removeItem(DEMO_KEY);
  }, []);
  useEffect(() => setUnauthorizedHandler(logout), [logout]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login(email, password);
    setAccessToken(res.access_token);
    setUser(res.user);
    if (USE_MOCK) sessionStorage.setItem(DEMO_KEY, res.user.role);
    return res.user;
  }, []);

  return <AuthContext.Provider value={{ user, ready, login, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
