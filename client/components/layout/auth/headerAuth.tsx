"use client";

import Link from "next/link";
import logo from "@/public/Logo.png";
import Image from "next/image";

export default function HeaderAuth() {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center space-x-2 hover:opacity-80 transition"
        >
          <Image
            src={logo}
            alt="TechStore Logo"
            width={40}
            height={40}
            className="object-contain rounded-full"
          />
          <h1 className="text-2xl font-bold text-gray-900">TechStore</h1>
        </Link>
        <div className="w-8 h-8 bg-indigo-600 rounded-full flex items-center justify-center">
          <span className="text-white text-sm">👤</span>
        </div>
      </div>
    </header>
  );
}
