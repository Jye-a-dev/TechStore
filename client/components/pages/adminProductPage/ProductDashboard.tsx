"use client";
import { Product } from "@/hooks/useProducts";

interface Props {
  products: Product[];
}

export default function ProductDashboard({ products }: Props) {
  const totalProducts = products.length;
  const inStock = products.filter(p => p.stock > 0).length;
  const outOfStock = products.filter(p => p.stock === 0).length;
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
      <div className="bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-semibold">Tổng sản phẩm</h2>
        <p className="text-2xl font-bold">{totalProducts}</p>
      </div>
      <div className="bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-semibold">Còn hàng</h2>
        <p className="text-2xl font-bold">{inStock}</p>
      </div>
      <div className="bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-semibold">Hết hàng</h2>
        <p className="text-2xl font-bold">{outOfStock}</p>
      </div>
      <div className="bg-white p-4 rounded shadow text-center">
        <h2 className="text-lg font-semibold">Tổng giá trị</h2>
        <p className="text-2xl font-bold">{totalValue.toLocaleString("vi-VN")}₫</p>
      </div>
    </div>
  );
}
