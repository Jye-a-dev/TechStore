"use client";
import { useOrders } from "@/hooks/useOrders";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function DashboardOrdersStats() {
  const { orders, loading } = useOrders("admin");
  if (loading) return <p>Đang tải thống kê đơn hàng...</p>;

  const total = orders.length;
  const statusCount = orders.reduce<Record<string, number>>((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(statusCount).map(([status, count]) => ({
    status,
    count,
  }));

  const recentOrders = [...orders]
    .sort(
      (a, b) =>
        new Date(a.order_date).getTime() - new Date(b.order_date).getTime()
    )
    .slice(-7); // 7 ngày gần nhất

  const dailyData = recentOrders.reduce<Record<string, number>>((acc, o) => {
    const day = new Date(o.order_date).toLocaleDateString("vi-VN");
    acc[day] = (acc[day] || 0) + 1;
    return acc;
  }, {});
  const areaData = Object.entries(dailyData).map(([day, count]) => ({
    day,
    count,
  }));

  const stats = [
    { label: "Tổng số đơn hàng", value: total },
    { label: "Đơn đang xử lý", value: statusCount["processing"] || 0 },
    { label: "Đơn đã hoàn tất", value: statusCount["completed"] || 0 },
  ];

  return (
    <section>
      <h2 className="text-xl font-medium mb-4">🧾 Thống kê đơn hàng</h2>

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

      {/* Biểu đồ miền */}
      <div className="bg-white border rounded-2xl shadow-sm p-5">
        <h3 className="font-medium mb-2">Số lượng đơn theo ngày</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData}>
              <XAxis dataKey="day" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#3B82F6"
                fill="#93C5FD"
                name="Số đơn"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Biểu đồ theo trạng thái */}
      <div className="bg-white border rounded-2xl shadow-sm p-5 mt-6">
        <h3 className="font-medium mb-2">Số lượng đơn theo trạng thái</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis dataKey="status" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="count"
                stroke="#10B981"
                fill="#A7F3D0"
                name="Số đơn"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
