import React from "react";
import Wave from "react-wavify";
import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterSupport from "./FooterSupport";
import FooterContact from "./FooterContact";
import FooterNewsletter from "./FooterNewsLetter";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-blue-700 text-white overflow-hidden">
      {/* Sóng động */}
      <div className="absolute top-0 left-0 w-full">
        <Wave
          fill="#ffffff33"
          paused={false}
          options={{
            height: 20,
            amplitude: 25,
            speed: 0.25,
            points: 3,
          }}
        />
      </div>

      {/* Nội dung chính */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <FooterBrand />
          <FooterLinks />
          <FooterSupport />
          <FooterContact />
          <FooterNewsletter />
        </div>
        <div className="border-t border-gray-200 mt-8 pt-8 text-center text-gray-200">
          <p>&copy; 2025 TechStore. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>

      {/* Sóng phía dưới */}
      <div className="absolute bottom-0 left-0 w-full rotate-180">
        <Wave
          fill="#ffffff22"
          paused={false}
          options={{
            height: 40,
            amplitude: 30,
            speed: 0.3,
            points: 4,
          }}
        />
      </div>
    </footer>
  );
};

export default Footer;
