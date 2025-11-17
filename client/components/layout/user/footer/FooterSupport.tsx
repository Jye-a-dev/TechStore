import React from "react";

const supportLinks = [
  { label: "Bảo hành", href: "#" },
  { label: "Đổi trả", href: "#" },
  { label: "FAQ", href: "#" },
  { label: "Hướng dẫn mua hàng", href: "#" },
];

const FooterSupport: React.FC = () => {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-4">Hỗ trợ</h4>
      <ul className="space-y-2 text-gray-200">
        {supportLinks.map((link, idx) => (
          <li key={idx}>
            <a href={link.href} className="hover:text-blue-400">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterSupport;