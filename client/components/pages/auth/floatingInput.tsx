import React from "react";

interface Props {
  id: string;
  label: string;
  type: string;
  required?: boolean;
  value?: string; // thêm
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void; // thêm
}

export default function FloatingInput({
  id,
  label,
  type,
  required,
  value,
  onChange,
}: Props) {
  return (
    <div className="relative">
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        className="peer block w-full px-3 pt-5 pb-2 border rounded focus:outline-none focus:ring-1 focus:ring-indigo-500"
      />
      <label
        htmlFor={id}
        className="absolute left-3 top-2 text-gray-500 text-sm transition-all 
                   peer-placeholder-shown:top-5 peer-placeholder-shown:text-base 
                   peer-placeholder-shown:text-gray-400"
      >
        {label}
      </label>
    </div>
  );
}
