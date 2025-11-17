"use client";
import { useState } from "react";
import { useUser, User } from "@/hooks/useUser";
import UserSearchBar from "@/components/pages/adminUserPage/UserSearchBar";
import UserTable from "@/components/pages/adminUserPage/UserTable";
import UserModal from "@/components/pages/adminUserPage/UserModal";
import UserDeleteModal from "@/components/pages/adminUserPage/UserDeleteModal";

export default function UsersControllerPage() {
  const { users, loading, updateUser, deleteUser } = useUser();
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleSave = async (data: Partial<User>) => {
    if (selectedUser) {
      await updateUser(selectedUser.user_id, data);
    }
    setIsModalOpen(false);
  };

  const handleDelete = async () => {
    if (selectedUser) {
      await deleteUser(selectedUser.user_id);
    }
    setIsDeleteOpen(false);
  };

  const filtered = users.filter((u) =>
    [u.name, u.email, u.role].some((field) =>
      field.toLowerCase().includes(search.toLowerCase())
    )
  );

  return (
    <div className="p-6 space-y-6">
      <UserSearchBar
        onSearch={setSearch}
        onAddUser={() => {
          setSelectedUser(null);
          setIsModalOpen(true);
        }}
      />

      {loading ? (
        <p>Đang tải dữ liệu...</p>
      ) : (
        <UserTable
          users={filtered}
          onEdit={(u) => {
            setSelectedUser(u);
            setIsModalOpen(true);
          }}
          onDelete={(u) => {
            setSelectedUser(u);
            setIsDeleteOpen(true);
          }}
        />
      )}

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingUser={selectedUser}
      />

      <UserDeleteModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
