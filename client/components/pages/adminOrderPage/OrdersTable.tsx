"use client";
import { Order } from "@/hooks/useOrders";
import { useUser } from "@/hooks/useUser";
import { useState, useMemo } from "react";

interface Props {
  orders: Order[];
  users: ReturnType<typeof useUser>["users"];
  loading: boolean;
  selectedOrderId: number;
  onSelectOrder: (order_id: number) => void;
  onStatusChange: (order_id: number, status: string) => void;
  onDeleteOrder: (order_id: number) => void;
}

export default function OrdersTable({
  orders,
  users,
  loading,
  selectedOrderId,
  onSelectOrder,
  onStatusChange,
  onDeleteOrder,
}: Props) {
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  return (
    <div className="overflow-x-auto mb-6">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Đơn hàng</h2>
        <div className="flex items-center gap-2">
          <label htmlFor="statusFilter" className="text-sm">
            Lọc theo trạng thái:
          </label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-2 py-1 rounded bg-white"
          >
            <option value="all">Tất cả</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      <table className="w-full border border-gray-300 rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">ID</th>
            <th className="border px-2 py-1">Người dùng</th>
            <th className="border px-2 py-1">Trạng thái</th>
            <th className="border px-2 py-1">Ngày tạo</th>
            <th className="border px-2 py-1">Hành động</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan={5} className="text-center p-4">
                Đang tải...
              </td>
            </tr>
          ) : filteredOrders.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center p-4">
                Không có đơn hàng phù hợp
              </td>
            </tr>
          ) : (
            filteredOrders.map((order) => {
              const user = users.find(
                (u) => Number(u.user_id) === order.user_id
              );
              return (
                <tr
                  key={order.order_id}
                  className={
                    selectedOrderId === order.order_id
                      ? "bg-blue-700 text-gray-200"
                      : ""
                  }
                  onClick={() => onSelectOrder(order.order_id)}
                >
                  <td className="border px-2 py-1">{order.order_id}</td>
                  <td className="border px-2 py-1">
                    {user ? user.name : "Unknown"}
                  </td>
                  <td className="border px-2 py-1 text-center align-middle">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onStatusChange(order.order_id, e.target.value)
                      }
                      className="border p-1 rounded bg-blue-400/100"
                    >
                      <option value="pending">Pending</option>
                      <option value="processing">Processing</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                  <td className="border px-2 py-1">{order.order_date}</td>
                  <td className="border px-2 py-1 text-center align-middle">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteOrder(order.order_id);
                      }}
                      className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                    >
                      Xóa
                    </button>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}
