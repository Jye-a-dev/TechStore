"use client";
import { useState, Fragment } from "react";
import { Transition } from "@headlessui/react";
import DashboardOrders from "@/components/pages/dashboardPage/DashboardOrders";
import DashboardProducts from "@/components/pages/dashboardPage/DashboardProducts";
import DashboardUsers from "@/components/pages/dashboardPage/DashboardUsers";
import DashboardPurchaseItems from "@/components/pages/dashboardPage/DashboardPurchaseItems";

export default function DashBoardPage() {
  const [open, setOpen] = useState<string | null>(null);

  const panels = [
    { id: "users", label: "Người dùng", component: <DashboardUsers /> },
    { id: "products", label: "Sản phẩm", component: <DashboardProducts /> },
    { id: "orders", label: "Đơn hàng", component: <DashboardOrders /> },
    { id: "purchases", label: "Chi tiết mua hàng", component: <DashboardPurchaseItems /> },
  ];

  return (
    <div className="p-3 bg-blue-100">
      <h1 className="text-3xl font-semibold mb-6 text-center text-blue-900">Dashboard</h1>

      {/* Grid 4 nút nhỏ gọn */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center bg-blue-200 p-2 rounded-2xl border-2 border-white">
        {panels.map((p) => (
          <button
            key={p.id}
            onClick={() => setOpen(open === p.id ? null : p.id)}
            className={`w-28 h-28 sm:w-32 sm:h-32 p-1 rounded-xl border border-gray-300 text-center text-base font-medium cursor-pointer
            transition-all duration-300 ease-in-out flex items-center justify-center
            hover:scale-105 hover:bg-blue-600 hover:text-white
            ${open === p.id ? "bg-blue-600 text-white shadow-lg" : "bg-white"}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Animation mở component */}
      <div className="mt-8 space-y-6">
        {panels.map((p) => (
          <Transition
            key={p.id}
            as={Fragment}
            show={open === p.id}
            enter="transition-opacity duration-300"
            enterFrom="opacity-0 -translate-y-4"
            enterTo="opacity-100 translate-y-0"
            leave="transition-opacity duration-200"
            leaveFrom="opacity-100 translate-y-0"
            leaveTo="opacity-0 -translate-y-4"
          >
            <div className="p-4 rounded-xl border border-gray-200 shadow-sm bg-white">
              {p.component}
            </div>
          </Transition>
        ))}
      </div>
    </div>
  );
}
