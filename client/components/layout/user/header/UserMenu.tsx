"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function UserMenu() {
  const { getCurrentUser, logout } = useAuth();
  const [user, setUser] = useState<{ name: string; role?: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const current = getCurrentUser();
    setUser(current);
  }, [getCurrentUser]);

  // tránh render khác giữa SSR và client
  if (user === null)
    return (<div className="w-[80px] h-[32px]" />);

  if (!user)
    return (
      <Link
        href="/auth"
        className="flex items-center space-x-2 hover:opacity-90 transition"
      >
        <span className="text-sm font-medium">Login</span>
        <div className="w-7 h-7 bg-blue-400/20 text-white rounded-full flex items-center justify-center">
          👤
        </div>
      </Link>
    );

  return (
    <div className="flex items-center space-x-3 bg-white/50 p-4 rounded-2xl border-2 border-blue-600">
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
