"use client";
import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
      <Image
        src="/b5a1a7e1-fcc6-4b20-a3d5-960f4f5edd73.jpg"
        alt="Tech Team"
        fill
        className="object-cover object-center opacity-50 -z-10"
      />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center text-white">
        <h2 className="text-5xl font-bold sm:text-6xl">Liên hệ & Hỗ trợ</h2>
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto">
          Chúng tôi luôn sẵn sàng hỗ trợ bạn mọi lúc mọi nơi.
        </p>
      </div>
    </section>
  );
}
