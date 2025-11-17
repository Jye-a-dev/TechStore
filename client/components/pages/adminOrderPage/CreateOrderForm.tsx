"use client";
import { useUser } from "@/hooks/useUser";

interface Props {
  newOrder: { user_id: number; status: string };
  setNewOrder: React.Dispatch<React.SetStateAction<{ user_id: number; status: string }>>;
  users: ReturnType<typeof useUser>["users"];
  onCreateOrder: () => void;
}

export default function CreateOrderForm({ newOrder, setNewOrder, users, onCreateOrder }: Props) {
  return (
    <div className="mb-6 p-4 border rounded">
      <h2 className="text-xl font-semibold mb-2">Tạo đơn hàng mới</h2>
      <div className="flex gap-2 items-center flex-wrap">
        <select
          value={newOrder.user_id}
          onChange={(e) => setNewOrder({ ...newOrder, user_id: Number(e.target.value) })}
          className="border p-2 rounded"
        >
          <option value={0}>Chọn user</option>
          {users.map((user) => (
            <option key={user.user_id} value={user.user_id}>
              {user.name} ({user.email})
            </option>
          ))}
        </select>

        <select
          value={newOrder.status}
          onChange={(e) => setNewOrder({ ...newOrder, status: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>

        <button
          onClick={onCreateOrder}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Tạo
        </button>
      </div>
    </div>
  );
}
