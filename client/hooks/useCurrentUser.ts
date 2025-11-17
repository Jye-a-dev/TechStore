"use client";
import { useEffect, useState } from "react";

interface User {
  user_id: number;
  name: string;
  email: string;
  role: string;
}

export function useCurrentUser() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("user"); // sửa key tại đây
      if (stored) {
        const parsed = JSON.parse(stored);
        setUser(parsed);
      }
    } catch {
      setUser(null);
    }
  }, []);

  const saveUser = (data: User) => {
    localStorage.setItem("user", JSON.stringify(data)); // đồng bộ key
    setUser(data);
  };

  const clearUser = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return { user, setUser: saveUser, clearUser };
}
