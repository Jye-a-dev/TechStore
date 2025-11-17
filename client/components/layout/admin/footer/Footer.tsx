"use client";

import Link from "next/link";

export default function AdminFooter() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-800 text-gray-300 mt-auto">
       <div className="h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 animate-pulse"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
        <div className="text-sm text-gray-400 hover:text-gray-200 transition">
          &copy; {new Date().getFullYear()} TechStore Admin Dashboard
        </div>

        <div className="flex space-x-4 text-sm">
          <Link
            href="/admin/policy"
            className="hover:text-blue-400 transition duration-300"
          >
            Chính sách
          </Link>
          <Link
            href="/admin/privacy"
            className="hover:text-blue-400 transition duration-300"
          >
            Bảo mật
          </Link>
          <Link
            href="/admin/terms"
            className="hover:text-blue-400 transition duration-300"
          >
            Điều khoản
          </Link>
        </div>
      </div>

     
    </footer>
  );
}
