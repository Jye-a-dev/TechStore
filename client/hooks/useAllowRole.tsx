"use client";

import React, { useEffect, useState } from "react";
import { useUserRole } from "@/hooks/useUserRole";

type AllowedRoles = "admin" | "customer" | "guest";

interface AllowRoleProps {
  roles: AllowedRoles[]; // các role được phép ở lại
  children: React.ReactNode;
}

const AllowRole: React.FC<AllowRoleProps> = ({ roles, children }) => {
  const { role: currentRole, refreshRole } = useUserRole();
  const [roleLoaded, setRoleLoaded] = useState(false);

  useEffect(() => {
    const roleFromStorage = refreshRole() as AllowedRoles;
    if (roleFromStorage) {
      setRoleLoaded(true);
    }
  }, [refreshRole]);

  // placeholder khi chưa xác định role
  if (!roleLoaded) return <div className="w-full h-screen" />;

  // role xác định nhưng không được phép
  if (currentRole && !roles.includes(currentRole)) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-red-600 text-lg font-semibold">
        Không có quyền truy cập
      </div>
    );
  }

  // role hợp lệ
  return <>{children}</>;
};

export default AllowRole;
