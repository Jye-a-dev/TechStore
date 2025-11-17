"use client";
import React from "react";
import { Product } from "@/hooks/useProducts";

interface Props {
  products: Product[];
  setFiltered: React.Dispatch<React.SetStateAction<Product[]>>;
}

export default function ProductFilter({ products, setFiltered }: Props) {
  const handleFilter = (e: React.ChangeEvent<HTMLInputElement>) => {
    const keyword = e.target.value.toLowerCase().trim();
    if (!keyword) setFiltered(products);
    else {
      const filtered = products.filter((p) =>
        p.name.toLowerCase().includes(keyword)
      );
      setFiltered(filtered);
    }
  };

  return (
    <div className="mb-6 flex items-center ml-4 gap-2">
      <input
        type="text"
        placeholder="Tìm theo tên sản phẩm..."
        onChange={handleFilter}
        className="border p-2 rounded w-full md:w-1/2"
      />
    </div>
  );
}
