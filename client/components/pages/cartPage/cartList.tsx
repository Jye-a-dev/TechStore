"use client";
import { useState } from "react";

export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  product_id: number;
  order_id?: number;
}

interface CartListProps {
  items: CartItem[];
  loading?: boolean;
  onUpdate?: (id: number, change: number) => void;
  onRemove?: (id: number) => void;
}

export default function CartList({
  items,
  loading = false,
  onUpdate,
  onRemove,
}: CartListProps) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editQty, setEditQty] = useState(0);

  const startEdit = (item: CartItem) => {
    setEditingId(item.id);
    setEditQty(item.quantity);
  };

  const saveEdit = (item: CartItem) => {
    if (!onUpdate) return;
    const change = editQty - item.quantity;
    if (change !== 0) onUpdate(item.id, change);
    setEditingId(null);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const handleRemoveClick = (item: CartItem) => {
    if (onRemove) onRemove(item.id);
  };

  if (loading)
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-600">
        Đang tải dữ liệu...
      </div>
    );

  if (!items.length)
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center text-gray-600">
        🛒 Giỏ hàng trống.
      </div>
    );

  return (
    <div className="overflow-x-auto">
      <h2 className="text-xl font-semibold mb-3">Giỏ hàng của bạn</h2>
      <table className="w-full border border-gray-300 rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">Sản phẩm</th>
            <th className="border px-2 py-1">Số lượng</th>
            <th className="border px-2 py-1">Giá (₫)</th>
            <th className="border px-2 py-1">Tổng</th>
            <th className="border px-2 py-1">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={`${item.order_id}-${item.id}-${idx}`}>
              <td className="border px-2 py-1">{item.name}</td>

              <td className="border px-2 py-1 text-center">
                {editingId === item.id ? (
                  <input
                    type="number"
                    min={1}
                    value={editQty}
                    onChange={(e) => setEditQty(Number(e.target.value))}
                    className="w-16 border p-1 text-center"
                  />
                ) : (
                  item.quantity
                )}
              </td>

              <td className="border px-2 py-1 text-center">
                {item.price.toLocaleString("vi-VN")}
              </td>
              <td className="border px-2 py-1 text-center">
                {(item.price * item.quantity).toLocaleString("vi-VN")}
              </td>

              <td className="border px-2 py-1 text-center">
                {editingId === item.id ? (
                  <div className="flex gap-2 justify-center">
                    <button
                      className="bg-green-500 text-white px-2 py-1 rounded"
                      onClick={() => saveEdit(item)}
                    >
                      Lưu
                    </button>
                    <button
                      className="bg-gray-400 text-white px-2 py-1 rounded"
                      onClick={cancelEdit}
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2 justify-center">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => startEdit(item)}
                    >
                      Sửa
                    </button>
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded"
                      onClick={() => handleRemoveClick(item)}
                    >
                      ✕
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
