import { useState, useEffect, useCallback } from "react";

export interface Product {
  product_id: number;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  detail_1: string;
  detail_2: string;
  detail_3: string;
  detail_4: string;
  detail_5: string;
  image: string;
  stock: number;
  priceFormatted?: string; // thêm field formatted
}

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL =
    "http://localhost/TechStore/server/routes/api.php?route=products";

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("vi-VN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);
  };

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(API_URL);
      const data: Product[] = await res.json();
      const formattedData = data.map((p) => ({
        ...p,
        priceFormatted: formatPrice(p.price),
      }));
      setProducts(formattedData);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  }, [API_URL]);

  const createProduct = async (product: Omit<Product, "product_id">) => {
    const payload = {
      ...product,
      description: product.description || "",
      detail_1: product.detail_1 || "",
      detail_2: product.detail_2 || "",
      detail_3: product.detail_3 || "",
      detail_4: product.detail_4 || "",
      detail_5: product.detail_5 || "",
      image: product.image || "",
    };

    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      fetchProducts();
    } catch (error) {
      console.error("Error creating product:", error);
    }
  };

  const updateProduct = async (
    id: number,
    product: Omit<Product, "product_id">
  ) => {
    const payload = {
      ...product,
      description: product.description ?? "",
      detail_1: product.detail_1 ?? "",
      detail_2: product.detail_2 ?? "",
      detail_3: product.detail_3 ?? "",
      detail_4: product.detail_4 ?? "",
      detail_5: product.detail_5 ?? "",
      image: product.image ?? "",
    };

    try {
      await fetch(`${API_URL}&product_id=${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      fetchProducts();
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  const deleteProduct = async (id: number) => {
    try {
      await fetch(`${API_URL}&product_id=${id}`, { method: "DELETE" });
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    loading,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    formatPrice,
  };
};
