"use client";
import React, { useState, Fragment } from "react";
import { Product } from "@/hooks/useProducts";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

interface Props {
  products: Product[];
  setFiltered: React.Dispatch<React.SetStateAction<Product[]>>;
}

export default function ProductAdvancedFilter({ products, setFiltered }: Props) {
  const [brandOrder, setBrandOrder] = useState<"asc" | "desc" | "">("");
  const [stockFilter, setStockFilter] = useState<"all" | "in" | "out">("all");

  const handleFilter = (
    order: "asc" | "desc" | "",
    stock: "all" | "in" | "out"
  ) => {
    let filtered = [...products];

    if (stock === "in") filtered = filtered.filter((p) => p.stock > 0);
    else if (stock === "out") filtered = filtered.filter((p) => p.stock === 0);

    if (order === "asc") filtered.sort((a, b) => a.brand.localeCompare(b.brand));
    else if (order === "desc")
      filtered.sort((a, b) => b.brand.localeCompare(a.brand));

    setFiltered(filtered);
  };

  const selectBrandOrder = (value: "asc" | "desc" | "") => {
    setBrandOrder(value);
    handleFilter(value, stockFilter);
  };

  const selectStockFilter = (value: "all" | "in" | "out") => {
    setStockFilter(value);
    handleFilter(brandOrder, value);
  };

  return (
    <div className="mb-6 flex flex-wrap items-center gap-4 ml-4">
      {/* Dropdown sắp xếp theo hãng */}
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button className="inline-flex w-40 justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
            Sắp xếp hãng
            <ChevronDownIcon className="h-5 w-5 ml-2" aria-hidden="true" />
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute left-0 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div className="py-1">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectBrandOrder("asc")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    A → Z
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectBrandOrder("desc")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    Z → A
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectBrandOrder("")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    Mặc định
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>

      {/* Dropdown lọc theo số lượng */}
      <Menu as="div" className="relative inline-block text-left">
        <div>
          <Menu.Button className="inline-flex w-40 justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50">
            Lọc số lượng
            <ChevronDownIcon className="h-5 w-5 ml-2" aria-hidden="true" />
          </Menu.Button>
        </div>
        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Menu.Items className="absolute left-0 mt-2 w-40 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
            <div className="py-1">
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectStockFilter("all")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    Tất cả
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectStockFilter("in")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    Còn hàng
                  </button>
                )}
              </Menu.Item>
              <Menu.Item>
                {({ active }) => (
                  <button
                    onClick={() => selectStockFilter("out")}
                    className={`${
                      active ? "bg-gray-100" : ""
                    } block w-full px-4 py-2 text-sm text-left`}
                  >
                    Hết hàng
                  </button>
                )}
              </Menu.Item>
            </div>
          </Menu.Items>
        </Transition>
      </Menu>
    </div>
  );
}
