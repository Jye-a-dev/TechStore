"use client";
import { useState } from "react";
import { useOrders } from "@/hooks/useOrders";
import { useUser } from "@/hooks/useUser";
import { PurchaseItem, usePurchaseItems } from "@/hooks/usePurchaseItems";
import { useProducts } from "@/hooks/useProducts";

import OrdersTable from "@/components/pages/adminOrderPage/OrdersTable";
import CreateOrderForm from "@/components/pages/adminOrderPage/CreateOrderForm";
import AddItemForm from "@/components/pages/adminOrderPage/AddItemForm";
import PurchaseItemsTable from "@/components/pages/adminOrderPage/PurchaseItemsTable";

export default function AdminOrdersPage() {
  const {
    orders,
    loading: loadingOrders,
    createOrder,
    updateOrder,
    deleteOrder,
  } = useOrders("admin");

  const { users } = useUser();
  const { items, fetchItems, createItem, updateItem, setItems } =
    usePurchaseItems();
  const { products } = useProducts();

  const [newOrder, setNewOrder] = useState({ user_id: 0, status: "pending" });
  const [selectedOrderId, setSelectedOrderId] = useState<number>(0);
  const [newItem, setNewItem] = useState({
    order_id: 0,
    product_id: 0,
    quantity: 1,
    price: 0,
  });

  const [activeTab, setActiveTab] = useState<"orders" | "items">("orders");

  const handleCreateOrder = async () => {
    if (!newOrder.user_id) return alert("Chọn user!");
    await createOrder(newOrder);
    setNewOrder({ user_id: 0, status: "pending" });
  };

  const handleStatusChange = async (order_id: number, status: string) => {
    await updateOrder(order_id, status);
  };

  const handleUpdateItem = async (
    item_id: number,
    quantity: number,
    price: number,
    product_id: number,
    order_id: number
  ) => {
    console.log("=== handleUpdateItem ===", {
      item_id,
      quantity,
      price,
      product_id,
      order_id,
    });

    await updateItem(item_id, quantity, price, product_id, order_id);

    // ✅ Cập nhật lại dữ liệu UI sau khi đổi sản phẩm
    const foundProduct = products.find((p) => p.product_id === product_id);
    const updatedName = foundProduct ? foundProduct.name : "Unknown";

    // Cập nhật tạm thời trong client để không cần reload toàn bộ
    setItems((prev) =>
      prev.map((item) =>
        item.item_id === item_id
          ? {
              ...item,
              product_id,
              quantity,
              price,
              product_name: updatedName,
            }
          : item
      )
    );

    // Nếu muốn đồng bộ từ server:
    await fetchItems();
  };

  const handleDeleteOrder = async (order_id: number) => {
    if (confirm("Xác nhận xóa đơn hàng?")) await deleteOrder(order_id);
  };

  const handleAddItem = async () => {
    if (!newItem.order_id) return alert("Chọn Order!");
    if (!newItem.product_id) return alert("Chọn sản phẩm!");
    if (newItem.quantity <= 0) return alert("Quantity phải > 0");

    await createItem(newItem);
    setNewItem({ order_id: 0, product_id: 0, quantity: 1, price: 0 });
    fetchItems();
  };

  // ✅ Nếu item đã có product_name từ setItems thì giữ nguyên, không ghi đè
  const itemsWithName = (Array.isArray(items) ? items : []).map((item) => {
    if (item.product_name) return item;
    const p = products.find((pr) => pr.product_id === item.product_id);
    return { ...item, product_name: p ? p.name : "Unknown" };
  });

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Quản lý Orders (Admin)</h1>

      <div className="flex gap-3 mb-6 bg-blue-300/60 p-4">
        <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 cursor-pointer py-2 border-2 border-blue-900 rounded ${
            activeTab === "orders"
              ? "bg-blue-600 text-white border-white"
              : "bg-gray-200"
          }`}
        >
          Orders
        </button>
        <button
          onClick={() => setActiveTab("items")}
          className={`px-4 cursor-pointer py-2 border-2 border-blue-900 rounded ${
            activeTab === "items"
              ? "bg-blue-600 text-white border-white"
              : "bg-gray-200"
          }`}
        >
          Items
        </button>
      </div>

      {activeTab === "orders" ? (
        <div className="flex flex-col gap-4 bg-blue-200/50 p-2">
          <OrdersTable
            orders={orders}
            users={users}
            loading={loadingOrders}
            selectedOrderId={selectedOrderId}
            onSelectOrder={setSelectedOrderId}
            onStatusChange={handleStatusChange}
            onDeleteOrder={handleDeleteOrder}
          />
          <CreateOrderForm
            newOrder={newOrder}
            setNewOrder={setNewOrder}
            users={users}
            onCreateOrder={handleCreateOrder}
          />
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <AddItemForm
            newItem={newItem}
            setNewItem={setNewItem}
            orders={orders}
            products={products}
            users={users}
            onAddItem={handleAddItem}
          />
          <PurchaseItemsTable
            items={itemsWithName as (PurchaseItem & { product_name: string })[]}
            onUpdate={(id, qty, price, pid, oid) =>
              handleUpdateItem(id, qty, price, pid, oid)
            }
          />
        </div>
      )}
    </div>
  );
}
