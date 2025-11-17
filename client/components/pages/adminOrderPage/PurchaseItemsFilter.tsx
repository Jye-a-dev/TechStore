"use client";
import { ChangeEvent } from "react";

interface Props {
  filterId: string;
  filterName: string;
  filterQty: string;
  setFilterId: (val: string) => void;
  setFilterName: (val: string) => void;
  setFilterQty: (val: string) => void;
}

export default function PurchaseItemsFilter({
  filterId,
  filterName,
  filterQty,
  setFilterId,
  setFilterName,
  setFilterQty,
}: Props) {
  return (
    <div className="flex gap-2 mb-2">
      <input
        type="text"
        placeholder="Id"
        className="border p-1 rounded w-24"
        value={filterId}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterId(e.target.value)}
      />
      <input
        type="text"
        placeholder="Tên"
        className="border p-1 rounded w-40"
        value={filterName}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Số lượng"
        className="border p-1 rounded w-24"
        value={filterQty}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setFilterQty(e.target.value)}
      />
    </div>
  );
}
