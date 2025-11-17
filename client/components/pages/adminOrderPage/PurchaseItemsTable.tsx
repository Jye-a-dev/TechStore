"use client";
import { useState } from "react";
import { PurchaseItem } from "@/hooks/usePurchaseItems";
import { useProducts } from "@/hooks/useProducts";
import { useOrders } from "@/hooks/useOrders";
import PurchaseItemsFilter from "./PurchaseItemsFilter";

interface Props {
  items: (PurchaseItem & { product_name: string })[];
  onUpdate: (
    item_id: number,
    quantity: number,
    price: number,
    product_id: number,
    order_id: number
  ) => void;
}

export default function PurchaseItemsTable({ items, onUpdate }: Props) {
  const { products, formatPrice } = useProducts();
  const { orders } = useOrders("admin");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editQty, setEditQty] = useState(0);
  const [editProductId, setEditProductId] = useState<number | null>(null);
  const [editOrderId, setEditOrderId] = useState<number | null>(null);
  const [editPrice, setEditPrice] = useState(0);
  const [editProductName, setEditProductName] = useState("");

  const [filterId, setFilterId] = useState("");
  const [filterName, setFilterName] = useState("");
  const [filterQty, setFilterQty] = useState("");

  const startEdit = (item: PurchaseItem & { product_name: string }) => {
    setEditingId(item.item_id!);
    setEditQty(item.quantity);
    setEditProductId(item.product_id);
    setEditOrderId(item.order_id);
    setEditPrice(item.price);
    setEditProductName(item.product_name);
  };

  const saveEdit = (id: number) => {
    if (editProductId == null || editOrderId == null) return;
    onUpdate(id, editQty, editPrice, editProductId, editOrderId);
    setEditingId(null);
    setEditQty(0);
    setEditProductId(null);
    setEditOrderId(null);
    setEditPrice(0);
    setEditProductName("");
  };

  const filteredItems = items.filter((item) => {
    const matchId = filterId
      ? item.item_id?.toString().includes(filterId)
      : true;
    const matchName = filterName
      ? item.product_name.toLowerCase().includes(filterName.toLowerCase())
      : true;
    const matchQty = filterQty
      ? item.quantity.toString().includes(filterQty)
      : true;
    return matchId && matchName && matchQty;
  });

  return (
    <div className="overflow-x-auto bg-blue-200 p-3 border-2 rounded-2xl">
      <h2 className="text-2xl text-center font-semibold mb-2 text-blue-900">
        Danh sách thanh toán
      </h2>

      <PurchaseItemsFilter
        filterId={filterId}
        filterName={filterName}
        filterQty={filterQty}
        setFilterId={setFilterId}
        setFilterName={setFilterName}
        setFilterQty={setFilterQty}
      />

      <table className="w-full border border-gray-300 rounded">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-2 py-1">ID sản phẩm</th>
            <th className="border px-2 py-1">Sản phẩm</th>
            <th className="border px-2 py-1">Số lượng</th>
            <th className="border px-2 py-1">Giá (đ)</th>
            <th className="border px-2 py-1">ID Đơn hàng</th>
            <th className="border px-2 py-1">Tác vụ</th>
          </tr>
        </thead>
        <tbody>
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <tr key={item.item_id}>
                <td className="border px-2 py-1 text-center">{item.item_id}</td>

                {/* Cột sản phẩm */}
                <td className="border px-2 py-1 text-justify">
                  {editingId === item.item_id ? (
                    <select
                      value={editProductId ?? ""}
                      onChange={(e) => {
                        const newId = Number(e.target.value);
                        const p = products.find((pr) => pr.product_id === newId);
                        setEditProductId(newId);
                        setEditPrice(p ? p.price : 0);
                        setEditProductName(p ? p.name : "");
                      }}
                      className="border p-1 rounded"
                    >
                      <option value="">-- Chọn sản phẩm --</option>
                      {products.map((p) => (
                        <option key={p.product_id} value={p.product_id}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  ) : editProductName && editingId === item.item_id ? (
                    editProductName
                  ) : (
                    item.product_name
                  )}
                </td>

                {/* Cột số lượng */}
                <td className="border px-2 py-1 text-center">
                  {editingId === item.item_id ? (
                    <input
                      type="number"
                      value={editQty}
                      onChange={(e) => setEditQty(Number(e.target.value))}
                      className="w-16 border p-1"
                    />
                  ) : (
                    item.quantity
                  )}
                </td>

                {/* Cột giá */}
                <td className="border px-2 py-1 text-justify pl-4">
                  {editingId === item.item_id
                    ? formatPrice(editPrice)
                    : formatPrice(item.price)}
                </td>

                {/* Cột Order ID */}
                <td className="border px-2 py-1 text-center">
                  {editingId === item.item_id ? (
                    <select
                      value={editOrderId ?? ""}
                      onChange={(e) => setEditOrderId(Number(e.target.value))}
                      className="border p-1 rounded"
                    >
                      <option value="">-- Chọn đơn hàng --</option>
                      {orders.map((o) => (
                        <option key={o.order_id} value={o.order_id}>
                          #{o.order_id} - {o.status}
                        </option>
                      ))}
                    </select>
                  ) : (
                    item.order_id
                  )}
                </td>

                {/* Nút thao tác */}
                <td className="border px-2 py-1 text-center">
                  {editingId === item.item_id ? (
                    <div className="flex gap-2 justify-center">
                      <button
                        className="bg-green-500 text-white px-2 py-1 rounded"
                        onClick={() => saveEdit(item.item_id!)}
                      >
                        Lưu
                      </button>
                      <button
                        className="bg-gray-400 text-white px-2 py-1 rounded"
                        onClick={() => setEditingId(null)}
                      >
                        Hủy
                      </button>
                    </div>
                  ) : (
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded"
                      onClick={() => startEdit(item)}
                    >
                      Sửa
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6} className="text-center p-4">
                Chưa có sản phẩm
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
