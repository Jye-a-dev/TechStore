import { useState, useEffect, useCallback } from "react";

export interface User {
  user_id: number;
  name: string;
  email: string;
  role: string;
}

export interface AuthResponse {
  message: string;
  user?: User;
  error?: string;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("user");
        if (raw) setUser(JSON.parse(raw));
      } catch {
        localStorage.removeItem("user");
        setUser(null);
      }
    }
  }, []);

  const register = async (name: string, email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "http://localhost/TechStore/server/index.php?route=users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        }
      );

      const data: AuthResponse = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      return data;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Unknown registration error";
      setError(message);
      return { error: message };
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "http://localhost/TechStore/server/index.php?route=users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "login", email, password }),
        }
      );

      const data: AuthResponse = await res.json();

      if (res.ok && data.user) {
        setUser(data.user);
        if (typeof window !== "undefined") {
          localStorage.setItem("user", JSON.stringify(data.user));
        }
      } else {
        const msg = data.error || "Login failed";
        setError(msg);
        throw new Error(msg);
      }

      return data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown login error";
      setError(message);
      return { error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = useCallback(() => {
    setUser(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem("user");
    }
  }, []);

  const getCurrentUser = useCallback((): User | null => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem("user");
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  }, []);

  return { user, loading, error, register, login, logout, getCurrentUser };
};
