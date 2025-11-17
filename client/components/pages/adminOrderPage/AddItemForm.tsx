"use client";
import { Order } from "@/hooks/useOrders";
import { Product } from "@/hooks/useProducts";
import { useUser } from "@/hooks/useUser";

interface Props {
  newItem: {
    order_id: number;
    product_id: number;
    quantity: number;
    price: number;
  };
  setNewItem: React.Dispatch<
    React.SetStateAction<{
      order_id: number;
      product_id: number;
      quantity: number;
      price: number;
    }>
  >;
  orders: Order[];
  products: Product[];
  users: ReturnType<typeof useUser>["users"];
  onAddItem: () => void;
}

export default function AddItemForm({
  newItem,
  setNewItem,
  orders,
  products,
  users,
  onAddItem,
}: Props) {
  // Khi chọn sản phẩm, tự động set giá
  const handleProductChange = (productId: number) => {
    const selectedProduct = products.find((p) => p.product_id === productId);
    const price = selectedProduct ? selectedProduct.price : 0;
    setNewItem({ ...newItem, product_id: productId, price });
  };

  return (
    <div className="mb-4 p-4 border rounded bg-white shadow-sm">
      <h2 className="text-xl font-semibold mb-3 text-gray-800">
        Thêm sản phẩm vào đơn hàng
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center">
        {/* Order */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Chọn đơn hàng
          </label>
          <select
            value={newItem.order_id}
            onChange={(e) =>
              setNewItem({ ...newItem, order_id: Number(e.target.value) })
            }
            className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
          >
            <option value={0}>-- Chọn đơn hàng --</option>
            {orders.map((o) => {
              const user = users.find((u) => u.user_id === o.user_id);
              return (
                <option key={o.order_id} value={o.order_id}>
                  Đơn #{o.order_id} - {user ? user.name : "Không rõ người dùng"}
                </option>
              );
            })}
          </select>
        </div>

        {/* Product */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Chọn sản phẩm
          </label>
          <select
            value={newItem.product_id}
            onChange={(e) => handleProductChange(Number(e.target.value))}
            className="border p-2 rounded focus:ring-2 focus:ring-blue-400"
          >
            <option value={0}>-- Chọn sản phẩm --</option>
            {products.map((p) => (
              <option key={p.product_id} value={p.product_id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        {/* Quantity */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Số lượng
          </label>
          <input
            type="number"
            min={1}
            value={newItem.quantity}
            onChange={(e) =>
              setNewItem({ ...newItem, quantity: Number(e.target.value) })
            }
            className="border p-2 rounded w-full focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Price */}
        <div className="flex flex-col">
          <label className="text-sm font-medium text-gray-700 mb-1">
            Giá (tự động)
          </label>
          <input
            type="number"
            value={newItem.price}
            disabled
            className="border p-2 rounded w-full bg-gray-100 cursor-not-allowed"
          />
        </div>

        {/* Button */}
        <div className="flex flex-col mt-6">
          <button
            onClick={() => onAddItem()}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Thêm sản phẩm
          </button>
        </div>
      </div>
    </div>
  );
}
