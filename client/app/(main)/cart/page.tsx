"use client";

import { useState, useEffect } from "react";
import CartList, { CartItem } from "@/components/pages/cartPage/cartList";
import CartDiscount from "@/components/pages/cartPage/cartDiscount";
import CartSummary from "@/components/pages/cartPage/cartSummary";
import CartModal from "@/components/pages/cartPage/cartModal";
import { useCart } from "@/hooks/useCart"; // hoặc đổi sang usePurchaseItems nếu đã thay
import { codes } from "./code";

const PURCHASE_API = "http://localhost/project/server/index.php?route=purchaseItems";

export default function CartPage() {
  const { items, fetchItems, loading } = useCart();
  const [discountRate, setDiscountRate] = useState(0);
  const [modal, setModal] = useState({ open: false, message: "" });

  // Lấy dữ liệu khi mount
  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Chuẩn hóa dữ liệu từ hook
  const mappedItems: CartItem[] = items.map((i) => ({
    id: i.item_id,
    name: i.name,
    price: Number(i.price),
    quantity: i.quantity,
    product_id: i.product_id,
    order_id: i.order_id,
  }));

  // --- Cập nhật số lượng ---
  const handleUpdate = async (id: number, change: number) => {
    const item = mappedItems.find((x) => x.id === id);
    if (!item) return;

    const newQty = item.quantity + change;
    if (newQty < 1) return;

    console.log("🔹 Update request:", { id, old: item.quantity, newQty });

    try {
      const res = await fetch(PURCHASE_API, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          item_id: id,
          order_id: item.order_id,
          product_id: item.product_id,
          price: item.price,
          quantity: newQty,
        }),
      });

      const data = await res.text(); // dùng .text() để debug nếu server trả HTML
      console.log("✅ API response:", data);

      fetchItems(); // refresh danh sách
    } catch (err) {
      console.error("❌ Update error:", err);
    }
  };

  // --- Xóa item ---
  const handleRemove = async (id: number) => {
    try {
      const res = await fetch(`${PURCHASE_API}&id=${id}`, { method: "DELETE" });
      const data = await res.text();
      console.log("✅ Delete response:", data);

      fetchItems();
      setModal({ open: true, message: "✓ Đã xóa sản phẩm khỏi giỏ." });
    } catch (err) {
      console.error("❌ Delete error:", err);
      setModal({ open: true, message: "✗ Xóa thất bại." });
    }
  };

  // --- Áp dụng mã giảm giá ---
  const apply = (code: string) => {
    const rate = codes[code.toUpperCase()] || 0;
    setDiscountRate(rate);
    setModal({
      open: true,
      message: rate > 0 ? `✓ Mã ${code} đã áp dụng!` : "✗ Mã không hợp lệ",
    });
  };

  // --- Tính toán tổng ---
  const subtotal = mappedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = subtotal * discountRate;
  const total = subtotal - discount;

  // --- Thanh toán ---
  const checkout = () => {
    if (!mappedItems.length)
      return setModal({ open: true, message: "🛒 Giỏ hàng trống." });
    setModal({ open: true, message: "🎉 Thanh toán thành công (demo)!" });
  };

  return (
    <main className="py-20 bg-blue-200 min-h-screen text-blue-900">
      <div className="max-w-4xl mx-auto px-4 lg:px-8 bg-blue-400/50 p-3 rounded-2xl">
        <h2 className="text-4xl font-bold text-center mb-12">Giỏ hàng</h2>

        <CartList
          items={mappedItems}
          loading={loading}
          onUpdate={handleUpdate}
          onRemove={handleRemove}
        />

        <CartDiscount onApply={apply} />
        <CartSummary
          subtotal={subtotal}
          discount={discount}
          total={total}
          onCheckout={checkout}
        />
      </div>

      <CartModal
        open={modal.open}
        message={modal.message}
        onClose={() => setModal({ open: false, message: "" })}
      />
    </main>
  );
}
