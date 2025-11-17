import React from "react";

import HeaderMain from "./HeaderMain";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50">
      <HeaderMain />
    </header>
  );
};

export default Header;