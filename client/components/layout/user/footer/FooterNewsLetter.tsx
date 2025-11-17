import React, { useState } from "react";
import { Dialog } from "@headlessui/react";

const FooterNewsletter: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(true);
  };

  return (
    <div className="flex flex-col items-center text-center border-2 border-white p-4 rounded-lg">
      <h4 className="text-lg font-semibold mb-4">Đăng ký nhận tin</h4>
      <p className="text-gray-200 text-sm mb-4 max-w-sm">
        Nhận thông tin khuyến mãi và sản phẩm mới nhất
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col items-center space-y-3 w-full max-w-xs">
        <input
          type="email"
          placeholder="Nhập email của bạn"
          className="newsletter-input w-full px-3 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          className="cursor-pointer bg-blue-400 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Đăng ký
        </button>
      </form>
      <p className="text-xs text-gray-200 mt-3">
        Chúng tôi cam kết bảo mật thông tin của bạn
      </p>

      {/* Dialog */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        <div className="fixed inset-0 flex items-center justify-center">
          <Dialog.Panel className="bg-white p-6 rounded-lg shadow-lg text-center">
            <Dialog.Title className="text-lg font-bold">Đăng ký thành công 🎉</Dialog.Title>
            <Dialog.Description className="mt-2 text-gray-600">
              Cảm ơn bạn đã đăng ký nhận tin từ TechStore.
            </Dialog.Description>
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Đóng
            </button>
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  );
};

export default FooterNewsletter;
