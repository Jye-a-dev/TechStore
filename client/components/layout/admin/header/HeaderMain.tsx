"use client";
import { Disclosure } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import Image from "next/image";
import NavLinks from "./NavLinks";
import AdminMenu from "./AdminMenu";
import logo from "@/public/Logo.png";

const HeaderMain = () => {
  return (
    <Disclosure as="header" className="bg-blue-200 shadow-md">
      {({ open }) => (
        <>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              {/* Logo */}
              <Link href="/admin" className="flex items-center space-x-2">
                <Image
                  src={logo}
                  alt="TechStore Logo"
                  width={40}
                  height={40}
                  className="object-contain rounded-full"
                />
                <h1 className="text-2xl font-bold text-gray-900">TechStore</h1>
              </Link>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center space-x-8">
                <NavLinks />
                <AdminMenu />
              </div>

              {/* Mobile Menu Button */}
              <div className="md:hidden flex items-center">
                <Disclosure.Button className="p-2 text-gray-800 hover:text-blue-600 focus:outline-none">
                  {open ? (
                    <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="h-6 w-6" aria-hidden="true" />
                  )}
                </Disclosure.Button>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <Disclosure.Panel className="md:hidden border-t">
            <div className="px-4 pt-2 pb-3 space-y-2">
              <NavLinks mobile />
              <AdminMenu mobile />
            </div>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
};

export default HeaderMain;
