import React from "react";

const contactInfo = [
  {
    icon: "📍",
    text: "123 Nguyễn Huệ, Q1, TP.HCM",
  },
  {
    icon: "📞",
    text: "0123 456 789",
    href: "tel:0123456789",
  },
  {
    icon: "✉️",
    text: "support@techstore.vn",
    href: "mailto:support@techstore.vn",
  },
];

const FooterBrand: React.FC = () => {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-4">TechStore</h3>
      <p className="text-gray-200 mb-4">
        Cửa hàng công nghệ uy tín hàng đầu Việt Nam
      </p>
      <div className="space-y-2 text-sm text-gray-200">
        {contactInfo.map((item, index) => (
          <div key={index} className="flex items-center">
            <span className="mr-2">{item.icon}</span>
            {item.href ? (
              <a href={item.href} className="hover:text-blue-200">
                {item.text}
              </a>
            ) : (
              <span>{item.text}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FooterBrand;
