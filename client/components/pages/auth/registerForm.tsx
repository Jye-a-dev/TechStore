"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FloatingInput from "./floatingInput";
import TermsCheckbox from "./termsCheckbox";
import FormWrapper from "./formWrapper";
import { useAuth } from "@/hooks/useAuth";

export default function RegisterForm() {
  const { register, loading, error } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (password !== confirmPassword) {
      setMessage("Mật khẩu xác nhận không khớp");
      return;
    }

    const res = await register(name, email, password);

    if ("error" in res) {
      setMessage(res.error ?? "Đăng ký thất bại");
      return;
    }

    const msg = res.message ?? "";
    if (msg.toLowerCase().includes("user created")) {
      router.push("/auth/login");
    } else {
      setMessage(msg || "Đăng ký thất bại");
    }
  };

  return (
    <FormWrapper title="Đăng Ký" subtitle="Tạo tài khoản mới">
      <form onSubmit={handleRegister} className="space-y-6">
        <FloatingInput
          id="registerName"
          label="Họ và tên"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <FloatingInput
          id="registerEmail"
          label="Email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FloatingInput
          id="registerPhone"
          label="Số điện thoại"
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <FloatingInput
          id="registerPassword"
          label="Mật khẩu"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <FloatingInput
          id="confirmPassword"
          label="Xác nhận mật khẩu"
          type="password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
        <TermsCheckbox />
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 font-semibold text-lg"
          disabled={loading}
        >
          {loading ? "Đang đăng ký..." : "Đăng Ký"}
        </button>
        {message && <p className="text-center text-sm mt-2">{message}</p>}
        {error && <p className="text-center text-sm text-red-500">{error}</p>}
      </form>
    </FormWrapper>
  );
}
