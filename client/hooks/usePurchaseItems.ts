import { useState, useEffect, useCallback } from "react";

export interface PurchaseItem {
  item_id?: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  product_name?: string;
}

export const usePurchaseItems = (order_id?: number) => {
  const [items, setItems] = useState<PurchaseItem[]>([]);
  const [loading, setLoading] = useState(false);

  const API_BASE = "http://localhost/TechStore/server/index.php?route=purchaseItems";

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (order_id) params.append("order_id", order_id.toString());

      const url = `${API_BASE}&${params.toString()}`;
      console.log("🔹 fetchItems URL:", url);

      const res = await fetch(url);
      console.log("🔹 fetchItems status:", res.status);

      const data: PurchaseItem[] = await res.json();
      console.log("✅ fetchItems data:", data);

      setItems(data);
    } catch (err) {
      console.error("❌ fetchItems error:", err);
    } finally {
      setLoading(false);
    }
  }, [order_id]);

  useEffect(() => {
    console.log("🔹 useEffect fetchItems called");
    fetchItems();
  }, [fetchItems]);

  const createItem = useCallback(
    async (item: Partial<PurchaseItem>) => {
      console.log("🔹 createItem payload:", item);

      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      console.log("🔹 createItem status:", res.status);

      const data = await res.json();
      console.log("✅ createItem result:", data);

      if (data.success) {
        console.log("🔹 Refreshing items after create...");
        fetchItems();
      }

      return data;
    },
    [fetchItems]
  );

  const updateItem = useCallback(
    async (item_id: number, quantity: number, price: number, product_id: number, order_id: number) => {
      const payload = { item_id, quantity, price, product_id, order_id };
      console.log("🔹 updateItem payload:", payload);

      const res = await fetch(API_BASE, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      console.log("🔹 updateItem status:", res.status);

      const data = await res.json();
      console.log("✅ updateItem result:", data);

      if (data.success) {
        console.log("🔹 Refreshing items after update...");
        fetchItems();
      }

      return data;
    },
    [fetchItems]
  );

  const deleteItem = useCallback(
    async (item_id: number) => {
      console.log("🔹 deleteItem id:", item_id);

      const res = await fetch(`${API_BASE}&id=${item_id}`, { method: "DELETE" });
      console.log("🔹 deleteItem status:", res.status);

      const data = await res.json();
      console.log("✅ deleteItem result:", data);

      if (data.success) {
        console.log("🔹 Refreshing items after delete...");
        fetchItems();
      }

      return data;
    },
    [fetchItems]
  );

  return { items, loading, fetchItems, createItem, updateItem, deleteItem, setItems };
};
