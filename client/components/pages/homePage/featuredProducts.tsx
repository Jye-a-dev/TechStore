"use client";

import React, { useMemo } from "react";
import ProductCard from "./productCard";
import { useProducts } from "@/hooks/useProducts";
import { motion } from "framer-motion";

const FeaturedProducts: React.FC = () => {
  const { products, loading } = useProducts();

  const featured = useMemo(() => {
    if (!products.length) return [];
    return [...products]
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
  }, [products]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-40 text-gray-200 text-lg animate-pulse">
        Đang tải sản phẩm nổi bật...
      </div>
    );

  if (!featured.length)
    return (
      <div className="flex justify-center items-center h-40 text-gray-200 text-lg">
        Không có sản phẩm nào để hiển thị.
      </div>
    );

  return (
    <section className="w-full py-20 bg-gradient-to-br from-indigo-100 via-white to-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl text-center text-indigo-700 mb-16 drop-shadow-sm"
        >
          🌟 Sản phẩm nổi bật 🌟
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {featured.map((p, index) => (
            <motion.div
              key={p.product_id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.2,
                type: "spring",
                stiffness: 80,
              }}
              whileHover={{
                scale: 1.05,
                rotate: 1,
                boxShadow: "0 12px 25px rgba(0,0,0,0.15)",
              }}
              className="rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300"
            >
              <ProductCard
                name={p.name}
                desc={p.description}
                price={`${p.priceFormatted}₫`}
                image={p.image}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
