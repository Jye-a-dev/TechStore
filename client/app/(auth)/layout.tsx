import type { Metadata } from "next";
import type { ReactNode } from "react";
import HeaderAuth from "@/components/layout/auth/headerAuth";
import FooterAuth from "@/components/layout/auth/footerAuth";

export const metadata: Metadata = {
  title: "TechStore | Auth",
  description: "Đăng nhập và đăng ký tại TechStore",
  icons: {
    icon: "/Logo.png", // favicon tab trình duyệt
  },
};

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen flex flex-col">
      <HeaderAuth />
      <main className="flex-grow flex items-center justify-center py-12 px-4">
        {children}
      </main>
      <FooterAuth />
    </div>
  );
}
