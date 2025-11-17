"use client";

import React from "react";
import Link from "next/link";

const HeroContent: React.FC = () => {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-5xl font-bold mb-6 drop-shadow-lg">
        Chào mừng đến TechStore
      </h2>
      <p className="text-xl mb-8 max-w-2xl mx-auto text-gray-200">
        Khám phá những sản phẩm công nghệ mới nhất với giá tốt nhất. 
        Từ smartphone đến laptop, chúng tôi có tất cả!
      </p>
      <Link
        href="/shop"
        className="bg-white text-blue-700 px-8 py-3 rounded-lg font-semibold 
                  hover:bg-blue-300 hover:text-white transition-colors inline-block shadow-md"
      >
        Mua sắm ngay
      </Link>
    </div>
  );
};

export default HeroContent;
