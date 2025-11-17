"use client";
import React from "react";

export default function AdminPage() {
  return (
      <div className="container mx-auto px-3 py-4 space-y-8 bg-blue-100 p-1 rounded-2xl border-2 border-blue-300 m-2">
        <h1 className="text-4xl font-bold text-center mb-6">Hướng Dẫn Admin</h1>
        <p className="text-center text-gray-400 text-lg">
          Chào mừng Admin! Trang này cung cấp hướng dẫn cơ bản và nguyên tắc vận
          hành hệ thống.
        </p>

        <div className="space-y-6">
          <section className="bg-gray-800 text-white p-6 rounded-2xl shadow-md border border-purple-500/30">
            <h2 className="text-2xl font-semibold mb-2">
              1. Nguyên tắc quản lý
            </h2>
            <ul className="list-disc list-inside text-gray-300 space-y-1">
              <li>
                Luôn đảm bảo thông tin sản phẩm, đơn hàng và người dùng chính
                xác trước khi thay đổi.
              </li>
              <li>Tôn trọng quyền riêng tư và bảo mật dữ liệu khách hàng.</li>
              <li>
                Sử dụng hệ thống thống kê để ra quyết định dựa trên dữ liệu.
              </li>
              <li>Kiểm tra kỹ trước khi xóa bất kỳ dữ liệu nào.</li>
            </ul>
          </section>

          <section className="bg-gray-800 text-white p-6 rounded-2xl shadow-md border border-purple-500/30">
            <h2 className="text-2xl font-semibold mb-2">
              2. Cấu trúc hệ thống Admin
            </h2>
            <p className="text-gray-300 mb-2">
              Hệ thống được chia thành các module chính:
            </p>
            <ul className="list-decimal list-inside text-gray-300 space-y-1">
              <li>
                <strong>Quản lý sản phẩm:</strong> Thêm, sửa, xóa sản phẩm; cập
                nhật chi tiết, giá cả, hình ảnh và tồn kho.
              </li>
              <li>
                <strong>Quản lý đơn hàng:</strong> Xem trạng thái, xử lý đơn
                hàng, in hóa đơn, liên hệ khách hàng khi cần.
              </li>
              <li>
                <strong>Quản lý người dùng:</strong> Xem thông tin khách hàng và
                admin khác, phân quyền, reset mật khẩu.
              </li>
              <li>
                <strong>Thống kê & báo cáo:</strong> Doanh thu, sản phẩm bán
                chạy, phân tích hành vi khách hàng.
              </li>
            </ul>
          </section>

          <section className="bg-gray-800 text-white p-6 rounded-2xl shadow-md border border-purple-500/30">
            <h2 className="text-2xl font-semibold mb-2">3. Quy trình cơ bản</h2>
            <ol className="list-decimal list-inside text-gray-300 space-y-1">
              <li>
                Kiểm tra dữ liệu cần xử lý (sản phẩm, đơn hàng, người dùng).
              </li>
              <li>Thực hiện thao tác thêm/sửa/xóa theo module tương ứng.</li>
              <li>Đảm bảo dữ liệu đã được lưu và hiển thị chính xác.</li>
              <li>
                Kiểm tra các báo cáo, thống kê định kỳ để tối ưu hệ thống.
              </li>
            </ol>
          </section>
        </div>
      </div>
  );
}
