"use client";
import { useState, useEffect, useCallback } from "react";
import { useCurrentUser } from "./useCurrentUser";

export interface PurchaseItem {
  item_id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
}

export interface Order {
  order_id: number;
  user_id: number;
  status: string;
  order_date: string;
}

export interface Product {
  product_id: number;
  name: string;
  price: number;
}

const ORDERS_API = "http://localhost/TechStore/server/index.php?route=orders";
const PURCHASE_API = "http://localhost/TechStore/server/index.php?route=purchaseItems";
const PRODUCTS_API = "http://localhost/TechStore/server/index.php?route=products";

export const useCart = () => {
  const { user } = useCurrentUser();
  const [items, setItems] = useState<PurchaseItem[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchItems = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    try {
      // 1. Lấy orders của current user
      const ordersRes = await fetch(`${ORDERS_API}&user_id=${user.user_id}`);
      const orders: Order[] = await ordersRes.json();
      const orderIds = orders.map(o => o.order_id);
      if (!orderIds.length) {
        setItems([]);
        setLoading(false);
        return;
      }

      // 2. Lấy purchase_items theo order_id
      const params = new URLSearchParams();
      orderIds.forEach(id => params.append("order_id[]", id.toString()));
      const purchaseRes = await fetch(`${PURCHASE_API}&user_id=${user.user_id}&${params.toString()}`);
      const purchaseData: PurchaseItem[] = await purchaseRes.json();
      setItems(purchaseData);

      // 3. Lấy products để ánh xạ tên & giá
      const productsRes = await fetch(PRODUCTS_API);
      setProducts(await productsRes.json());
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  const mappedItems = items.map(i => {
    const prod = products.find(p => p.product_id === i.product_id);
    return {
      ...i,
      name: prod?.name ?? "Không xác định",
      price: Number(i.price),
    };
  });

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return { items: mappedItems, loading, fetchItems };
};
