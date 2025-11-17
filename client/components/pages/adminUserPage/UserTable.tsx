"use client";
import { User } from "@/hooks/useUser";

interface Props {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

export default function UserTable({ users, onEdit, onDelete }: Props) {
  if (!users.length)
    return (
      <div className="text-center py-12 text-gray-400 text-lg">
        Không tìm thấy người dùng nào
      </div>
    );

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {["ID", "Tên", "Email", "Vai Trò", "Ngày Tạo", "Thao Tác"].map(
                (head) => (
                  <th
                    key={head}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  >
                    {head}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-900 mb-2">
            {users.map((u) => (
              <tr key={u.user_id}>
                <td className="px-6 py-4">{u.user_id}</td>
                <td className="px-6 py-4">{u.name}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4 capitalize">{u.role}</td>
                <td className="px-6 py-4">{u.created_at || "-"}</td>
                <td className="px-6 py-4 space-x-3">
                  <button
                    onClick={() => onEdit(u)}
                    className="text-green-600 hover:text-green-800 cursor-pointer"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => onDelete(u)}
                    className="text-red-600 hover:text-red-800 cursor-pointer"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
