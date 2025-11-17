"use client";

export default function WhyChooseUs() {
  return (
    <section className="max-w-7xl mx-auto my-16 px-6 lg:px-8">
      <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-2xl">
        <h4 className="text-xl font-semibold mb-4">Tại sao chọn TechStore?</h4>
        <ul className="space-y-3">
          <li className="flex items-center">
            <span className="text-green-500 mr-3">✓</span>Sản phẩm chính hãng 100%
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-3">✓</span>Bảo hành toàn diện
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-3">✓</span>Giao hàng nhanh chóng
          </li>
          <li className="flex items-center">
            <span className="text-green-500 mr-3">✓</span>Hỗ trợ 24/7
          </li>
        </ul>
      </div>
    </section>
  );
}
