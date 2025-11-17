"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinksProps {
  mobile?: boolean;
}

const AdminNavLinks = ({ mobile }: NavLinksProps) => {
  const pathname = usePathname();

  const links = [
    { href: "/admin/dashboard", label: "Dashboard" },
    { href: "/admin/products", label: "Sản phẩm" },
    { href: "/admin/orders", label: "Đơn hàng" },
    { href: "/admin/users", label: "Người dùng" },
  ];

  return (
    <nav className={mobile ? "flex flex-col space-y-4" : "hidden md:flex space-x-8"}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`text-sm font-medium transition-colors ${
            pathname === link.href
              ? "text-indigo-600"
              : "text-gray-700 hover:text-indigo-500"
          }`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
};

export default AdminNavLinks;
