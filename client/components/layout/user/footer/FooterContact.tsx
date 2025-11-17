import React from "react";

const socials = [
  { icon: "📘", href: "https://facebook.com/techstore", color: "hover:text-blue-400" },
  { icon: "📷", href: "https://www.instagram.com/", color: "hover:text-pink-400" },
  { icon: "🐦", href: "https://www.twitch.tv/jasontheween", color: "hover:text-blue-400" },
  { icon: "📺", href: "https://www.youtube.com/watch?v=1B4RnoJRuCM", color: "hover:text-red-400" },
];

const FooterContact: React.FC = () => {
  return (
    <div>
      <h4 className="text-lg font-semibold mb-4">Liên hệ</h4>
      <div className="space-y-3 text-gray-200">
        <div>
          <p className="text-sm mb-1">Hotline bán hàng:</p>
          <a href="tel:0123456789" className="text-blue-400 hover:text-blue-300 font-semibold">
            0123 456 789
          </a>
        </div>
        <div>
          <p className="text-sm mb-1">Hotline kỹ thuật:</p>
          <a href="tel:0987654321" className="text-blue-400 hover:text-blue-300 font-semibold">
            0987 654 321
          </a>
        </div>
        <div>
          <p className="text-sm mb-2">Theo dõi chúng tôi:</p>
          <div className="flex space-x-3 text-2xl">
            {socials.map((s, idx) => (
              <a
                key={idx}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={s.color}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterContact;