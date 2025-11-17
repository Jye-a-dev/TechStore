"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { UserIcon, UserPlusIcon } from "@heroicons/react/24/solid";

export default function AuthPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-xl rounded-2xl p-10 max-w-md w-full text-center"
      >
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Chào mừng bạn đến với TechStore</h1>
        <p className="text-gray-500 mb-8">
          Vui lòng chọn một trong hai tùy chọn bên dưới để tiếp tục.
        </p>

        <div className="flex flex-col space-y-4">
          <Link
            href="/auth/login"
            className="flex items-center justify-center space-x-2 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
          >
            <UserIcon className="w-5 h-5" />
            <span>Đăng nhập</span>
          </Link>

          <Link
            href="/auth/register"
            className="flex items-center justify-center space-x-2 border-2 border-indigo-600 text-indigo-600 py-3 rounded-xl font-semibold hover:bg-indigo-50 transition"
          >
            <UserPlusIcon className="w-5 h-5" />
            <span>Đăng ký</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
