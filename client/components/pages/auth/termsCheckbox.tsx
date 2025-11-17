"use client";
import React from "react";

const TermsCheckbox = () => (
  <div className="flex items-start mb-4">
    <input
      id="agreeTerms"
      type="checkbox"
      className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500 mt-1"
      required
    />
    <label htmlFor="agreeTerms" className="ml-2 text-sm text-gray-600">
      Tôi đồng ý với{" "}
      <a href="#" className="text-indigo-600 hover:text-indigo-800">Điều khoản sử dụng</a>{" "}
      và{" "}
      <a href="#" className="text-indigo-600 hover:text-indigo-800">Chính sách bảo mật</a>
    </label>
  </div>
);

export default TermsCheckbox;
