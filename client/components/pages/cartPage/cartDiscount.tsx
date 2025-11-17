"use client";
import React, { useState } from "react";

interface CartDiscountProps {
  onApply: (code: string) => void;
}

const CartDiscount: React.FC<CartDiscountProps> = ({ onApply }) => {
  const [code, setCode] = useState("");

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mb-6 mt-6">
      <h3 className="font-semibold mb-2">Nhập mã giảm giá</h3>
      <div className="flex gap-3">
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Mã giảm giá"
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <button
          onClick={() => onApply(code)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Áp dụng
        </button>
      </div>
    </div>
  );
};

export default CartDiscount;
