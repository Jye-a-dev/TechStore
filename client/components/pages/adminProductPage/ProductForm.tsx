"use client";
import { useEffect } from "react";
import { Product } from "@/hooks/useProducts";

interface Props {
  form: Omit<Product, "product_id">;
  setForm: React.Dispatch<React.SetStateAction<Omit<Product, "product_id">>>;
  editId: number | null;
  setEditId: React.Dispatch<React.SetStateAction<number | null>>;
  createProduct: (p: Omit<Product, "product_id">) => Promise<void>;
  updateProduct: (id: number, p: Omit<Product, "product_id">) => Promise<void>;
  products: Product[];
}

export default function ProductForm({
  form,
  setForm,
  editId,
  setEditId,
  createProduct,
  updateProduct,
  products,
}: Props) {
  const fields = [
    { id: "name", label: "Tên sản phẩm", type: "text", required: true },
    { id: "brand", label: "Thương hiệu", type: "text", required: true },
    {
      id: "category",
      label: "Danh mục",
      type: "select",
      options: [
        { value: "", text: "Chọn danh mục" },
        { value: "smartphone", text: "Điện thoại" },
        { value: "laptop", text: "Laptop" },
        { value: "tablet", text: "Máy tính bảng" },
        { value: "headphone", text: "Tai nghe" },
        { value: "smartwatch", text: "Đồng hồ thông minh" },
        { value: "accessory", text: "Phụ kiện" },
      ],
      required: true,
    },
    { id: "price", label: "Giá", type: "number", required: true },
    { id: "stock", label: "Số lượng", type: "number", required: true },
    { id: "image", label: "URL ảnh", type: "text" },
    { id: "description", label: "Mô tả", type: "textarea" },
    { id: "detail_1", label: "Chi tiết 1", type: "textarea" },
    { id: "detail_2", label: "Chi tiết 2", type: "textarea" },
    { id: "detail_3", label: "Chi tiết 3", type: "textarea" },
    { id: "detail_4", label: "Chi tiết 4", type: "textarea" },
    { id: "detail_5", label: "Chi tiết 5", type: "textarea" },
  ];

  // Fill form khi editId thay đổi và products đã load xong
  useEffect(() => {
    if (editId !== null && products && products.length > 0) {
      const product = products.find((p) => p.product_id === editId);
      if (product) {
        setForm({
          name: product.name || "",
          brand: product.brand || "",
          category: product.category || "",
          price: product.price || 0,
          stock: product.stock || 0,
          description: product.description || "",
          image: product.image || "",
          detail_1: product.detail_1 || "",
          detail_2: product.detail_2 || "",
          detail_3: product.detail_3 || "",
          detail_4: product.detail_4 || "",
          detail_5: product.detail_5 || "",
        });
      }
    }
  }, [editId, products, setForm]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const safeForm = {
      ...form,
      description: form.description ?? "",
      detail_1: form.detail_1 ?? "",
      detail_2: form.detail_2 ?? "",
      detail_3: form.detail_3 ?? "",
      detail_4: form.detail_4 ?? "",
      detail_5: form.detail_5 ?? "",
      image: form.image ?? "",
    };

    if (editId) await updateProduct(editId, safeForm);
    else await createProduct(safeForm);

    setForm({
      name: "",
      brand: "",
      category: "",
      price: 0,
      stock: 0,
      description: "",
      image: "",
      detail_1: "",
      detail_2: "",
      detail_3: "",
      detail_4: "",
      detail_5: "",
    });
    setEditId(null);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 bg-white p-6 rounded-lg shadow"
    >
      {fields.map((f) => {
        if (f.type === "textarea") {
          return (
            <div
              key={f.id}
              className="flex flex-col col-span-1 md:col-span-2 lg:col-span-3"
            >
              <label htmlFor={f.id} className="font-medium text-sm mb-1">
                {f.label}
              </label>
              <textarea
                id={f.id}
                value={form[f.id as keyof typeof form] ?? ""}
                onChange={handleChange}
                className="border p-2 rounded"
              />
            </div>
          );
        }

        if (f.type === "select") {
          return (
            <div key={f.id} className="flex flex-col">
              <label htmlFor={f.id} className="font-medium text-sm mb-1">
                {f.label}
              </label>
              <select
                id={f.id}
                value={form[f.id as keyof typeof form] ?? ""}
                onChange={handleChange}
                className="border p-2 rounded"
                required={f.required}
              >
                {f.options!.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.text}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        return (
          <div key={f.id} className="flex flex-col">
            <label htmlFor={f.id} className="font-medium text-sm mb-1">
              {f.label}
            </label>
            <input
              id={f.id}
              type={f.type}
              value={form[f.id as keyof typeof form] ?? ""}
              onChange={handleChange}
              className="border p-2 rounded"
              required={f.required}
              min={f.type === "number" ? 0 : undefined}
            />
          </div>
        );
      })}

      <button
        type="submit"
        className="bg-blue-600 text-white py-2 px-4 rounded col-span-1 md:col-span-2 lg:col-span-1 mt-4"
      >
        {editId ? "Cập nhật" : "Thêm"}
      </button>
    </form>
  );
}
