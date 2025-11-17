"use client";

import React from "react";
import Link from "next/link";

interface CartIconProps {
  count?: number;
}

const CartIcon: React.FC<CartIconProps> = ({ count = 0 }) => {
  return (
    <div className="relative">
      <Link
        href="/cart"
        aria-label="Cart"
        className="flex items-center relative"
      >
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
            {count > 99 ? "99+" : count}
          </span>
        )}
        <span role="img" aria-hidden="true" className="text-2xl">
          🛒
        </span>
      </Link>
    </div>
  );
};

export default CartIcon;
