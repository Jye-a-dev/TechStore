"use client";

import { useMemo } from "react";
import { useProducts } from "@/hooks/useProducts";

const categories = [
  { id: "all", label: "Tất cả" },
  { id: "smartphone", label: "Smartphone" },
  { id: "laptop", label: "Laptop" },
  { id: "tablet", label: "Máy tính bảng" },
  { id: "headphone", label: "Tai nghe" },
  { id: "smartwatch", label: "Đồng hồ thông minh" },
  { id: "accessory", label: "Phụ kiện" },
];

const priceFilters = [
  { id: "all", label: "Tất cả" },
  { id: "under1m", label: "Dưới 1 triệu" },
  { id: "1m-5m", label: "1 - 5 triệu" },
  { id: "5m-10m", label: "5 - 10 triệu" },
  { id: "above10m", label: "Trên 10 triệu" },
];

interface CategoryFilterProps {
  selectedCategory: string;
  onSelectCategory: (id: string) => void;
  selectedPrice?: string;
  onSelectPrice?: (id: string) => void;
  selectedBrand?: string;
  onSelectBrand?: (id: string) => void;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  selectedPrice,
  onSelectPrice,
  selectedBrand,
  onSelectBrand,
}: CategoryFilterProps) {
  const { products } = useProducts();

  // Lấy danh sách hãng duy nhất từ products
  const brands = useMemo(() => {
    const uniqueBrands = Array.from(new Set(products.map((p) => p.brand)));
    return ["all", ...uniqueBrands];
  }, [products]);

  return (
    <div className="flex flex-col items-center gap-4 mb-8 w-full">
      {/* Filter theo danh mục (button) */}
      <div className="flex flex-wrap justify-center gap-5 bg-white/20 w-auto p-2 rounded-2xl">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelectCategory(c.id)}
            className={`px-4 py-2 rounded-full text-white transition cursor-pointer
              ${
                selectedCategory === c.id
                  ? "bg-blue-900"
                  : "bg-blue-300 hover:bg-blue-400"
              }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Filter theo giá & hãng cùng hàng */}
      <div className="flex flex-wrap justify-center gap-4 w-full max-w-md">
        {onSelectPrice && (
          <select
            value={selectedPrice}
            onChange={(e) => onSelectPrice(e.target.value)}
            className="bg-white/20 text-white px-2 py-2 border-2 border-blue-800 rounded-2xl w-1/2 cursor-pointer"
          >
            {priceFilters.map((p) => (
              <option
                key={p.id}
                value={p.id}
                className="p-2 border-2 border-blue-800 text-blue-900 cursor-pointer"
              >
                {p.label}
              </option>
            ))}
          </select>
        )}

        {onSelectBrand && (
          <select
            value={selectedBrand}
            onChange={(e) => onSelectBrand(e.target.value)}
            className="bg-white/20 text-white px-2 py-2 border-2 border-blue-800 rounded-2xl w-1/2 cursor-pointer"
          >
            {brands.map((b) => (
              <option
                key={b}
                value={b}
                className="p-2 border-2 border-blue-800 text-blue-900 cursor-pointer"
              >
                {b === "all" ? "Tất cả hãng" : b}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
