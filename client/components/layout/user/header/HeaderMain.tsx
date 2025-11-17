"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image"; // thêm import này
import CartIcon from "./CartIcon";
import NavMenu from "./NavMenu";
import HeaderTop from "./HeaderTop";
import UserMenu from "./UserMenu";
import { useAuth } from "@/hooks/useAuth";
import logo from "@/public/Logo.png";

interface User {
  name: string;
  role?: string;
}

interface HeaderMainProps {
  cartCount?: number;
}

const HeaderMain: React.FC<HeaderMainProps> = ({ cartCount = 0 }) => {
  const { getCurrentUser } = useAuth();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const current = getCurrentUser();
    setUser(current);
  }, [getCurrentUser]);

  return (
    <header className="bg-blue-200 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Image
              src={logo}
              alt="TechStore Logo"
              width={40}
              height={40}
              className="object-contain rounded-full"
            />
            <h1 className="text-2xl font-bold text-gray-900">TechStore</h1>
          </Link>

          <div className="flex items-center space-x-8">
            <NavMenu />
            <CartIcon count={cartCount} />
          </div>

          {user ? <UserMenu /> : <HeaderTop />}
        </div>
      </div>
    </header>
  );
};

export default HeaderMain;
