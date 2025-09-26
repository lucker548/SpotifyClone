"use client";
import React, { useState } from "react";
import { LuPlus } from "react-icons/lu";
import Link from "next/link";
import Image from "next/image";
import { MdOutlineLibraryMusic } from "react-icons/md";
import { FaTrash } from "react-icons/fa";



export default function Sidebar() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div>
      <aside
        className={`fixed left-2 top-16 bg-background w-72 rounded-lg h-[90vh] p-2 overflow-y-auto transition-transform duration-300 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} transition-transform duration-500`}
      >
        {/* Заголовок */}
        <div className="flex justify-between text-primary-text items-center p-2 mb-4">
          <h2 className="font-bold">Your Library</h2>
          <Link href="/upload-song">
            <LuPlus size={20} />
          </Link>
        </div>

        {/* Элемент библиотеки */}
        <div className="relative flex gap-2 items-center cursor-pointer mb-4 p-2 rounded-lg hover:bg-hover group"> 
          <button className="text-red-500 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer hidden group-hover:block z-10">
            <FaTrash />
          </button>
          <Image
            src="/cover-1.jpeg"
            alt="cover"
            width={300}
            height={300}
            className="w-10 h-10 object-cover rounded-md"
          />
          <div>
            <p className="text-primary-text font-semibold">Midnight Echoes</p>
            <p className="text-secondary-text text-sm">By Neon Skyline</p>
          </div>
        </div>

        {/* Второй блок */}
        <div className="relative flex gap-2 items-center cursor-pointer mb-4 p-2 rounded-lg hover:bg-hover group">
          <button className="text-red-500 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer hidden group-hover:block z-10">
            <FaTrash />
          </button>
          <Image
            src="/cover-1.jpeg"
            alt="cover"
            width={300}
            height={300}
            className="w-10 h-10 object-cover rounded-md"
          />
          <div>
            <p className="text-primary-text font-semibold">Midnight Echoes</p>
            <p className="text-secondary-text text-sm">By Neon Skyline</p>
          </div>
        </div>

        {/* Третий блок */}
        <div className="relative flex gap-2 items-center cursor-pointer mb-4 p-2 rounded-lg hover:bg-hover group">
          <button className="text-red-500 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer hidden group-hover:block z-10">
            <FaTrash />
          </button>
          <Image
            src="/cover-1.jpeg"
            alt="cover"
            width={300}
            height={300}
            className="w-10 h-10 object-cover rounded-md"
          />
          <div>
            <p className="text-primary-text font-semibold">Midnight Echoes</p>
            <p className="text-secondary-text text-sm">By Neon Skyline</p>
          </div>
        </div>
      </aside>

      {/* Кнопка открытия/закрытия сайдбара */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed bottom-5 left-5 bg-background w-12 h-12 grid place-items-center lg:hidden text-white rounded-full z-50 cursor-pointer"
      >
        <MdOutlineLibraryMusic />
      </button>
    </div>
  );
}
