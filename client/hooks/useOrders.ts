"use client";
import { useState, useEffect, useCallback } from "react";

export interface Order {
  order_id: number;
  user_id: number;
  status: string;
  order_date: string;
}

const API_URL = "http://localhost/TechStore/server/index.php?route=orders";

export const useOrders = (role: "admin" | "customer" = "customer") => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    params.append("role", role);

    try {
      const res = await fetch(`${API_URL}&${params.toString()}`);
      const data: Order[] = await res.json();
      setOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [role]);

  const createOrder = useCallback(
    async (order: { user_id: number; status: string }) => {
      try {
        console.log("Creating order with payload:", order); // log payload gửi đi

        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(order),
        });

        console.log("Response status:", res.status);
        const data = await res.json();
        console.log("Response data:", data); // log dữ liệu server trả về

        if (data.success) fetchOrders();
        return data;
      } catch (err) {
        console.error("Error in createOrder:", err);
      }
    },
    [fetchOrders]
  );

  const updateOrder = useCallback(
    async (order_id: number, status: string) => {
      try {
        const res = await fetch(API_URL, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ order_id, status }),
        });
        const data = await res.json();
        if (data.success) fetchOrders();
        return data;
      } catch (err) {
        console.error(err);
      }
    },
    [fetchOrders]
  );

  const deleteOrder = useCallback(
    async (order_id: number) => {
      try {
        const res = await fetch(`${API_URL}&id=${order_id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data.success) fetchOrders();
        return data;
      } catch (err) {
        console.error(err);
      }
    },
    [fetchOrders]
  );

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  return {
    orders,
    loading,
    fetchOrders,
    createOrder,
    updateOrder,
    deleteOrder,
  };
};
