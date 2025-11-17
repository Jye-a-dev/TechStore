"use client";

interface ProductCardProps {
  name: string;
  desc: string;
  price: string;
  image?: string;
}

export default function ProductCard({ name, desc, price, image }: ProductCardProps) {
  return (
    <div className="bg-white/10 text-white rounded-2xl p-6 flex flex-col justify-between items-center text-center border-2 border-purple-400 hover:bg-white/20 transition w-full max-w-sm min-h-[480px]">
      <div className="flex flex-col items-center">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={name}
            className="w-full h-48 object-contain mb-4 rounded-lg bg-white/5"
          />
        ) : (
          <div className="w-full h-48 mb-4 rounded-lg bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
            No Image
          </div>
        )}
        <h4 className="text-lg font-semibold text-red-700 mb-2">{name}</h4>
        <p className="text-black text-2xl mb-2">Mô tả</p>
        <p className="text-justify text-gray-900 mb-4">{desc}</p>
      </div>

      <p className="text-xl font-bold text-blue-900 mt-auto">Giá: {price}</p>
    </div>
  );
}
