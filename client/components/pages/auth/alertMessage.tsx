"use client";
import React from "react";

interface Props {
  message: string;
  type?: "success" | "error";
}

const AlertMessage: React.FC<Props> = ({ message, type = "success" }) => {
  const color =
    type === "success"
      ? "bg-green-100 border-green-400 text-green-700"
      : "bg-red-100 border-red-400 text-red-700";
  return (
    <div className={`border px-4 py-3 rounded-lg mt-4 ${color}`}>
      <div className="flex items-center">
        <span className="mr-2">{type === "success" ? "✅" : "⚠️"}</span>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default AlertMessage;
