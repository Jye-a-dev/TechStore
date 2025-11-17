"use client";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";

interface Props {
  onSearch: (value: string) => void;
  onAddUser: () => void;
}

export default function UserSearchBar({ onSearch, onAddUser }: Props) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex-1 max-w-md">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tìm kiếm người dùng
          </label>
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm theo tên, email hoặc vai trò..."
              onChange={(e) => onSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
          </div>
        </div>

        <button
          onClick={onAddUser}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium flex items-center gap-2"
        >
          <PlusIcon className="w-5 h-5" />
          Thêm Người Dùng
        </button>
      </div>
    </div>
  );
}
