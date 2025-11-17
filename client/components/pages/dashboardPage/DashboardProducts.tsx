"use client";
import { useProducts } from "@/hooks/useProducts";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function DashboardProductsStats() {
  const { products, loading, formatPrice } = useProducts();
  if (loading) return <p>Đang tải thống kê sản phẩm...</p>;

  const total = products.length;
  const totalStock = products.reduce((a, p) => a + Number(p.stock || 0), 0);
  const outOfStock = products.filter((p) => Number(p.stock) === 0).length;
  const avgPrice =
    total > 0
      ? products.reduce((a, p) => a + Number(p.price || 0), 0) / total
      : 0;

  const stats = [
    { label: "Tổng số sản phẩm", value: total },
    { label: "Tổng tồn kho", value: totalStock },
    { label: "Giá trung bình (₫)", value: formatPrice(avgPrice) },
  ];

  const brandStock = Object.values(
    products.reduce<
      Record<string, { brand: string; stock: number; outOfStock: number }>
    >((acc, p) => {
      if (!acc[p.brand])
        acc[p.brand] = { brand: p.brand, stock: 0, outOfStock: 0 };
      const stock = Number(p.stock || 0);
      acc[p.brand].stock += stock;
      if (stock === 0) acc[p.brand].outOfStock += 1;
      return acc;
    }, {})
  );

  return (
    <section>
      <h2 className="text-xl font-medium mb-4">📊 Thống kê sản phẩm</h2>

      {/* Ô thống kê vuông */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {stats.map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center p-5 bg-white border rounded-2xl shadow-sm"
          >
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className="text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Hết hàng */}
      <div className="flex flex-col items-center justify-center p-5 bg-red-50 border border-red-200 rounded-2xl shadow-sm mb-6">
        <p className="text-red-500 text-sm">Sản phẩm hết hàng</p>
        <p className="text-2xl font-semibold text-red-600">{outOfStock}</p>
      </div>

      {/* Biểu đồ */}
      <div className="bg-white border rounded-2xl shadow-sm p-5">
        <h3 className="font-medium mb-2">Tồn kho & Hết hàng theo thương hiệu</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={brandStock}>
              <XAxis dataKey="brand" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="stock" fill="#3B82F6" name="Tồn kho" />
              <Bar dataKey="outOfStock" fill="#EF4444" name="Hết hàng" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
