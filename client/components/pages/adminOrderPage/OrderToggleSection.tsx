/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Tab } from "@headlessui/react";
import OrdersTable from "./OrdersTable";
import CreateOrderForm from "./CreateOrderForm";
import AddItemForm from "./AddItemForm";
import PurchaseItemsTable from "./PurchaseItemsTable";

export default function OrderToggleSection({
  orders,
  users,
  loadingOrders,
  selectedOrderId,
  setSelectedOrderId,
  onStatusChange,
  onDeleteOrder,
  newOrder,
  setNewOrder,
  onCreateOrder,
  newItem,
  setNewItem,
  onAddItem,
  itemsWithName,
  updateItem,
  products,
}: any) {
  return (
    <div className="flex-1">
      <Tab.Group>
        <Tab.List className="flex space-x-2 bg-gray-100 p-1 rounded-xl shadow-sm ">
          {["Orders", "Items"].map((tab) => (
            <Tab
              key={tab}
              className={({ selected }) =>
                `w-full rounded-lg py-2.5 text-sm font-medium leading-5 text-center 
                 transition-colors duration-150 ${
                   selected
                     ? "bg-blue-600 text-white shadow"
                     : "text-gray-700 hover:bg-gray-200"
                 }`
              }
            >
              {tab}
            </Tab>
          ))}
        </Tab.List>

        <Tab.Panels className="mt-4">
          {/* TAB 1: Orders */}
          <Tab.Panel
            className="rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-sm"
          >
            <OrdersTable
              orders={orders}
              users={users}
              loading={loadingOrders}
              selectedOrderId={selectedOrderId}
              onSelectOrder={setSelectedOrderId}
              onStatusChange={onStatusChange}
              onDeleteOrder={onDeleteOrder}
            />
            <CreateOrderForm
              newOrder={newOrder}
              setNewOrder={setNewOrder}
              users={users}
              onCreateOrder={onCreateOrder}
            />
          </Tab.Panel>

          {/* TAB 2: Items */}
          <Tab.Panel
            className="rounded-xl bg-white p-4 ring-1 ring-gray-200 shadow-sm"
          >
            <AddItemForm
              newItem={newItem}
              setNewItem={setNewItem}
              orders={orders}
              products={products}
              users={users}
              onAddItem={onAddItem}
            />
            <PurchaseItemsTable items={itemsWithName} onUpdate={updateItem} />
          </Tab.Panel>
        </Tab.Panels>
      </Tab.Group>
    </div>
  );
}
