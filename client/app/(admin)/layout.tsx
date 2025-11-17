import type { Metadata } from "next";
import AdminLayout from "@/components/layout/admin/adminLayout";
import AllowRole from "@/hooks/useAllowRole";

export const metadata: Metadata = {
  title: "TechStore | Admin Control",
  description: "Bảng điều khiển quản trị TechStore",
  icons: {
    icon: "/Logo.png", // hoặc "/icons/Logo.png" nếu đặt trong thư mục con
  },
};

export default function AdminMainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AllowRole roles={["admin"]}>
      <AdminLayout>{children}</AdminLayout>
    </AllowRole>
  );
}
