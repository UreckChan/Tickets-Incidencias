"use client";

import { useState } from "react";
import NavLinks from "./navLinks";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#111318] border-b border-gray-200 dark:border-[#282e39]">
      <div className="px-4 md:px-10 py-3 flex items-center justify-between gap-4">

        {/* LOGO + TITLE */}

        <Link href="/" className="flex items-center gap-4">
          <div className="size-8 text-primary">
            <img src="/logo.png" alt="" />
          </div>

          <h2 className="text-lg font-bold hidden sm:block text-gray-900 dark:text-white">
            Tickets de Incidencias
          </h2>
        </Link>

        {/* NAV DESKTOP (alineado a la derecha) */}
        <nav className="hidden lg:flex flex-1 justify-end">
          <NavLinks desktop />
        </nav>

        {/* HAMBURGER BUTTON */}
        <button
          className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
          onClick={() => setOpen(!open)}
        >
          <svg className="size-6 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="lg:hidden bg-white dark:bg-[#111318] border-t border-gray-200 dark:border-[#282e39] px-6 py-4 flex flex-col gap-6 items-center">
          <NavLinks />
        </div>
      )}
    </header>
  );
}
