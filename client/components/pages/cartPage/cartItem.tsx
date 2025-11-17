"use client";
import React from "react";

interface CartItemProps {
  id: number;
  name: string;
  price: number;
  quantity: number;
  onUpdate: (id: number, change: number) => void;
  onRemove: (id: number) => void;
}

const CartItem: React.FC<CartItemProps> = ({
  id,
  name,
  price,
  quantity,
  onUpdate,
  onRemove,
}) => {
  return (
    <div className="flex justify-between items-center border-b pb-4 last:border-none">
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="text-gray-600">{price.toLocaleString()}₫</p>
      </div>
      <div className="flex items-center gap-3">
        <button onClick={() => onUpdate(id, -1)} className="px-3 py-1 bg-gray-200 rounded">
          -
        </button>
        <span>{quantity}</span>
        <button onClick={() => onUpdate(id, 1)} className="px-3 py-1 bg-gray-200 rounded">
          +
        </button>
        <button onClick={() => onRemove(id)} className="ml-4 text-red-600">
          Xóa
        </button>
      </div>
    </div>
  );
};

export default CartItem;
