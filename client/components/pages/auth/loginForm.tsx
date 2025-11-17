"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FloatingInput from "./floatingInput";
import SocialButtons from "./socialButtons";
import FormWrapper from "./formWrapper";
import { useAuth } from "@/hooks/useAuth";

export default function LoginForm() {
  const { login, loading, error } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    const res = await login(email, password);

    if ("error" in res) {
      setMessage(res.error ?? "");
      return;
    }

    setMessage(res.message ?? "");

    if (res.user) {
      if (res.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/");
      }
    }
  };

  return (
    <FormWrapper title="Đăng Nhập" subtitle="Chào mừng bạn trở lại!">
      <form onSubmit={handleLogin} className="space-y-6">
        <FloatingInput
          id="loginEmail"
          label="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FloatingInput
          id="loginPassword"
          label="Mật khẩu"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
            />
            <span className="ml-2 text-sm text-gray-600">Ghi nhớ đăng nhập</span>
          </label>
          <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800">
            Quên mật khẩu?
          </a>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold text-lg"
          disabled={loading}
        >
          {loading ? "Đang đăng nhập..." : "Đăng Nhập"}
        </button>
        {message && <p className="text-center text-sm mt-2">{message}</p>}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Hoặc đăng nhập với</span>
          </div>
        </div>
        <SocialButtons />
      </form>
    </FormWrapper>
  );
}
