"use client";

import React from "react";
import Link from "next/link";

const HeaderTop: React.FC = () => {
  return (
    <div className="bg-white/50 text-black rounded-2xl border-2 border-blue-700  transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center h-10">
        <Link
          href="/auth"
          className="flex items-center space-x-2 hover:opacity-90 transition"
        >
          <span className="text-sm font-medium">Login</span>
          <div className="w-7 h-7 bg-blue-400/20 text-white rounded-full flex items-center justify-center">
            👤
          </div>
        </Link>
      </div>
    </div>
  );
};

export default HeaderTop; 
