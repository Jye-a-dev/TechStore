"use client";
import { useUser } from "@/hooks/useUser";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function DashboardUsers() {
  const { users, loading } = useUser();

  if (loading) return <p>Đang tải danh sách người dùng...</p>;

  const total = users.length;
  const roles = users.reduce<Record<string, number>>((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});
  const latestUser = users
    .slice()
    .sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )[0];

  const pieData = Object.entries(roles).map(([role, value]) => ({
    name: role,
    value,
  }));
  const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6"];

  return (
    <section>
      <h2 className="text-xl font-medium mb-4">👤 Thống kê người dùng</h2>

      {/* Ô thống kê vuông */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="flex flex-col items-center justify-center p-5 bg-white border rounded-2xl shadow-sm">
          <p className="text-gray-500 text-sm">Tổng số người dùng</p>
          <p className="text-2xl font-semibold">{total}</p>
        </div>
        <div className="flex flex-col items-center justify-center p-5 bg-white border rounded-2xl shadow-sm">
          <p className="text-gray-500 text-sm">Số vai trò khác nhau</p>
          <p className="text-2xl font-semibold">{Object.keys(roles).length}</p>
        </div>
        <div className="flex flex-col items-center justify-center p-5 bg-white border rounded-2xl shadow-sm">
          <p className="text-gray-500 text-sm">Người mới nhất</p>
          <p className="text-base font-medium">{latestUser?.name}</p>
          <p className="text-xs text-gray-400">
            {new Date(latestUser?.created_at || "").toLocaleDateString("vi-VN")}
          </p>
        </div>
      </div>

      {/* Biểu đồ phân bố vai trò */}
      <div className="bg-white border rounded-2xl shadow-sm p-5 mb-6">
        <h3 className="font-medium mb-2">Phân bố vai trò</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bảng danh sách */}

    </section>
  );
}
