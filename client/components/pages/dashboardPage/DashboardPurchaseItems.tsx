"use client";
import { usePurchaseItems } from "@/hooks/usePurchaseItems";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DashboardPurchaseItemsStats() {
  const { items, loading } = usePurchaseItems();

  if (loading) return <p>Đang tải thống kê chi tiết đơn hàng...</p>;

  // Gom dữ liệu theo sản phẩm
  const productStats = Object.values(
    items.reduce<
      Record<
        string,
        { name: string; totalQty: number; totalValue: number; avgPrice: number }
      >
    >((acc, i) => {
      const name = i.product_name || `SP-${i.product_id}`;
      if (!acc[name])
        acc[name] = { name, totalQty: 0, totalValue: 0, avgPrice: 0 };
      acc[name].totalQty += Number(i.quantity);
      acc[name].totalValue += Number(i.quantity) * Number(i.price);
      return acc;
    }, {})
  ).map((p) => ({
    ...p,
    avgPrice: p.totalValue / (p.totalQty || 1),
  }));

  // Tổng số item và giá trị
  const totalItems = items.length;
  const totalValue = items.reduce(
    (acc, i) => acc + Number(i.quantity) * Number(i.price),
    0
  );

  return (
    <section>
      <h2 className="text-xl font-medium mb-4">🛍️ Thống kê chi tiết đơn hàng</h2>

      {/* Ô thống kê tổng quát */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {[
          { label: "Tổng số dòng hàng", value: totalItems },
          {
            label: "Tổng giá trị (₫)",
            value: totalValue.toLocaleString("vi-VN"),
          },
          {
            label: "Số sản phẩm khác nhau",
            value: productStats.length,
          },
        ].map((s) => (
          <div
            key={s.label}
            className="flex flex-col items-center justify-center p-5 bg-white border rounded-2xl shadow-sm"
          >
            <p className="text-gray-500 text-sm">{s.label}</p>
            <p className="text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Biểu đồ bong bóng */}
      <div className="bg-white border rounded-2xl shadow-sm p-5">
        <h3 className="font-medium mb-2">Phân bố số lượng và giá trị theo sản phẩm</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart>
              <XAxis dataKey="totalQty" name="Số lượng" />
              <YAxis dataKey="avgPrice" name="Giá trung bình" />
              <ZAxis dataKey="totalValue" range={[100, 2000]} name="Giá trị bán" />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(v, n) =>
                  n === "totalValue"
                    ? `${v.toLocaleString("vi-VN")} ₫`
                    : v.toLocaleString("vi-VN")
                }
              />
              <Legend />
              <Scatter
                name="Sản phẩm"
                data={productStats}
                fill="#3B82F6"
                shape="circle"
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
