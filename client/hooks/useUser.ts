"use client";
import { useEffect, useState } from "react";

export interface User {
  user_id: number;
  name: string;
  email: string;
  role: string;
  created_at: string;
}

const API_URL = "http://localhost/TechStore/server/index.php?route=users";

export function useUser() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setUsers(data);
    setLoading(false);
  };

  const updateUser = async (id: number, data: Partial<User>) => {
    await fetch(API_URL, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: id, ...data }),
    });
    fetchUsers();
  };

  const deleteUser = async (id: number) => {
    await fetch(API_URL, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: id }),
    });
    fetchUsers();
  };

  useEffect(() => { fetchUsers(); }, []);

  return { users, loading, updateUser, deleteUser };
}
