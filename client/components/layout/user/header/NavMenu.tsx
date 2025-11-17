"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  href: string;
  label: string;
}

const NavMenu: React.FC = () => {
  const pathname = usePathname();

  const links: NavItem[] = [
    { href: "/", label: "Trang chủ" },
    { href: "/shop", label: "Cửa hàng" },
    { href: "/aboutus", label: "Giới thiệu" },
    { href: "/contact", label: "Liên hệ" },
  ];

  return (
    <nav className="hidden md:flex space-x-8">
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

export default NavMenu;
