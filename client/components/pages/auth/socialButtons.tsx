"use client";
import React from "react";
import { FaFacebook, FaGoogle } from "react-icons/fa";

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: FaFacebook,
    color: "text-blue-600",
  },
  {
    name: "Google",
    href: "https://www.google.com/",
    icon: FaGoogle,
    color: "text-red-500",
  },
];

const SocialButtons = () => (
  <div className="grid grid-cols-2 gap-4 mt-4">
    {socials.map(({ name, href, icon: Icon, color }) => (
      <a
        key={name}
        href={href}
        className="flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
      >
        <Icon className={`mr-2 ${color}`} />
        {name}
      </a>
    ))}
  </div>
);

export default SocialButtons;
