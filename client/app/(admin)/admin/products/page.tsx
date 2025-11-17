"use client";
import { useState, useEffect } from "react";
import { useProducts, Product } from "@/hooks/useProducts";
import ProductDashboard from "@/components/pages/adminProductPage/ProductDashboard";
import ProductForm from "@/components/pages/adminProductPage/ProductForm";
import ProductsTable from "@/components/pages/adminProductPage/ProductTable";
import ProductFilter from "@/components/pages/adminProductPage/ProductFilter";
import ProductAdvancedFilter from "@/components/pages/adminProductPage/ProductAdvancedFilter";


export default function ProductsControllerPage() {
  const { products, loading, createProduct, updateProduct, deleteProduct } = useProducts();

  const [filteredProducts, setFiltered] = useState<Product[]>([]);
  const [form, setForm] = useState<Omit<Product, "product_id">>({
    name: "",
    brand: "",
    category: "",
    price: 0,
    description: "",
    detail_1: "",
    detail_2: "",
    detail_3: "",
    detail_4: "",
    detail_5: "",
    image: "",
    stock: 0,
  });
  const [editId, setEditId] = useState<number | null>(null);

  const handleEdit = (p: Product) => {
    setForm({
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      description: p.description,
      detail_1: p.detail_1,
      detail_2: p.detail_2,
      detail_3: p.detail_3,
      detail_4: p.detail_4,
      detail_5: p.detail_5,
      image: p.image,
      stock: p.stock,
    });
    setEditId(p.product_id);
  };

  const handleDelete = async (id: number) => {
    await deleteProduct(id);
  };

  // ✅ Khi products thay đổi (load xong hoặc cập nhật), set lại filteredProducts
  useEffect(() => {
    setFiltered(products);
  }, [products]);

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <h1 className="text-3xl font-bold mb-6">Quản Lý Sản Phẩm</h1>

      <ProductDashboard products={products} />

      {/* Bộ lọc sản phẩm */}
      <ProductFilter products={products} setFiltered={setFiltered} />
      <ProductAdvancedFilter products={products} setFiltered={setFiltered} />
    
      {/* Form thêm / sửa */}
      <ProductForm
        form={form}
        setForm={setForm}
        editId={editId}
        setEditId={setEditId}
        createProduct={createProduct}
        updateProduct={updateProduct}
        products={products}
      />

      {/* Bảng sản phẩm */}
      <ProductsTable
        products={filteredProducts}
        loading={loading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}
