"use client";
import Image from "next/image";
import { Transition } from "@headlessui/react";

const members = [
  {
    name: "Nguyễn Việt Duy Khoa",
    role: "Nhóm Trưởng",
    color: "bg-blue-600 text-blue-600",
    desc: "Fullstack - Next Js, Typescript, Tailwind CSS, PHP",
    image: "/Khoa.png",
  },
  {
    name: "Lâm Hữu Lộc",
    role: "Thành viên",
    color: "bg-purple-600 text-purple-600",
    desc: "Backend - PHP, MySQL",
    image: "/Loc.jpg",
  },
  {
    name: "Nguyễn Lê Hoàng",
    role: "Thành viên",
    color: "bg-green-600 text-green-600",
    desc: "Frontend - HTML, CSS, JS",
    image: "/Hoang.jpg",
  },
];

export default function TeamSection() {
  return (
    <section className="max-w-7xl mx-auto mb-16 px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h3 className="text-3xl font-bold text-center mb-4">Đội Ngũ Thực Hiện</h3>
        <p className="text-gray-600 text-center mb-12">
          Những người phát triển TechStore
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-blue-200/20 p-2 rounded-2xl">
          {members.map((m, i) => (
            <div
              key={i}
              className="text-center border-2 border-cyan-600 p-4 rounded-2xl hover:shadow-lg transition"
            >
              <div className="w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-cyan-500 shadow-md">
                <Transition
                  as="div"
                  show
                  appear
                  enter="transition-opacity duration-500"
                  enterFrom="opacity-0"
                  enterTo="opacity-100"
                >
                  <Image
                    src={m.image}
                    alt={m.name}
                    width={96}
                    height={96}
                    className="object-cover w-full h-full"
                  />
                </Transition>
              </div>

              <h4 className="text-xl font-semibold mb-2 mt-4">{m.name}</h4>
              <p className={`${m.color.split(" ")[1]} font-medium mb-3`}>
                {m.role}
              </p>
              <p className="text-gray-600 text-sm">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
