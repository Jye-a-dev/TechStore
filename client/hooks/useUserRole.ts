"use client";
import { useState, useEffect, useCallback } from "react";

export type UserRole = "admin" | "customer" | "guest";

export const useUserRole = () => {
  const [role, setRole] = useState<UserRole>("guest");

  const getRole = useCallback((): UserRole => {
    if (typeof window === "undefined") return "guest";

    try {
      // đọc key 'user' từ localStorage
      const stored = localStorage.getItem("user");
      if (!stored) return "guest";

      const parsed = JSON.parse(stored);
      return parsed.role || "guest";
    } catch {
      return "guest";
    }
  }, []);

  useEffect(() => {
    const current = getRole();
    setRole(current);
  }, [getRole]);

  const isAdmin = role === "admin";
  const isUser = role === "customer";
  const isGuest = role === "guest";

  return { role, isAdmin, isUser, isGuest, refreshRole: getRole };
};
