"use client";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";

interface CartModalProps {
  open: boolean;
  message: string;
  onClose: () => void;
}

const CartModal: React.FC<CartModalProps> = ({ open, message, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <DialogPanel className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-lg">
          <DialogTitle className="text-lg font-semibold mb-3 text-center">Thông báo</DialogTitle>
          <p className="text-center text-gray-700 mb-4">{message}</p>
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
          >
            Đóng
          </button>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default CartModal;
