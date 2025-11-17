"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

interface AdminMenuProps {
  mobile?: boolean;
}

export default function AdminMenu({ mobile }: AdminMenuProps) {
  const { getCurrentUser, logout } = useAuth();
  const [user, setUser] = useState<{ name: string; role?: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const current = getCurrentUser();
    setUser(current);
  }, [getCurrentUser]);

  // tránh flicker SSR/CSR
  if (user === null) return <div className="w-[80px] h-[32px]" />;

  // nếu chưa đăng nhập hoặc không phải admin
  if (!user || user.role !== "admin") return null;

  return (
    <div
      className={`flex items-center space-x-3 bg-white/50 p-4 rounded-2xl border-2 border-blue-600 ${
        mobile ? "w-full justify-start" : ""
      }`}
    >
      <span className="text-sm font-medium">{user.name}</span>
      <button
        onClick={() => {
          logout();
          router.push("/auth");
        }}
        className="text-xs text-red-600 hover:underline cursor-pointer"
      >
        Logout
      </button>
    </div>
  );
}
