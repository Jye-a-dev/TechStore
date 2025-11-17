"use client";

const info = [
  ["📍", "Địa chỉ", "69/68 Đặng Thùy Trâm, P. 13, Q. Bình Thạnh, TP. HCM"],
  ["📞", "Điện thoại", "0123 456 789"],
  ["📧", "Email", "support@tech_store.vn"],
  ["⏰", "Giờ làm việc", "Thứ 2 - Chủ nhật: 8:00 - 22:00"],
];

export default function ContactInfo() {
  return (
    <div>
      <h3 className="text-2xl font-semibold mb-6">Thông tin liên hệ</h3>
      <div className="space-y-6">
        {info.map(([icon, title, text]) => (
          <div key={title} className="flex items-start space-x-4">
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full">{icon}</div>
            <div>
              <h4 className="font-semibold">{title}</h4>
              <p className="text-gray-600">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
