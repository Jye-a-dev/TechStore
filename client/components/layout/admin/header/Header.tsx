import React from "react";

import HeaderMain from "./HeaderMain";

const AdminHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-50">
      <HeaderMain />
    </header>
  );
};

export default AdminHeader;