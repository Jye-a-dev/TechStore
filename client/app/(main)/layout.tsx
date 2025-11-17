import type { Metadata } from "next";
import UserLayout from "@/components/layout/user/userLayout";

export const metadata: Metadata = {
  title: "TechStore",
  description: "TechStore",
  icons: {
    icon: "/Logo.png", // favicon hiển thị trên tab
  },
};

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <UserLayout>{children}</UserLayout>;
}
