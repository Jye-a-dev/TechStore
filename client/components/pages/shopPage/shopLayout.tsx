"use client";

import { useState } from "react";
import CategoryFilter from "./categoryFilter";
import ProductGrid from "./productGrid";

export default function ShopLayout() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBrand, setSelectedBrand] = useState("all"); // state hãng
  const [selectedPrice, setSelectedPrice] = useState("all"); // state giá, nếu dùng

  const handleAddToCart = (name: string, price: number) => {
    console.log(`Thêm ${name} (${price}₫) vào giỏ.`);
  };

  return (
    <section
      id="shop"
      className="section-content pt-12 pb-24 md:pb-28 text-white 
                 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-8 text-center space-y-10">
        <h2 className="text-4xl font-bold mb-10">Cửa hàng</h2>

        <CategoryFilter
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          selectedBrand={selectedBrand}        // thêm
          onSelectBrand={setSelectedBrand}     // thêm
          selectedPrice={selectedPrice}        // nếu muốn filter theo giá
          onSelectPrice={setSelectedPrice}     // nếu muốn filter theo giá
        />

        <ProductGrid
          selected={selectedCategory}
          selectedBrand={selectedBrand}   // thêm để filter theo brand
          selectedPrice={selectedPrice}   // nếu dùng filter giá
          onAddToCart={handleAddToCart}
        />
      </div>
    </section>
  );
}
