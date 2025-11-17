/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState } from "react";
import { Product } from "@/hooks/useProducts";
import { useRouter } from "next/navigation";
import CartModal from "@/components/pages/cartPage/cartModal";

interface Props {
  product: Product;
  onClose?: () => void;
}

export default function ProductDetailModal({ product, onClose }: Props) {
  const router = useRouter();
  const [modal, setModal] = useState({ open: false, message: "" });

  const details = [
    product.detail_1,
    product.detail_2,
    product.detail_3,
    product.detail_4,
    product.detail_5,
  ].filter(Boolean);

  const handleBuyNow = async () => {
    try {
      setModal({
        open: true,
        message: "✅ Đã mua sản phẩm, chuyển đến giỏ hàng...",
      });
      setTimeout(() => router.push("/cart"), 1000);
    } catch {
      setModal({ open: true, message: "❌ Không thể mua sản phẩm." });
    }
  };

  const handleAddToCart = async () => {
    try {
      setModal({ open: true, message: "🛒 Đã thêm sản phẩm vào giỏ!" });
      setTimeout(() => router.push("/shop"), 1000);
    } catch {
      setModal({ open: true, message: "❌ Không thể thêm vào giỏ." });
    }
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-900 text-white p-6 rounded-2xl max-w-xl w-full relative shadow-xl border border-purple-500/40 overflow-y-auto max-h-[90vh]">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 text-gray-400 hover:text-white text-xl"
          >
            ✕
          </button>

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-60 object-contain mb-4 bg-white/10 rounded-lg"
          />

          <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
          <p className="text-sm text-gray-300 mb-1">Hãng: {product.brand}</p>
          <p className="text-sm italic text-gray-400 mb-1">
            Loại: {product.category}
          </p>
          <p className="text-lg font-semibold mb-4 text-yellow-400">
            Giá:{" "}
            {new Intl.NumberFormat("vi-VN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            }).format(product.price)}
            ₫
          </p>

          {product.description && (
            <p className="text-gray-300 text-justify leading-relaxed mb-4">
              {product.description}
            </p>
          )}

          {details.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 border-b border-gray-700 pb-1">
                Chi tiết sản phẩm
              </h3>
              <ul className="list-disc list-inside space-y-1 text-justify m-2 text-gray-100">
                {details.map((d, index) => (
                  <li
                    key={index}
                    className="border border-white/10 mb-3 p-2 rounded-lg"
                  >
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-4">
            <button
              className="flex-1 bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-md transition font-semibold"
              onClick={handleBuyNow}
            >
              Mua ngay
            </button>

            <button
              className="flex-1 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition font-semibold"
              onClick={handleAddToCart}
            >
              Thêm vào giỏ
            </button>
          </div>
        </div>
      </div>

      <CartModal
        open={modal.open}
        message={modal.message}
        onClose={() => setModal({ open: false, message: "" })}
      />
    </>
  );
}
