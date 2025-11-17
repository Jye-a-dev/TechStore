"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutHero() {
  const links = [
    "Open roles",
    "Internship program",
    "Our values",
    "Meet our leadership",
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
      {/* ✅ Background Image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=2830&h=1500&q=80"
          alt="Tech Team"
          fill
          className="object-cover object-right md:object-center"
          priority
        />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-white">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-semibold sm:text-7xl"
        >
          About Us
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-8 text-justify p-3 text-lg text-gray-200 bg-black/50 rounded-lg leading-relaxed"
        >
          Chúng tôi là nhóm gồm hai sinh viên năm hai, cùng phát triển những dự án sáng tạo và thân thiện với người dùng. <br />
          Chúng tôi đang thực hiện các đồ án học tập và rèn luyện kỹ năng qua những dự án thực tế. <br />
          Hãy cùng nhau phát triển và tạo nên những điều tuyệt vời!
        </motion.p>

        {/* 🌈 Animated Links */}
        <motion.div
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 md:flex gap-8 font-semibold"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { staggerChildren: 0.15 },
            },
          }}
        >
          {links.map((item, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ scale: 1.05, x: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#"
                className="relative inline-block text-gray-100 hover:text-blue-800 transition-colors duration-300"
              >
                {item} →
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-cyan-400 transition-all duration-500 group-hover:w-full" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
