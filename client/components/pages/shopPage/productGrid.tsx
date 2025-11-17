/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { useProducts, Product } from "@/hooks/useProducts";
import { useOrders } from "@/hooks/useOrders";
import { usePurchaseItems } from "@/hooks/usePurchaseItems";
import { useCurrentUser } from "@/hooks/useCurrentUser";
import ProductDetailModal from "./productDetailModal";

interface ProductGridProps {
  selected: string;            // danh mục
  selectedBrand?: string;      // hãng
  selectedPrice?: string;      // giá
  onAddToCart?: (name: string, price: number) => void;
}

export default function ProductGrid({
  selected,
  selectedBrand,
  selectedPrice,
  onAddToCart,
}: ProductGridProps) {
  const { products, loading } = useProducts();
  const { user } = useCurrentUser();
  const { createOrder, orders } = useOrders("customer");
  const { createItem } = usePurchaseItems();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleAddToCart = async (product: Product) => {
    if (!user) return;
    let currentOrder = orders.find(
      (o) => o.user_id === user.user_id && o.status === "pending"
    );

    if (!currentOrder) {
      const newOrder = await createOrder({
        user_id: user.user_id,
        status: "pending",
      });
      if (!newOrder?.success) return;
      currentOrder = { order_id: newOrder.order_id, user_id: user.user_id, status: "pending", order_date: "" };
    }

    const res = await createItem({
      order_id: currentOrder.order_id,
      product_id: product.product_id,
      quantity: 1,
      price: product.price,
    });

    if (res?.success) {
      onAddToCart?.(product.name, product.price);
    }
  };

  if (loading)
    return <div className="text-center text-gray-700 mt-10 text-lg">Đang tải dữ liệu sản phẩm...</div>;

  // Filter theo category, brand, price
  const filtered = products.filter((p) => {
    const matchCategory = selected === "all" || p.category === selected;
    const matchBrand = !selectedBrand || selectedBrand === "all" || p.brand === selectedBrand;
    const matchPrice = (() => {
      if (!selectedPrice || selectedPrice === "all") return true;
      if (selectedPrice === "under1m") return p.price < 1_000_000;
      if (selectedPrice === "1m-5m") return p.price >= 1_000_000 && p.price <= 5_000_000;
      if (selectedPrice === "5m-10m") return p.price > 5_000_000 && p.price <= 10_000_000;
      if (selectedPrice === "above10m") return p.price > 10_000_000;
      return true;
    })();
    return matchCategory && matchBrand && matchPrice;
  });

  return (
    <>
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 border-2 border-blue-300 p-4 rounded-2xl bg-gray-50/10">
        {filtered.map((p) => (
          <div
            key={p.product_id}
            onClick={() => setSelectedProduct(p)}
            className="bg-white/10 text-gray-800 rounded-2xl p-6 flex flex-col justify-between items-center text-center border-2 border-purple-300 hover:bg-purple-50/20 transition w-full max-w-sm min-h-[480px] cursor-pointer shadow-md"
          >
            <div className="flex flex-col items-center w-full">
              {p.image ? (
                <img src={p.image} alt={p.name} className="w-full h-48 object-contain mb-4 rounded-lg bg-gray-100/10" />
              ) : (
                <div className="w-full h-48 mb-4 rounded-lg bg-gray-200/10 flex items-center justify-center text-gray-500 text-sm">
                  No Image
                </div>
              )}

              <h4 className="text-lg font-semibold text-white mb-1">{p.name}</h4>
              <p className="text-sm text-white mb-1">Hãng: {p.brand}</p>
              <p className="text-sm italic text-white mb-2">Loại: {p.category}</p>
            </div>

            <p className="text-xl font-bold text-red-100 mb-4">Giá: {p.priceFormatted}₫</p>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart(p);
              }}
              className="bg-blue-100 hover:bg-blue-200 text-blue-900 font-medium px-4 py-2 rounded-md transition cursor-pointer"
            >
              Thêm vào giỏ
            </button>
          </div>
        ))}
      </div>

      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </>
  );
}
