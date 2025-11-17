"use client";
import Image from "next/image";
import { Product } from "@/hooks/useProducts";
import { columns } from "./ProductColumns";
interface Props {
  products: Product[];
  loading: boolean;
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
}

export default function ProductsTable({ products, loading, onEdit, onDelete }: Props) {
  if (loading) return <p>Đang tải...</p>;
  if (!products.length) return <p>Chưa có sản phẩm nào.</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
      <table className="w-full border-collapse min-w-[700px]">
        <thead>
          <tr className="bg-gray-100">
            {columns.map((c) => (
              <th key={c.key} className="border px-4 py-2">
                {c.label}
              </th>
            ))}
            <th className="border px-4 py-2">Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => {
            const validImage =
              p.image && (p.image.startsWith("http://") || p.image.startsWith("https://"));
            return (
              <tr key={p.product_id} className="hover:bg-blue-100">
                <td className="border px-4 py-2">
                  {validImage ? (
                    <Image
                      src={p.image!}
                      alt={p.name}
                      width={64}
                      height={64}
                      className="object-cover rounded"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 flex items-center justify-center rounded text-gray-500 text-xs">
                      No image
                    </div>
                  )}
                </td>

                <td className="border px-4 py-2">{p.name || "-"}</td>
                <td className="border px-4 py-2 text-center">{p.category || "-"}</td>
                <td className="border px-4 py-2 text-center">{p.brand || "-"}</td>
                <td className="border px-4 py-2 text-center">{p.price.toLocaleString()}₫</td>
                <td className="border px-4 py-2 text-center">{p.stock}</td>

                <td className="border px-4 py-2 space-x-4 ml-3 ">
                  <button
                    onClick={() => onEdit(p)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-800 transition cursor-pointer"
                  >
                    Sửa
                  </button>
                  <button
                    onClick={() => onDelete(p.product_id)}
                    className="bg-red-500 text-white px-2 ml-4 py-1 rounded hover:bg-red-700 transition cursor-pointer"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
