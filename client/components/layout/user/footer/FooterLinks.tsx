import React from "react";

const productLinks = [
  { label: "Smartphone", href: "#" },
  { label: "Laptop", href: "#" },
  { label: "Phụ kiện", href: "#" },
  { label: "Khuyến mãi", href: "#" },
];

const FooterLinks: React.FC = () => {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-4">Sản phẩm</h4>
      <ul className="space-y-2 text-gray-200">
        {productLinks.map((link, idx) => (
          <li key={idx}>
            <a href={link.href} className="hover:text-blue-200">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;