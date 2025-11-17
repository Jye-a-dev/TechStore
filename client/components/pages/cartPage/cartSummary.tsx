"use client";
import React from "react";

interface CartSummaryProps {
  subtotal: number;
  discount: number;
  total: number;
  onCheckout: () => void;
}

const CartSummary: React.FC<CartSummaryProps> = ({ subtotal, discount, total, onCheckout }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
      <div className="flex justify-between mb-2">
        <span>Tạm tính</span>
        <span>{subtotal.toLocaleString()}₫</span>
      </div>
      <div className="flex justify-between mb-2">
        <span>Giảm giá</span>
        <span>-{discount.toLocaleString()}₫</span>
      </div>
      <div className="flex justify-between font-semibold text-lg">
        <span>Tổng cộng</span>
        <span>{total.toLocaleString()}₫</span>
      </div>
      <button
        onClick={onCheckout}
        className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
      >
        Thanh toán
      </button>
    </div>
  );
};

export default CartSummary;
